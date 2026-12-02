import { transformSync as esbuildTransformSync } from 'esbuild';
import type { transformSync as BabelTransformSync } from '@babel/core';
import LRUCache from 'lru-cache';

const cache = new LRUCache<string, string>({ max: 1024 });

let babelTransformSync: typeof BabelTransformSync | null = null;
let babelTsPlugin: string | null = null;

function fallbackBabelTsToJs(content: string): string {
  if (!babelTransformSync) {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    babelTransformSync = require('@babel/core').transformSync;
    babelTsPlugin = require.resolve('@babel/plugin-transform-typescript');
  }
  const { code } = babelTransformSync!(content, {
    configFile: false,
    babelrc: false,
    plugins: [
      [
        babelTsPlugin!,
        {
          isTSX: false,
        },
      ],
    ],
  });
  return code ? code.trim() : '';
}

const tsToJs = async (content: string, useCache = true): Promise<string> => {
  if (!content) {
    return '';
  }
  if (useCache) {
    const cached = cache.get(content);
    if (cached !== undefined) {
      return cached;
    }
  }
  let result = '';
  try {
    const { code } = esbuildTransformSync(content, {
      loader: 'ts',
      target: 'esnext',
      tsconfigRaw: {
        compilerOptions: {
          importsNotUsedAsValues: 'preserve',
        },
      },
    });
    result = code ? code.trim() : '';
  } catch {
    result = fallbackBabelTsToJs(content);
  }
  if (useCache) {
    cache.set(content, result);
  }
  return result;
};

export default tsToJs;
