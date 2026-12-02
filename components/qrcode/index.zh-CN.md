---
category: Components
subtitle: 二维码
type: 数据展示
title: QRCode
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*cJopQrf0ncwAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*M4PBTZ_n9OgAAAAAAAAAAAAADrJ8AQ/original
---

## 何时使用

当需要将链接转换成为二维码时使用。

## API

通用属性参考：[通用属性](/docs/vue/common-props-cn)

| 参数 | 说明 | 类型 | 默认值 | 版本 | [全局配置](/components/config-provider-cn/#api) |
| --- | --- | --- | --- | --- | --- |
| value | 扫描后的文本 | `string \| string[]` | - | `string[]`: 4.3.0 | × |
| type | 渲染类型 | `'canvas'` \| `'svg'` | `canvas` |  | × |
| icon | 二维码中图片的地址（目前只支持图片地址） | string | - |  | × |
| size | 二维码大小 | number | 160 |  | × |
| iconSize | 二维码中图片的大小 | `number \| { width: number; height: number }` | 40 | object: 4.3.0 | × |
| color | 二维码颜色 | string | `#000` |  | × |
| classNames | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: QRCodeProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| bgColor | 二维码背景颜色 | string | `transparent` |  | × |
| marginSize | 留白（安静区）大小（单位为模块数），`0` 表示无留白 | number | `0` | 4.3.0 | × |
| bordered | 是否有边框 | boolean | `true` |  | × |
| errorLevel | 二维码纠错等级 | `'L'` \| `'M'` \| `'Q'` \| `'H'` | `'M'` |  | × |
| boostLevel | 如果启用，自动提升纠错等级，结果的纠错级别可能会高于指定的纠错级别 | boolean | `true` | 4.3.0 | × |
| rootClassName | 根节点类名 | string | - | 4.3.0 | × |
| status | 二维码状态 | `active` \| `expired` \| `loading` \| `scanned` | `active` | scanned: 4.0.9 | × |
| statusRender | 自定义状态渲染器，支持函数 prop 或 `#statusRender` 插槽 | `(info: { status: 'expired' \| 'loading' \| 'scanned'; locale: Locale['QRCode']; onRefresh?: (e?: MouseEvent) => void }) => VueNode` \| slot | - | 4.3.0 | × |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: QRCodeProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |

> 语义化结构 [SemanticDOM](#semantic-dom) 支持：`root` \| `cover`。

### 事件

| 事件名称 | 说明                 | 回调参数     | 版本 |
| -------- | -------------------- | ------------ | ---- |
| refresh  | 点击"点击刷新"的回调 | `() => void` | -    |

## FAQ

### 关于二维码纠错等级

纠错等级也叫纠错率，就是指二维码可以被遮挡后还能正常扫描，而这个能被遮挡的最大面积就是纠错率。

通常情况下二维码分为 4 个纠错级别：`L级` 可纠正约 `7%` 错误、`M级` 可纠正约 `15%` 错误、`Q级` 可纠正约 `25%` 错误、`H级` 可纠正约`30%` 错误。并不是所有位置都可以缺损，像最明显的三个角上的方框，直接影响初始定位。中间零散的部分是内容编码，可以容忍缺损。当二维码的内容编码携带信息比较少的时候，也就是链接比较短的时候，设置不同的纠错等级，生成的图片不会发生变化。

> 有关更多信息，可参阅相关资料：[https://www.qrcode.com/zh/about/error_correction](https://www.qrcode.com/zh/about/error_correction.html)
