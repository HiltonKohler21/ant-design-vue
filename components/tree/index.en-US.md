---
category: Components
type: Data Display
title: Tree
cover: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*zYIWT52S4UMAAAAAAAAAAAAADrJ8AQ/original
coverDark: https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*_9MMRpWoOcYAAAAAAAAAAAAADrJ8AQ/original
---

A hierarchical list structure component.

## When To Use

Almost anything can be represented in a tree structure. Examples include directories, organization hierarchies, biological classifications, countries, etc. The `Tree` component is a way of representing the hierarchical relationship between these things. You can also expand, collapse, and select a treeNode within a `Tree`.

## API

Common props ref: [Common props](/docs/vue/common-props)

### Tree props

| Property | Description | Type | Default | Version | [Global Config](/components/config-provider/#api) |
| --- | --- | --- | --- | --- | --- |
| allowDrop | Whether to allow dropping on the node | ({ dropNode, dropPosition }) => boolean | - |  | × |
| autoExpandParent | Whether to automatically expand a parent treeNode | boolean | false |  | × |
| blockNode | Whether treeNode fill remaining horizontal space | boolean | false |  | × |
| checkable | Adds a `Checkbox` before the treeNodes | boolean | false |  | × |
| checkedKeys(v-model) | (Controlled) Specifies the keys of the checked treeNodes (PS: When this specifies the key of a treeNode which is also a parent treeNode, all the children treeNodes of will be checked; and vice versa, when it specifies the key of a treeNode which is a child treeNode, its parent treeNode will also be checked. When `checkable` and `checkStrictly` is true, its object has `checked` and `halfChecked` property. Regardless of whether the child or parent treeNode is checked, they won't impact each other. | string\[] \| number\[] \| {checked: string\[] \| number\[], halfChecked: string\[] \| number\[]} | \[] |  | × |
| checkStrictly | Check treeNode precisely; parent treeNode and children treeNodes are not associated | boolean | false |  | × |
| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props: TreeProps }) => Record<[SemanticDOM](#semantic-dom), string> | - | 4.3.0 | 4.3.0 |
| defaultCheckedKeys | Specifies the keys of the default checked treeNodes | string\[] \| number\[] | \[] |  | × |
| defaultExpandAll | Whether to expand all treeNodes by default | boolean | false |  | × |
| defaultExpandedKeys | Specify the keys of the default expanded treeNodes | string\[] \| number\[] | \[] |  | × |
| defaultExpandParent | If auto expand parent treeNodes when init | boolean | true |  | × |
| defaultSelectedKeys | Specifies the keys of the default selected treeNodes | string\[] \| number\[] | \[] |  | × |
| disabled | whether disabled the tree | boolean | false |  | × |
| draggable | Specifies whether this Tree is draggable (IE > 8) | boolean \| ((node: DataNode) => boolean) \| { icon?: VueNode \| false, nodeDraggable?: (node: DataNode) => boolean } | false |  | × |
| expandedKeys(v-model) | (Controlled) Specifies the keys of the expanded treeNodes | string\[] \| number\[] | \[] |  | × |
| fieldNames | Replace the title,key and children fields in treeNode with the corresponding fields in treeData | object | { children:'children', title:'title', key:'key' } | 3.0.0 | × |
| filterTreeNode | Defines a function to filter (highlight) treeNodes. When the function returns `true`, the corresponding treeNode will be highlighted | function(node) | - |  | × |
| height | A positive value sets the maximum height of the Tree's vertical scroll area with either `virtual` setting. The Tree grows with its content when `height` is omitted or `0` | number | - |  | × |
| loadData | Load data asynchronously | function(node) | - |  | × |
| loadedKeys | (Controlled) Set loaded tree nodes. Need work with `loadData` | string\[] \| number\[] | \[] |  | × |
| multiple | Allows selecting multiple treeNodes | boolean | false |  | × |
| rootClassName | The class name of the root element | string | - | 4.3.0 | × |
| ~~rootStyle~~ | Style on the root element, please use `styles.root` instead | CSSProperties | - | 4.3.0 | × |
| selectable | whether can be selected | boolean | true |  | × |
| selectedKeys(v-model) | (Controlled) Specifies the keys of the selected treeNodes | string\[] \| number\[] | - |  | × |
| showIcon | Shows the icon before a TreeNode's title. There is no default style; you must set a custom style for it if set to `true` | boolean | false |  | × |
| showLine | Shows a connecting line | boolean \| {showLeafIcon: boolean}(3.0+) | false |  | × |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props: TreeProps }) => Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | 4.3.0 | 4.3.0 |
| switcherIcon | customize collapse/expand icon of tree node | v-slot:switcherIcon="{active, checked, expanded, loading, selected, halfChecked, title, key, children, dataRef, data, defaultIcon, switcherCls}" | - |  | × |
| switcherLoadingIcon | Customize loading icon of tree node | VNode \| v-slot:switcherLoadingIcon | - | 4.3.0 | × |
| title | custom title | slot |  | 2.0.0 | × |
| titleRender | Customize tree node title render | (nodeData: DataNode) => VueNode | - | 4.3.0 | × |
| treeData | treeNode of tree, please use `treeNodes` before v1.1.4 | [TreeNode\[\]](#treenode) | - |  | × |
| virtual | Whether to virtualize node rendering when `height` is positive | boolean | true | 3.0 | 3.0 |

> [SemanticDOM](#semantic-dom) slots: `root` \| `item` \| `itemIcon` \| `itemTitle` \| `itemSwitcher`.

### Events

| Events Name | Description | Arguments |
| --- | --- | --- |
| check | Callback function for when the onCheck event occurs | function(checkedKeys, e:{checked: bool, checkedNodes, node, event}) |
| dragend | Callback function for when the onDragEnd event occurs | function({event, node}) |
| dragenter | Callback function for when the onDragEnter event occurs | function({event, node, expandedKeys}) |
| dragleave | Callback function for when the onDragLeave event occurs | function({event, node}) |
| dragover | Callback function for when the onDragOver event occurs | function({event, node}) |
| dragstart | Callback function for when the onDragStart event occurs | function({event, node}) |
| drop | Callback function for when the onDrop event occurs | function({event, node, dragNode, dragNodesKeys}) |
| expand | Callback function for when a treeNode is expanded or collapsed | function(expandedKeys, {expanded: bool, node}) |
| load | Callback function for when a treeNode is loaded | function(loadedKeys, {event, node}) |
| rightClick | Callback function for when the user right clicks a treeNode | function({event, node}) |
| select | Callback function for when the user clicks a treeNode | function(selectedKeys, e:{selected: bool, selectedNodes, node, event}) |

### Tree Methods

| Name | Description | Version |
| --- | --- | --- |
| scrollTo({ key: string \| number; align?: 'top' \| 'bottom' \| 'auto'; offset?: number; autoExpand?: boolean }) | Scroll to key item in virtual scroll. `autoExpand` expands the target node in uncontrolled mode | autoExpand: 4.3.0 |

### Tree.useTree (`4.3.0`)

`Tree.useTree(treeData, config?: { fieldNames?: FieldNames }) => { getPath: (key) => DataEntity[] }`

Provides Tree data utilities. `getPath(key)` returns the node entities from the root to the target node, which can be used to update `expandedKeys` in controlled mode.

### TreeNode

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| checkable | When Tree is checkable, set TreeNode display Checkbox or not | boolean | - |  |
| class | className | string | - |  |
| disableCheckbox | Disables the checkbox of the treeNode | boolean | false |  |
| disabled | Disables the treeNode | boolean | false |  |
| icon | customize icon. When you pass component, whose render will receive full TreeNode props as component props | slot\|slot-scope | - |  |
| isLeaf | Determines if this is a leaf node(effective when `loadData` is specified) | boolean | - |  |
| key | Used with (default)ExpandedKeys / (default)CheckedKeys / (default)SelectedKeys. P.S.: It must be unique in all of treeNodes of the tree! | string \| number | internal calculated position of treeNode |  |
| selectable | Set whether the treeNode can be selected | boolean | true |  |
| style | style | string\|object | - |  |
| title | Title | string | '---' |  |

### DirectoryTree props

| Property     | Description                                                   | Type   | Default |
| ------------ | ------------------------------------------------------------- | ------ | ------- |
| expandAction | Directory open logic, optional `false` `'click'` `'dblclick'` | string | click   |

## FAQ

### Virtual scroll limitation

With virtual scrolling, the Tree does not calculate the horizontal scroll width from node titles automatically. Configure an explicit scroll width when node titles exceed the viewport width.

### How to hide file icon when use showLine?

File icon realize by using switcherIcon. You can overwrite the style to hide it
