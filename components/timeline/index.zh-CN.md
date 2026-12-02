---
category: Components
type: 数据展示
title: Timeline
subtitle: 时间轴
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*FkTySqNt3sYAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*yIl9S4hAIBcAAAAAAAAAAAAADrJ8AQ/original
---

垂直展示的时间流信息。

## 何时使用

- 当有一系列信息需按时间排列时，可正序和倒序。
- 需要有一条时间轴进行视觉上的串联时。

## API

通用属性参考：[通用属性](/docs/vue/common-props-cn)

### Timeline

时间轴。

| 参数 | 说明 | 类型 | 默认值 | 版本 | [全局配置](/components/config-provider-cn/#api) |
| --- | --- | --- | --- | --- | --- |
| classNames | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: TimelineProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| items | 选项配置 | [TimelineItemType\[\]](#timelineitemtype) | - | 4.3.0 | × |
| mode | 通过设置 `mode` 可以改变时间轴和内容的相对位置 | `start` \| `alternate` \| `end` \| `left` \| `right` | `start` |  | × |
| orientation | 设置时间轴的方向 | `vertical` \| `horizontal` | `vertical` | 4.3.0 | × |
| ~~pending~~ | 指定最后一个幽灵节点是否存在或内容，请使用 `item.loading` 代替 | boolean \| string \| slot | false |  | × |
| ~~pendingDot~~ | 当最后一个幽灵节点存在时，指定其时间图点，请使用 `item.icon` 代替 | string \| slot | `<LoadingOutlined />` |  | × |
| reverse | 节点排序 | boolean | false |  | × |
| rootClassName | 根节点 className | string | - | 4.3.0 | × |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: TimelineProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |
| titleSpan | 设置标题占比空间，为到 dot 中心点距离（数字表示 24 栅格占比，字符串表示具体 CSS 长度或百分比） | number \| string | 12 | 4.3.0 | × |
| variant | 设置样式变体 | `filled` \| `outlined` | `outlined` | 4.3.0 | 4.3.0 |

> 语义化结构 [SemanticDOM](#semantic-dom) 支持：`root` \| `item` \| `itemWrapper` \| `itemIcon` \| `itemSection` \| `itemHeader` \| `itemTitle` \| `itemContent` \| `itemRail`。

### TimelineItemType

时间轴的每一个节点。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| ~~children~~ | 设置内容，请使用 `content` 替换 | string \| VNode | - | 4.3.0 |
| class | 节点自定义类名 | string | - | 4.3.0 |
| classNames | 用于自定义当前时间节点各语义化结构的 class | Record<`root` \| `wrapper` \| `icon` \| `section` \| `header` \| `title` \| `content` \| `rail`, string> | - | 4.3.0 |
| color | 指定圆圈颜色 `blue`、`red`、`green`、`gray`，或自定义的色值 | string | `blue` | 4.3.0 |
| content | 设置内容 | string \| VNode | - | 4.3.0 |
| ~~dot~~ | 自定义时间轴点，请使用 `icon` 替换 | string \| VNode | - | 4.3.0 |
| icon | 自定义节点图标 | string \| VNode | - | 4.3.0 |
| key | 唯一标识 | string \| number | - | 4.3.0 |
| ~~label~~ | 设置标签，请使用 `title` 替换 | string \| VNode | - | 4.3.0 |
| loading | 设置加载状态 | boolean | false | 4.3.0 |
| placement | 自定义节点位置 | `start` \| `end` | - | 4.3.0 |
| ~~position~~ | 自定义节点位置，请使用 `placement` 替换 | `start` \| `end` \| `left` \| `right` | - | 4.3.0 |
| style | 节点行内样式 | CSSProperties | - | 4.3.0 |
| styles | 用于自定义当前时间节点各语义化结构的行内 style | Record<`root` \| `wrapper` \| `icon` \| `section` \| `header` \| `title` \| `content` \| `rail`, CSSProperties> | - | 4.3.0 |
| title | 设置标题 | string \| VNode | - | 4.3.0 |

### Timeline.Item

时间轴的每一个节点（推荐使用 `items` 配置项）。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| color | 指定圆圈颜色 `blue`、`red`、`green`、`gray`，或自定义的色值 | string | `blue` |  |
| dot | 自定义时间轴点 | string \| slot | - |  |
| label | 设置标签 | string \| slot | - | 3.0 |
| position | 自定义节点位置 | `left` \| `right` \| `start` \| `end` | - |  |
