---
category: Components
type: 数据展示
title: Calendar
cols: 1
subtitle: 日历
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*nF6_To7pDSAAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*-p-wQLik200AAAAAAAAAAAAADrJ8AQ/original
---

按照日历形式展示数据的容器。

## 何时使用

当数据是日期或按照日期划分时，例如日程、课表、价格日历等，农历等。目前支持年/月切换。

## API

通用属性参考：[通用属性](/docs/vue/common-props-cn)

**注意：**Calendar 部分 locale 是从 value 中读取，所以请先正确设置 dayjs 的 locale。

```jsx
// 默认语言为 en-US，所以如果需要使用其他语言，推荐在入口文件全局设置 locale
// import dayjs from 'dayjs';
// import 'dayjs/locale/zh-cn';
// dayjs.locale('zh-cn');

<a-calendar v-model:value="value" @panelChange="onPanelChange" @select="onSelect"></a-calendar>
```

| 参数 | 说明 | 类型 | 默认值 | 版本 | [全局配置](/components/config-provider-cn/#api) |
| --- | --- | --- | --- | --- | --- |
| cellRender | 自定义单元格的内容，返回内容会被追加到单元格（替代 `dateCellRender` / `monthCellRender`） | `(current: dayjs, info: CellRenderInfo) => VNode` \| `v-slot:cellRender="{ current, info }"` | - | 4.3.0 | × |
| classNames | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: CalendarProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| ~~dateCellRender~~ | 作用域插槽，用来自定义渲染日期单元格，返回内容会被追加到单元格（已废弃，请使用 `cellRender`） | v-slot:dateCellRender="{current: dayjs}" | - |  | × |
| ~~dateFullCellRender~~ | 作用域插槽，自定义渲染日期单元格，返回内容覆盖单元格（已废弃，请使用 `fullCellRender`） | v-slot:dateFullCellRender="{current: dayjs}" | - |  | × |
| defaultValue | 默认展示的日期 | [dayjs](https://day.js.org/) | - |  | × |
| disabledDate | 不可选择的日期 | (currentDate: dayjs) => boolean | - |  | × |
| fullCellRender | 自定义单元格的内容，返回内容覆盖单元格（替代 `dateFullCellRender` / `monthFullCellRender`） | `(current: dayjs, info: CellRenderInfo) => VNode` \| `v-slot:fullCellRender="{ current, info }"` | - | 4.3.0 | × |
| fullscreen | 是否全屏显示 | boolean | true |  | × |
| headerRender | 自定义头部内容 | v-slot:headerRender="{value: dayjs, type: string, onChange: f(), onTypeChange: f()}" | - |  | × |
| locale | 国际化配置 | object | [默认配置](https://github.com/HiltonKohler21/ant-design-vue/blob/main/components/date-picker/locale/example.json) |  | × |
| mode | 初始模式，`month/year` | `month` \| `year` | `month` |  | × |
| ~~monthCellRender~~ | 作用域插槽，自定义渲染月单元格，返回内容会被追加到单元格（已废弃，请使用 `cellRender`） | v-slot:monthCellRender="{current: dayjs}" | - |  | × |
| ~~monthFullCellRender~~ | 作用域插槽，自定义渲染月单元格，返回内容覆盖单元格（已废弃，请使用 `fullCellRender`） | v-slot:monthFullCellRender="{current: dayjs}" | - |  | × |
| rootClassName | 根节点类名 | string | - | 4.3.0 | × |
| showWeek | 是否显示周数 | boolean | false | 4.3.0 | × |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: CalendarProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |
| validRange | 设置可以显示的日期 | \[[dayjs](https://day.js.org/), [dayjs](https://day.js.org/)] | - |  | × |
| value(v-model) | 展示日期 | [dayjs](https://day.js.org/) | 当前日期 |  | × |
| valueFormat | 可选，绑定值的格式，对 value、defaultValue 起作用。不指定则绑定值为 dayjs 对象 | string，[具体格式](https://day.js.org/docs/zh-CN/display/format) | - |  | × |

> 语义化结构 [SemanticDOM](#semantic-dom) 支持：`root` \| `header` \| `body` \| `content` \| `item` \| `itemContent`。

### 事件

| 事件名称 | 说明 | 回调参数 | 版本 |
| --- | --- | --- | --- |
| change | 日期变化时的回调, 面板变化有可能导致日期变化 | function(date: dayjs \| string) |  |
| panelChange | 日期面板变化回调 | function(date: dayjs \| string, mode: string) |  |
| select | 选择日期回调，包含来源信息 | function(date: dayjs \| string, info: { source: 'year' \| 'month' \| 'date' \| 'customize' }) |  |

### 如何仅获取来自面板点击的日期？

`select` 事件提供额外的来源信息，你可以通过 `info.source` 来判断来源：

```html
<script lang="ts" setup>
  const onSelect = (date, { source }) => {
    if (source === 'date') {
      console.log('Panel Select:', source);
    }
  };
</script>
<template>
  <a-calendar @select="onSelect" />
</template>
```
