export interface ColorNeutralMapToken {
  /**
   * @internal
   */
  colorTextBase: string;

  /**
   * @internal
   */
  colorBgBase: string;

  // ----------   Text   ---------- //

  /**
   * @nameZH 一级文本色
   * @nameEN Default Text Color
   * @desc 最深的文本色。为了符合W3C标准，默认的文本颜色使用了该色，同时这个颜色也是最深的中性色。
   * @descEN Default text color which complies with W3C standards, and this color is also the darkest neutral color.
   */
  colorText: string;

  /**
   * @nameZH 二级文本色
   * @nameEN Secondary Text Color
   * @desc 作为第二梯度的文本色，一般用在不那么需要强化文本颜色的场景，例如 Label 文本、Menu 的文本选中态等场景。
   * @descEN The second level of text color is generally used in scenarios where text color does not need to be emphasized, such as Label text, Menu text selection, etc.
   */
  colorTextSecondary: string;

  /**
   * @nameZH 三级文本色
   * @nameEN Tertiary Text Color
   * @desc 第三级文本色一般用于描述性文本，例如表单的中的补充说明文本、列表的描述性文本等场景。
   * @descEN The third level of text color is generally used for descriptive text, such as form supplementary explanation text, list description text, etc.
   */
  colorTextTertiary: string;

  /**
   * @nameZH 四级文本色
   * @nameEN Quaternary Text Color
   * @desc 第四级文本色是最浅的文本色，例如表单的输入提示文本、禁用色文本等。
   * @descEN The fourth and lightest level of text color, used for placeholder text, disabled text, etc.
   */
  colorTextQuaternary: string;

  // ----------   Border   ---------- //

  /**
   * @nameZH 一级边框色
   * @nameEN Default Border Color
   * @desc 默认使用的边框颜色, 用于分割不同的元素，例如：表单的分割线、卡片的分割线等。
   * @descEN Default border color, used to separate different elements, such as: form separator, card separator, etc.
   */
  colorBorder: string;

  /**
   * @nameZH 二级边框色
   * @nameEN Secondary Border Color
   * @desc 比默认使用的边框色要浅一级，此颜色和 colorSplit 的颜色一致。使用的是实色。
   * @descEN Slightly lighter than the default border color, this color is the same as `colorSplit`. Solid color is used.
   */
  colorBorderSecondary: string;

  /**
   * @nameZH 禁用态边框颜色
   * @nameEN Disabled Border Color
   * @desc 控制元素在禁用状态下的边框颜色。
   * @descEN Control the border color of elements in the disabled state.
   */
  colorBorderDisabled: string;

  // ----------   Fill   ---------- //

  /**
   * @nameZH 一级填充色
   * @nameEN Default Fill Color
   * @desc 最深的填充色，用于拉开与二、三级填充色的区分度，目前只用在 Slider 的 hover 效果。
   * @descEN The darkest fill color, used to distinguish from secondary and tertiary fill colors, currently used for Slider hover effect.
   */
  colorFill: string;

  /**
   * @nameZH 二级填充色
   * @nameEN Secondary Fill Color
   * @desc 二级填充色可以较为明显地勾勒出元素形体，如 Rate、Skeleton 等。也可以作为三级填充色的 Hover 状态，如 Table 等。
   * @descEN Secondary fill color clearly outlines element shapes such as Rate and Skeleton, and also serves as the hover state of tertiary fill color such as in Table.
   */
  colorFillSecondary: string;

  /**
   * @nameZH 三级填充色
   * @nameEN Tertiary Fill Color
   * @desc 三级填充色用于勾勒出元素形体的场景，如 Slider、Segmented 等。如无强调需求的情况下，建议使用三级填色作为默认填色。
   * @descEN Tertiary fill color is used to outline element shapes such as Slider and Segmented. Recommended as the default fill color when no extra emphasis is needed.
   */
  colorFillTertiary: string;

  /**
   * @nameZH 四级填充色
   * @nameEN Quaternary Fill Color
   * @desc 最弱一级的填充色，适用于不易引起注意的色块，例如斑马纹、区分边界的色块等。
   * @descEN The lightest fill color, suitable for subtle color blocks such as zebra stripes and boundary-distinguishing areas.
   */
  colorFillQuaternary: string;

  // ----------   Surface   ---------- //

