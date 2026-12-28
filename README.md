<p align="center">
  <a href="https://hiltonkohler21.github.io/ant-design-vue/">
    <img width="160" src="https://hiltonkohler21.github.io/ant-design-vue/logo.png" alt="Ant Design Vue" />
  </a>
</p>

<h1 align="center">
  <a href="https://hiltonkohler21.github.io/ant-design-vue/" target="_blank">Ant Design Vue</a>
</h1>

<div align="center">

An enterprise-class Vue 3 UI component library aligned with Ant Design `6.7.5` (+ `6.8.0` preview features).

[![CI](https://github.com/HiltonKohler21/ant-design-vue/actions/workflows/test.yml/badge.svg)](https://github.com/HiltonKohler21/ant-design-vue/actions/workflows/test.yml) [![npm package](https://img.shields.io/npm/v/@hiltonkohler21/ant-design-vue.svg?style=flat-square)](https://www.npmjs.org/package/@hiltonkohler21/ant-design-vue) [![npm downloads](https://img.shields.io/npm/dm/@hiltonkohler21/ant-design-vue.svg?style=flat-square)](https://www.npmjs.org/package/@hiltonkohler21/ant-design-vue) ![Vue 3](https://img.shields.io/badge/Vue-3.x-42b883.svg?style=flat-square) ![antd 6.7.5 aligned](https://img.shields.io/badge/antd-6.7.5%20aligned-1677ff.svg?style=flat-square) [![License](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](./LICENSE)

English | [简体中文](./README-zh_CN.md)

</div>

## Highlights (`4.3.2`)

- **75 Enterprise Vue 3 Components + 6 New Subcomponents**: Full component suite built for Vue 3 Composition API & TypeScript, including `Masonry`, `BorderBeam`, `Listy` (virtualized & grouped list), `Splitter`, `ColorPicker` (solid, gradient & keyboard-accessible), `BackTop`, and subcomponents `Alert.ErrorBoundary`, `Tag.CheckableTagGroup`, `Cascader.Panel`, `Statistic.Timer`, `Space.Addon`, and `Tooltip.UniqueProvider`.
- **Default Native CSS Variables & Zero-Runtime Option**: Native `--ant-*` CSS custom properties enabled by default in `4.3.x` (component styles generated once across themes, cutting 3-theme CSS size by 50.5%), plus optional `theme.zeroRuntime` with `npm run static-style-extract` and `antd@6.7.5` O(N) runtime performance optimizations (`Table`, `Transfer`, `Row`/`Avatar`, `Checkbox.Group`, `List`, dark theme presets).
- **Complete Design Token Parity with `antd@6.7.5`**: **681 runtime Component Design Tokens** across **72 components** (0 missing vs `antd@6.7.5`), **222 global tokens** (including `screenXXXL: 1920`), and **781 documented component tokens** across **66 components** with searchable bilingual `#design-tokens` tables.
- **Functional Semantic DOM & Global Defaults**: Static and functional `classNames` / `styles` (`({ props }) => ({ ... })`, with deep nested merging) across **61 components** with interactive `#semantic-dom` previewers (plus **13 compound subcomponent stages**) and **72 `ConfigProvider` per-component defaults** (including global `destroyOnHidden` across 10 components and `pagination.align`).
- **74 Locale Packs & Accessibility**: Ready-to-use internationalization across **74 locales**, `Vue - Official` (Volar) global types, and automatic `prefers-reduced-motion` support.
- **AI & Agent Ready**: First-class LLM and agent support with [`llms.txt`](https://hiltonkohler21.github.io/ant-design-vue/llms.txt), [`llms-small.txt`](https://hiltonkohler21.github.io/ant-design-vue/llms-small.txt), [`DESIGN.md`](https://hiltonkohler21.github.io/ant-design-vue/design.md), [For AI Agents](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/for-agents), and [MCP Server](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/mcp) documentation.

## Installation

Install `@hiltonkohler21/ant-design-vue` (and `@ant-design/icons-vue` if using icons) with your preferred package manager:

```bash
# npm
npm install @hiltonkohler21/ant-design-vue @ant-design/icons-vue

# yarn
yarn add @hiltonkohler21/ant-design-vue @ant-design/icons-vue

# pnpm
pnpm add @hiltonkohler21/ant-design-vue @ant-design/icons-vue
```

> `4.x` uses CSS-in-JS with native CSS Variables enabled by default in `4.3.x` — no `antd.css`, `less-loader`, or `babel-plugin-import` required. Optionally import `@hiltonkohler21/ant-design-vue/dist/reset.css` for base styling.

## Quick Start

Register globally in `src/main.ts` (or use tree-shakeable ES module imports / `unplugin-vue-components` — see [Use in Vite](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/use-with-vite)):

```html
<!-- src/App.vue -->
<template>
  <a-config-provider :theme="{ token: { colorPrimary: '#1677ff', borderRadius: 6 } }">
    <a-app>
      <a-space>
        <a-button type="primary" @click="notify">Get Started</a-button>
        <a-date-picker v-model:value="date" />
      </a-space>
    </a-app>
  </a-config-provider>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import type { Dayjs } from 'dayjs';
  import { App } from '@hiltonkohler21/ant-design-vue';

  const date = ref<Dayjs>();
  const { message } = App.useApp();
  const notify = () => message.success('Welcome to Ant Design Vue 4.3.2!');
</script>
```

## Environment Support

- **Vue 3** (`>= 3.2.0`), **TypeScript** (`>= 4.9`), **Node.js** (`>= 18`)
- Modern browsers (last 2 versions)
- Server-Side Rendering (Nuxt 3 / Vite SSR) — see [SSR & Static Style Extraction](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/ssr-extract-ssr)
- [Electron](https://www.electronjs.org/)

| [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/edge/edge_48x48.png" alt="Edge" width="24px" height="24px" />](https://godban.github.io/browsers-support-badges/)<br/>Edge | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/firefox/firefox_48x48.png" alt="Firefox" width="24px" height="24px" />](https://godban.github.io/browsers-support-badges/)<br/>Firefox | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/chrome/chrome_48x48.png" alt="Chrome" width="24px" height="24px" />](https://godban.github.io/browsers-support-badges/)<br/>Chrome | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/safari/safari_48x48.png" alt="Safari" width="24px" height="24px" />](https://godban.github.io/browsers-support-badges/)<br/>Safari | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/opera/opera_48x48.png" alt="Opera" width="24px" height="24px" />](https://godban.github.io/browsers-support-badges/)<br/>Opera | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/electron/electron_48x48.png" alt="Electron" width="24px" height="24px" />](https://godban.github.io/browsers-support-badges/)<br/>Electron |
| --- | --- | --- | --- | --- | --- |
| last 2 versions | last 2 versions | last 2 versions | last 2 versions | last 2 versions | last 2 versions |

## Documentation & Resources

- [Documentation Homepage](https://hiltonkohler21.github.io/ant-design-vue/)
- [Getting Started](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/getting-started)
- [Use in Vite](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/use-with-vite)
- [4.2.6 → 4.3.x Migration Guide](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/migration-v43)
- [Common Props & Semantic DOM](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/common-props)
- [Customize Theme](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/customize-theme)
- [SSR & Static Style Extraction](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/ssr-extract-ssr)
- [For AI Agents](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/for-agents) · [MCP Server](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/mcp) · [`llms.txt`](https://hiltonkohler21.github.io/ant-design-vue/llms.txt) · [`DESIGN.md`](https://hiltonkohler21.github.io/ant-design-vue/design.md)
- [Change Log](./CHANGELOG.en-US.md) · [GitHub Releases](https://github.com/HiltonKohler21/ant-design-vue/releases)
- [Vue 3](https://vuejs.org/) · [Ant Design](https://ant.design/)

## Ecosystem

| Project | Description |
| --- | --- |
| [@ant-design/icons-vue](https://github.com/ant-design/ant-design-icons) | Official Ant Design SVG icon collection for Vue 3 |
| [unplugin-vue-components](https://github.com/unplugin/unplugin-vue-components) | On-demand component auto-importing with `AntDesignVueResolver` |
| [@formily/antdv](https://github.com/formilyjs/antdv) | Formily integration for Ant Design Vue |
| [ant-design-x-vue](https://github.com/wzc520pyfm/ant-design-x-vue) | Vue AI interface solution based on the Ant Design X specification |
| [ant-design-vue-helper](https://marketplace.visualstudio.com/items?itemName=ant-design-vue.vscode-ant-design-vue-helper) | VS Code extension for Ant Design Vue |

## Contributing

Contributions, bug reports, and suggestions are welcome via [GitHub Issues](https://github.com/HiltonKohler21/ant-design-vue/issues) and [Pull Requests](https://github.com/HiltonKohler21/ant-design-vue/pulls).

<a href="https://github.com/HiltonKohler21/ant-design-vue/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=HiltonKohler21/ant-design-vue&max=100&columns=15" alt="Contributors" />
</a>

## License

[MIT](./LICENSE) — Special thanks to the [Ant Design Team](https://github.com/ant-design/ant-design/blob/master/AUTHORS.txt) and the Vue community.
