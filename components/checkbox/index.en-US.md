---
category: Components
type: Data Entry
title: Checkbox
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*DzgiRbW3khIAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*G3MjTYXL6AIAAAAAAAAAAAAADrJ8AQ/original
---

Checkbox component.

## When To Use

- Used for selecting multiple values from several options.
- If you use only one checkbox, it is the same as using Switch to toggle between two states. The difference is that Switch will trigger the state change directly, but Checkbox just marks the state as changed and this needs to be submitted.

## API

Common props ref: [Common props](/docs/vue/common-props)

### Props

#### Checkbox

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider/#api) |
| --- | --- | --- | --- | --- | --- |
| autofocus | Get focus when component mounted | boolean | false |  | × |
| checked(v-model) | Specifies whether the checkbox is selected. | boolean | false |  | × |
| classNames | Customize class for each semantic structure inside the component. Supports object or function | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: CheckboxProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| defaultChecked | Specifies the initial state: whether or not the checkbox is selected | boolean | false |  | × |
| disabled | Disable checkbox | boolean | false |  | × |
| indeterminate | Indeterminate checked state of checkbox | boolean | false |  | × |
| rootClassName | Class name of the root element | string | - | 4.3.0 | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: CheckboxProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |
| value | Value of checkbox in CheckboxGroup | boolean \| string \| number | - |  | × |

> [SemanticDOM](#semantic-dom) slots: `root` \| `icon` \| `label`.

#### events

| Events Name | Description | Arguments | Version |
| --- | --- | --- | --- |
| change | The callback function that is triggered when the state changes. | Function(e: Event) |  |

#### Checkbox Group

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider/#api) |
| --- | --- | --- | --- | --- | --- |
| classNames | Customize class for each semantic structure inside the component. Supports object or function | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: CheckboxGroupProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | × |
| defaultValue | Default selected value | (boolean \| string \| number)\[] | \[] |  | × |
| disabled | Disable all checkboxes | boolean | false |  | × |
| name | The `name` property of all `input[type="checkbox"]` children | string | - | 1.5.0 | × |
| options | Specifies options, you can customize `label` with slot = "label" slot-scope="option" | string\[] \| Array&lt;{ label: string, value: string, disabled?: boolean, indeterminate?: boolean, className?: string, style?: CSSProperties, title?: string, onChange?: function }> | \[] |  | × |
| rootClassName | Class name of the root element | string | - | 4.3.0 | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: CheckboxGroupProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | × |
| value(v-model) | Used for setting the currently selected value. | (boolean \| string \| number)\[] | \[] |  | × |

> [SemanticDOM](#semantic-dom) slots: `root` \| `item` \| `itemIcon` \| `itemLabel`.

#### events

| Events Name | Description | Arguments | Version |
| --- | --- | --- | --- |
| change | The callback function that is triggered when the state changes. | Function(checkedValue) |  |

### Methods

#### Checkbox

| Name    | Description  | Version |
| ------- | ------------ | ------- |
| blur()  | remove focus |         |
| focus() | get focus    |         |
