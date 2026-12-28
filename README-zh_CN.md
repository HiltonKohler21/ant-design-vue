<p align="center">
  <a href="https://hiltonkohler21.github.io/ant-design-vue/">
    <img width="160" src="https://hiltonkohler21.github.io/ant-design-vue/logo.png" alt="Ant Design Vue" />
  </a>
</p>

<h1 align="center">
  <a href="https://hiltonkohler21.github.io/ant-design-vue/" target="_blank">Ant Design Vue</a>
</h1>

<div align="center">

基于 Ant Design 设计体系与 Vue 3 的企业级 UI 组件库（全面对齐 `antd@6.7.5` 及 `6.8.0` 预览特性）。

[![CI](https://github.com/HiltonKohler21/ant-design-vue/actions/workflows/test.yml/badge.svg)](https://github.com/HiltonKohler21/ant-design-vue/actions/workflows/test.yml) [![npm package](https://img.shields.io/npm/v/@hiltonkohler21/ant-design-vue.svg?style=flat-square)](https://www.npmjs.org/package/@hiltonkohler21/ant-design-vue) [![npm downloads](https://img.shields.io/npm/dm/@hiltonkohler21/ant-design-vue.svg?style=flat-square)](https://www.npmjs.org/package/@hiltonkohler21/ant-design-vue) ![Vue 3](https://img.shields.io/badge/Vue-3.x-42b883.svg?style=flat-square) ![antd 6.7.5 aligned](https://img.shields.io/badge/antd-6.7.5%20aligned-1677ff.svg?style=flat-square) [![License](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](./LICENSE)

[English](./README.md) | 简体中文

</div>

## 核心特性（`4.3.2`）

- **75 个企业级 Vue 3 组件 + 6 个高频子组件**：基于 Vue 3 组合式 API 与 TypeScript 构建，包含 `Masonry` 瀑布流、`BorderBeam` 边框流光、`Listy` 高性能虚拟分组列表、`Splitter` 分隔面板、`ColorPicker` 颜色选择器（纯色/渐变与键盘无障碍调色）、`BackTop` 以及 `Alert.ErrorBoundary`、`Tag.CheckableTagGroup`、`Cascader.Panel`、`Statistic.Timer`、`Space.Addon`、`Tooltip.UniqueProvider`。
- **默认原生 CSS Variables、零运行时与 O(N) 性能优化**：`4.3.x` 默认开启 `--ant-*` CSS 变量模式（跨主题样式仅生成一份，3 主题 CSS 体积降低 50.5%），支持可选 `theme.zeroRuntime` 与 `npm run static-style-extract` 静态样式提取，并同步 `antd@6.7.5` 在 `Table`、`Transfer`、`Row`/`Avatar`、`Checkbox.Group`、`List` 与暗黑主题上的多项 O(N) 性能优化。
- **完整对齐 `antd@6.7.5` 的 Design Token 体系**：内置 **681 项运行时组件 Design Token**（覆盖 **72 个组件**，与 `antd@6.7.5` 零缺失）、**222 项全局 Token**（含 `screenXXXL: 1920`）及 **781 项带完整中英文说明的组件 Token**（覆盖 **66 个组件**），支持文档页实时检索与一键复制。
- **函数式语义化 DOM 与全局默认配置**：全库 **61 个组件**支持静态与函数式 `classNames` / `styles`（`({ props }) => ({ ... })`，支持深层嵌套合并），配备交互式 `#semantic-dom` 可视化预览器（含 **13 个复合子组件交互舞台**）与全量 **72 项 `ConfigProvider` 组件级默认配置**（含 10 组件全局 `destroyOnHidden` 与 `pagination.align`）。
- **74 套国际化语言包与无障碍支持**：开箱支持 **74 套语言包**、完整 `Vue - Official`（Volar）全局类型声明以及 `prefers-reduced-motion` 系统动效偏好适配。
- **面向 AI 与 Agent 的完整资产**：原生提供 [`llms.txt`](https://hiltonkohler21.github.io/ant-design-vue/llms.txt)、[`llms-small.txt`](https://hiltonkohler21.github.io/ant-design-vue/llms-small.txt)、[`DESIGN.md`](https://hiltonkohler21.github.io/ant-design-vue/design.md)、[面向 AI Agent 指南](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/for-agents-cn) 与 [MCP Server](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/mcp-cn) 文档。

## 安装

使用你偏好的包管理器安装 `@hiltonkohler21/ant-design-vue`（如需图标请一并安装 `@ant-design/icons-vue`）：

```bash
# npm
npm install @hiltonkohler21/ant-design-vue @ant-design/icons-vue

# yarn
yarn add @hiltonkohler21/ant-design-vue @ant-design/icons-vue

# pnpm
pnpm add @hiltonkohler21/ant-design-vue @ant-design/icons-vue
```

> `4.x` 采用 CSS-in-JS 并在 `4.3.x` 默认开启原生 CSS Variables，**无需**引入 `antd.css`、安装 `less-loader` 或配置 `babel-plugin-import`。如需基础重置样式，可按需引入 `@hiltonkohler21/ant-design-vue/dist/reset.css`。

## 快速上手

在 `src/main.ts` 全局注册（或使用 ES Module 按需引入 / `unplugin-vue-components`，详见 [在 Vite 中使用](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/use-with-vite-cn)）：

```html
<!-- src/App.vue -->
<template>
  <a-config-provider :theme="{ token: { colorPrimary: '#1677ff', borderRadius: 6 } }">
    <a-app>
      <a-space>
        <a-button type="primary" @click="notify">开始使用</a-button>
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
  const notify = () => message.success('欢迎使用 Ant Design Vue 4.3.2！');
</script>
```

## 环境支持

- **Vue 3**（`>= 3.2.0`）、**TypeScript**（`>= 4.9`）、**Node.js**（`>= 18`）
- 现代浏览器（最近 2 个版本）
- 服务端渲染（Nuxt 3 / Vite SSR），详见 [SSR 与静态样式导出](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/ssr-extract-ssr-cn)
- [Electron](https://www.electronjs.org/)

| [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/edge/edge_48x48.png" alt="Edge" width="24px" height="24px" />](https://godban.github.io/browsers-support-badges/)<br/>Edge | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/firefox/firefox_48x48.png" alt="Firefox" width="24px" height="24px" />](https://godban.github.io/browsers-support-badges/)<br/>Firefox | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/chrome/chrome_48x48.png" alt="Chrome" width="24px" height="24px" />](https://godban.github.io/browsers-support-badges/)<br/>Chrome | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/safari/safari_48x48.png" alt="Safari" width="24px" height="24px" />](https://godban.github.io/browsers-support-badges/)<br/>Safari | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/opera/opera_48x48.png" alt="Opera" width="24px" height="24px" />](https://godban.github.io/browsers-support-badges/)<br/>Opera | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/electron/electron_48x48.png" alt="Electron" width="24px" height="24px" />](https://godban.github.io/browsers-support-badges/)<br/>Electron |
| --- | --- | --- | --- | --- | --- |
| last 2 versions | last 2 versions | last 2 versions | last 2 versions | last 2 versions | last 2 versions |

## 文档与资源

- [官方文档首页](https://hiltonkohler21.github.io/ant-design-vue/)
- [快速上手](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/getting-started-cn)
- [在 Vite 中使用](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/use-with-vite-cn)
- [从 4.2.6 升级到 4.3.x 指南](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/migration-v43-cn)
- [通用属性与语义化 DOM](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/common-props-cn)
- [定制主题](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/customize-theme-cn)
- [SSR 与静态样式导出](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/ssr-extract-ssr-cn)
- [面向 AI Agent](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/for-agents-cn) · [MCP Server](https://hiltonkohler21.github.io/ant-design-vue/docs/vue/mcp-cn) · [`llms.txt`](https://hiltonkohler21.github.io/ant-design-vue/llms.txt) · [`DESIGN.md`](https://hiltonkohler21.github.io/ant-design-vue/design.md)
- [更新日志](./CHANGELOG.zh-CN.md) · [GitHub Releases](https://github.com/HiltonKohler21/ant-design-vue/releases)
- [Vue 3 官方文档](https://cn.vuejs.org/) · [Ant Design](https://ant.design/docs/spec/introduce-cn)

## 生态

| 项目 | 说明 |
| --- | --- |
| [@ant-design/icons-vue](https://github.com/ant-design/ant-design-icons) | 官方 Ant Design Vue 3 SVG 图标库 |
| [unplugin-vue-components](https://github.com/unplugin/unplugin-vue-components) | 配合 `AntDesignVueResolver` 实现组件自动按需导入 |
| [@formily/antdv](https://github.com/formilyjs/antdv) | Formily 与 Ant Design Vue 的表单集成方案 |
| [ant-design-x-vue](https://github.com/wzc520pyfm/ant-design-x-vue) | 基于 Ant Design X 设计规范的 Vue AI 界面解决方案 |
| [ant-design-vue-helper](https://marketplace.visualstudio.com/items?itemName=ant-design-vue.vscode-ant-design-vue-helper) | Ant Design Vue 的 VS Code 扩展 |

## 参与贡献

欢迎通过 [GitHub Issues](https://github.com/HiltonKohler21/ant-design-vue/issues) 提交 Bug 反馈与建议，或发起 [Pull Request](https://github.com/HiltonKohler21/ant-design-vue/pulls) 参与共建。

<a href="https://github.com/HiltonKohler21/ant-design-vue/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=HiltonKohler21/ant-design-vue&max=100&columns=15" alt="Contributors" />
</a>

## 开源协议

[MIT](./LICENSE) — 特别感谢 [Ant Design Team](https://github.com/ant-design/ant-design/blob/master/AUTHORS.txt) 与 Vue 开源社区。
