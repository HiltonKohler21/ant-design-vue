import type { CSSProperties } from 'vue';
import type { MapToken } from './maps';

// ======================================================================
// ==                           Alias Token                            ==
// ======================================================================
// 🔥🔥🔥🔥🔥🔥🔥 DO NOT MODIFY THIS. PLEASE CONTACT DESIGNER. 🔥🔥🔥🔥🔥🔥🔥

export interface AliasToken extends MapToken {
  // Background
  /**
   * @nameZH 内容区域背景色悬浮态
   * @nameEN Content Fill Hover Color
   * @desc 控制内容区域背景色在鼠标悬浮时的颜色
   * @descEN Background color of content area on hover.
   */
  colorFillContentHover: string;
  /**
   * @nameZH 替代背景色
   * @nameEN Alternative Fill Color
   * @desc 控制元素替代背景色，常用于表格表头、折叠面板标题等浅色区域
   * @descEN Alternative fill color for elements, commonly used for table headers, collapse headers, and subtle surface areas.
   */
  colorFillAlter: string;
  /**
   * @nameZH 内容区域背景色
   * @nameEN Content Fill Color
   * @desc 控制内容区域的默认背景填充色，如 Tag、Segmented 等内容区域
   * @descEN Default fill color for content areas such as Tag and Segmented.
   */
  colorFillContent: string;

  /**
   * @nameZH 禁用容器背景色
   * @nameEN Disabled Container Background Color
   * @desc 控制容器在禁用状态下的背景色
   * @descEN Background color of containers in the disabled state.
   */
  colorBgContainerDisabled: string;
  /**
   * @nameZH 文本悬浮背景色
   * @nameEN Text Hover Background Color
   * @desc 控制文本在悬浮状态下的背景色，如文本按钮悬浮态
   * @descEN Background color of text elements on hover, such as text buttons.
   */
  colorBgTextHover: string;
  /**
   * @nameZH 文本激活背景色
   * @nameEN Text Active Background Color
   * @desc 控制文本在激活状态下的背景色，如文本按钮点击态
   * @descEN Background color of text elements in the active state, such as pressed text buttons.
   */
  colorBgTextActive: string;

  // Border
  /**
   * @nameZH 背景边框色
   * @nameEN Background Border Color
   * @desc 控制元素背景边框的颜色，通常与容器背景色保持一致，用于模拟镂空边框或叠加描边
   * @descEN Border color matching the container background color, typically used for cutout borders or stacked outlines.
   */
  colorBorderBg: string;
  /**
   * @nameZH 分割线颜色
   * @nameEN Split Line Color
   * @desc 用于作为分割线的颜色，此颜色和 colorBorderSecondary 的颜色一致，但是用的是透明色。
   * @descEN Color used for dividers and split lines. Visually matches `colorBorderSecondary`, but uses a translucent color.
   */
  colorSplit: string;

  // Text
  /**
   * @nameZH 占位文本色
   * @nameEN Placeholder Text Color
   * @desc 控制占位文本的颜色，如输入框的 placeholder
   * @descEN Color of placeholder text, such as input placeholders.
   */
  colorTextPlaceholder: string;
  /**
   * @nameZH 禁用文本色
   * @nameEN Disabled Text Color
   * @desc 控制禁用状态下的字体颜色
   * @descEN Text color in the disabled state.
   */
  colorTextDisabled: string;
  /**
   * @nameZH 标题文本色
   * @nameEN Heading Text Color
   * @desc 控制标题字体颜色
   * @descEN Text color for headings and titles.
   */
  colorTextHeading: string;
  /**
   * @nameZH 标签文本色
   * @nameEN Label Text Color
   * @desc 控制文本标签字体颜色，如表单项标签
   * @descEN Text color for labels, such as form item labels.
   */
  colorTextLabel: string;
  /**
   * @nameZH 描述文本色
   * @nameEN Description Text Color
   * @desc 控制字体描述颜色，如次要说明和辅助提示文本
   * @descEN Text color for descriptions, secondary explanations, and helper text.
   */
  colorTextDescription: string;
  /**
   * @nameZH 固定浅色文本色
   * @nameEN Light Solid Text Color
   * @desc 控制带深色背景色按钮或标签等元素中固定浅色的文本颜色
   * @descEN Fixed light text color used on solid colored backgrounds such as primary buttons or badges.
   */
  colorTextLightSolid: string;

