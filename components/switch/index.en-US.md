---
category: Components
type: Data Entry
title: Switch
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*rtArRpBNDZcAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*al07RK8SGf4AAAAAAAAAAAAADrJ8AQ/original
---

Switching Selector.

## When To Use

- If you need to represent the switching between two states or on-off state.
- The difference between `Switch` and `Checkbox` is that `Switch` will trigger a state change directly when you toggle it, while `Checkbox` is generally used for state marking, which should work in conjunction with submit operation.

## API

Common props ref: [Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider/#api) |
| --- | --- | --- | --- | --- | --- |
| autofocus | get focus when component mounted | boolean | false |  | × |
| checked(v-model) | determine whether the `Switch` is checked | checkedValue \| unCheckedValue | false |  | × |
| checkedChildren | content to be shown when the state is checked | string\|slot |  |  | × |
| checkedValue | value for checked state | boolean \| string \| number | true | 2.2.1 | × |
| classNames | Customize class for each semantic structure inside the component. Supports object or function | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: SwitchProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| defaultValue | Default checked value (uncontrolled) | boolean \| string \| number | - | 4.3.0 | × |
| disabled | Disable switch | boolean | false |  | × |
| loading | loading state of switch | boolean | false |  | × |
| rootClassName | The class name of the root element | string | - | 4.3.0 | × |
| size | the size of the `Switch`, options: `default` `medium` `small` | `'default'` \| `'medium'` \| `'small'` | `'default'` |  | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: SwitchProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |
| unCheckedChildren | content to be shown when the state is unchecked | string \| slot |  |  | × |
| unCheckedValue | value for unchecked state | boolean \| string \| number | false | 2.2.1 | × |

### Events

| Events Name | Description | Arguments |
| --- | --- | --- |
| change | trigger when the checked state is changing | Function(checked: boolean \| string \| number, event: Event) |
| click | trigger when clicked | Function(checked: boolean \| string \| number, event: Event) |

## Methods

| Name    | Description  |
| ------- | ------------ |
| blur()  | remove focus |
| focus() | get focus    |
