---
category: Components
type: Data Display
title: Timeline
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*FkTySqNt3sYAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*yIl9S4hAIBcAAAAAAAAAAAAADrJ8AQ/original
---

Vertical display timeline.

## When To Use

- When a series of information needs to be ordered by time (ascending or descending).
- When you need a timeline to make a visual connection.

## API

Common props ref: [Common props](/docs/vue/common-props)

### Timeline

Timeline

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider/#api) |
| --- | --- | --- | --- | --- | --- |
| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: TimelineProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| items | Each node of timeline | [TimelineItemType\[\]](#timelineitemtype) | - | 4.3.0 | × |
| mode | By sending `alternate` the timeline will distribute the nodes to the left and right | `start` \| `alternate` \| `end` \| `left` \| `right` | `start` |  | × |
| orientation | Set the direction of the timeline | `vertical` \| `horizontal` | `vertical` | 4.3.0 | × |
| ~~pending~~ | Set the last ghost node's existence or its content. Use `item.loading` instead | boolean \| string \| slot | `false` |  | × |
| ~~pendingDot~~ | Set the dot of the last ghost node when pending is true. Use `item.icon` instead | string \| slot | `<LoadingOutlined />` |  | × |
| reverse | Whether reverse nodes or not | boolean | false |  | × |
| rootClassName | The class name of the root element | string | - | 4.3.0 | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: TimelineProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |
| titleSpan | Set the title span space. It is the distance to the center of the dot (out of 24 columns as number, or CSS length/percentage as string) | number \| string | 12 | 4.3.0 | × |
| variant | Config style variant | `filled` \| `outlined` | `outlined` | 4.3.0 | 4.3.0 |

> [SemanticDOM](#semantic-dom) slots: `root` \| `item` \| `itemWrapper` \| `itemIcon` \| `itemSection` \| `itemHeader` \| `itemTitle` \| `itemContent` \| `itemRail`.

### TimelineItemType

Node of timeline.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| ~~children~~ | Set the content. Please use `content` instead | string \| VNode | - | 4.3.0 |
| class | Additional css class | string | - | 4.3.0 |
| classNames | Customize class for each semantic structure of this item | Record<`root` \| `wrapper` \| `icon` \| `section` \| `header` \| `title` \| `content` \| `rail`, string> | - | 4.3.0 |
| color | Set the circle's color to `blue`, `red`, `green`, `gray` or other custom colors | string | `blue` | 4.3.0 |
| content | Set the content | string \| VNode | - | 4.3.0 |
| ~~dot~~ | Customize timeline dot. Please use `icon` instead | string \| VNode | - | 4.3.0 |
| icon | Customize node icon | string \| VNode | - | 4.3.0 |
| key | Unique key of the item | string \| number | - | 4.3.0 |
| ~~label~~ | Set the label. Please use `title` instead | string \| VNode | - | 4.3.0 |
| loading | Set loading state | boolean | false | 4.3.0 |
| placement | Customize node placement | `start` \| `end` | - | 4.3.0 |
| ~~position~~ | Customize node position. Please use `placement` instead | `start` \| `end` \| `left` \| `right` | - | 4.3.0 |
| style | Inline style of the item | CSSProperties | - | 4.3.0 |
| styles | Customize inline style for each semantic structure of this item | Record<`root` \| `wrapper` \| `icon` \| `section` \| `header` \| `title` \| `content` \| `rail`, CSSProperties> | - | 4.3.0 |
| title | Set the title | string \| VNode | - | 4.3.0 |

### Timeline.Item

Node of timeline (prefer `items` prop).

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| color | Set the circle's color to `blue`, `red`, `green`, `gray` or other custom colors | string | `blue` |  |
| dot | Customize timeline dot | string \| slot | - |  |
| label | Set the label | string \| slot | - | 3.0 |
| position | Customize node position | `left` \| `right` \| `start` \| `end` | - |  |