  /**
   * @nameZH 弱操作图标颜色
   * @nameEN Icon Color
   * @desc 弱操作图标颜色，例如输入框清除按钮（allowClear）或 Alert 关闭按钮
   * @descEN Weak action icon color, such as input `allowClear` or Alert close button.
   */
  colorIcon: string;
  /**
   * @nameZH 弱操作图标悬浮色
   * @nameEN Icon Hover Color
   * @desc 弱操作图标悬浮态颜色，例如输入框清除按钮（allowClear）或 Alert 关闭按钮悬浮态
   * @descEN Weak action icon hover color, such as input `allowClear` or Alert close button on hover.
   */
  colorIconHover: string;

  /**
   * @nameZH 链接文本色
   * @nameEN Link Color
   * @desc 控制超链接的颜色
   * @descEN Default color of hyperlinks.
   */
  colorLink: string;
  /**
   * @nameZH 链接悬浮色
   * @nameEN Link Hover Color
   * @desc 控制超链接悬浮时的颜色
   * @descEN Color of hyperlinks on hover.
   */
  colorLinkHover: string;
  /**
   * @nameZH 链接激活色
   * @nameEN Link Active Color
   * @desc 控制超链接被点击时的颜色
   * @descEN Color of hyperlinks when active or clicked.
   */
  colorLinkActive: string;

  /**
   * @nameZH 高亮色
   * @nameEN Highlight Color
   * @desc 控制需要高亮提示的文本或元素颜色，如必填星号、Badge 徽标等
   * @descEN Color used to highlight key text or elements such as required asterisks and badges.
   */
  colorHighlight: string;

  /**
   * @nameZH 控件激活外轮廓色
   * @nameEN Control Outline Color
   * @desc 控制输入组件在激活（聚焦）状态下的外轮廓阴影颜色
   * @descEN Outline shadow color of input controls when focused or active.
   */
  controlOutline: string;
  /**
   * @nameZH 警告状态外轮廓色
   * @nameEN Warning Outline Color
   * @desc 控制输入组件在警告状态下的外轮廓阴影颜色
   * @descEN Outline shadow color of input controls in the warning state.
   */
  colorWarningOutline: string;
  /**
   * @nameZH 错误状态外轮廓色
   * @nameEN Error Outline Color
   * @desc 控制输入组件在错误状态下的外轮廓阴影颜色
   * @descEN Outline shadow color of input controls in the error state.
   */
  colorErrorOutline: string;
  /**
   * @nameZH 错误状态下前后缀颜色
   * @nameEN Error affix color
   * @desc 控制表单控件前后缀在错误状态下的颜色。
   * @descEN Control the color of form control prefix/suffix in error state.
   */
  colorErrorAffix: string;
  /**
   * @nameZH 警告状态下前后缀颜色
   * @nameEN Warning affix color
   * @desc 控制表单控件前后缀在警告状态下的颜色。
   * @descEN Control the color of form control prefix/suffix in warning state.
   */
  colorWarningAffix: string;

  // Font
  /**
   * @nameZH 图标字号
   * @nameEN Icon Font Size
   * @desc 选择器、级联选择器等中的操作图标字体大小，正常情况下与 fontSizeSM 相同
   * @descEN Operation icon font size in components such as Select and Cascader. Normally the same as `fontSizeSM`.
   */
  fontSizeIcon: number;

  /**
   * @nameZH 加粗字重
   * @nameEN Strong Font Weight
   * @desc 控制标题（如 h1、h2、h3）或选中项等需要强调文本的字体粗细
   * @descEN Font weight for headings such as h1, h2, h3 or emphasized selected items.
   */
  fontWeightStrong: number;

