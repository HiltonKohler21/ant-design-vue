import { unit } from '../../_util/cssinjs';
import type { FullToken, GenerateStyle } from '../../theme/internal';
import type { GlobalToken } from '../../theme/interface';
import { genComponentStyleHook } from '../../theme/internal';
import { resetComponent } from '../../style';

export interface ComponentToken {
  /**
   * @desc ColorPicker 宽度
   * @descEN Width of ColorPicker
   */
  colorPickerWidth: number;
  /**
   * @desc ColorPicker 内嵌阴影
   * @descEN Inset shadow of ColorPicker
   */
  colorPickerInsetShadow: string;
  /**
   * @desc ColorPicker 处理器尺寸
   * @descEN Handler size of ColorPicker
   */
  colorPickerHandlerSize: number;
  /**
   * @desc ColorPicker 小号处理器尺寸
   * @descEN Small handler size of ColorPicker
   */
  colorPickerHandlerSizeSM: number;
  /**
   * @desc ColorPicker 滑块高度
   * @descEN Slider height of ColorPicker
   */
  colorPickerSliderHeight: number;
  /**
   * @desc ColorPicker 预览尺寸
   * @descEN Preview size of ColorPicker
   */
  colorPickerPreviewSize: number;
  /**
   * @desc ColorPicker Alpha 输入宽度
   * @descEN Alpha input width of ColorPicker
   */
  colorPickerAlphaInputWidth: number;
  /**
   * @desc ColorPicker 输入数字处理器宽度
   * @descEN Input number handle width of ColorPicker
   */
  colorPickerInputNumberHandleWidth: number;
  /**
   * @desc ColorPicker 预设颜色尺寸
   * @descEN Preset color size of ColorPicker
   */
  colorPickerPresetColorSize: number;
}

type ColorPickerToken = FullToken<'ColorPicker'>;

