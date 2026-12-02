import path from 'path';
import LRUCache from 'lru-cache';
import slash from 'slash';
import fetchCode from '../md/utils/fetchCode';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const debug = require('debug')('vitepress:md');
const cache = new LRUCache<string, VueToMarkdownResult>({ max: 1024 });

export interface VueToMarkdownResult {
  vueSrc: string;
  vueCode?: string;
  ignore: boolean;
}

export function createVueToMarkdownRenderFn(root: string = process.cwd()) {
  return (src: string, file: string, useCache = true): VueToMarkdownResult => {
    const relativePath = slash(path.relative(root, file));

    const cacheKey = useCache ? `${file}\0${src}` : '';
    if (useCache) {
      const cached = cache.get(cacheKey);
      if (cached) {
        debug(`[cache hit] ${relativePath}`);
        return cached;
      }
    }

    const start = Date.now();
    const docs = fetchCode(src, 'docs')?.trim();
    const template = fetchCode(src, 'template');
    const script = fetchCode(src, 'script');
    const style = fetchCode(src, 'style');
    const vueCode = `${template}\n${script}\n${style}`.trim();

    debug(`[render] ${file} in ${Date.now() - start}ms.`);
    const result: VueToMarkdownResult = {
      vueSrc: docs || '',
      vueCode,
      ignore: !docs,
    };
    if (useCache) {
      cache.set(cacheKey, result);
    }
    return result;
  };
}