  // Control
  /**
   * @nameZH 控件外轮廓线宽
   * @nameEN Control Outline Width
   * @desc 控制输入组件激活状态下的外轮廓线宽
   * @descEN Outline width of input controls in the active or focused state.
   */
  controlOutlineWidth: number;
  /**
   * @nameZH 控件选项悬浮背景色
   * @nameEN Control Item Hover Background Color
   * @desc 控制组件单项（如 Select、Menu、Dropdown 选项）在鼠标悬浮时的背景颜色
   * @descEN Background color of control items (such as Select, Menu, or Dropdown options) on hover.
   */
  controlItemBgHover: string; // Note. It also is a color
  /**
   * @nameZH 控件选项激活背景色
   * @nameEN Control Item Active Background Color
   * @desc 控制组件单项在激活（选中）状态下的背景颜色
   * @descEN Background color of control items in the active or selected state.
   */
  controlItemBgActive: string; // Note. It also is a color
  /**
   * @nameZH 控件选项激活悬浮背景色
   * @nameEN Control Item Active Hover Background Color
   * @desc 控制组件单项在激活状态下鼠标悬浮时的背景颜色
   * @descEN Background color of active control items on hover.
   */
  controlItemBgActiveHover: string; // Note. It also is a color
  /**
   * @nameZH 交互控件尺寸
   * @nameEN Control Interactive Size
   * @desc 控制复选框、单选框、展开图标等交互元素的尺寸大小
   * @descEN Size of interactive controls such as Checkbox, Radio, and expand icons.
   */
  controlInteractiveSize: number;
  /**
   * @nameZH 控件选项激活禁用背景色
   * @nameEN Control Item Active Disabled Background Color
   * @desc 控制组件单项在激活且禁用状态下的背景颜色
   * @descEN Background color of control items when both active and disabled.
   */
  controlItemBgActiveDisabled: string; // Note. It also is a color
  /**
   * @nameZH 聚焦态线条宽度
   * @nameEN Focus Line Width
   * @desc 控制组件处于聚焦态时的描边线条宽度
   * @descEN Control the outline line width when the component is in the focus state.
   */
  lineWidthFocus: number;

  // Padding
  /**
   * @nameZH 超小内边距
   * @nameEN XXS Padding
   * @desc 控制元素的超小内边距
   * @descEN Extra-extra-small padding of elements.
   */
  paddingXXS: number;
  /**
   * @nameZH 特小内边距
   * @nameEN XS Padding
   * @desc 控制元素的特小内边距
   * @descEN Extra-small padding of elements.
   */
  paddingXS: number;
  /**
   * @nameZH 小号内边距
   * @nameEN SM Padding
   * @desc 控制元素的小号内边距
   * @descEN Small padding of elements.
   */
  paddingSM: number;
  /**
   * @nameZH 默认内边距
   * @nameEN Default Padding
   * @desc 控制元素的默认内边距
   * @descEN Default padding of elements.
   */
  padding: number;
  /**
   * @nameZH 中号内边距
   * @nameEN MD Padding
   * @desc 控制元素的中等内边距
   * @descEN Medium padding of elements.
   */
  paddingMD: number;
  /**
   * @nameZH 大号内边距
   * @nameEN LG Padding
   * @desc 控制元素的大号内边距
   * @descEN Large padding of elements.
   */
  paddingLG: number;
  /**
   * @nameZH 特大内边距
   * @nameEN XL Padding
   * @desc 控制元素的特大内边距
   * @descEN Extra-large padding of elements.
   */
  paddingXL: number;

