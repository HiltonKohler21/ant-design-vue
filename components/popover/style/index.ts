import type { CSSProperties } from 'vue';
import type { CSSInterpolation } from '../../_util/cssinjs';
import { unit } from '../../_util/cssinjs';
import { initZoomMotion } from '../../style/motion';
import type { FullToken, GenerateStyle, PresetColorType } from '../../theme/internal';
import type { GlobalToken } from '../../theme/interface';
import { genComponentStyleHook, mergeToken, PresetColors } from '../../theme/internal';
import { resetComponent } from '../../style';
import getArrowStyle from '../../style/placementArrow';

export interface ComponentToken {
  /**
   * @deprecated Please use `titleMinWidth` instead
   * @desc 气泡卡片宽度
   * @descEN Width of Popover
   */
  width?: number | string;
  /**
   * @deprecated Please use `titleMinWidth` instead
   * @desc 气泡卡片最小宽度
   * @descEN Min width of Popover
   */
  minWidth?: number | string;
  /**
   * @desc 气泡卡片标题最小宽度
   * @descEN Min width of Popover title
   */
  titleMinWidth: number | string;
  /**
   * @desc 气泡卡片 z-index
   * @descEN z-index of Popover
   */
  zIndexPopup: number;
  /**
   * @desc 气泡卡片容器内边距
   * @descEN Inner padding of Popover
   */
  innerPadding: CSSProperties['padding'];
  /**
   * @desc 气泡卡片标题内边距
   * @descEN Padding of Popover title
   */
  titlePadding: CSSProperties['padding'];
  /**
   * @desc 气泡卡片标题下边距
   * @descEN Margin bottom of Popover title
   */
  titleMarginBottom: number;
  /**
   * @desc 气泡卡片标题下边框
   * @descEN Border bottom of Popover title
   */
  titleBorderBottom: string;
  /**
   * @desc 气泡卡片内容区域内边距
   * @descEN Padding of Popover inner content
   */
  innerContentPadding: CSSProperties['padding'];
}

/**
 * @desc Popover 组件的 Token
 * @descEN Token for Popover component
 */
export type PopoverToken = FullToken<'Popover'> & {
  /**
   * @desc 气泡卡片背景色
   * @descEN Background color of Popover
   */
  popoverBg: string;
  /**
   * @desc 气泡卡片文字颜色
   * @descEN Text color of Popover
   */
  popoverColor: string;
};

const genBaseStyle = (
  token: PopoverToken,
  overrideComponentToken?: Partial<ComponentToken>,
): CSSInterpolation => {
  const {
    componentCls,
    popoverBg,
    popoverColor,
    width,
    minWidth,
    titleMinWidth,
    fontWeightStrong,
    innerPadding,
    titlePadding,
    titleMarginBottom,
    titleBorderBottom,
    innerContentPadding,
    boxShadowSecondary,
    colorTextHeading,
    borderRadiusLG: borderRadius,
    zIndexPopup,
    colorBgElevated,
  } = token;

  const resolvedTitleMinWidth =
    overrideComponentToken?.minWidth !== undefined
      ? minWidth
      : overrideComponentToken?.width !== undefined
      ? width
      : titleMinWidth;

  return [
    {
      [componentCls]: {
        ...resetComponent(token),
        position: 'absolute',
        top: 0,
        // use `left` to fix https://github.com/ant-design/ant-design/issues/39195
        left: {
          _skip_check_: true,
          value: 0,
        },
        zIndex: zIndexPopup,
        fontWeight: 'normal',
        whiteSpace: 'normal',
        textAlign: 'start',
        cursor: 'auto',
        userSelect: 'text',
        '--antd-arrow-background-color': colorBgElevated,
        width: 'max-content',
        maxWidth: '100vw',

        '&-rtl': {
          direction: 'rtl',
        },

        '&-hidden': {
          display: 'none',
        },

        [`${componentCls}-content`]: {
          position: 'relative',
        },

        [`${componentCls}-inner`]: {
          backgroundColor: popoverBg,
          backgroundClip: 'padding-box',
          borderRadius,
          boxShadow: boxShadowSecondary,
          padding: innerPadding,
        },

        [`${componentCls}-title`]: {
          minWidth: resolvedTitleMinWidth,
          marginBottom: titleMarginBottom,
          color: colorTextHeading,
          fontWeight: fontWeightStrong,
          borderBottom: titleBorderBottom,
          padding: titlePadding,
        },

        [`${componentCls}-inner-content`]: {
          color: popoverColor,
          padding: innerContentPadding,
        },
      },
    },

    // Arrow Style
    getArrowStyle(token, { colorBg: 'var(--antd-arrow-background-color)' }),

    // Pure Render
    {
      [`${componentCls}-pure`]: {
        position: 'relative',
        maxWidth: 'none',
        margin: token.sizePopupArrow,
        display: 'inline-block',
        verticalAlign: 'top',

        [`${componentCls}-content`]: {
          display: 'block',
          width: '100%',
        },
      },
    },
  ];
};

const genColorStyle: GenerateStyle<PopoverToken> = token => {
  const { componentCls } = token;

  return {
    [componentCls]: PresetColors.map((colorKey: keyof PresetColorType) => {
      const lightColor = token[`${colorKey}-6`];
      return {
        [`&${componentCls}-${colorKey}`]: {
          '--antd-arrow-background-color': lightColor,
          [`${componentCls}-inner`]: {
            backgroundColor: lightColor,
          },
          [`${componentCls}-arrow`]: {
            background: 'transparent',
          },
        },
      };
    }),
  };
};

export const prepareComponentToken = (token: GlobalToken): ComponentToken => {
  const {
    lineWidth,
    controlHeight,
    fontSize,
    lineHeight,
    padding,
    wireframe,
    zIndexPopupBase,
    marginXS,
    lineType,
    colorSplit,
    paddingSM,
  } = token;

  const fontHeight = Math.round(fontSize * lineHeight);
  const titlePaddingBlockDist = controlHeight - fontHeight;
  const popoverTitlePaddingBlockTop = titlePaddingBlockDist / 2;
  const popoverTitlePaddingBlockBottom = titlePaddingBlockDist / 2 - lineWidth;
  const popoverPaddingHorizontal = padding;

  return {
    width: 177,
    minWidth: 177,
    titleMinWidth: 177,
    zIndexPopup: zIndexPopupBase + 30,
    innerPadding: wireframe ? 0 : 12,
    titleMarginBottom: wireframe ? 0 : marginXS,
    titlePadding: wireframe
      ? `${unit(popoverTitlePaddingBlockTop)} ${unit(popoverPaddingHorizontal)} ${unit(
          popoverTitlePaddingBlockBottom,
        )}`
      : 0,
    titleBorderBottom: wireframe ? `${unit(lineWidth)} ${lineType} ${colorSplit}` : 'none',
    innerContentPadding: wireframe ? `${unit(paddingSM)} ${unit(popoverPaddingHorizontal)}` : 0,
  };
};

export default genComponentStyleHook(
  'Popover',
  (token, { overrideComponentToken }) => {
    const { colorBgElevated, colorText } = token;

    const popoverToken = mergeToken<PopoverToken>(token, {
      popoverBg: colorBgElevated,
      popoverColor: colorText,
    });

    return [
      genBaseStyle(popoverToken, overrideComponentToken),
      genColorStyle(popoverToken),
      initZoomMotion(popoverToken, 'zoom-big'),
    ];
  },
  prepareComponentToken,
);
