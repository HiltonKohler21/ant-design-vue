---
category: Components
type: 通用
title: Button
subtitle: 按钮
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*7va7RKs3YzIAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*3T4cRqxH9-8AAAAAAAAAAAAADrJ8AQ/original
---

按钮用于开始一个即时操作。

## 何时使用

标记了一个（或封装一组）操作命令，响应用户点击行为，触发相应的业务逻辑。

在 Ant Design Vue 中我们提供了五种按钮。

- 🔵 主按钮：用于主行动点，一个操作区域只能有一个主按钮。
- ⚪️ 默认按钮：用于没有主次之分的一组行动点。
- 😶 虚线按钮：常用于添加操作。
- 🔤 文本按钮：用于最次级的行动点。
- 🔗 链接按钮：一般用于链接，即导航至某位置。

以及四种状态属性与上面配合使用。

- ⚠️ 危险：删除/移动/修改权限等危险操作，一般需要二次确认。
- 👻 幽灵：用于背景色比较复杂的地方，常用在首页/产品页等展示场景。
- 🚫 禁用：行动点不可用的时候，一般需要文案解释。
- 🔃 加载中：用于异步操作等待反馈的时候，也可以避免多次提交。

## API

通用属性参考：[通用属性](/docs/vue/common-props-cn)

通过设置 Button 的属性来产生不同的按钮样式，推荐顺序为：`type`（或 `color` + `variant`） -> `shape` -> `size` -> `loading` -> `disabled`。

按钮的属性说明如下：

| 属性 | 说明 | 类型 | 默认值 | 版本 | [全局配置](/components/config-provider-cn/#api) |
| --- | --- | --- | --- | --- | --- |
| autoInsertSpace | 我们默认提供两个汉字之间的空格，可以设置 `autoInsertSpace` 为 `false` 关闭 | boolean | `true` | 4.3.0 | 4.3.0 |
| block | 将按钮宽度调整为其父宽度的选项 | boolean | `false` |  | × |
| classNames | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: ButtonProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| color | 设置按钮的颜色（支持语义色与 13 种预设色） | `default` \| `primary` \| `danger` \| [PresetColors](#presetcolors) | `variant="solid"` 时为 `primary` | 4.3.0 | 4.3.0 |
| danger | 语法糖，设置危险按钮。当设置 `color` 时会以后者为准 | boolean | `false` | 2.2.0 | × |
| disabled | 按钮失效状态 | boolean | `false` |  | × |
| ghost | 幽灵属性，使按钮背景透明 | boolean | `false` |  | × |
| href | 点击跳转的地址，指定此属性 button 的行为和 a 链接一致 | string | - |  | × |
| htmlType | 设置 `button` 原生的 `type` 值，可选值请参考 [HTML 标准](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/button#type) | `button` \| `submit` \| `reset` | `button` |  | × |
| icon | 设置按钮的图标类型 | VueNode \| v-slot | - |  | × |
| iconPlacement | 设置按钮图标组件的位置 | `start` \| `end` | `start` | 4.3.0 | × |
| ~~iconPosition~~ | 设置按钮图标组件的位置，请使用 `iconPlacement` 替代 | `start` \| `end` | `start` | 4.3.0 | × |
| loading | 设置按钮载入状态 | boolean \| `{ delay?: number; icon?: VueNode }` | `false` | `icon`: 4.3.0 | × |
| loadingIcon | （仅支持全局配置）设置按钮的加载图标 | VueNode | `<LoadingOutlined />` | - | 4.3.0 |
| rootClassName | 根节点类名 | string | - | 4.3.0 | × |
| shape | 设置按钮形状 | `default` \| `circle` \| `round` | `default` |  | 4.3.0 |
| size | 设置按钮大小 | `large` \| `middle` \| `small` | `middle` |  | × |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: ButtonProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |
| target | 相当于 a 链接的 target 属性，href 存在时生效 | string | - |  | × |
| type | 语法糖，设置按钮类型。当设置 `variant` 与 `color` 时以后者为准 | `primary` \| `ghost` \| `dashed` \| `link` \| `text` \| `default` | `default` |  | × |
| variant | 设置按钮的形态变体 | `outlined` \| `dashed` \| `solid` \| `filled` \| `text` \| `link` | - | 4.3.0 | 4.3.0 |

> 语义化结构 [SemanticDOM](#semantic-dom) 支持：`root` \| `icon` \| `content`。

### PresetColors

> `type PresetColors = 'blue' | 'purple' | 'cyan' | 'green' | 'magenta' | 'pink' | 'red' | 'orange' | 'yellow' | 'volcano' | 'geekblue' | 'lime' | 'gold';`

### 事件

| 事件名称 | 说明             | 回调参数                    | 版本 |
| -------- | ---------------- | --------------------------- | ---- |
| click    | 点击按钮时的回调 | (event: MouseEvent) => void |      |

支持原生 button 的其他所有属性。

### 方法

#### Button

| 名称    | 描述     | 版本 |
| ------- | -------- | ---- |
| blur()  | 移除焦点 |      |
| focus() | 获取焦点 |      |

## FAQ

### 类型和颜色与变体如何选择？

类型本质上是颜色与变体的语法糖，内部为其提供了一组颜色与变体的映射关系。如果两者同时存在，优先使用颜色与变体。

```vue
<template>
  <a-button type="primary">click</a-button>
</template>
```

等同于

```vue
<template>
  <a-button color="primary" variant="solid">click</a-button>
</template>
```

### 如何关闭点击波纹效果？

如果你不需要这个特性，可以设置 [ConfigProvider](/components/config-provider-cn/#api) 的 `wave` 的 `disabled` 为 `true`。

```vue
<template>
  <a-config-provider :wave="{ disabled: true }">
    <a-button>click</a-button>
  </a-config-provider>
</template>
```

### 如何移除 2 个汉字之间的空格

根据 Ant Design 设计规范要求，我们会在按钮内（文本按钮和链接按钮除外）只有两个汉字时自动添加空格，如果你不需要这个特性，可以直接设置按钮的 `:auto-insert-space="false"`，或通过 [ConfigProvider](/components/config-provider-cn/#api) 设置 `:button="{ autoInsertSpace: false }"`。

<img src="https://gw.alipayobjects.com/zos/antfincdn/MY%26THAPZrW/38f06cb9-293a-4b42-b183-9f443e79ffea.png" style="box-shadow: none; margin: 0; width: 100px" alt="移除两个汉字之间的空格" />