  /**
   * @nameZH 布局背景色
   * @nameEN Layout Background Color
   * @desc 该色用于页面整体布局的背景色，只有需要在页面中处于 B1 的视觉层级时才会使用该 token，其他用法都是错误的
   * @descEN Background color for the overall page layout. Use this token only when the element sits at the B1 visual hierarchy level.
   */
  colorBgLayout: string;

  /**
   * @nameZH 组件容器背景色
   * @nameEN Container Background Color
   * @desc 组件的容器背景色，例如：默认按钮、输入框等。务必不要将其与 `colorBgElevated` 混淆。
   * @descEN Background color of component containers such as default buttons and inputs. Do not confuse with `colorBgElevated`.
   */
  colorBgContainer: string;

  /**
   * @nameZH 浮层容器背景色
   * @nameEN Elevated Container Background Color
   * @desc 浮层容器背景色，在暗色模式下该 token 的色值会比 `colorBgContainer` 要亮一些。例如：模态框、弹出框、菜单等。
   * @descEN Background color of elevated containers such as Modal, Popover, and Menu. In dark mode, this color is slightly lighter than `colorBgContainer`.
   */
  colorBgElevated: string;

  /**
   * @nameZH 引起注意的背景色
   * @nameEN Spotlight Background Color
   * @desc 该色用于引起用户强烈关注注意的背景色，目前只用在 Tooltip 的背景色上。
   * @descEN Background color used to draw strong user attention, currently used as the background color of Tooltip.
   */
  colorBgSpotlight: string;

  /**
   * @nameZH 毛玻璃容器背景色
   * @nameEN Frosted Glass Background Color
   * @desc 控制毛玻璃容器的背景色，通常为透明色。
   * @descEN Control the background color of frosted glass containers, usually transparent.
   */
  colorBgBlur: string;

  /**
   * @nameZH 实心背景色
   * @nameEN Solid Background Color
   * @desc 实心的背景颜色，常用于默认实心按钮或实心标签的背景色。
   * @descEN Solid background color, commonly used for default solid buttons or solid tags.
   */
  colorBgSolid: string;

  /**
   * @nameZH 实心背景激活态颜色
   * @nameEN Solid Background Active Color
   * @desc 实心的背景颜色激活态，常用于默认实心按钮的 active 效果。
   * @descEN Active state of solid background color, commonly used for default solid button active state.
   */
  colorBgSolidActive: string;

  /**
   * @nameZH 实心背景悬浮态颜色
   * @nameEN Solid Background Hover Color
   * @desc 实心的背景颜色悬浮态，常用于默认实心按钮的 hover 效果。
   * @descEN Hover state of solid background color, commonly used for default solid button hover state.
   */
  colorBgSolidHover: string;
}

/**
 * 品牌色梯度变量
 */
interface ColorPrimaryMapToken {
  /**
   * @nameZH 品牌主色
   * @nameEN Brand Primary Color
   * @desc 品牌色是体现产品特性和传播理念最直观的视觉元素之一，用于产品的主色调、主按钮、主图标、主文本等
   * @descEN Brand color is one of the most direct visual elements reflecting product identity, used for primary theme accents, primary buttons, icons, and text.
   */
  colorPrimary: string; // 6

  /**
   * @nameZH 主色浅色背景色
   * @nameEN Light Background Color of Primary Color
   * @desc 主色浅色背景颜色，一般用于视觉层级较弱的选中状态。
   * @descEN Light background color of primary color, usually used for weak visual level selection state.
   */
  colorPrimaryBg: string; // 1

  /**
   * @nameZH 主色浅色背景悬浮态
   * @nameEN Hover State of Light Primary Background
   * @desc 与主色浅色背景颜色相对应的悬浮态颜色。
   * @descEN Hover state color corresponding to the light background color of the primary color.
   */
  colorPrimaryBgHover: string; // 2

  /**
   * @nameZH 主色描边色
   * @nameEN Border Color of Primary Color
   * @desc 主色梯度下的描边用色，用在 Slider 组件的描边上
   * @descEN Border color in the primary color palette, used for borders of components such as Slider.
   */
  colorPrimaryBorder: string; // 3

  /**
   * @nameZH 主色描边色悬浮态
   * @nameEN Hover State of Primary Border Color
   * @desc 主色梯度下的描边用色的悬浮态，Slider 、Button 等组件的描边 Hover 时会使用
   * @descEN Hover state of the border color in the primary color palette, used when hovering borders of components such as Slider and Button.
   */
  colorPrimaryBorderHover: string; // 4