  // Padding Content
  /**
   * @nameZH 内容区大号水平内边距
   * @nameEN Large Content Horizontal Padding
   * @desc 控制内容元素在大尺寸下的水平内边距
   * @descEN Horizontal padding of content elements in large size.
   */
  paddingContentHorizontalLG: number;
  /**
   * @nameZH 内容区水平内边距
   * @nameEN Content Horizontal Padding
   * @desc 控制内容元素的默认水平内边距
   * @descEN Default horizontal padding of content elements.
   */
  paddingContentHorizontal: number;
  /**
   * @nameZH 内容区小号水平内边距
   * @nameEN Small Content Horizontal Padding
   * @desc 控制内容元素在小尺寸下的水平内边距
   * @descEN Horizontal padding of content elements in small size.
   */
  paddingContentHorizontalSM: number;
  /**
   * @nameZH 内容区大号垂直内边距
   * @nameEN Large Content Vertical Padding
   * @desc 控制内容元素在大尺寸下的垂直内边距
   * @descEN Vertical padding of content elements in large size.
   */
  paddingContentVerticalLG: number;
  /**
   * @nameZH 内容区垂直内边距
   * @nameEN Content Vertical Padding
   * @desc 控制内容元素的默认垂直内边距
   * @descEN Default vertical padding of content elements.
   */
  paddingContentVertical: number;
  /**
   * @nameZH 内容区小号垂直内边距
   * @nameEN Small Content Vertical Padding
   * @desc 控制内容元素在小尺寸下的垂直内边距
   * @descEN Vertical padding of content elements in small size.
   */
  paddingContentVerticalSM: number;

  // Margin
  /**
   * @nameZH 超小外边距
   * @nameEN XXS Margin
   * @desc 控制元素的超小外边距
   * @descEN Extra-extra-small margin of elements.
   */
  marginXXS: number;
  /**
   * @nameZH 特小外边距
   * @nameEN XS Margin
   * @desc 控制元素的特小外边距
   * @descEN Extra-small margin of elements.
   */
  marginXS: number;
  /**
   * @nameZH 小号外边距
   * @nameEN SM Margin
   * @desc 控制元素的小号外边距
   * @descEN Small margin of elements.
   */
  marginSM: number;
  /**
   * @nameZH 默认外边距
   * @nameEN Default Margin
   * @desc 控制元素的默认外边距
   * @descEN Default margin of elements.
   */
  margin: number;
  /**
   * @nameZH 中号外边距
   * @nameEN MD Margin
   * @desc 控制元素的中等外边距
   * @descEN Medium margin of elements.
   */
  marginMD: number;
  /**
   * @nameZH 大号外边距
   * @nameEN LG Margin
   * @desc 控制元素的大号外边距
   * @descEN Large margin of elements.
   */
  marginLG: number;
  /**
   * @nameZH 特大外边距
   * @nameEN XL Margin
   * @desc 控制元素的特大外边距
   * @descEN Extra-large margin of elements.
   */
  marginXL: number;
  /**
   * @nameZH 超大外边距
   * @nameEN XXL Margin
   * @desc 控制元素的超大外边距
   * @descEN Extra-extra-large margin of elements.
   */
  marginXXL: number;

  // =============== Legacy: should be remove ===============
  /**
   * @nameZH 加载状态不透明度
   * @nameEN Loading Opacity
   * @desc 控制组件处于加载状态时的不透明度
   * @descEN Opacity of components in the loading state.
   */
  opacityLoading: number;

  /**
   * @nameZH 一级阴影
   * @nameEN Primary Box Shadow
   * @desc 控制元素阴影样式，通常用于常规浮起容器
   * @descEN Primary box shadow style, typically used for standard elevated containers.
   */
  boxShadow: string;
  /**
   * @nameZH 二级阴影
   * @nameEN Secondary Box Shadow
   * @desc 控制元素二级阴影样式，常用于下拉菜单、弹出框、模态框等浮层组件
   * @descEN Secondary box shadow style, commonly used for floating overlays such as Dropdown, Popover, and Modal.
   */
  boxShadowSecondary: string;
  /**
   * @nameZH 三级阴影
   * @nameEN Tertiary Box Shadow
   * @desc 控制元素三级阴影样式，用于更轻微的层级区分
   * @descEN Tertiary box shadow style for subtle elevation separation.
   */
  boxShadowTertiary: string;

