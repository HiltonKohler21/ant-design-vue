# 更新日志

`ant-design-vue` 严格遵循 [Semantic Versioning 2.0.0](http://semver.org/lang/zh-CN/) 语义化版本规范。

#### 发布周期

- 修订版本号：每周末会进行日常 bugfix 更新。（如果有紧急的 bugfix，则任何时候都可发布）
- 次版本号：每月发布一个带有新特性的向下兼容的版本。
- 主版本号：含有破坏性更新和新特性，不在发布周期内。

---

## 4.3.2

`2026-12-29`

`全面对齐 antd@6.7.3–6.7.5 + master (6f0f1de) 及 6.8.0 预览特性：Table 树形全部展开、ConfigProvider 全局 destroyOnHidden 与 pagination.align、ColorPicker 键盘调色与无障碍标签、Breadcrumb 导航地标、多项 O(N²) 性能优化、Volar 全局类型补齐与 74 套语言包同步`

- 🌟 全面对齐 `antd@6.7.3`–`6.7.5`、`master`（`6f0f1de`，含 `#60447` `eeeeed5`）及 `6.8.0` 核心预览特性（100% 保持 4.x 向下兼容）：
  - `Table`：`expandable.showExpandAll` 扩展支持树形数据（`children`），自动递归收集并切换当前页全部可展开层级（遵循 `rowExpandable` 子树判定），并在目标叶子表头单元格渲染全部展开图标（与 `expandIconColumnIndex`/`rowSelection` 对齐），支持 Enter 键与排序热键隔离、`ellipsis` 表头 `title` 保留、自定义 `components.ExpandIcon` 层级提升及 `@media (forced-colors: active)` 高对比度显示（#60283、#60432）。
  - `ConfigProvider`：新增 10 个组件的全局 `destroyOnHidden` 默认配置（`modal`、`drawer`、`dropdown`、`tooltip`、`popover`、`popconfirm`、`colorPicker`、`tabs`、`collapse`、`splitter`，按 `destroyOnHidden` > 旧版销毁属性 > `ConfigProvider.<comp>.destroyOnHidden` > `false` 生效，`Popover`/`Popconfirm`/`ColorPicker` 内部浮层配置互相隔离，`ConfirmDialog` 完整透传 `destroyOnHidden`/`destroyOnClose`，语义化回调 `info.props.destroyOnHidden` 统一规范为布尔值）（#59950–#59959）；新增 `pagination.align` 全局分页对齐配置（#60236）。
  - `ColorPicker`：SV 调色板、色相/透明度滑块及 `GradientColorBar` 新增键盘方向键无障碍调色、ARIA `slider` 语义与 `:focus-visible` 焦点轮廓（#59897）；清除按钮接入多语言 `aria-label`（`ColorPicker.clear`）并支持键盘 `Tab`/`Enter`/`Space` 清除操作（#59206）。
  - `Breadcrumb`：外层 `<nav>` 接入多语言 `aria-label`（`Locale.Breadcrumb.label`，支持通过 `aria-label`/`aria-labelledby` 覆盖），并为最后一个可见项自动添加 `aria-current="page"`（覆盖 `items`/`routes`/子元素写法并忽略末尾空子节点）（#59910）。
  - `Select` / `Cascader` / `TreeSelect`：语义化 `classNames` / `styles` 新增 `clear` 槽位，支持精准定制 `.ant-select-clear` 清除按钮（#60165）。
  - `ConfigProvider` / `useMergeSemantic`：升级深层嵌套语义化 `classNames` / `styles` 合并逻辑（保留 `{ color: undefined }` 等显式样式重置及 `{ root: undefined }` 时的外层槽位继承，并在 `Select` 与 `Input` 族统一复用），并支持可选 `SemanticSchema` 合并（#59223）。
  - `Theme` / `Layout.Sider`：新增 `screenXXXL: 1920` 全局断点 Token 及 `Layout.Sider` `xxxl: '1919.98px'` 断点支持（#60092）。
- ⚡ 多项 O(N²) 性能瓶颈治理与按需订阅优化：
  - `Table`：未启用 `rowSelection` 时跳过 `flattedData` 与 `checkboxPropsMap` 构建，将 `flattenData` 优化为 O(N)，有可选键时跳过 `allDisabledData` 遍历（#60155）；消除 `flattenKeys` 的 O(N²) 展开拷贝并将其提升至逐行筛选判定之外（#60268）。
  - `Transfer`：全面改用 `Set` 优化 `selectedKeys` 分组、`ListBody` 勾选判定、`getNewSelectKeys` 与 `oneWay` 批量移除（#59762、#60156、#60157、#60202）；关闭 `showSearch` 时跳过冗余过滤计算（#60395）。
  - `Grid.Row` / `Avatar` / `Pagination`：`useBreakpoint` 新增响应式 `enabled` 开关并修复 `responsiveObserve` `xxxl` 媒体查询括号与监听器清理，`Row`、`Avatar`、`Pagination` 仅在实际使用响应式属性时才订阅断点监听（#60200、#60267、#60246）。
  - `Checkbox.Group`：通过 `optionIndexMap` 与 `Set` 实现 O(1) 选中态查询与高效选项排序（#60229）。
  - `List`：分页切分改用 `dataSource.slice(...)` 直接切片，避免构造多余分页数组（#59989）。
  - `Theme`（暗黑主题）：`generateDarkPalette` 对预设主色直接复用 `@ant-design/colors` 内置 `presetDarkPalettes`，减少重复色板计算（#59979）。
  - `Spin`：延迟显示逻辑由 `throttle-debounce` 切换为原生 `setTimeout` / `clearTimeout`（#60093）。
- 🐞 全量同步上游缺陷修复、原生属性增强与无障碍消费：
  - `Image`：透传原生 `<img>` 属性 `loading`、`referrerpolicy`（`referrerPolicy`）与 `fetchpriority`（`fetchPriority`）（与 `decoding` 一致直达底层 `<img>` 元素）。
  - `ConfigProvider`：从 `mergedTheme` 派生 `zeroRuntime`，修复嵌套 `ConfigProvider`（含 `inherit: false` 场景）丢失父级 `zeroRuntime` 的问题（#60040）。
  - `Upload`（6 项修复 + SSR 加固）：目录上传与 `file2Obj` 保留 `webkitRelativePath` 与 `lastModified`（#60034）；修复 `maxCount=1` 多选时的数量上限校验与替换文件跳过逻辑（#59925）；为 `handleRemove` 补齐异步 `.catch()` 防未捕获异常（#60213）；加固 `previewImage`（`!ctx` 保护、`img.onerror`、`FileReader` `error`/`abort`/GIF 处理、SSR 守卫、`URL.createObjectURL` `try/catch` 及 Canvas/ObjectURL 资源回收）（#59969、#60324）；`onPreviewKeyDown` 忽略长按 `e.repeat` 事件（#60430）。
  - `Table` / `Transfer` / `Checkbox` / `Radio` / `Tag`：`Table` 支持 `summary` 返回数字 `0`（#60045）；`checkStrictly: false` + `preserveSelectedRowKeys: true` 保留未加载选中键且不输出 `undefined` 记录（#59856）；修复 Shift 连选区间补全（#59967）；规范化非自定义 `defaultFilteredValue` 并保留筛选值原始类型与 `FilterDropdown` 显隐同步（#59926）；`getColumnKey` 正确识别 `dataIndex === 0`（#60191）；排序列变更属性前先浅拷贝 `customHeaderCell` 返回值（#60272）；`Transfer` 内部 `Checkbox` 传入 `skipGroup`（#59971）、RTL 下保持源/目标列表逻辑 `direction` 与 `notFoundContent` 不被反转（#60085）、语义化 `info.props` 注入 `status`（#60301）；`Checkbox` 将 `direction: 'ltr'` 收敛至 `&:after` 保持 RTL 下 Cascader/Tree/TreeSelect 勾选框间距（#60447）；`Checkbox.Group` / `Radio.Group` 通过类型前缀避免数字与字符串键冲突（`1` vs `'1'`）（#60018、#60035）；`Tag.CheckableTagGroup` 安全兼容单选/多选模式动态切换（#59290）。
  - `Form` 与数据录入组件：`Form.Item` 未传 `htmlFor` 时自动关联单一子元素的显式 `id`（#59991）；支持显式传入 `status=""` 覆盖 `Form.Item` 上下文校验状态（#60001）；`Form.Item` `tooltip` 支持数组渲染（#60000）；`help={false}` 不再渲染空错误容器同时保留 `help={0}`（#60120）；`scrollToFirstError` 按真实 DOM 顺序定位首个校验失败字段（#60269）；`Input.TextArea`/`Password`/`Search` 正确遵循 `Form.variant` 优先于 `ConfigProvider` 默认 `variant`（#59442）；`Input.Search`/`Password`/`OTP` 与 `AutoComplete` 将继承的 `size`/`disabled`/`status`/`variant` 同步至语义化 `info.props`（#60239、#60256）；`Input.OTP` 接入多语言 `Input.otpCell` 无障碍标签、`Mentions` 清除按钮接入多语言 `global.clear` 标签；无边框 `Input`/`InputNumber`/`Mentions` 改用 `borderColor: transparent` 消除布局抖动与暗色闪烁（#60261）；纯 `<textarea>` 在 RTL 下补齐 `-rtl` 类名（#60366）；`InputNumber` 对齐 `addonBefore`/`addonAfter` 尺寸与 `SizeContext`（#60355）、禁用/只读态阻止步进回调（#60045）；`Input` 清理定时器并修复 `vc-input` 双层 `.input` 引用问题（#60388）；`Select`/`Cascader` 聚焦时重置 `blurRef` 并保留 `notFoundContent`/`menuItemSelectedIcon`/`OptGroup.label` 中的数字 `0`（#59984）；`TreeSelect` 对齐 `treePrefixCls`、暗色滚动条与 CSSVar 组件 Token 合并（#60027）；`Switch` 方向键无状态变更时不再重复触发 `change`（#60045）；`Slider` 触摸事件先校验 `e.cancelable` 且 `formatter` 返回 `null` 时隐藏提示（#59984、#60365）。
  - 浮层、反馈与展示组件：`Modal.confirm`/`Popconfirm` 的 `ActionButton` 在 `actionFn` 同步抛出异常时重置点击锁（#59730）；`Tour` 修复静态样式提取中的 `&-placement-*` 选择器嵌套（#60026）并支持数字 `closeIcon={0}` 与步骤级覆盖（#59973）；`Popconfirm` `icon={0}` 与 `Spin` `description={0}` 正常渲染（#59133）；`Alert` 关闭按钮与 `Collapse` 展开图标补齐多语言 `aria-label` 与 `aria-hidden` 无障碍属性（#60104、#59132）；修复 `Tabs` RTL 水平与卡片模式边距（#60412）；修复 `Layout.Sider` 右侧定位边框与 `::after` 圆角继承（#60379）；`Steps`/`Progress` 限制百分比范围 `[0, 100]`、补齐 `role="progressbar"` 的 `aria-value*` 属性、保护省略步骤 `-1` 索引并修复步骤进度条取整（#60134、#60219、#60390）；`scrollTo` 改用 `window.scrollX` 并保护 `duration <= 0`（#59482）；`Statistic` 使用函数替换避免 `groupSeparator` 触发正则 `$` 转义（#60198）；`Badge` 修复数字未变时 `prevCount` 同步并透传独立状态点 `title`（#59931、#60371）；`Menu` 保留 `icon={0}` / `expandIcon={0}`（#59973）并修复暗色菜单 `TinyColor` Token 引用；`Typography` 优化编辑/复制/折叠 `aria-label` 与数组型 `tooltip`（#60172、#60334、#60392）；`Card` 合并 `tabProps` 类名并兜底 `tabBarExtraContent`（#59688）；`Skeleton` 合并子元素自身类名/样式与语义化样式（#60302）。
- 🛠 完善 Volar 全局类型声明：在 `typings/global.d.ts` 中补齐 13 个 4.3.0+ 新增组件/子组件的全局声明（`AApp`、`ABorderBeam`、`AColorPicker`、`AListy`、`AMasonry`、`ASplitter`、`ASplitterPanel`、`AFloatButtonBackTop`、`ASkeletonTitle`、`ASkeletonNode`、`AAlertErrorBoundary`、`ACheckableTagGroup`、`AInputOTP`），并修复 `Masonry` `gutter`/`columns` 在 `vue-tsc` 下的响应式对象类型推导（`tsc --noEmit` 与 `vue-tsc --noEmit` 均为 0 错误）。
- 🌐 74 套国际化语言包同步（对齐 `antd@6.7.5` + `master` + `6.8.0`）：补齐 `ckb_IQ` 等缺失键名，使 `Breadcrumb.label`、`global.close`、`Table.expandAll`/`collapseAll` 覆盖全部 74/74 语言包，`global.clear`、`Input.otpCell` 同步覆盖 53/74 语言包（与上游一致，未定义语种自动回退英文默认值），`ColorPicker.clear` 覆盖 6/74 语言包，并修复 `ar_EG`、`az_AZ`、`bn_BD`、`fi_FI`、`hi_IN`、`id_ID`、`ms_MY`、`pt_BR`、`ru_RU`、`tr_TR` 等 10 余套语言包文案翻译，完整保留 `ant-design-vue` 4.x 专有键名。

## 4.3.1

`2026-12-02`

`全面对齐 antd@6.7.2 细节体验：681 项运行时组件 Token（0 缺失）、222 项全局 Token（0 缺失）、TimePicker 语义化、Timeline 与站点视觉打磨、244 个示例现代化与 75 组件 API 文档标准化`

- 🌟 全量补齐组件与全局 Design Token 及中英文元数据（与 `antd@6.7.2` 零缺失）：
  - 对齐 `Select`（+23）、`DatePicker`（+32）、`Mentions`（+17）、`Button`（+6）以及 `Menu`、`Tabs`、`Modal`、`Slider`、`ColorPicker`、`Collapse`、`Popover`、`Skeleton`、`Cascader`、`InputNumber`、`Steps`、`Anchor`、`Space` / `Space.Addon`、`Tree`、`Empty`、`Notification`、`Result`、`Avatar`、`Calendar`、`Flex`、`Pagination`、`Transfer`、`Radio`、`Badge`、`Descriptions`、`Drawer`、`Dropdown`、`Form`、`QRCode`、`Upload` 等组件的 `ComponentToken` 与 `prepareComponentToken` 默认值，并将 `Space.Addon` 与 `TreeComponentToken` 注册至 `ComponentTokenMap`。
  - 补齐 13 项全局 Design Token（`fontFamilyCode`、`motion`、`focusOutline`、`colorBgSolid` / `colorBgSolidHover` / `colorBgSolidActive`、`colorBgBlur`、`colorBorderDisabled`、`colorErrorBgFilledHover`、`colorErrorBgActive`、`colorErrorAffix`、`colorWarningAffix`、`lineWidthFocus`），完整对齐 `antd@6.7.2` 亮/暗色派生算法与 `motion: false` / `focusOutline: false` 归零逻辑。
  - 运行时组件 Token 扩展至 **681 项**（`token.json` 覆盖 72 个组件，与 `antd@6.7.2` 0 缺失 / 0 `NaN`），`token-meta.json` 补全全部 **222 项全局 Token**（与 `antd@6.7.2` 0 缺失）与 **66 个组件 / 781 项组件 Token** 的完整中英文 `@desc` / `@descEN` 说明（0 空描述）。
  - 修复 `scripts/collect-token-statistic.js` 采集顺序（wireframe 优先、default 后置），确保默认主题 Token 数值不被 wireframe 覆盖。
- 🌟 `TimePicker` / `TimeRangePicker` 完整接入 `useComponentConfig('timePicker' / 'rangePicker')` 与 `useMergeSemantic`，支持静态对象与函数式 `classNames` / `styles` 语义化配置及 `ConfigProvider` 全局默认配置合并。
- 🐞 修复多处组件滚动影响外层页面的问题：
  - `Anchor` 点击锚点统一通过 `preventDefault()` + `history.pushState`/`replaceState` 保留 `history.state`，并将水平模式 `scrollIntoView` 限定在 `anchorRef` 容器边界内。
  - `Tabs` 溢出下拉菜单改用 `scroll-into-view-if-needed` 限定在 `popupEle` 弹层边界内滚动。
  - `Table` 回退分支 `scrollIntoView` 改用 `scroll-into-view-if-needed` 限定在表格滚动容器边界内，避免嵌套滚动场景下带动外层页面跳动。
- 💄 修复多处组件视觉居中、图标与布局对齐问题：
  - `Timeline` 重构自定义图标与 `pending` / `loading` 节点渲染（`.ant-timeline-item-head-custom-content` 居中与导轨遮罩、恢复 `LoadingOutlined` 默认字号与主色），优化水平布局盒模型（`box-sizing`）、换行策略与标题层级，`style-class.vue` 语义样式细化，并清理 3 个重复旧版示例（`right.vue`、`label.vue`、`color.vue`）。
  - `Steps` 修复步骤圆圈编号垂直居中、面板式步骤条（Panel Steps）首项左侧内边距与 Outlined 激活态主色、导航/垂直/进度条步骤条样式与全部 19 项组件 Token。
  - `Badge` 修复 `size="small"` 小尺寸徽标数字居中；`Pagination` 修复迷你/默认/大号分页页码数字垂直居中；`Table` 修复展开/折叠按钮 `+`/`-` 图标居中。
- 📖 文档站全站视觉打磨与交互体验全面对齐 `ant.design`：
  - 全站视觉与排版升级：增大 `DemoBox` 演示区呼吸感（`.code-box-demo` 内边距调整为 `42px 24px 50px`，优化 `.code-box-description` 行内代码排版）；将 `<SemanticPreview>` 与 `<ComponentTokenTable>` 从 `.markdown` 列表样式污染中彻底隔离；为 6 列 API 表格新增精细列宽分配；优化桌面端主内容区比例、收紧右侧 TOC 宽度并将 `component-meta` 轻量化且左对齐；同步升级文档站内部 `Spin`（`description`）与 `Tag`（`variant="filled"`）用法。
  - `SemanticPreview`（`#semantic-dom`）新增复合组件 `<a-segmented>` 切换与 **13 个子组件交互舞台**（`Input.TextArea` / `Search` / `Password` / `OTP`、`Badge.Ribbon`、`Card.Meta`、`Checkbox.Group`、`Radio.Group`、`FloatButton.Group`、`Skeleton.Element`、`Steps.StepItem`、`Tag.CheckableTagGroup`、`Timeline.TimelineItem`），并修复文档页 `#semantic-dom` 锚点路由跳转守卫。
  - 累计新增并注册 **20 个**缺失及调试示例（`Transfer` 大数据示例、`Layout` / `List` / `Typography` 语义化 `style-class.vue` 示例，以及 `QRCode`、`FloatButton`、`Tooltip`、`Spin`、`Popconfirm`、`Dropdown`、`Affix`、`BackTop`、`InputNumber`、`Listy`、`Masonry`、`Splitter`、`Tour`、`ColorPicker`、`Empty`、`Flex` 的 `component-token.vue` 示例），清理 3 个孤立旧版 `Steps` 示例与 3 个重复旧版 `Timeline` 示例，全仓库保持 0 未注册示例。
  - 原地现代化改造 **244 个**组件示例（首批 221 个 + 追加 23 个涵盖 `Alert.title`、`Select`/`AutoComplete` `popup*`、`Image` `preview.open`/`onOpenChange`、`Slider` `tooltip`、`Collapse` `expandIconPlacement`、`Transfer` `actions` 等 v6 API）并优化暗黑模式适配，优化 `Anchor`（单列）与 `Image`（双列）展示布局。
  - 标准化全部 **75 个组件 / 150 份**中英文 API 文档：100% 补齐 `通用属性参考` 链接、74 个非 `ConfigProvider` 组件主 API 表补齐 `[全局配置]` 列、61 个语义化组件补齐可点击 `[SemanticDOM](#semantic-dom)` 链接并移除 18 个组件重复的静态 Semantic DOM 章节；移除 `ColorPicker` / `Splitter` 过时的 `tag: 4.3.0` 侧边栏标记并同步 `demoRoutes.js`。
  - 全面现代化 `README.md` / `README-zh_CN.md` 并同步 `vueDocs`、`llms.txt`、`llms-small.txt` 与 `design.md` 最新 Token 数据及链接；优化站点顶栏 Header（修复无效自跳转 `3x`/`2x`/`1x` 选项，迁移移动端 `Popover` 至 `:class-names` 与 `:arrow`，移除无引用的遗留文件 `site/src/components/surelyVue.vue`）。
- 🛠 全面完善 TypeScript / Volar 类型定义与构建链路（`tsc --noEmit` 与 `vue-tsc --noEmit` 均达成 0 错误）：
  - 修复 `someType` 与 `useMergeSemantic` 泛型定义，使全库函数式语义化 Prop（`classNames`/`styles`）及 `InputNumber.controls`、`Segmented.options[].icon`、`Splitter.collapsible.icon`、`Form.tooltip.icon` / `requiredMark`、`Message.PurePanel`、`Tree.scrollTo` 与 `ref<TableColumnsType>` 在 `vue-tsc` 下均准确推导。
  - 在包顶层补全并修正 `AvatarGroupProps`、`AvatarSize`、`ColorPickerProps`、`FloatButtonGroupPlacement`、`MentionsOptionProps`、`TableRef`、`ExpandableConfig`、`TablePaginationPlacement` 与 `TimelineItemType` 类型导出。
  - 深度优化文档站构建链路内存与产物体积：生产构建禁用 3 处无命中 `LRUCache`、`tsToJs` 切至原生 `esbuild`（保留 `@babel/core` 兜底）、移除文档模块死代码模板与冗余 `pageData.content` 并将示例源码高亮下沉至 `DemoBox` 展开时按需 Prism 渲染；构建峰值堆内存由 >8 GB 降至 **~2.3 GB**（`package.json` `build` 上限下调至 `4096` MB），站点产物总体积缩减 **66.5%**（48.1 MB → 16.1 MB）。
  - 修复 `antd-tools` 中 `webpackbar` 与 Webpack 5 `ProgressPlugin` 的 schema 校验冲突及静默退出问题，保障 `compile`、`dist`、`static-style-extract` 与 `generator-webtypes` 全链路稳定产出。

## 4.3.0

`2026-11-26`

`引入 antd v6 性能层与现代体验（对齐 antd@6.7.2）：CSS 变量、零运行时、61 组件语义化 DOM、74 套语言包与 317+ 组件 Design Token`

- 🌟 新增 Masonry 瀑布流布局组件（响应式 `columns`/`gutter`、`itemRender`、`onLayoutChange`、最短列分配、`MasonryRef`、图片加载重排、`fresh` 与函数式 `classNames`/`styles`）。
- 🌟 新增 BorderBeam 边框光束组件（对齐 antd v6 `offset-path` 圆角光束动效，支持 `color`/`count`/`duration`/`items`/`lineWidth`/`outset`/`size`）。
- 🌟 新增 Listy 列表组件并全面对齐 antd v6（支持 `items`、`rowKey`、分组 `group`、吸顶 `sticky`、`scrollWidth`、自动 `itemHeight`、虚拟滚动、像素/索引/键值/分组 `scrollTo` 与函数式语义 `classNames`/`styles`；旧别名 `data`/`itemKey` 保持向下兼容）。
- 🌟 新增 6 个高频子组件与图库配置：`Alert.ErrorBoundary`（`<a-alert-error-boundary>`）、`Tag.CheckableTagGroup`（`<a-checkable-tag-group>`）、`Cascader.Panel`（`<a-cascader-panel>`）、`Statistic.Timer`（`<a-statistic-timer>` 倒计时/正计时）、`Space.Addon`（`<a-space-addon>`）、`Tooltip.UniqueProvider`（`<a-tooltip-unique-provider>`）及 `Image.PreviewGroup.items`。
- 🌟 全库向下兼容升级 Ant Design v6 API（对齐至 `antd@6.7.2`）：
  - `Alert`（`title`、`variant="filled"`、`closable` 对象）、`Tag`（`variant`、`disabled`、`href`/`target`、`closable` 对象）、`Image`（`preview.open`/`onOpenChange`、`actionsRender`、`imageRender`、`mask` 模糊、`cover`、`placeholder.progress` 占位加载进度条、`wrapperStyle`/`rootStyle`）与 `Divider`（`orientation`/`vertical`、`titlePlacement`）。
  - `DatePicker`/`TimePicker`（`multiple`、`needConfirm`、`variant`）、`Form`（`variant` 上下文透传）、`Input`/`TextArea`/`Input.OTP`（`autoComplete`）、`InputNumber`（`suffix`、`changeOnWheel`）、`Radio.Group`（`block`、`orientation`/`vertical`）、`Rate`（`size`）、`Slider`（`tooltip` 对象、`orientation`、`startPoint`、`ariaDescribedByForHandle`）、`Table`（`virtual` 纵横虚拟滚动/固定列/`ellipsis`、零重渲染列宽拖拽性能、`column.hidden`）与 `Watermark`（`onRemove`、分行样式 `content`）。
  - `Breadcrumb`/`Descriptions`/`Timeline` 配置式 `items`（`Timeline` 新增 `orientation`/`variant`/`titleSpan`）、`Modal`（`loading`、`scrollLock`、`closable`/`mask` 对象）、`Drawer`（`resizable` 拖拽调整尺寸、`focusable` 焦点恢复、`afterOpenChange`、`closable`/`mask` 对象）、`Notification`（`stack` 堆叠、`closable` 对象）、`FloatButton`/`FloatButton.Group`（`placement`、`content`、`individual` 圆形独立样式）、`Cascader`（`onPopupVisibleChange` 兼容别名）、`Dropdown`（`autoAdjustOverflow`）、`Tabs`（`more`、`tabPlacement`）与 `Tour`（`indicatorsRender`、`keyboard`）。
  - `Space`（`orientation`/`separator`）、`Steps`/`Splitter`/`Progress`/`Button`/`Collapse`/`Carousel`（`autoplay.dotDuration`、`dotPlacement`）/`Segmented`/`Flex`/`Spin`（`description`、`percent="auto"`）/`Transfer`/`Input.Search`（`searchIcon`）/`Select`（`suffix`、`loadingIcon`）v6 别名与增强。
- 🌟 在全库 **61 个组件**上统一语义化 DOM（`classNames`/`styles` 同时支持静态对象与函数式 `(info) => ...`），并完成全量 **72 项 `ConfigProvider` 组件默认配置**。
- 🌟 国际化语言包扩展至 **74 套**（新增 `es_US`、`eu_ES`、`mr_IN`、`my_MM`、`si_LK`、`sq_AL`、`tk_TK`、`uz_UZ` 及 `ckb_IQ` 导入修复，全量同步上游 `ko_KR` 等文案与 `global.clear`/`Input.otpCell`/`ColorPicker`/`Splitter`/`Carousel`/`Text.collapse` 键名）。
- 🌟 增强无障碍动效适配：新增 `useReducedMotion`，在 `Anchor`、`BackTop`、`FloatButton.BackTop`、`Table` 滚动与文档站代码示例展开时自动遵循系统 `prefers-reduced-motion: reduce` 偏好。
- 🌟 将组件级 Design Token 从 112 项扩展至 **317+ 项运行时 Token**（`token-meta.json` 收录 61 个组件、341 项带中英文注释 Token，补齐全部 `ComponentTokenMap` 类型），全面升级 `ComponentTokenTable`（中英文说明列、实时搜索过滤、一键复制与 `@since` 版本标签）。
- 🌟 新增 CSS 变量模式并**默认开启**（对齐 antd v6），样式只生成一次，多主题场景下组件样式只生成一份（14 组件实测：3 套主题 CSS 体积 -50.5%，多主题增量 hash +312129 B vs cssVar +41299 B（降低 86.8%）；单主题为 +21.5%（换取主题可切换性））。若需保持旧行为，传 `theme: { cssVar: false }` 即可回到 hash 模式。
- 🐞 同步上游 `antd@6.7.2` + `master` 缺陷修复与优化：修复 `Steps` `icon={0}` 被忽略、`Tree` 大数据范围选择 `Set` 性能、`Calendar` `validRange` 边界日期因时分秒被误禁、`Message` 实例挂载前关闭导致 Promise 挂起、`Layout` 自定义 `prefixCls` 丢失基础样式、`Table` 分组列 `defaultSortOrder` 不生效、`Form.Item` `name={0}` 校验标签缺失、`Checkbox` 原生 `indeterminate` 状态同步、`Statistic.Timer` `onChange` 类型、`Upload` 非法 JSON `linkProps` 容错与键盘预览、以及 `Button`/`Tabs`/`Card` 过渡与动作区选择器修正。
- 🐞 修复 CSS 变量模式下主题定制静默失效的问题（`theme.token`、`theme.algorithm` 与运行时切换主题均不生效）：变量声明块原先前插到 `<head>`，导致外层默认 `:root` 在层叠中胜出；改为按注册顺序追加后恢复。
- 🌟 新增 `theme.zeroRuntime`，开启后运行时不再注入 `<style>`，需配合预提取的静态 CSS 使用。
- 🌟 新增 `npm run static-style-extract` 静态样式提取命令，产出 `dist/static-style/antdv.css`。
- 🛠 样式层全量改为 `calc()` 表达尺寸派生，新增 `unit()` 工具处理「数值补 px / 变量原样返回」，修复开启变量后出现的 `NaN`、`undefined` 与非法 `var()px` 值。
- 🛠 组件尺寸派生区分「真实数值」与「CSS 变量」两种上下文（内部 `_realToken`），保证取整、比例、颜色混合等计算在变量模式下依然正确。
- 🐞 修复 18 个浮层组件（Drawer、Message、Notification、Modal、Popover、Dropdown、Select、Tooltip、Image 等）在 CSS 变量模式下 `z-index` 被错误补全 `px` 单位导致弹层被顶栏遮挡的问题。
- 🐞 修复 Splitter 面板空白、拖拽调整与折叠计算以及快速点击残留遮罩问题；修复 ColorPicker 单色/渐变切换、透明度拖拽、`allowClear` 与 `onChangeComplete` 触发问题；修复 `FloatButton.BackTop` 注册冲突与定位问题。
- 🐞 修复 Table 表头背景在变量模式下变为纯黑的问题（`TinyColor` 无法解析 `var()` 字符串）。
- 🐞 修复 Select 状态样式引用了未定义变量导致边框宽度失效的问题。
- 🐞 修复开启 CSS 变量后，依赖真实色值/数值的运行时逻辑出现退化：Empty 暗色判断失效并误加透明度、Empty/Table/Menu 暗色/DatePicker/Slider/Tour/Image 部分配色变纯黑、QRCode 尺寸与前景色、Steps 尺寸、Watermark Canvas 字号与颜色。
- 🐞 修复 Layout、Upload、Carousel、BackTop、Anchor、Form、InputNumber、Popconfirm、Tour、DatePicker、Menu（暗色）、Tree、Cascader、Transfer、Dropdown、Table、Image 在 CSS 变量模式下产生 `NaN` / `var() 拼数字` 等非法 CSS 的问题（尺寸派生统一改用 calc 链或真实数值 token）。
- 📖 官网文档站全面升级至 ant.design 风格布局：新增覆盖 **61 个组件**的交互式 **语义化 DOM（`#semantic-dom`）预览器**、支持搜索与中英文说明的 Design Token 表格、首页实时嵌套 `ConfigProvider` 主题预览、命令面板全局搜索（`Ctrl/⌘ + K`，支持检索文档、子组件与 Design Token）、支持 TypeScript 的 StackBlitz 导出、扩展后的主题编辑器预览、Progress 组件 Token 示例、移动端表格/示例容器横向滚动适配、完整的 **4.2.6 → 4.3.0 升级指南**（`/docs/vue/migration-v43-cn`）、Vite 集成与通用属性文档、74 套国际化列表、For AI Agents / MCP / `DESIGN.md` / `llms.txt` 资产，以及基于 esbuild 的开发环境极速预打包。

## 4.2.7

`2026-11-20`

`对齐 antd 5.29.3 的组件与属性 API 面`

- 🌟 新增 Splitter 分隔面板组件，支持 `horizontal`/`vertical` 布局、`lazy` 拖拽、`collapsible` 折叠、`min`/`max` 约束与 `onResizeStart`/`onResize`/`onResizeEnd`/`onCollapse` 事件。
- 🌟 新增 ColorPicker 颜色选择器组件，支持纯色与渐变、`mode` 单色/渐变切换、`format` HEX/RGB/HSB 切换、`presets` 预设色、`disabledAlpha`、`allowClear` 与 `onFormatChange`/`onChangeComplete`/`onClear`。
- 🌟 新增 BackTop 回到顶部组件，支持 `target`/`visibilityHeight`/`duration`/`onClick`。
- 🌟 新增 Input.OTP 一次性验证码输入组件，支持 `length`/`mask`/`separator`/`formatter`/`onActiveChange` 与自动跳转焦点。
- 🌟 Input / InputNumber / Select / Cascader / TreeSelect / Mentions / AutoComplete 支持 `variant` 形态变体（`outlined` / `borderless` / `filled` / `underlined`），`ConfigProvider` 支持全局与组件级 `variant` 配置。
- 🌟 Select / TreeSelect / Cascader / AutoComplete 支持 `popupMatchSelectWidth`、`popupRender`、`onOpenChange`，原 `dropdownMatchSelectWidth`/`dropdownRender`/`onDropdownVisibleChange` 保留并标记废弃。
- 🌟 全部组件支持 `rootClassName`（对齐 antd 5.16+ 的 50 余个组件）。
- 🌟 Select / TreeSelect / Cascader / AutoComplete / Modal / Drawer / Badge / Empty / Space / Tooltip / Button / Card / Descriptions / List / Input / Slider 支持语义化 `classNames` 与 `styles`。
- 🌟 Modal / Drawer / Tabs / Dropdown / Tooltip / Collapse 支持 `destroyOnHidden`，兼容旧属性 `destroyOnClose`/`destroyInactiveTabPane`/`destroyPopupOnHide`/`destroyTooltipOnHide`/`destroyInactivePanel`。
- 🌟 ConfigProvider 新增 `popupMatchSelectWidth`、`popupOverflow`、`holderRender`，并支持 60 项组件级默认配置（`button`/`card`/`tabs`/`modal`/`table`/`image`/`empty`/`switch`/`message`/`notification`/`flex`/`warning` 等）。
- 🌟 Button 支持 `variant`（`outlined`/`dashed`/`solid`/`filled`/`text`/`link`）、`color` 与 `iconPosition`。
- 🌟 Card 支持 `variant` 与 `tabProps`；Modal 支持 `onConfirm`/`afterOpenChange`；Drawer 支持 `loading`/`ariaId`。
- 🌟 Tabs 支持配置式 `items` 与 `indicatorSize`；Calendar 支持 `cellRender`/`fullCellRender`/`showWeek`。
- 🌟 Table 支持 `sortIcon`/`filterOnClose`/`filterDropdownProps`/`virtual`。
- 🌟 Slider 支持 `formatter`/`onChangeComplete`/`handleRender`/`keyboard` 与 aria 属性；Progress 支持 `percentPosition`/`rounding`。
- 🌟 Spin 支持 `percent`/`fullscreen`；QRCode 支持 `onRefresh`/`statusRender`。
- 🌟 Switch 支持 `defaultValue`；Checkbox 支持 `required`；Radio.Group 支持 `defaultValue`；Avatar.Group 支持 `max`。
- 🌟 Divider 支持 `variant`（`solid`/`dashed`/`dotted`）与 `size`；Collapse 支持 `size`；Segmented 支持 `shape`/`vertical`。
- 🌟 Tooltip 支持 `defaultOpen`/`afterOpenChange`；Typography 支持 `italic`；Watermark 支持 `inherit`；Tour 支持 `actionsRender`。
- 🌟 Notification 支持 `actions`/`showProgress`/`pauseOnHover`；Upload 支持 `extra`；Transfer 支持 `deselectAll`/`selectionsIcon`。
- 🌟 FloatButton 支持 `disabled`/`htmlType`/`backTop`，FloatButton.Group 支持配置式 `items`。
- 🌟 Select 支持 `prefix`；Tree 支持 `switcherLoadingIcon`；Form 支持 `feedbackIcons`；Carousel 支持 `waitForAnimate`。
- 🌟 TreeSelect / Cascader / Dropdown 支持 `dropdownRender`/`popupRender`/`dropdownStyle`，Dropdown.Button 支持 `buttonsRender`。
- 🌟 Cascader 支持 `dropdownMenuColumnStyle`/`popupMenuColumnStyle`/`autoClearSearchValue`；Mentions 支持 `popupClassName`。
- 🌟 Anchor.Link 支持 `replace`；Popconfirm 支持 `onPopupClick`；Empty / Layout / Calendar / Upload / Table / Form / Transfer / DatePicker / TimePicker / RangePicker 等补齐 `rootClassName`。
- 🐞 修复 Switch `defaultValue` 不生效（`checked` 类型转换覆盖非受控初值）。
- 🐞 修复 `dropdownMatchSelectWidth` 传值被内部 props 展开覆盖为默认值。
- 🐞 修复 Modal `dialogClass`/`dialogStyle` 未生效到 `.ant-modal-content`。
- 🐞 修复 Dropdown 关闭后仍渲染弹层内容（`destroyPopupOnHide` 未实现）。
- 🐞 修复 Input `autoSize` 类型收窄错误与 Table `useSorter` 事件类型错误。
- 💄 Button 新增 `filled` 变体样式；Collapse 新增 `small`/`large` 尺寸样式；Segmented 新增 `shape-round` 与 `vertical` 样式。
- 💄 Progress 支持百分比文字内显；Input 新增 `filled`/`underlined` 变体样式（含禁用/错误/警告状态）。
- 📖 新增 Splitter / ColorPicker / BackTop 文档与示例，并补齐相关 API 说明。
- 🛠 新增 `scripts/upstream-sync` 上游缺口扫描器与 CI 每周自动跟踪，持续对比 antd 最新版本的 API 面。

## 4.2.6

`2024-09-22`

- 🐞 修复 Modal 组件在 chrome 下，aria-hidden 报错问题 [#7823](https://github.com/vueComponent/ant-design-vue/issues/7823)
- 🐞 修复 Safari 下自带输入法 input 组件输入中文时，自动填写小数点问题 [#7918](https://github.com/vueComponent/ant-design-vue/issues/7918)
- 🐞 修复 InputNumber 组件 disabled 样式问题 [#7776](https://github.com/vueComponent/ant-design-vue/issues/7776)
- 🐞 修复 Select 无法失焦问题 [#7819](https://github.com/vueComponent/ant-design-vue/issues/7819)

## 4.2.5

`2024-07-28`

- 🐞 修复 Empty 组件内存泄漏问题
- 🐞 修复 Image width & height 属性不生效问题

## 4.2.4

`2024-07-07`

- 🐞 修复 Wave 内存泄漏问题

## 4.2.3

`2024-06-02`

- 🌟 TourStep 自定义 Button，支持函数 children [#7628](https://github.com/vueComponent/ant-design-vue/pull/7628)
- 🐞 修复 Select 和 Cascader 搜索多选模式下，输入值被隐藏问题 [#7640](https://github.com/vueComponent/ant-design-vue/issues/7640)

## 4.2.2

`2024-05-12`

- 🐞 修复 TreeSelect placeholder 插槽无效 [#7545](https://github.com/vueComponent/ant-design-vue/issues/7545)
- 🐞 修复 Tree 插槽响应式无效问题 [40ad45](https://github.com/vueComponent/ant-design-vue/commit/40ad45bc05b2bf9d0a2445d9f6ff365468ba90b7)
- 🐞 修复 FloatButton target 类型错误问题 [#7576](https://github.com/vueComponent/ant-design-vue/issues/7576)
- 🐞 修复 FormItem className 错误问题 [#7582](https://github.com/vueComponent/ant-design-vue/issues/7582)
- 🐞 修复 Input lazy 下无法输入问题 [#7543](https://github.com/vueComponent/ant-design-vue/issues/7543)
- 🐞 修复 Select 输入中文时，placeholder 未隐藏问题 [#7611](https://github.com/vueComponent/ant-design-vue/issues/7611)
- 🐞 修复 DatePicker 点击预设选项时，弹窗闪动问题 [#7550](https://github.com/vueComponent/ant-design-vue/issues/7550)

## 4.2.1

`2024-04-14`

- 🐞 修复 Input 清空操作才报错问题 [#7523](https://github.com/vueComponent/ant-design-vue/issues/7523)

## 4.2.0

`2024-03-31`

- 🌟 优化 layout 组件切换 dark 模式时 textColor 变化 [#7498](https://github.com/vueComponent/ant-design-vue/issues/7498)
- 🌟 Tooltip 新增 arrow 隐藏配置 [#7459](https://github.com/vueComponent/ant-design-vue/issues/7459)
- 🌟 优化 Table hover 性能 [#7451](https://github.com/vueComponent/ant-design-vue/issues/7451)
- 🐞 修复 useForm 校验时更改 model，导致校验错误问题 [#ffd4d8](https://github.com/vueComponent/ant-design-vue/commit/ffd4d8fe927f9ea40cbb6358ad997c447bd9a74e)
- 🐞 修复 Tabs 折叠计算错误问题 [#7491](https://github.com/vueComponent/ant-design-vue/issues/7491)
- 🐞 修复 Qrcode 缺少类型提示问题 [#7502](https://github.com/vueComponent/ant-design-vue/issues/7502)
- 🐞 修复 Menu 在 SSR 下渲染错误问题 [#7349](https://github.com/vueComponent/ant-design-vue/issues/7349)
- 🐞 修复 Select、Cascader 在 SSR 下渲染错误问题 [#7377](https://github.com/vueComponent/ant-design-vue/issues/7377)
- 🐞 修复 AutoComplete 缺少 option slot 声明问题 [#7396](https://github.com/vueComponent/ant-design-vue/issues/7396)
- 🐞 修复 Textarea autoSize 不生效问题 [#7478](https://github.com/vueComponent/ant-design-vue/issues/7478)
- 🐞 修复 Pagination 回车键触发两次翻页问题 [#7368](https://github.com/vueComponent/ant-design-vue/issues/7368)
- 🐞 修复输入框输入中文问题 [#7391](https://github.com/vueComponent/ant-design-vue/issues/7391)[#7516](https://github.com/vueComponent/ant-design-vue/issues/7516)
- 🐞 修复 Carousel beforeChange current 参数错误问题 [#7419](https://github.com/vueComponent/ant-design-vue/issues/7419)

## 4.1.2

- 🐞 修复 table resize 在 vue 3.4 下报错问题 [#7291](https://github.com/vueComponent/ant-design-vue/issues/7291)
- 🐞 修复 Segmented title 属性不显示问题 [#7302](https://github.com/vueComponent/ant-design-vue/issues/7302)

## 4.1.1

- 🌟 QRcode 新增 scanned 状态 [#7242](https://github.com/vueComponent/ant-design-vue/issues/7242)
- 🐞 修复 css prefix 在 nuxt 问题 [#7256](https://github.com/vueComponent/ant-design-vue/issues/7256)
- 🐞 修复 dropdown 关闭问题 [#7246](https://github.com/vueComponent/ant-design-vue/issues/7246)
- 🐞 修复 divider vertical dashed 不显示问题 [#7218](https://github.com/vueComponent/ant-design-vue/issues/7218)
- 🐞 修复 hook 模式 message 控制台 warning 问题 [#7281](https://github.com/vueComponent/ant-design-vue/issues/7281)
- 🐞 修复 table 展开在 vue 3.4 下报错问题 [#7265](https://github.com/vueComponent/ant-design-vue/issues/7265)
- 🐞 修复 table group 过滤状态错误问题 [#7233](https://github.com/vueComponent/ant-design-vue/issues/7233)

## 4.1.0

- 🐞 适配 vue 3.4 [#7239](https://github.com/vueComponent/ant-design-vue/issues/7239)

## 4.0.8

- 🐞 修复在 Nuxt 下 theme 响应式失效问题 [#7180](https://github.com/vueComponent/ant-design-vue/issues/7180)
- 🐞 修复 Wave 引起的报错问题 [#7108](https://github.com/vueComponent/ant-design-vue/issues/7108)
- 🐞 修复 Upload disabled 继承问题 [#7110](https://github.com/vueComponent/ant-design-vue/issues/7110)
- 🐞 修复 Tooltip popupAlign 未生效问题 [#7112](https://github.com/vueComponent/ant-design-vue/issues/7112)
- 🐞 修复 Typography 闪动问题 [#7146](https://github.com/vueComponent/ant-design-vue/issues/7146)
- 🐞 修复 RangePicker prevIcon nextIcon 未生效问题 [#7127](https://github.com/vueComponent/ant-design-vue/issues/7127)
- 🐞 修复 watermark 未监听子元素变动问题 [#7149](https://github.com/vueComponent/ant-design-vue/issues/7149)
- 🐞 修复 Menu 动画丢失问题 [#7130](https://github.com/vueComponent/ant-design-vue/issues/7130)
- 🐞 修复 TextArea autosize 时光标变化问题 [#7121](https://github.com/vueComponent/ant-design-vue/issues/7121)

## 4.0.7

- 🌟 新增 Flex 组件 [#7052](https://github.com/vueComponent/ant-design-vue/issues/7052)
- 🌟 ConfigProvider 新增 wave 配置 [#7036](https://github.com/vueComponent/ant-design-vue/issues/7036)
- 🌟 Watermark 支持暗黑模式 [#7067](https://github.com/vueComponent/ant-design-vue/issues/7067)
- 🐞 修复 Space 重复 Key 问题 [#7048](https://github.com/vueComponent/ant-design-vue/issues/7048)
- 🐞 修复 Upload disabled 优先级错误问题 [#7047](https://github.com/vueComponent/ant-design-vue/issues/7047)
- 🐞 修复 Carousel 在 jsx 中渲染错误问题 [#7077](https://github.com/vueComponent/ant-design-vue/issues/7077)
- 🐞 修复 Message 偏移位置问题 [#7093](https://github.com/vueComponent/ant-design-vue/issues/7093)
- 🐞 修复 Collapse 自定义 prefix 时动画失效问题 [#7074](https://github.com/vueComponent/ant-design-vue/issues/7074)

## 4.0.6

- 🐞 修复 4.0.4 引入的 Dropdown onVisibleChange 失效问题 [#7031](https://github.com/vueComponent/ant-design-vue/issues/7031)

## 4.0.5

- 🐞 修复 cssinjs 性能问题 [#7023](https://github.com/vueComponent/ant-design-vue/issues/7023)

## 4.0.4

- 🌟 新增 esm 目标文件
- 🌟 FormItem 新增 tooltip 属性 [#7014](https://github.com/vueComponent/ant-design-vue/issues/7014)
- 🐞 修复 useMessage getContainer 不生效问题 [#6942](https://github.com/vueComponent/ant-design-vue/issues/6942)
- 🐞 修复 Image 多次触发 onPreviewVisibleChange 事件问题 [#6945](https://github.com/vueComponent/ant-design-vue/issues/6945)
- 🐞 修复 Checkbox 全局 disabled 不生效问题 [#6970](https://github.com/vueComponent/ant-design-vue/issues/6970)
- 🐞 修复 Drawer contentWrapperStyle 不生效问题 [#6983](https://github.com/vueComponent/ant-design-vue/issues/6983)
- 🐞 优化 Select Dropdown 等下拉列表滚动条显示隐藏逻辑 [#6987](https://github.com/vueComponent/ant-design-vue/issues/6987)
- 🐞 修复 Select Dropdown 等下拉列表中有 input 等组件时，隐藏问题 [#7020](https://github.com/vueComponent/ant-design-vue/issues/7020)

## 4.0.3

- 🐞 修复 shadow Dom 下样式丢失问题 [#6912](https://github.com/vueComponent/ant-design-vue/issues/6912)
- 🐞 升级 Icon 依赖，修复 shadow Dom 下 icon css 丢失问题 [#6914](https://github.com/vueComponent/ant-design-vue/issues/6914)

## 4.0.2

- 🐞 修复 useMessage 导致 body 被移除问题 [#6880](https://github.com/vueComponent/ant-design-vue/issues/6880)
- 🐞 修复 Button loading 切换后，水波纹效果不消失问题 [#6895](https://github.com/vueComponent/ant-design-vue/issues/6895)
- 🐞 修复 Image 关闭后 flip 没有重置问题 [#6913](https://github.com/vueComponent/ant-design-vue/issues/6913)
- 🐞 修复 ImageGroup 动画效果丢失问题 [#6898](https://github.com/vueComponent/ant-design-vue/issues/6898)
- 🐞 修复 Modal 缺少 onUpdate:open 属性声明 [#6876](https://github.com/vueComponent/ant-design-vue/issues/6876)
- 🐞 修复 Transfer 的 Checkbox 边缘处会触发多次 click 问题 [#6902](https://github.com/vueComponent/ant-design-vue/issues/6902)

## 4.0.1

- 🌟 FloatButton 添加 Badge 支持 [#6738](https://github.com/vueComponent/ant-design-vue/issues/6738)
- 🌟 Image 预览放大缩小灵敏度调整 [#6784](https://github.com/vueComponent/ant-design-vue/issues/6784)
- 🌟 Image 新增翻转特性 [#6785](https://github.com/vueComponent/ant-design-vue/issues/6785)
- 🌟 新增 App 组件，用于提供上下文 [#6735](https://github.com/vueComponent/ant-design-vue/issues/6735)
- 🌟 样式抽离特性用于 SSR [#6757](https://github.com/vueComponent/ant-design-vue/issues/6757)
- 🌟 支持 px2rem [#6817](https://github.com/vueComponent/ant-design-vue/issues/6817)
- 🌟 Tag 支持无边框模式 [#6819](https://github.com/vueComponent/ant-design-vue/issues/6819)
- 🌟 Avatar group 模式支持 shape [#6822](https://github.com/vueComponent/ant-design-vue/issues/6822)
- 🌟 AutoComplete 支持无边框和自定义 clearIcon [#6829](https://github.com/vueComponent/ant-design-vue/issues/6829)
- 🌟 InputPassword 支持受控 visible [#6863](https://github.com/vueComponent/ant-design-vue/issues/6863)
- 🐞 修复 InputGroup 在 large 时样式错位问题 [#6866](https://github.com/vueComponent/ant-design-vue/issues/6866)
- 🐞 修复 Checkable Tag 无法自定义 class 问题 [#6854](https://github.com/vueComponent/ant-design-vue/issues/6854)
- 🐞 修复 Tabs 动画模式下渲染问题 [#6855](https://github.com/vueComponent/ant-design-vue/issues/6855)
- 🐞 修复 Image height 属性不生效问题 [#6840](https://github.com/vueComponent/ant-design-vue/issues/6840)
- 🐞 修复 InputNumber 触发 mouseup 事件问题 [#6772](https://github.com/vueComponent/ant-design-vue/issues/6772)
- 🐞 修复 Tabs 折叠时 Dropdown 样式问题 [#6757](https://github.com/vueComponent/ant-design-vue/issues/6757)
- 🐞 修复 Table expandedRowRender 属性不生效 [#6783](https://github.com/vueComponent/ant-design-vue/issues/6783)
- 🐞 修复 dayjs 未打包进 dist 问题 [#6767](https://github.com/vueComponent/ant-design-vue/issues/6767)
- 🐞 解决 clipPath 浏览器兼容问题 [#6770](https://github.com/vueComponent/ant-design-vue/issues/6770)
- 🐞 修复 Carousel autoplay 响应式问题 [#6768](https://github.com/vueComponent/ant-design-vue/issues/6768)
- 🐞 修复 PageHeader ghost 样式问题 [#6761](https://github.com/vueComponent/ant-design-vue/issues/6761)
- 🐞 修复 Checkbox 没有触发 Form 校验问题 [#6741](https://github.com/vueComponent/ant-design-vue/issues/6741)
- 🐞 修复 Input prefix 属性未生效问题 [#6810](https://github.com/vueComponent/ant-design-vue/issues/6810)
- 🐞 修复 Badge 在 Avatar 中样式问题 [#6874](https://github.com/vueComponent/ant-design-vue/issues/6874)

## 4.0

### 🔥🔥🔥 4.0 正式版发布 🔥🔥🔥

### 设计规范调整

- 基础圆角调整，由统一的 `2px` 改为四级圆角，分别为 `2px` `4px` `6px` `8px`，分别应用于不同场景，比如默认尺寸的 Button 的圆角调整为了 `6px`。
- 主色调整，由 `#1890ff` 改为 `#1677ff`。
- 整体阴影调整，由原本的三级阴影调整为两级，分别用于常驻页面的组件（如 Card）和交互反馈（如 Dropdown）。
- 部分组件内间距调整。
- 整体去线框化。

### 新增 5 个组件

- Segmented 分段控制器
- WaterMark 水印
- QrCode 二维码
- FloatButton 悬浮按钮
- Tour 漫游式引导

### 技术调整

- 弃用 less，采用 CSS-in-JS，更好地支持动态主题。
  - 所有 less 文件全部移除，less 变量不再支持透出。
  - 产物中不再包含 css 文件。由于 CSS-in-JS 支持按需引入，原本的 `ant-design-vue/dist/antd.css` 也已经移除，如果需要重置一些基本样式请引入 `ant-design-vue/dist/reset.css`。
  - 如果需要组件重置样式，又不想引入 `ant-design-vue/dist/reset.css` 从而导致污染全局样式的话，可以尝试在应用最外层使用[App 组件](/components/app-cn)，解决原生元素没有 ant-design-vue 规范样式的问题。
- 移除 css variables 以及在此之上构筑的动态主题方案。
- LocaleProvider 在 3.x 中已经废弃（使用 `<ConfigProvider locale />` 替代），我们在 4.x 里彻底移除了相关目录 `ant-design-vue/es/locale-provider`、`ant-design-vue/lib/locale-provider`。
- 不再支持 `babel-plugin-import`，CSS-in-JS 本身具有按需加载的能力，不再需要插件支持。

#### 组件 API 调整

- 组件弹框的 classname API 统一为 `popupClassName`，`dropdownClassName` 等类似 API 都会被替换。

  - AutoComplete 组件
  - Cascader 组件
  - Select 组件
  - TreeSelect 组件
  - TimePicker 组件
  - DatePicker 组件
  - Mentions 组件

- 组件弹框的受控可见 API 统一为 `open`，`visible` 等类似 API 都会被替换。
  - Drawer 组件 `visible` 变为 `open`。
  - Modal 组件 `visible` 变为 `open`。
  - Dropdown 组件 `visible` 变为 `open`。
  - Tooltip 组件 `visible` 变为 `open`。
  - Tag 组件 `visible` 已移除。
  - Slider 组件 `tooltip` 相关 API 收敛到 `tooltip` 属性中。
  - Table 组件 `filterDropdownVisible` 变为 `filterDropdownOpen`。
- `getPopupContainer`: 所有的 `getPopupContainer` 都需要保证返回的是唯一的 div。
- Drawer `style` 和 `class` 迁移至 Drawer 弹层区域上，原属性替换为 `rootClassName` 和 `rootStyle`。

#### 组件重构与移除

- 移除 `locale-provider` 目录。`LocaleProvider` 在 v4 中已移除，请使用 `ConfigProvider` 替代。

- 移除栅格布局中的`xxxl`断点属性。 `xxxl`属性已经在 v4 被移除，您可以使用 [主题定制](/docs/vue/customize-theme-cn) 修改 `screen[XS|SM|MD|LG|XL|XXL]` 来修改断点值实现。

- BackTop 组件在 `4.0.0` 中废弃，移至 FloatButton 悬浮按钮中。如需使用，可以从 FloatButton 中引入。

### [升级指南](/docs/vue/migration-v4-cn)

## 3.x

去 [GitHub](https://github.com/vueComponent/ant-design-vue/blob/3.x/CHANGELOG.zh-CN.md) 查看 `3.x` 的 Change Log。

## 2.x

去 [GitHub](https://github.com/vueComponent/ant-design-vue/blob/2.x/CHANGELOG.zh-CN.md) 查看 `2.x` 的 Change Log。

## 1.x

去 [GitHub](https://github.com/vueComponent/ant-design-vue/blob/1.x/CHANGELOG.zh-CN.md) 查看 `0.x` 到 `1.x` 的 Change Log。