  /**
   * @nameZH 主色悬浮态
   * @nameEN Hover State of Primary Color
   * @desc 主色梯度下的悬浮态，使用频率很高
   * @descEN Hover state of the primary color in the primary color palette, used very frequently.
   */
  colorPrimaryHover: string; // 5

  /**
   * @nameZH 主色激活态
   * @nameEN Active State of Primary Color
   * @desc 主色梯度下的深色激活态
   * @descEN Dark active state of the primary color in the primary color palette.
   */
  colorPrimaryActive: string; // 7

  /**
   * @nameZH 主色文本悬浮态
   * @nameEN Hover State of Primary Color Text
   * @desc 主色梯度下的文本悬浮态
   * @descEN Hover state of text color in the primary color palette.
   */
  colorPrimaryTextHover: string; // 8

  /**
   * @nameZH 主色文本
   * @nameEN Text Color of Primary Color
   * @desc 主色梯度下的文本颜色
   * @descEN Text color in the primary color palette.
   */
  colorPrimaryText: string; // 9

  /**
   * @nameZH 主色文本激活态
   * @nameEN Active State of Primary Color Text
   * @desc 主色梯度下的文本激活态
   * @descEN Active state of text color in the primary color palette.
   */
  colorPrimaryTextActive: string; // 10
}

interface ColorSuccessMapToken {
  /**
   * @nameZH 成功色的浅色背景颜色
   * @nameEN Light Background Color of Success Color
   * @desc 成功色的浅色背景颜色，用于 Tag 和 Alert 的成功态背景色
   * @descEN Light background color of success color, used for Tag and Alert success state background color
   */
  colorSuccessBg: string; // 1

  /**
   * @nameZH 成功色的浅色背景色悬浮态
   * @nameEN Hover State Color of Light Success Background
   * @desc 成功色浅色背景颜色，一般用于视觉层级较弱的选中状态，不过 antd 目前没有使用到该 token
   * @descEN Light background color of success color, but antd does not use this token currently
   */
  colorSuccessBgHover: string; // 2

  /**
   * @nameZH 成功色的描边色
   * @nameEN Border Color of Success Color
   * @desc 成功色的描边色，用于 Tag 和 Alert 的成功态描边色
   * @descEN Border color of success color, used for Tag and Alert success state borders.
   */
  colorSuccessBorder: string; // 3

  /**
   * @nameZH 成功色的描边色悬浮态
   * @nameEN Hover State of Success Border Color
   * @desc 成功色的描边色悬浮态
   * @descEN Hover state of the border color of success color.
   */
  colorSuccessBorderHover: string; // 4

  /**
   * @nameZH 成功色的深色悬浮态
   * @nameEN Hover State of Success Color
   * @desc 成功色的深色悬浮态
   * @descEN Dark hover state of success color.
   */
  colorSuccessHover: string; // 5

  /**
   * @nameZH 成功色
   * @nameEN Success Color
   * @desc 默认的成功色，如 Result、Progress 等组件中都有使用该颜色
   * @descEN Default success color, used in components such as Result and Progress.
   */
  colorSuccess: string; // 6

  /**
   * @nameZH 成功色的深色激活态
   * @nameEN Active State of Success Color
   * @desc 成功色的深色激活态
   * @descEN Dark active state of success color.
   */
  colorSuccessActive: string; // 7

  /**
   * @nameZH 成功色的文本悬浮态
   * @nameEN Hover State of Success Text Color
   * @desc 成功色的文本悬浮态
   * @descEN Hover state of text color for success status.
   */
  colorSuccessTextHover: string; // 8

  /**
   * @nameZH 成功色的文本默认态
   * @nameEN Text Color of Success Color
   * @desc 成功色的文本默认态
   * @descEN Default text color for success status.
   */
  colorSuccessText: string; // 9

  /**
   * @nameZH 成功色的文本激活态
   * @nameEN Active State of Success Text Color
   * @desc 成功色的文本激活态
   * @descEN Active state of text color for success status.
   */
  colorSuccessTextActive: string; // 10
}

interface ColorWarningMapToken {
  /**
   * @nameZH 警戒色的浅色背景颜色
   * @nameEN Light Background Color of Warning Color
   * @desc 警戒色的浅色背景颜色，用于 Tag 和 Alert 等组件的警告态背景色
   * @descEN Light background color of warning color, used for Tag and Alert warning state backgrounds.
   */
  colorWarningBg: string; // 1

  /**
   * @nameZH 警戒色的浅色背景色悬浮态
   * @nameEN Hover State of Light Warning Background
   * @desc 警戒色的浅色背景色悬浮态
   * @descEN Hover state of the light background color of warning color.
   */
  colorWarningBgHover: string; // 2