  /**
   * @nameZH 链接文本修饰
   * @nameEN Link Text Decoration
   * @desc 控制超链接默认状态下的文本修饰样式（如是否显示下划线）
   * @descEN Text decoration style of hyperlinks in the default state.
   */
  linkDecoration: CSSProperties['textDecoration'];
  /**
   * @nameZH 链接悬浮文本修饰
   * @nameEN Link Hover Text Decoration
   * @desc 控制超链接在鼠标悬浮状态下的文本修饰样式
   * @descEN Text decoration style of hyperlinks on hover.
   */
  linkHoverDecoration: CSSProperties['textDecoration'];
  /**
   * @nameZH 链接聚焦文本修饰
   * @nameEN Link Focus Text Decoration
   * @desc 控制超链接在聚焦状态下的文本修饰样式
   * @descEN Text decoration style of hyperlinks when focused.
   */
  linkFocusDecoration: CSSProperties['textDecoration'];

  /**
   * @nameZH 控件水平内边距
   * @nameEN Control Horizontal Padding
   * @desc 控制输入类等基础控件的默认水平内边距
   * @descEN Default horizontal padding of basic controls such as inputs.
   */
  controlPaddingHorizontal: number;
  /**
   * @nameZH 小号控件水平内边距
   * @nameEN Small Control Horizontal Padding
   * @desc 控制小尺寸控件的水平内边距
   * @descEN Horizontal padding of small-sized controls.
   */
  controlPaddingHorizontalSM: number;

