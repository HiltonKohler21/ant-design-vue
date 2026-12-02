---
category: Components
type: 反馈
title: Progress
subtitle: 进度条
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*gK_4S6fDRfgAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*HJH8Tb1lcYAAAAAAAAAAAAAADrJ8AQ/original
---

展示操作的当前进度。

## 何时使用

在操作需要较长时间才能完成时，为用户显示该操作的当前进度和状态。

- 当一个操作会打断当前界面，或者需要在后台运行，且耗时可能超过 2 秒时；
- 当需要显示一个操作完成的百分比时。

## API

通用属性参考：[通用属性](/docs/vue/common-props-cn)

各类型共用的属性。

| 属性 | 说明 | 类型 | 默认值 | 版本 | [全局配置](/components/config-provider-cn/#api) |
| --- | --- | --- | --- | --- | --- |
| classNames | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: ProgressProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| format | 内容的模板函数 | function(percent, successPercent) | (percent) => percent + `%` | - | × |
| percent | 百分比 | number | 0 | - | × |
| railColor | 未完成的分段的颜色（替代 `trailColor`，优先级更高） | string | - | 4.3.0 | × |
| rootClassName | 根节点类名 | string | - | 4.3.0 | × |
| showInfo | 是否显示进度数值或状态图标 | boolean | true | - | × |
| size | 进度条的尺寸 | `number \| [number \| string, number] \| { width?: number; height?: number } \| "small" \| "default" \| "medium"` | `"default"` | Object / `medium`: 4.3.0 | × |
| status | 状态，可选：`success` `exception` `normal` `active`(仅限 line) | string | - | - | × |
| strokeColor | 进度条的色彩 | string | - | - | × |
| strokeLinecap | 进度条的样式 | `round` \| `butt` \| `square`，区别详见 [stroke-linecap](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap) | `round` | - | × |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: ProgressProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |
| success | 成功进度条相关配置 | `{ percent: number; strokeColor?: string }` | - | - | × |
| title | html 标签 title | string | - | 3.0 | × |
| ~~trailColor~~ | 未完成的分段的颜色，已废弃，请使用 `railColor` | string | - | - | × |
| type | 类型，可选 `line` `circle` `dashboard` | string | `line` | - | × |

### `type="line"`

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| percentPosition | 进度数值位置，传入对象时 `align` 表示数值的水平位置，`type` 表示数值在进度条内部还是外部 | `{ align?: 'start' \| 'center' \| 'end'; type?: 'inner' \| 'outer' }` \| `'inner'` \| `'outer'` | `{ align: 'end', type: 'outer' }` | 4.3.0 |
| rounding | 用于四舍五入步骤数值的函数 | `(step: number) => number` | `Math.round` | 4.3.0 |
| steps | 进度条总共步数 | number | - | - |
| strokeColor | 进度条的色彩，传入 object 时为渐变。当有 `steps` 时支持传入一个数组。 | `string \| string[] \| { from: string; to: string; direction?: string }` | - | - |

### `type="circle"`

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| steps | 进度条总共步数，传入 object 时，`count` 指步数，`gap` 指间隔大小。传 number 类型时，`gap` 默认为 2。 | `number \| { count: number; gap: number }` | - | 4.3.0 |
| strokeColor | 圆形进度条线的色彩，传入 object 时为渐变 | `string \| { [percentage: string]: string }` | - | - |
| strokeWidth | 圆形进度条线的宽度，单位是进度条画布宽度的百分比 | number | 6 | - |

### `type="dashboard"`

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| gapDegree | 仪表盘进度条缺口角度，可取值 0 ~ 295 | number | 75 | - |
| gapPlacement | 仪表盘进度条缺口位置，支持逻辑方向 `start`/`end`（RTL 自适应） | `top` \| `bottom` \| `left` \| `right` \| `start` \| `end` | `bottom` | 4.3.0 |
| ~~gapPosition~~ | 仪表盘进度条缺口位置，已废弃，请使用 `gapPlacement` | `top` \| `bottom` \| `left` \| `right` | `bottom` | - |
| steps | 进度条总共步数，传入 object 时，`count` 指步数，`gap` 指间隔大小。传 number 类型时，`gap` 默认为 2。 | `number \| { count: number; gap: number }` | - | 4.3.0 |
| strokeWidth | 仪表盘进度条线的宽度，单位是进度条画布宽度的百分比 | number | 6 | - |
