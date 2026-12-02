import { createMarkdownToVueRenderFn } from './markdownToVue';
import type { MarkdownOptions } from './markdown/markdown';
import type { Plugin } from 'vite';

interface Options {
  root?: string;
  markdown?: MarkdownOptions;
}

export default (options: Options = {}): Plugin => {
  const { root, markdown } = options;
  const markdownToVue = createMarkdownToVueRenderFn(root, markdown);
  let isBuild = false;
  return {
    name: 'mdToVue',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    async transform(code, id) {
      if (id.endsWith('.md')) {
        // transform .md files into vueSrc so plugin-vue can handle it
        return {
          code: (await markdownToVue(code, id, { useCache: !isBuild })).vueSrc,
          map: null,
        };
      }
    },
  };
};