  // Media queries breakpoints
  /**
   * @nameZH 超小屏幕断点
   * @nameEN XS Screen Breakpoint
   * @desc 超小屏幕响应式断点宽度（单位 px）
   * @descEN Extra-small screen responsive breakpoint width in pixels.
   */
  screenXS: number;
  /**
   * @nameZH 超小屏幕最小宽度
   * @nameEN XS Screen Min Width
   * @desc 超小屏幕响应式断点的最小宽度（单位 px）
   * @descEN Minimum width of the extra-small screen breakpoint in pixels.
   */
  screenXSMin: number;
  /**
   * @nameZH 超小屏幕最大宽度
   * @nameEN XS Screen Max Width
   * @desc 超小屏幕响应式断点的最大宽度（单位 px）
   * @descEN Maximum width of the extra-small screen breakpoint in pixels.
   */
  screenXSMax: number;
  /**
   * @nameZH 小屏幕断点
   * @nameEN SM Screen Breakpoint
   * @desc 小屏幕响应式断点宽度（单位 px）
   * @descEN Small screen responsive breakpoint width in pixels.
   */
  screenSM: number;
  /**
   * @nameZH 小屏幕最小宽度
   * @nameEN SM Screen Min Width
   * @desc 小屏幕响应式断点的最小宽度（单位 px）
   * @descEN Minimum width of the small screen breakpoint in pixels.
   */
  screenSMMin: number;
  /**
   * @nameZH 小屏幕最大宽度
   * @nameEN SM Screen Max Width
   * @desc 小屏幕响应式断点的最大宽度（单位 px）
   * @descEN Maximum width of the small screen breakpoint in pixels.
   */
  screenSMMax: number;
  /**
   * @nameZH 中屏幕断点
   * @nameEN MD Screen Breakpoint
   * @desc 中等屏幕响应式断点宽度（单位 px）
   * @descEN Medium screen responsive breakpoint width in pixels.
   */
  screenMD: number;
  /**
   * @nameZH 中屏幕最小宽度
   * @nameEN MD Screen Min Width
   * @desc 中等屏幕响应式断点的最小宽度（单位 px）
   * @descEN Minimum width of the medium screen breakpoint in pixels.
   */
  screenMDMin: number;
  /**
   * @nameZH 中屏幕最大宽度
   * @nameEN MD Screen Max Width
   * @desc 中等屏幕响应式断点的最大宽度（单位 px）
   * @descEN Maximum width of the medium screen breakpoint in pixels.
   */
  screenMDMax: number;
  /**
   * @nameZH 大屏幕断点
   * @nameEN LG Screen Breakpoint
   * @desc 大屏幕响应式断点宽度（单位 px）
   * @descEN Large screen responsive breakpoint width in pixels.
   */
  screenLG: number;
  /**
   * @nameZH 大屏幕最小宽度
   * @nameEN LG Screen Min Width
   * @desc 大屏幕响应式断点的最小宽度（单位 px）
   * @descEN Minimum width of the large screen breakpoint in pixels.
   */
  screenLGMin: number;
  /**
   * @nameZH 大屏幕最大宽度
   * @nameEN LG Screen Max Width
   * @desc 大屏幕响应式断点的最大宽度（单位 px）
   * @descEN Maximum width of the large screen breakpoint in pixels.
   */
  screenLGMax: number;
  /**
   * @nameZH 特大屏幕断点
   * @nameEN XL Screen Breakpoint
   * @desc 特大屏幕响应式断点宽度（单位 px）
   * @descEN Extra-large screen responsive breakpoint width in pixels.
   */
  screenXL: number;
  /**
   * @nameZH 特大屏幕最小宽度
   * @nameEN XL Screen Min Width
   * @desc 特大屏幕响应式断点的最小宽度（单位 px）
   * @descEN Minimum width of the extra-large screen breakpoint in pixels.
   */
  screenXLMin: number;
  /**
   * @nameZH 特大屏幕最大宽度
   * @nameEN XL Screen Max Width
   * @desc 特大屏幕响应式断点的最大宽度（单位 px）
   * @descEN Maximum width of the extra-large screen breakpoint in pixels.
   */
  screenXLMax: number;
  /**
   * @nameZH 超大屏幕断点
   * @nameEN XXL Screen Breakpoint
   * @desc 超大屏幕响应式断点宽度（单位 px）
   * @descEN Extra-extra-large screen responsive breakpoint width in pixels.
   */
  screenXXL: number;
  /**
   * @nameZH 超大屏幕最小宽度
   * @nameEN XXL Screen Min Width
   * @desc 超大屏幕响应式断点的最小宽度（单位 px）
   * @descEN Minimum width of the extra-extra-large screen breakpoint in pixels.
   */
  screenXXLMin: number;
  /**
   * @nameZH 超大屏幕最大宽度
   * @nameEN XXL Screen Max Width
   * @desc 超大屏幕响应式断点的最大宽度（单位 px）
   * @descEN Maximum width of the extra-extra-large screen breakpoint in pixels.
   */
  screenXXLMax: number;
  /**
   * @nameZH 极大屏幕断点
   * @nameEN XXXL Screen Breakpoint
   * @desc 极大屏幕响应式断点宽度（单位 px）
   * @descEN Triple-extra-large screen responsive breakpoint width in pixels.
   */
  screenXXXL: number;
  /**
   * @nameZH 极大屏幕最小宽度
   * @nameEN XXXL Screen Min Width
   * @desc 极大屏幕响应式断点的最小宽度（单位 px）
   * @descEN Minimum width of the triple-extra-large screen breakpoint in pixels.
   */
  screenXXXLMin: number;

  /**
   * @nameZH 控件临时外轮廓色
   * @nameEN Control Temporary Outline Color
   * @desc 用于默认按钮（DefaultButton）、开关（Switch）等具有默认轮廓的控件外轮廓颜色
   * @descEN Temporary outline color used for components with a default outline such as DefaultButton and Switch.
   */
  controlTmpOutline: string;

  // FIXME: component box-shadow, should be removed
  /** @internal */
  boxShadowPopoverArrow: string;
  /** @internal */
  boxShadowCard: string;
  /** @internal */
  boxShadowDrawerRight: string;
  /** @internal */
  boxShadowDrawerLeft: string;
  /** @internal */
  boxShadowDrawerUp: string;
  /** @internal */
  boxShadowDrawerDown: string;
  /** @internal */
  boxShadowTabsOverflowLeft: string;
  /** @internal */
  boxShadowTabsOverflowRight: string;
  /** @internal */
  boxShadowTabsOverflowTop: string;
  /** @internal */
  boxShadowTabsOverflowBottom: string;
}
