---
category: Components
type: Layout
title: Splitter
cols: 1
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*f0SISaETY0wAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*y92yRYhObU8AAAAAAAAAAAAADrJ8AQ/original
---

A panel layout that freely splits the specified area.

## When To Use

- When you need to split an area into multiple resizable panels.

## API

Common props ref: [Common props](/docs/vue/common-props)

### Splitter

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider/#api) |
| --- | --- | --- | --- | --- | --- |
| classNames | Customize class for each semantic structure inside the component. Supports object or function | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: SplitterProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| collapsible | `motion` to enable collapse animation, `icon` to customize collapse icons | `{ motion?: boolean; icon?: { start?: VueNode; end?: VueNode } }` | - | 4.3.0 | × |
| ~~collapsibleIcon~~ | (Deprecated, use `collapsible.icon`) Customize collapsible icons | `{ start?: VueNode; end?: VueNode }` | - | 4.3.0 | × |
| destroyOnHidden | Destroy panel content when collapsed (size is 0). Applies to all panels, can be overridden per panel | boolean | false | 4.3.0 | 4.3.2 |
| draggerClassName | Customize dragger class name | `string \| { default?: string; active?: string }` | - | 4.3.0 | × |
| draggerIcon | Customize dragger icon, pass `null` to hide default icon | `VueNode` | - | 4.3.0 | × |
| draggerStyle | Customize dragger style | `CSSProperties \| { default?: CSSProperties; active?: CSSProperties }` | - | 4.3.0 | × |
| ~~layout~~ | The layout direction (deprecated, please use `orientation`) | `horizontal` \| `vertical` | `horizontal` | 4.3.0 | × |
| lazy | Update panel sizes during dragging, set `true` to only update after drag ends | boolean | false | 4.3.0 | × |
| orientation | The layout direction, takes precedence over `vertical` and `layout` | `horizontal` \| `vertical` | `horizontal` | 4.3.0 | × |
| rootClassName | The class name of the root element | string | - | 4.3.0 | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: SplitterProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |
| vertical | Vertical layout; when set together with `orientation`, `orientation` takes priority | boolean | false | 4.3.0 | × |
| onCollapse | Callback when a panel collapses | (collapsed: boolean[], sizes: number[]) => void | - | 4.3.0 | × |
| onDraggerDoubleClick | Callback when double-clicking a dragger (also emits `draggerDoubleClick`) | (index: number) => void | - | 4.3.0 | × |
| onResize | Callback when panel size changes | (sizes: number[]) => void | - | 4.3.0 | × |
| onResizeEnd | Callback when drag ends | (sizes: number[]) => void | - | 4.3.0 | × |
| onResizeStart | Callback when drag starts | (sizes: number[]) => void | - | 4.3.0 | × |

### Splitter.Panel

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| defaultSize | Initial panel size, number (px) or percentage string | number \| string | - | 4.3.0 |
| min | Minimum threshold, number (px) or percentage string | number \| string | - | 4.3.0 |
| max | Maximum threshold, number (px) or percentage string | number \| string | - | 4.3.0 |
| size | Controlled panel size, number (px) or percentage string | number \| string | - | 4.3.0 |
| collapsible | Whether collapsible, or control start/end separately | boolean \| { start?, end?, showCollapsibleIcon? } | - | 4.3.0 |
| destroyOnHidden | Destroy child elements when collapsed and hidden | boolean | false | 4.3.0 |
| resizable | Whether resizable | boolean | true | 4.3.0 |