  /**
   * @nameZH 警戒色的描边色
   * @nameEN Border Color of Warning Color
   * @desc 警戒色的描边色
   * @descEN Border color of warning color.
   */
  colorWarningBorder: string; // 3

  /**
   * @nameZH 警戒色的描边色悬浮态
   * @nameEN Hover State of Warning Border Color
   * @desc 警戒色的描边色悬浮态
   * @descEN Hover state of the border color of warning color.
   */
  colorWarningBorderHover: string; // 4

  /**
   * @nameZH 警戒色的深色悬浮态
   * @nameEN Hover State of Warning Color
   * @desc 警戒色的深色悬浮态
   * @descEN Dark hover state of warning color.
   */
  colorWarningHover: string; // 5

  /**
   * @nameZH 警戒色
   * @nameEN Warning Color
   * @desc 最常用的警戒色，例如 Notification、 Alert等警告类组件或 Input 输入类等组件会使用该颜色
   * @descEN Most commonly used warning color, used in alert components such as Notification and Alert, as well as control components like Input.
   */
  colorWarning: string; // 6

  /**
   * @nameZH 警戒色的深色激活态
   * @nameEN Active State of Warning Color
   * @desc 警戒色的深色激活态
   * @descEN Dark active state of warning color.
   */
  colorWarningActive: string; // 7

  /**
   * @nameZH 警戒色的文本悬浮态
   * @nameEN Hover State of Warning Text Color
   * @desc 警戒色的文本悬浮态
   * @descEN Hover state of text color for warning status.
   */
  colorWarningTextHover: string; // 8

  /**
   * @nameZH 警戒色的文本默认态
   * @nameEN Text Color of Warning Color
   * @desc 警戒色的文本默认态
   * @descEN Default text color for warning status.
   */
  colorWarningText: string; // 9

  /**
   * @nameZH 警戒色的文本激活态
   * @nameEN Active State of Warning Text Color
   * @desc 警戒色的文本激活态
   * @descEN Active state of text color for warning status.
   */
  colorWarningTextActive: string; // 10
}

interface ColorInfoMapToken {
  /**
   * @nameZH 信息色的浅色背景颜色
   * @nameEN Light Background Color of Info Color
   * @desc 信息色的浅色背景颜色
   * @descEN Light background color of info color.
   */
  colorInfoBg: string; // 1

  /**
   * @nameZH 信息色的浅色背景色悬浮态
   * @nameEN Hover State of Light Info Background
   * @desc 信息色的浅色背景色悬浮态
   * @descEN Hover state of the light background color of info color.
   */
  colorInfoBgHover: string; // 2

  /**
   * @nameZH 信息色的描边色
   * @nameEN Border Color of Info Color
   * @desc 信息色的描边色，用于 Tag 和 Alert 等组件的信息态描边色
   * @descEN Border color of info color, used for Tag and Alert info state borders.
   */
  colorInfoBorder: string; // 3

  /**
   * @nameZH 信息色的描边色悬浮态
   * @nameEN Hover State of Info Border Color
   * @desc 信息色的描边色悬浮态
   * @descEN Hover state of the border color of info color.
   */
  colorInfoBorderHover: string; // 4

  /**
   * @nameZH 信息色的深色悬浮态
   * @nameEN Hover State of Info Color
   * @desc 信息色的深色悬浮态
   * @descEN Dark hover state of info color.
   */
  colorInfoHover: string; // 5

  /**
   * @nameZH 信息色
   * @nameEN Info Color
   * @desc 默认的信息色，用于表示提示与信息类状态
   * @descEN Default info color, used to represent informational states.
   */
  colorInfo: string; // 6

  /**
   * @nameZH 信息色的深色激活态
   * @nameEN Active State of Info Color
   * @desc 信息色的深色激活态
   * @descEN Dark active state of info color.
   */
  colorInfoActive: string; // 7

  /**
   * @nameZH 信息色的文本悬浮态
   * @nameEN Hover State of Info Text Color
   * @desc 信息色的文本悬浮态
   * @descEN Hover state of text color for info status.
   */
  colorInfoTextHover: string; // 8

  /**
   * @nameZH 信息色的文本默认态
   * @nameEN Text Color of Info Color
   * @desc 信息色的文本默认态
   * @descEN Default text color for info status.
   */
  colorInfoText: string; // 9

