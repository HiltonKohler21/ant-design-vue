import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import LRUCache from 'lru-cache';
import type { MarkdownOptions, MarkdownParsedData } from './markdown/markdown';
import { createMarkdownRenderer } from './markdown/markdown';
import { deeplyParseHeader } from './utils/parseHeader';
import type { PageData, HeadConfig } from '../shared';
import slash from 'slash';
import escapeHtml from 'escape-html';
import fetchCode from './utils/fetchCode';
import tsToJs from './utils/tsToJs';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const debug = require('debug')('vitepress:md');
const cache = new LRUCache<string, MarkdownCompileResult>({ max: 1024 });

export interface MarkdownCompileResult {
  vueSrc: string;
  pageData: PageData;
}

export interface MarkdownRenderOptions {
  vueCode?: string;
  useCache?: boolean;
}

const COMPONENT_INDEX_MD_RE = /^components\/[^/]+\/index\.(?:zh-CN|en-US)\.md$/i;

export function createMarkdownToVueRenderFn(
  root: string = process.cwd(),
  options: MarkdownOptions = {},
) {
  const md = createMarkdownRenderer(options);

  return async (
    src: string,
    file: string,
    renderOptions: MarkdownRenderOptions = {},
  ): Promise<MarkdownCompileResult> => {
    const { vueCode: externalVueCode, useCache = true } = renderOptions;
    const relativePath = slash(path.relative(root, file));

    const cacheKey = useCache ? `${file}\0${src}\0${externalVueCode || ''}` : '';
    if (useCache) {
      const cached = cache.get(cacheKey);
      if (cached) {
        debug(`[cache hit] ${relativePath}`);
        return cached;
      }
    }

    const start = Date.now();

    const { content, data: frontmatter } = matter(src);
    // eslint-disable-next-line prefer-const
    let { html, data } = md.render(content);
    // avoid env variables being replaced by vite
    html = html
      .replace(/import\.meta/g, 'import.<wbr/>meta')
      .replace(/process\.env/g, 'process.<wbr/>env');
    const resolvedVueCode = externalVueCode ?? data.vueCode;
    // TODO validate data.links?
    const pageData: PageData = {
      title: inferTitle(frontmatter, content),
      description: inferDescription(frontmatter),
      frontmatter,
      headers: data.headers,
      relativePath,
      html,
      // TODO use git timestamp?
      lastUpdated: Math.round(fs.statSync(file).mtimeMs),
    };
    const isComponentDemo =
      (file.endsWith('.vue') || relativePath.endsWith('.vue')) && !relativePath.includes('vueDocs');
    const newContent =
      resolvedVueCode && isComponentDemo
        ? await genComponentCode(resolvedVueCode, data, pageData, useCache)
        : await genDocCode(pageData, data);

    debug(`[render] ${file} in ${Date.now() - start}ms.`);
    const result = {
      vueSrc: newContent?.trim(),
      pageData,
    };
    if (useCache) {
      cache.set(cacheKey, result);
    }
    return result;
  };
}

async function genComponentCode(
  vueCode: string,
  data: MarkdownParsedData,
  pageData: PageData,
  useCache: boolean,
) {
  const { headers = [] } = data;
  const cn = headers.find(h => h.title === 'zh-CN')?.content;
  const us = headers.find(h => h.title === 'en-US')?.content;
  const template = fetchCode(vueCode, 'template');
  const script = fetchCode(vueCode, 'script');
  const style = fetchCode(vueCode, 'style');
  const scriptContent = fetchCode(vueCode, 'scriptContent');
  let jsCode = (await tsToJs(scriptContent, useCache))?.trim();
  const isScriptSetup = /<script\b[^>]*\bsetup\b/i.test(script);
  const jsScriptOpenTag = isScriptSetup ? '<script setup>' : '<script>';
  jsCode = jsCode
    ? `${jsScriptOpenTag}
${jsCode}
</script>`
    : '';
  const jsSourceCode = `
${template}
${jsCode}
${style}
  `.trim();

  const jsfiddle = escapeHtml(
    JSON.stringify({
      us,
      cn,
      docHtml: (pageData.html || '').split('<pre class="language-vue" v-pre>')[0],
      ...pageData.frontmatter,
      relativePath: pageData.relativePath,
      sourceCode: Buffer.from(vueCode).toString('base64'),
      jsSourceCode: Buffer.from(jsSourceCode).toString('base64'),
    }),
  );

  const newContent = `
    <template>
      <demo-box :jsfiddle="${jsfiddle}">
        ${template.replace('<template>', '<template v-slot:default>')}
      </demo-box>
    </template>
    ${script}
    ${style}
    `;
  return newContent;
}

