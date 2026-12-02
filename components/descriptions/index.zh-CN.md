---
category: Components
type: 数据展示
title: Descriptions
cols: 1
subtitle: 描述列表
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*fHdlTpif6XQAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*d27AQJrowGAAAAAAAAAAAAAADrJ8AQ/original
---

成组展示多个只读字段。

## 何时使用

常见于详情页的信息展示。

## API

通用属性参考：[通用属性](/docs/vue/common-props-cn)

### Descriptions props

| 参数 | 说明 | 类型 | 默认值 | 版本 | [全局配置](/components/config-provider-cn/#api) |
| --- | --- | --- | --- | --- | --- |
| bordered | 是否展示边框 | boolean | false |  | × |
| classNames | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: DescriptionsProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| colon | 配置 `Descriptions.Item` 的 `colon` 的默认值 | boolean | true |  | × |
| column | 一行的 `DescriptionItems` 数量，可以写成像素值或支持响应式的对象写法 `{ xs: 8, sm: 16, md: 24}` | number \| object | 3 |  | × |
| ~~contentStyle~~ | 自定义内容样式（已废弃，请使用 `styles.content`） | CSSProperties | - | 2.2.0 | × |
| extra | 描述列表的操作区域，显示在右上方 | string \| VNode \| slot | - | 2.0.0 | × |
| items | 描述列表项内容配置 | [DescriptionsItemType\[\]](#descriptionsitemtype) | - | 4.3.0 | × |
| ~~labelStyle~~ | 自定义标签样式（已废弃，请使用 `styles.label`） | CSSProperties | - | 2.2.0 | × |
| layout | 描述布局 | `horizontal` \| `vertical` | `horizontal` |  | × |
| rootClassName | 根节点类名 | string | - | 4.3.0 | × |
| size | 设置列表的大小。可以设置为 `large`、`medium`、`middle`、`small` 或 `default` | `large` \| `medium` \| `default` \| `middle` \| `small` | `default` | `large`/`medium`: 4.3.0 | × |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: DescriptionsProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |
| title | 描述列表的标题，显示在最顶部 | string \| VNode \| slot | - |  | × |

> 语义化结构 [SemanticDOM](#semantic-dom) 支持：`root` \| `header` \| `title` \| `extra` \| `label` \| `content`。

### DescriptionsItemType

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| children | 描述列表项的内容 | string \| VNode | - | 4.3.0 |
| class | 列表项单元格自定义类名 | string | - | 4.3.0 |
| classNames | 自定义内容/标签语义化结构的 class（`label` / `content`） | Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 |
| ~~contentStyle~~ | 自定义内容样式（已废弃，请使用 `styles.content`） | CSSProperties | - | 4.3.0 |
| key | 列表项唯一标识 | string \| number | - | 4.3.0 |
| label | 内容的描述 | string \| VNode | - | 4.3.0 |
| ~~labelStyle~~ | 自定义标签样式（已废弃，请使用 `styles.label`） | CSSProperties | - | 4.3.0 |
| span | 包含列的数量，支持 `'filled'` 或响应式对象 `{ xs, sm, md, lg, xl, xxl }` | number \| `'filled'` \| `{ xs?: number; sm?: number; md?: number; lg?: number; xl?: number; xxl?: number }` | 1 | 4.3.0 |
| style | 列表项单元格行内样式 | CSSProperties | - | 4.3.0 |
| styles | 自定义内容/标签语义化结构的行内 style（`label` / `content`） | Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 |

### Item props

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classNames | 自定义内容/标签语义化结构的 class（`label` / `content`） | Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 |
| ~~contentStyle~~ | 自定义内容样式（已废弃，请使用 `styles.content`） | CSSProperties | - | 2.2.0 |
| label | 内容的描述 | string \| VNode \| slot | - |  |
| ~~labelStyle~~ | 自定义标签样式（已废弃，请使用 `styles.label`） | CSSProperties | - | 2.2.0 |
| span | 包含列的数量 | number \| `'filled'` \| object | 1 |  |
| styles | 自定义内容/标签语义化结构的行内 style（`label` / `content`） | Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 |

> span 是 Descriptions.Item 的数量。 span={2} 会占用两个 DescriptionsItem 的宽度。