  /**
   * @nameZH 信息色的文本激活态
   * @nameEN Active State of Info Text Color
   * @desc 信息色的文本激活态
   * @descEN Active state of text color for info status.
   */
  colorInfoTextActive: string; // 10
}

interface ColorErrorMapToken {
  /**
   * @nameZH 错误色的浅色背景颜色
   * @nameEN Light Background Color of Error Color
   * @desc 错误色的浅色背景颜色，用于 Tag 和 Alert 等组件的错误态背景色
   * @descEN Light background color of error color, used for Tag and Alert error state backgrounds.
   */
  colorErrorBg: string; // 1

  /**
   * @nameZH 错误色的浅色背景色悬浮态
   * @nameEN Hover State of Light Error Background
   * @desc 错误色的浅色背景色悬浮态
   * @descEN Hover state of the light background color of error color.
   */
  colorErrorBgHover: string; // 2

  /**
   * @nameZH 错误色的浅色填充背景色悬浮态
   * @nameEN Hover State of Filled Error Background
   * @desc 错误色的浅色填充背景色悬浮态，目前主要用于危险填充按钮的 hover 效果。
   * @descEN Hover state of filled error background color, mainly used for danger filled buttons.
   */
  colorErrorBgFilledHover: string;

  /**
   * @nameZH 错误色的浅色背景色激活态
   * @nameEN Active State of Light Error Background
   * @desc 错误色的浅色背景色激活态
   * @descEN Active state of the light background color of error color.
   */
  colorErrorBgActive: string; // 3

  /**
   * @nameZH 错误色的描边色
   * @nameEN Border Color of Error Color
   * @desc 错误色的描边色，用于 Tag 和 Alert 等组件的错误态描边色
   * @descEN Border color of error color, used for Tag and Alert error state borders.
   */
  colorErrorBorder: string; // 3

  /**
   * @nameZH 错误色的描边色悬浮态
   * @nameEN Hover State of Error Border Color
   * @desc 错误色的描边色悬浮态
   * @descEN Hover state of the border color of error color.
   */
  colorErrorBorderHover: string; // 4

  /**
   * @nameZH 错误色的深色悬浮态
   * @nameEN Hover State of Error Color
   * @desc 错误色的深色悬浮态
   * @descEN Dark hover state of error color.
   */
  colorErrorHover: string; // 5

  /**
   * @nameZH 错误色
   * @nameEN Error Color
   * @desc 默认的错误色，用于表示错误和危险状态
   * @descEN Default error color, used to represent error and danger states.
   */
  colorError: string; // 6

  /**
   * @nameZH 错误色的深色激活态
   * @nameEN Active State of Error Color
   * @desc 错误色的深色激活态
   * @descEN Dark active state of error color.
   */
  colorErrorActive: string; // 7

  /**
   * @nameZH 错误色的文本悬浮态
   * @nameEN Hover State of Error Text Color
   * @desc 错误色的文本悬浮态
   * @descEN Hover state of text color for error status.
   */
  colorErrorTextHover: string; // 8

  /**
   * @nameZH 错误色的文本默认态
   * @nameEN Text Color of Error Color
   * @desc 错误色的文本默认态
   * @descEN Default text color for error status.
   */
  colorErrorText: string; // 9

  /**
   * @nameZH 错误色的文本激活态
   * @nameEN Active State of Error Text Color
   * @desc 错误色的文本激活态
   * @descEN Active state of text color for error status.
   */
  colorErrorTextActive: string; // 10
}

export interface ColorMapToken
  extends ColorNeutralMapToken,
    ColorPrimaryMapToken,
    ColorSuccessMapToken,
    ColorWarningMapToken,
    ColorErrorMapToken,
    ColorInfoMapToken {
  /**
   * @nameZH 纯白色
   * @nameEN Pure White
   * @desc 不随主题变化的纯白色
   * @descEN Pure white color don't changed by theme
   * @default #FFFFFF
   */
  colorWhite: string;

  /**
   * @nameZH 浮层的背景蒙层颜色
   * @nameEN Background color of the mask
   * @desc 浮层的背景蒙层颜色，用于遮罩浮层下面的内容，Modal、Drawer 等组件的蒙层使用的是该 token
   * @descEN The background color of the mask, used to cover the content below the mask, Modal, Drawer and other components use this token
   */
  colorBgMask: string;

  /**
   * @nameZH 纯黑色
   * @desc 不随主题变化的纯黑色
   * @default #0000
   */
  // colorBlack: string;
}