const DOC_COMPONENTS = [
  {
    name: 'ColorChunk',
    path: '@/components/ColorChunk',
    re: /<(?:ColorChunk|color-chunk)(?=[\s/>])/i,
  },
  {
    name: 'TokenTable',
    path: '@/components/TokenTable',
    re: /<(?:TokenTable|token-table)(?=[\s/>])/i,
  },
  {
    name: 'ComponentTokenTable',
    path: '@/components/ComponentTokenTable',
    re: /<(?:ComponentTokenTable|component-token-table)(?=[\s/>])/i,
  },
];

async function genDocCode(pageData: PageData, data: MarkdownParsedData) {
  const isComponentIndexDoc = COMPONENT_INDEX_MD_RE.test(pageData.relativePath);
  const hoistedStyles = (data?.hoistedTags || [])
    .filter(tag => /^<style(?=[\s>])/i.test(tag.trim()))
    .join('\n');

  // Component index markdowns (`components/*/index.{zh-CN,en-US}.md`) are only consumed
  // as `CN`/`US` data objects (`pageData`) by `site/src/layouts/Demo.vue` and never mounted
  // as Vue components. Skip compiling their giant API tables into dead template ASTs.
  if (isComponentIndexDoc) {
    return `
<script>
export default {
    pageData: ${JSON.stringify(pageData)}
}
</script>
${hoistedStyles}
`;
  }

  const docHtml = pageData.html || '';
  const usedComponents = DOC_COMPONENTS.filter(({ re }) => re.test(docHtml));
  const imports = usedComponents
    .map(({ name, path: compPath }) => `import ${name} from '${compPath}';`)
    .join('\n');
  const componentsBlock = usedComponents.length
    ? `    components: {\n        ${usedComponents
        .map(({ name }) => name)
        .join(',\n        ')}\n    },\n`
    : '';

  // Standalone docs (`vueDocs/*.md`, `CHANGELOG.*.md`) render via `<template>` and only
  // read `headers`/`title`/`frontmatter` from `pageData`; omit duplicated `html` string.
  const { html: _omittedHtml, ...lightPageData } = pageData;
  return `
<template><article class="markdown">${docHtml}</article></template>

<script>
${imports}
export default {
${componentsBlock}    pageData: ${JSON.stringify(lightPageData)}
}
</script>
${hoistedStyles}
`;
}

const inferTitle = (frontmatter: any, content: string) => {
  if (frontmatter.home) {
    return 'Home';
  }
  if (frontmatter.title) {
    if (typeof frontmatter.title === 'object') {
      return deeplyParseHeader(frontmatter.title['zh-CN'] || frontmatter.title['en-US'] || '');
    }
    return deeplyParseHeader(frontmatter.title);
  }
  const match = content.match(/^\s*#+\s+(.*)/m);
  if (match) {
    return deeplyParseHeader(match[1]?.trim());
  }
  return '';
};

const inferDescription = (frontmatter: Record<string, any>) => {
  if (!frontmatter.head) {
    return '';
  }

  return getHeadMetaContent(frontmatter.head, 'description') || '';
};

const getHeadMetaContent = (head: HeadConfig[], name: string): string | undefined => {
  if (!head || !head.length) {
    return undefined;
  }

  const meta = head.find(([tag, attrs = {}]) => {
    return tag === 'meta' && attrs.name === name && attrs.content;
  });

  return meta && meta[1].content;
};