const genColorPickerStyle: GenerateStyle<ColorPickerToken, any> = token => {
  const { componentCls } = token;
  const panelCls = `${componentCls}-panel`;

  return {
    [componentCls]: {
      ...resetComponent(token),
      display: 'inline-block',
      maxWidth: '100%',

      // Trigger
      [`${componentCls}-trigger, &-trigger`]: {
        display: 'inline-flex',
        alignItems: 'center',
        maxWidth: '100%',
        boxSizing: 'border-box',
        borderRadius: token.borderRadiusSM,
        border: `${unit(token.lineWidth)} ${token.lineType} ${token.colorBorder}`,
        background: token.colorBgContainer,
        cursor: 'pointer',
        transition: `all ${token.motionDurationMid}`,
        padding: '3px',

        '&:hover': {
          borderColor: token.colorPrimaryHover,
        },
        '&-active, &:focus': {
          borderColor: token.colorPrimary,
          boxShadow: `0 0 0 2px ${token.controlOutline}`,
        },
        '&-disabled': {
          cursor: 'not-allowed',
          background: token.colorBgContainerDisabled,
          borderColor: token.colorBorder,
          opacity: 0.65,
        },

        // Color Block
        [`${componentCls}-color-block, ${componentCls}-trigger-color`]: {
          position: 'relative',
          flexShrink: 0,
          width: token.controlHeightSM,
          height: token.controlHeightSM,
          borderRadius: token.borderRadiusXS,
          overflow: 'hidden',
          boxSizing: 'border-box',
          boxShadow: token.colorPickerInsetShadow,
          backgroundImage: `conic-gradient(rgba(0, 0, 0, 0.08) 0 25%, transparent 0 50%, rgba(0, 0, 0, 0.08) 0 75%, transparent 0)`,
          backgroundSize: '8px 8px',

          [`${componentCls}-color-block-inner`]: {
            width: '100%',
            height: '100%',
            borderRadius: 'inherit',
            boxShadow: `inset 0 0 0 ${unit(token.lineWidth)} ${token.colorFillSecondary}`,
          },

          [`${componentCls}-clear`]: {
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: token.fontSizeSM,
            color: token.colorError,
            fontWeight: 'bold',
          },
        },

        // Prefix
        [`${componentCls}-trigger-prefix`]: {
          flexShrink: 0,
          marginInlineEnd: token.marginXXS,
          display: 'inline-flex',
          alignItems: 'center',
          color: token.colorTextSecondary,
        },

        // Text
        [`${componentCls}-trigger-text`]: {
          minWidth: 0,
          margin: `0 ${unit(token.marginXS)} 0 ${unit(token.marginXS)}`,
          fontSize: token.fontSizeSM,
          color: token.colorText,
          lineHeight: token.lineHeightSM,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        },

        // Clear button
        [`${componentCls}-trigger-clear`]: {
          flexShrink: 0,
          marginInlineEnd: token.marginXXS,
          fontSize: token.fontSizeSM,
          color: token.colorTextSecondary,
          cursor: 'pointer',
          lineHeight: 1,
          transition: `color ${token.motionDurationMid}`,
          '&:hover': {
            color: token.colorText,
          },
        },
      },

      // RTL
      '&-rtl': {
        direction: 'rtl',
        [`${componentCls}-clear`]: {
          direction: 'ltr',
        },
      },

      // Sizes
      [`&${componentCls}-sm, &-sm`]: {
        [`${componentCls}-trigger, &-trigger`]: {
          padding: '2px',
          [`${componentCls}-color-block, ${componentCls}-trigger-color`]: {
            width: 16,
            height: 16,
          },
          [`${componentCls}-trigger-text`]: {
            fontSize: token.fontSizeSM,
            lineHeight: '16px',
            margin: '0 4px',
          },
        },
      },

      [`&${componentCls}-lg, &-lg`]: {
        [`${componentCls}-trigger, &-trigger`]: {
          padding: '4px',
          [`${componentCls}-color-block, ${componentCls}-trigger-color`]: {
            width: 30,
            height: 30,
          },
          [`${componentCls}-trigger-text`]: {
            fontSize: token.fontSize,
            margin: '0 8px',
          },
        },
      },
    },

    // Popover overlay styling
    [`${componentCls}-popover`]: {
      [`&${token.antCls}-popover ${token.antCls}-popover-inner`]: {
        padding: 0,
        overflow: 'hidden',
        borderRadius: token.borderRadiusLG,
        boxShadow: token.boxShadowSecondary,
        background: token.colorBgElevated,
      },
    },

    // PurePanel inline styling
    [`${componentCls}-pure`]: {
      display: 'inline-block',
      maxWidth: '100%',
      borderRadius: token.borderRadiusLG,
      boxShadow: token.boxShadowSecondary,
      background: token.colorBgElevated,
      overflow: 'hidden',

      [`${componentCls}-pure-container`]: {
        borderRadius: 'inherit',
      },
    },

    // Panel styling
    [panelCls]: {
      width: token.colorPickerWidth,
      padding: token.paddingSM,
      boxSizing: 'border-box',
      background: token.colorBgElevated,
      borderRadius: token.borderRadiusLG,
      '&-rtl': {
        direction: 'rtl',
      },

      // Saturation SV Board
      [`${panelCls}-sat`]: {
        position: 'relative',
        height: 160,
        borderRadius: token.borderRadiusSM,
        overflow: 'hidden',
        cursor: 'crosshair',
        userSelect: 'none',
        '&:focus-visible': {
          outline: `${unit(token.lineWidthFocus)} solid ${token.colorPrimaryBorder}`,
          outlineOffset: 1,
        },

        [`${panelCls}-sat-fill`]: {
          position: 'absolute',
          inset: 0,
          borderRadius: token.borderRadiusSM,
          boxShadow: token.colorPickerInsetShadow,
        },
        [`${panelCls}-sat-thumb`]: {
          position: 'absolute',
          width: token.colorPickerHandlerSize,
          height: token.colorPickerHandlerSize,
          boxSizing: 'border-box',
          transform: 'translate(-50%, -50%)',
          border: `${unit(token.lineWidthBold)} solid ${token.colorBgElevated}`,
          borderRadius: '50%',
          boxShadow: `${token.colorPickerInsetShadow}, 0 0 2px 1px rgba(0, 0, 0, 0.4)`,
          pointerEvents: 'none',
        },
      },

      // Sliders
      [`${panelCls}-sliders`]: {
        marginTop: token.marginSM,
        display: 'flex',
        flexDirection: 'column',
        gap: token.marginXS,
      },

      // Hue & Alpha sliders
      [`${panelCls}-hue, ${panelCls}-alpha`]: {
        position: 'relative',
        height: token.colorPickerSliderHeight,
        borderRadius: token.calc(token.colorPickerSliderHeight).div(2).equal(),
        cursor: 'pointer',
        userSelect: 'none',
        '&:focus-visible': {
          outline: `${unit(token.lineWidthFocus)} solid ${token.colorPrimaryBorder}`,
          outlineOffset: 1,
        },
      },

      [`${panelCls}-alpha`]: {
        backgroundImage: `conic-gradient(rgba(0, 0, 0, 0.08) 0 25%, transparent 0 50%, rgba(0, 0, 0, 0.08) 0 75%, transparent 0)`,
        backgroundSize: '8px 8px',
      },

      [`${panelCls}-hue-fill, ${panelCls}-alpha-fill`]: {
        position: 'absolute',
        inset: 0,
        borderRadius: token.calc(token.colorPickerSliderHeight).div(2).equal(),
        boxShadow: token.colorPickerInsetShadow,
      },

      [`${panelCls}-hue-thumb, ${panelCls}-alpha-thumb`]: {
        position: 'absolute',
        top: '50%',
        width: token.colorPickerHandlerSizeSM,
        height: token.colorPickerHandlerSizeSM,
        boxSizing: 'border-box',
        transform: 'translate(-50%, -50%)',
        border: `${unit(token.lineWidthBold)} solid ${token.colorBgElevated}`,
        borderRadius: '50%',
        boxShadow: `${token.colorPickerInsetShadow}, 0 0 2px 1px rgba(0, 0, 0, 0.4)`,
        pointerEvents: 'none',
      },

      // Preview block inside panel
      [`${componentCls}-color-block, ${panelCls}-preview`]: {
        width: token.colorPickerPreviewSize,
        height: token.colorPickerPreviewSize,
        borderRadius: token.borderRadiusSM,
        boxShadow: token.colorPickerInsetShadow,
        flex: 'none',
      },

      // Segmented mode
      [`${panelCls}-mode`]: {
        marginBottom: token.marginSM,
      },

      // Gradient slider
      [`${panelCls}-gradient-slider`]: {
        position: 'relative',
        marginBottom: token.marginSM,
        outline: 'none',

        [`${panelCls}-gradient-slider-bg`]: {
          position: 'relative',
          height: token.calc(token.colorPickerSliderHeight).mul(2).equal(),
          borderRadius: token.borderRadiusXS,
          boxShadow: token.colorPickerInsetShadow,
          cursor: 'crosshair',
        },
        [`${panelCls}-gradient-slider-handle`]: {
          position: 'absolute',
          top: '50%',
          width: token.colorPickerHandlerSizeSM,
          height: token.colorPickerHandlerSizeSM,
          boxSizing: 'border-box',
          transform: 'translate(-50%, -50%)',
          border: `${unit(token.lineWidthBold)} solid ${token.colorBgElevated}`,
          borderRadius: '50%',
          boxShadow: `${token.colorPickerInsetShadow}, 0 0 2px 1px rgba(0, 0, 0, 0.4)`,
          cursor: 'pointer',
          [`&-active`]: {
            boxShadow: `0 0 0 2px ${token.colorPrimary}`,
          },
        },
      },

      // Input section
      [`${panelCls}-input`]: {
        marginTop: token.marginSM,
        display: 'flex',
        alignItems: 'center',
        gap: token.marginXS,

        span: {
          fontSize: token.fontSizeSM,
          color: token.colorTextSecondary,
        },
        input: {
          flex: 1,
          minWidth: 0,
          height: token.controlHeightSM,
          padding: `0 ${unit(token.paddingXS)}`,
          border: `${unit(token.lineWidth)} ${token.lineType} ${token.colorBorder}`,
          borderRadius: token.borderRadiusXS,
          fontSize: token.fontSizeSM,
          color: token.colorText,
          background: token.colorBgContainer,
          outline: 'none',
          boxSizing: 'border-box',
          transition: `all ${token.motionDurationMid}`,
          '&:focus': {
            borderColor: token.colorPrimary,
            boxShadow: `0 0 0 2px ${token.controlOutline}`,
          },
        },
        [`${componentCls}-alpha-input, ${panelCls}-alpha-input`]: {
          flex: `0 0 ${unit(token.colorPickerAlphaInputWidth)}`,
          width: token.colorPickerAlphaInputWidth,
        },
        [`${componentCls}-steppers${token.antCls}-input-number`]: {
          [`${token.antCls}-input-number-handler-wrap, ${token.antCls}-input-number-actions`]: {
            width: token.colorPickerInputNumberHandleWidth,
          },
        },
      },

      // Presets
      [`${panelCls}-presets`]: {
        marginTop: token.marginSM,
        borderTop: `${unit(token.lineWidth)} ${token.lineType} ${token.colorSplit}`,
        paddingTop: token.paddingXS,

        [`${panelCls}-presets-label`]: {
          fontSize: token.fontSizeSM,
          color: token.colorTextSecondary,
          display: 'block',
          marginBottom: token.marginXXS,
        },
        [`${panelCls}-presets-colors`]: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: token.marginXXS,
        },
        [`${panelCls}-presets-color`]: {
          width: token.colorPickerPresetColorSize,
          height: token.colorPickerPresetColorSize,
          borderRadius: token.borderRadiusXS,
          border: `${unit(token.lineWidth)} ${token.lineType} ${token.colorSplit}`,
          cursor: 'pointer',
          boxSizing: 'border-box',
          transition: `all ${token.motionDurationFast}`,
          '&:hover': {
            transform: 'scale(1.15)',
          },
          '&.active': {
            boxShadow: `0 0 0 2px ${token.colorPrimary}`,
          },
        },
      },
    },
  };
};

export const prepareComponentToken = (token: GlobalToken): ComponentToken => {
  const colorPickerSliderHeight = 8;

  return {
    colorPickerWidth: 234,
    colorPickerHandlerSize: 16,
    colorPickerHandlerSizeSM: 12,
    colorPickerAlphaInputWidth: 44,
    colorPickerInputNumberHandleWidth: 16,
    colorPickerPresetColorSize: 24,
    colorPickerInsetShadow: `inset 0 0 1px 0 ${token.colorTextQuaternary}`,
    colorPickerSliderHeight,
    colorPickerPreviewSize: colorPickerSliderHeight * 2 + token.marginSM,
  };
};

export default genComponentStyleHook<'ColorPicker'>(
  'ColorPicker',
  token => genColorPickerStyle(token),
  prepareComponentToken,
);
