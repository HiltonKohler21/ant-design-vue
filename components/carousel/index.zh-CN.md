---
category: Components
type: 数据展示
title: Carousel
cols: 2
subtitle: 走马灯
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*bPMSSqbaTMkAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*a-58QpYnqOsAAAAAAAAAAAAADrJ8AQ/original
---

旋转木马，一组轮播的区域。

## 何时使用

- 当有一组平级的内容。
- 当内容空间不足时，可以用走马灯的形式进行收纳，进行轮播展现。
- 常用于一组图片或卡片轮播。

## API

通用属性参考：[通用属性](/docs/vue/common-props-cn)

| 参数 | 说明 | 类型 | 默认值 | 版本 | [全局配置](/components/config-provider-cn/#api) |
| --- | --- | --- | --- | --- | --- |
| adaptiveHeight | 启用自适应高度 | boolean | false |  | × |
| arrows | 是否显示切换箭头 | boolean | false | 4.3.0 | × |
| autoplay | 是否自动切换，支持对象配置 `dotDuration` 展示指示点进度条 | `boolean \| { dotDuration?: boolean }` | false | 4.3.0 | × |
| autoplaySpeed | 自动切换间隔时间（毫秒） | number | 3000 |  | × |
| dotPlacement | 面板指示点位置，可选 `top` `bottom` `start` `end`（RTL 自适应），优先级高于 `dotPosition` | `top` \| `bottom` \| `start` \| `end` | `bottom` | 4.3.0 | × |
| ~~dotPosition~~ | 面板指示点位置（已废弃，请使用 `dotPlacement`），可选 `top` `bottom` `left` `right` `start` `end` | string | `bottom` | 1.5.0 | × |
| dots | 是否显示面板指示点，或传入 `{ className?: string }` 自定义类名 | `boolean \| { className?: string }` | true |  | × |
| dotsClass | 面板指示点类名 | string | `slick-dots` |  | × |
| draggable | 是否启用拖拽切换 | boolean | false |  | × |
| easing | 动画效果 | string | `linear` |  | × |
| effect | 动画效果函数 | `scrollx` \| `fade` | `scrollx` |  | × |
| fade | 使用渐变切换 | boolean | false |  | × |
| infinite | 是否无限循环播放 | boolean | true |  | × |
| rootClassName | 根节点类名 | string | - | 4.3.0 | × |
| speed | 切换动画时长（毫秒） | number | 500 |  | × |
| waitForAnimate | 是否等待过渡动画完成再切换 | boolean | false | 4.3.0 | × |
| afterChange | 切换面板的回调 | function(current) | - |  | × |
| beforeChange | 切换面板的回调 | function(from, to) | - |  | × |

## 方法

| 名称                           | 描述                                              | 版本 |
| ------------------------------ | ------------------------------------------------- | ---- |
| goTo(slideNumber, dontAnimate) | 切换到指定面板, dontAnimate = true 时，不使用动画 |      |
| next()                         | 切换到下一面板                                    |      |
| prev()                         | 切换到上一面板                                    |      |

更多属性可参考源码：[carousel props](https://github.com/HiltonKohler21/ant-design-vue/blob/main/components/carousel/index.tsx)
