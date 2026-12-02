---
category: Components
type: Data Entry
title: Rate
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*oyOcTrB12_YAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*M7_ER7GJr6wAAAAAAAAAAAAADrJ8AQ/original
---

Rate component.

## When To Use

- Show evaluation.
- A quick rating operation on something.

## API

Common props ref: [Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider/#api) |
| --- | --- | --- | --- | --- | --- |
| allowClear | whether to allow clear when click again | boolean | true |  | × |
| allowHalf | whether to allow semi selection | boolean | false |  | × |
| autofocus | get focus when component mounted | boolean | false |  | × |
| character | custom character of rate | string \| slot \| ((props: { index?: number; value?: number; count?: number; disabled?: boolean }) => VueNode) | `<StarOutlined />` |  | × |
| count | star count | number | 5 |  | × |
| disabled | read only, unable to interact | boolean | false |  | × |
| rootClassName | Root class name | string | - | 4.3.0 | × |
| size | Size of Rate | `'small'` \| `'middle'` \| `'medium'` \| `'large'` | `'middle'` | 4.3.0 | × |
| tooltips | Customize tooltip by each character | string[] | - |  | × |
| value(v-model) | current value | number | - |  | × |

### events

| Events Name | Description                        | Arguments               |
| ----------- | ---------------------------------- | ----------------------- |
| blur        | callback when component lose focus | Function()              |
| change      | callback when select value         | Function(value: number) |
| focus       | callback when component get focus  | Function()              |
| hoverChange | callback when hover item           | Function(value: number) |
| keydown     | callback when keydown on component | Function(event)         |

## Methods

| Name    | Description  |
| ------- | ------------ |
| blur()  | remove focus |
| focus() | get focus    |
