---
category: Components
type: Data Display
title: Calendar
cols: 1
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*nF6_To7pDSAAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*-p-wQLik200AAAAAAAAAAAAADrJ8AQ/original
---

Container for displaying data in calendar form.

## When To Use

When data is in the form of dates, such as schedules, timetables, prices calendar, lunar calendar. This component also supports Year/Month switch.

## API

Common props ref: [Common props](/docs/vue/common-props)

**Note:** Part of the Calendar's locale is read from `value`. So, please set the locale of `dayjs` correctly.

```jsx
// The default locale is en-US, if you want to use other locale, just set locale in entry file globally.
// import dayjs from 'dayjs';
// import 'dayjs/locale/zh-cn';
// dayjs.locale('zh-cn');

<a-calendar v-model:value @panelChange="onPanelChange" @select="onSelect"></a-calendar>
```

customize the progress dot by setting a scoped slot

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider/#api) |
| --- | --- | --- | --- | --- | --- |
| cellRender | Customize the display of the cell; the returned content will be appended to the cell (replaces `dateCellRender` / `monthCellRender`) | `(current: dayjs, info: CellRenderInfo) => VNode` \| `v-slot:cellRender="{ current, info }"` | - | 4.3.0 | × |
| classNames | Customize class for each semantic structure inside the component. Supports object or function | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: CalendarProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| ~~dateCellRender~~ | Customize the display of the date cell by setting a scoped slot, the returned content will be appended to the cell (deprecated, please use `cellRender` instead) | v-slot:dateCellRender="{current: dayjs}" | - |  | × |
| ~~dateFullCellRender~~ | Customize the display of the date cell by setting a scoped slot, the returned content will override the cell (deprecated, please use `fullCellRender` instead) | v-slot:dateFullCellRender="{current: dayjs}" | - |  | × |
| defaultValue | The date selected by default | [dayjs](https://day.js.org/) | - |  | × |
| disabledDate | Function that specifies the dates that cannot be selected | (currentDate: dayjs) => boolean | - |  | × |
| fullCellRender | Customize the display of the cell; the returned content will override the cell (replaces `dateFullCellRender` / `monthFullCellRender`) | `(current: dayjs, info: CellRenderInfo) => VNode` \| `v-slot:fullCellRender="{ current, info }"` | - | 4.3.0 | × |
| fullscreen | Whether to display in full-screen | boolean | `true` |  | × |
| headerRender | Render custom header in panel | v-slot:headerRender="{value: dayjs, type: string, onChange: f(), onTypeChange: f()}" | - | 1.5.0 | × |
| locale | The calendar's locale | object | [default](https://github.com/HiltonKohler21/ant-design-vue/blob/main/components/date-picker/locale/example.json) |  | × |
| mode | The display mode of the calendar | `month` \| `year` | `month` |  | × |
| ~~monthCellRender~~ | Customize the display of the month cell by setting a scoped slot, the returned content will be appended to the cell (deprecated, please use `cellRender` instead) | v-slot:monthCellRender="{current: dayjs}" | - |  | × |
| ~~monthFullCellRender~~ | Customize the display of the month cell by setting a scoped slot, the returned content will override the cell (deprecated, please use `fullCellRender` instead) | v-slot:monthFullCellRender="{current: dayjs}" | - |  | × |
| rootClassName | Class name of the root element | string | - | 4.3.0 | × |
| showWeek | Whether to display week number | boolean | false | 4.3.0 | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: CalendarProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |
| validRange | To set valid range | \[[dayjs](https://day.js.org/), [dayjs](https://day.js.org/)] | - |  | × |
| value(v-model) | The current selected date | [dayjs](https://day.js.org/) | current date |  | × |
| valueFormat | Optional, format of binding value. If not specified, the binding value will be a dayjs object | string, [date formats](https://day.js.org/docs/en/display/format) | - |  | × |

> Supported [SemanticDOM](#semantic-dom) slots: `root` \| `header` \| `body` \| `content` \| `item` \| `itemContent`.

### events

| Events Name | Description | Arguments | Version |
| --- | --- | --- | --- |
| change | Callback for when value change | function(date: dayjs \| string) |  |
| panelChange | Callback for when panel changes | function(date: dayjs \| string, mode: string) |  |
| select | Callback for when a date is selected, include source info | function(date: dayjs \| string, info: { source: 'year' \| 'month' \| 'date' \| 'customize' }) |  |

### How to get date from panel click?

`select` event provide `info.source` to help on this:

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
