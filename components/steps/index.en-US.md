---
category: Components
type: Navigation
cols: 1
title: Steps
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*677sTqCpE3wAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*cFsBQLA0b7UAAAAAAAAAAAAADrJ8AQ/original
---

`Steps` is a navigation bar that guides users through the steps of a task.

## When To Use

When a given task is complicated or has a certain sequence in the series of subtasks, we can decompose it into several steps to make things easier.

## API

Common props ref: [Common props](/docs/vue/common-props)

### Steps

The whole of the step bar.

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider/#api) |
| --- | --- | --- | --- | --- | --- |
| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: StepsProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| current (v-model) | To set the current step, counting from 0. You can overwrite this state by using `status` of `Step`, support v-model after 1.5.0 | number | 0 |  | × |
| ~~direction~~ | To specify the direction of the step bar (deprecated, please use `orientation`), `horizontal` and `vertical` are supported | `horizontal` \| `vertical` | `horizontal` |  | × |
| ellipsis | Whether to apply text ellipsis to step title, subtitle, and content | boolean | false | 4.3.0 | × |
| iconRender | Custom render icon, please use `items.icon` first | `(oriNode, info: { index, active, item }) => VueNode` | - | 4.3.0 | × |
| initial | Set the initial step, counting from 0 | number | 0 |  | × |
| items | StepItem content | [StepItem](#stepitem)\[] | \[] | 4.0 | × |
| ~~labelPlacement~~ | Place title and content with `horizontal` or `vertical` direction (deprecated, please use `titlePlacement`) | `horizontal` \| `vertical` | `horizontal` |  | × |
| maxCount | Maximum number of step items to display (`>= 3`). Hidden ranges are collapsed into disabled ellipsis steps | number | - | 4.3.0 | × |
| offset | Offset cells, only works when `type` is `inline` | number | 0 | 4.3.0 | × |
| orientation | Direction of the step bar, takes precedence over `direction` | `horizontal` \| `vertical` | `horizontal` | 4.3.0 | × |
| percent | Progress circle percentage of current step in `process` status (only works on basic Steps) | number | - | 3.0 | × |
| ~~progressDot~~ | Steps with progress dot style, please use `type="dot"` instead. Customize via scoped slot. `titlePlacement` will be `vertical` | boolean \| v-slot:progressDot="{index, status, title, description, prefixCls, iconDot}" | false |  | × |
| responsive | Change to vertical orientation when screen width smaller than `532px` | boolean | true | 3.0 | × |
| rootClassName | The class name of the root element | string | - | 4.3.0 | × |
| size | To specify the size of the step bar, `medium` (`default`) and `small` are currently supported | `default` \| `medium` \| `small` | `medium` | `medium`: 4.3.0 | × |
| status | To specify the status of current step, can be set to one of the following values: `wait` `process` `finish` `error` | `wait` \| `process` \| `finish` \| `error` | `process` |  | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: StepsProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |
| titlePlacement | Label placement, takes precedence over `labelPlacement` | `horizontal` \| `vertical` | `horizontal` | 4.3.0 | × |
| type | Type of steps, can be set to one of the following values: `default`, `dot`, `inline`, `navigation`, `panel` | `default` \| `dot` \| `inline` \| `navigation` \| `panel` | `default` | 1.5.0 (`dot` / `panel`: 4.3.0) | × |
| variant | Visual variant of steps | `filled` \| `outlined` | `filled` | 4.3.0 | 4.3.0 |

> [SemanticDOM](#semantic-dom) slots: `root` \| `item` \| `itemWrapper` \| `itemIcon` \| `itemHeader` \| `itemTitle` \| `itemSubtitle` \| `itemSection` \| `itemContent` \| `itemRail` (legacy aliases `icon` / `title` / `description`).

### `type="inline"` (4.0+)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| current | To set the current step, counting from 0. You can overwrite this state by using `status` of `Step` | number | 0 |  |
| initial | Set the initial step, counting from 0 | number | 0 |  |
| offset | Offset cells for alignment | number | 0 | 4.3.0 |
| status | To specify the status of current step, can be set to one of the following values: `wait` `process` `finish` `error` | `wait` \| `process` \| `finish` \| `error` | `process` |  |
| items | StepItem content. Not supported: `icon` | [StepItem](#stepitem)\[] | \[] |  |

#### Steps Events

| Events Name | Description                  | Arguments         | Version |
| ----------- | ---------------------------- | ----------------- | ------- |
| change      | Trigger when Step is changed | (current) => void | 1.5.0   |

### StepItem

A single step in the step bar (compatible with `<a-step>` / `Steps.Step`).

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| className | Custom class name for the step item | string | - | 4.3.0 |
| classNames | Customize semantic structure classes for this step item | Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 |
| content | Description of the step (takes precedence over `description`), optional | VueNode \| slot | - | 4.3.0 |
| ~~description~~ | Description of the step (deprecated, please use `content`), optional | VueNode \| slot | - |  |
| disabled | Disable click | boolean | false | 1.5.0 |
| icon | Icon of the step, optional | VueNode \| slot | - |  |
| status | To specify the status. It will be automatically set by `current` of `Steps` if not configured. Optional values are: `wait` `process` `finish` `error` | `wait` \| `process` \| `finish` \| `error` | `wait` |  |
| style | Custom inline style for the step item | CSSProperties | - | 4.3.0 |
| styles | Customize semantic structure styles for this step item | Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 |
| subTitle | Subtitle of the step | VueNode \| slot | - | 1.5.0 |
| title | Title of the step | VueNode \| slot | - |  |
