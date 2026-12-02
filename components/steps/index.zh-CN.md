---
category: Components
subtitle: 步骤条
type: 导航
cols: 1
title: Steps
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*677sTqCpE3wAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*cFsBQLA0b7UAAAAAAAAAAAAADrJ8AQ/original
---

引导用户按照流程完成任务的导航条。

## 何时使用

当任务复杂或者存在先后关系时，将其分解成一系列步骤，从而简化任务。

## API

通用属性参考：[通用属性](/docs/vue/common-props-cn)

### Steps

整体步骤条。

| 参数 | 说明 | 类型 | 默认值 | 版本 | [全局配置](/components/config-provider-cn/#api) |
| --- | --- | --- | --- | --- | --- |
| classNames | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: StepsProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| current (v-model) | 指定当前步骤，从 0 开始记数。在子 Step 元素中，可以通过 `status` 属性覆盖状态，1.5.0 后支持 v-model | number | 0 |  | × |
| ~~direction~~ | 指定步骤条方向（已废弃，请使用 `orientation`）。支持水平（`horizontal`）和竖直（`vertical`） | `horizontal` \| `vertical` | `horizontal` |  | × |
| ellipsis | 标题与描述文本过长时是否省略号显示 | boolean | false | 4.3.0 | × |
| iconRender | 自定义渲染图标，请优先使用 `items.icon` | `(oriNode, info: { index, active, item }) => VueNode` | - | 4.3.0 | × |
| initial | 起始序号，从 0 开始记数 | number | 0 |  | × |
| items | 配置步骤项内容 | [StepItem](#stepitem)\[] | \[] | 4.0 | × |
| ~~labelPlacement~~ | 指定标签放置位置（已废弃，请使用 `titlePlacement`），可选 `horizontal` \| `vertical` | `horizontal` \| `vertical` | `horizontal` |  | × |
| maxCount | 最大可见步骤项数量（`>= 3`）。超出数量的步骤区间会聚合成禁用的省略号步骤 | number | - | 4.3.0 | × |
| offset | 设置偏移单元格数量，仅在 `type="inline"` 时生效 | number | 0 | 4.3.0 | × |
| orientation | 指定步骤条方向，优先级高于 `direction` | `horizontal` \| `vertical` | `horizontal` | 4.3.0 | × |
| percent | 当前 `process` 步骤显示的进度条进度（只对基本类型的 Steps 生效） | number | - | 3.0 | × |
| ~~progressDot~~ | 点状步骤条，请使用 `type="dot"` 替代。可以设置为作用域插槽，`titlePlacement` 将强制为 `vertical` | boolean \| v-slot:progressDot="{index, status, title, description, prefixCls, iconDot}" | false |  | × |
| responsive | 当屏幕宽度小于 `532px` 时自动变为垂直模式 | boolean | true | 3.0 | × |
| rootClassName | 根节点 className | string | - | 4.3.0 | × |
| size | 指定大小，目前支持普通（`medium` / `default`）和迷你（`small`） | `default` \| `medium` \| `small` | `medium` | `medium`: 4.3.0 | × |
| status | 指定当前步骤的状态，可选 `wait` `process` `finish` `error` | `wait` \| `process` \| `finish` \| `error` | `process` |  | × |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: StepsProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |
| titlePlacement | 指定标签放置位置，优先级高于 `labelPlacement` | `horizontal` \| `vertical` | `horizontal` | 4.3.0 | × |
| type | 步骤条类型，可选 `default` `dot` `inline` `navigation` `panel` | `default` \| `dot` \| `inline` \| `navigation` \| `panel` | `default` | 1.5.0 (`dot` / `panel`: 4.3.0) | × |
| variant | 步骤条视觉变体 | `filled` \| `outlined` | `filled` | 4.3.0 | 4.3.0 |

> 语义化结构 [SemanticDOM](#semantic-dom) 支持：`root` \| `item` \| `itemWrapper` \| `itemIcon` \| `itemHeader` \| `itemTitle` \| `itemSubtitle` \| `itemSection` \| `itemContent` \| `itemRail`（兼容别名 `icon` / `title` / `description`）。

### `type="inline"` (4.0+)

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| current | 指定当前步骤，从 0 开始记数。在子 Step 元素中，可以通过 `status` 属性覆盖状态 | number | 0 |  |
| initial | 起始序号，从 0 开始记数 | number | 0 |  |
| offset | 设置偏移单元格数量，用于与多列步骤对齐 | number | 0 | 4.3.0 |
| status | 指定当前步骤的状态，可选 `wait` `process` `finish` `error` | `wait` \| `process` \| `finish` \| `error` | `process` |  |
| items | 配置步骤项内容，不支持 `icon` | [StepItem](#stepitem)\[] | \[] |  |

#### Steps 事件

| 事件名称 | 说明               | 回调参数          | 版本  |
| -------- | ------------------ | ----------------- | ----- |
| change   | 点击切换步骤时触发 | (current) => void | 1.5.0 |

### StepItem

步骤条内的每一个步骤（兼容 `<a-step>` / `Steps.Step` 写法）。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| className | 自定义步骤项类名 | string | - | 4.3.0 |
| classNames | 自定义该步骤项内部语义化结构类名 | Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 |
| content | 步骤的详情描述（替代 `description`，优先级更高），可选 | VueNode \| slot | - | 4.3.0 |
| ~~description~~ | 步骤的详情描述（已废弃，请使用 `content`），可选 | VueNode \| slot | - |  |
| disabled | 禁用点击 | boolean | false | 1.5.0 |
| icon | 步骤图标的类型，可选 | VueNode \| slot | - |  |
| status | 指定状态。当不配置该属性时，会使用 Steps 的 `current` 来自动指定状态。可选：`wait` `process` `finish` `error` | `wait` \| `process` \| `finish` \| `error` | `wait` |  |
| style | 自定义步骤项行内样式 | CSSProperties | - | 4.3.0 |
| styles | 自定义该步骤项内部语义化结构样式 | Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 |
| subTitle | 子标题 | VueNode \| slot | - | 1.5.0 |
| title | 标题 | VueNode \| slot | - |  |
