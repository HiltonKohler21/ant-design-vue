---
category: Components
type: 反馈
title: Result
cols: 1
subtitle: 结果
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*-e2IRroDJyEAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*-0kxQrbHx2kAAAAAAAAAAAAADrJ8AQ/original
---

用于反馈一系列操作任务的处理结果。

## 何时使用

当有重要操作需告知用户处理结果，且反馈内容较为复杂时使用。

## API

通用属性参考：[通用属性](/docs/vue/common-props-cn)

| 参数 | 说明 | 类型 | 默认值 | 版本 | [全局配置](/components/config-provider-cn/#api) |
| --- | --- | --- | --- | --- | --- |
| classNames | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: ResultProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| extra | 操作区 | slot | - |  | × |
| icon | 自定义 icon | slot | - |  | × |
| rootClassName | 根节点类名 | string | - | 4.3.0 | × |
| status | 结果的状态,决定图标和颜色 | `success` \| `error` \| `info` \| `warning` \| `404` \| `403` \| `500` | `'info'` |  | × |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: ResultProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |
| subTitle | subTitle 文字 | string \| VNode \| slot | - |  | × |
| title | title 文字 | string \| VNode \| slot | - |  | × |

> 语义化结构 [SemanticDOM](#semantic-dom) 支持：`root` \| `icon` \| `title` \| `subTitle` \| `extra` \| `body`。
