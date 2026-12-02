import { unit } from '../../_util/cssinjs';
import type { CSSObject } from '../../_util/cssinjs';
import type { FullToken, GenerateStyle } from '../../theme/internal';
import type { GlobalToken } from '../../theme/interface';
import { genComponentStyleHook, mergeToken } from '../../theme/internal';
import genStepsCustomIconStyle from './custom-icon';
import genStepsLabelPlacementStyle from './label-placement';
import genStepsNavStyle from './nav';
import genStepsProgressStyle from './progress';
import genStepsProgressDotStyle from './progress-dot';
import genStepsRTLStyle from './rtl';
import genStepsSmallStyle from './small';
import genStepsVerticalStyle from './vertical';
import genStepsInlineStyle from './inline';
import genStepsPanelStyle from './panel';
import { resetComponent, textEllipsis } from '../../style';

export interface ComponentToken {
  /**
   * @desc 描述区域最大宽度
   * @descEN Max width of description area
   */
  descriptionMaxWidth?: number;
  /**
   * @desc 描述区域宽度（兼容旧版，建议使用 descriptionMaxWidth）
   * @descEN Width of description area (legacy alias for descriptionMaxWidth)
   */
  descriptionWidth: number;
  /**
   * @desc 标题行高
   * @descEN Line height of title
   */
  titleLineHeight: number;
  /**
   * @desc 自定义图标容器尺寸
   * @descEN Size of custom icon container
   */
  customIconSize: number;
  /**
   * @desc 自定义图标 top
   * @descEN Top of custom icon
   */
  customIconTop: number;
  /**
   * @desc 自定义图标大小
   * @descEN Font size of custom icon
   */
  customIconFontSize: number;
  /**
   * @desc 图标容器尺寸
   * @descEN Size of icon container
   */
  iconSize: number;
  /**
   * @desc 图标 top
   * @descEN Top of icon
   */
  iconTop: number;
  /**
   * @desc 图标大小
   * @descEN Font size of icon
   */
  iconFontSize: number;
  /**
   * @desc 小号步骤条图标大小
   * @descEN Size of small steps icon
   */
  iconSizeSM: number;
  /**
   * @desc 点状步骤点大小
   * @descEN Size of dot
   */
  dotSize: number;
  /**
   * @desc 点状步骤点当前大小
   * @descEN Current size of dot
   */
  dotCurrentSize: number;
  /**
   * @desc 可跳转步骤条箭头颜色
   * @descEN Color of arrow in nav
   */
  navArrowColor: string;
  /**
   * @desc 可跳转步骤条内容最大宽度
   * @descEN Max width of nav content
   */
  navContentMaxWidth: number | string;
  /**
   * @desc 等待状态图标颜色
   * @descEN Icon color of wait status
   */
  waitIconColor: string;
  /**
   * @desc 等待状态图标背景色
   * @descEN Icon background color of wait status
   */
  waitIconBgColor: string;
  /**
   * @desc 等待状态图标边框色
   * @descEN Icon border color of wait status
   */
  waitIconBorderColor: string;
  /**
   * @desc 完成状态图标背景色
   * @descEN Icon background color of finish status
   */
  finishIconBgColor: string;
  /**
   * @desc 完成状态图标边框色
   * @descEN Icon border color of finish status
   */
  finishIconBorderColor: string;
}

export interface StepsToken extends FullToken<'Steps'> {
  // Steps variable default.less
  processTailColor: string;
  stepsNavArrowColor: string;
  stepsIconSize: number;
  stepsIconCustomSize: number;
  stepsIconCustomTop: number;
  stepsIconCustomFontSize: number;
  stepsIconTop: number;
  stepsIconFontSize: number;
  stepsTitleLineHeight: number;
  stepsSmallIconSize: number;
  stepsDotSize: number;
  stepsCurrentDotSize: number;
  stepsNavContentMaxWidth: string;
  // Steps component less variable
  processIconColor: string;
  processTitleColor: string;
  processDescriptionColor: string;
  processIconBgColor: string;
  processIconBorderColor: string;
  processDotColor: string;
  waitIconColor: string;
  waitTitleColor: string;
  waitDescriptionColor: string;
  waitTailColor: string;
  waitIconBgColor: string;
  waitIconBorderColor: string;
  waitDotColor: string;
  finishIconColor: string;
  finishTitleColor: string;
  finishDescriptionColor: string;
  finishTailColor: string;
  finishIconBgColor: string;
  finishIconBorderColor: string;
  finishDotColor: string;
  errorIconColor: string;
  errorTitleColor: string;
  errorDescriptionColor: string;
  errorTailColor: string;
  errorIconBgColor: string;
  errorIconBorderColor: string;
  errorDotColor: string;
  stepsNavActiveColor: string;
  stepsProgressSize: number;
  // Steps inline variable
  inlineDotSize: number;
  inlineTitleColor: string;
  inlineTailColor: string;
}

enum StepItemStatusEnum {
  wait = 'wait',
  process = 'process',
  finish = 'finish',
  error = 'error',
}

const genStepsItemStatusStyle = (status: StepItemStatusEnum, token: StepsToken): CSSObject => {
  const prefix = `${token.componentCls}-item`;
  const iconColorKey: keyof StepsToken = `${status}IconColor`;
  const titleColorKey: keyof StepsToken = `${status}TitleColor`;
  const descriptionColorKey: keyof StepsToken = `${status}DescriptionColor`;
  const tailColorKey: keyof StepsToken = `${status}TailColor`;
  const iconBgColorKey: keyof StepsToken = `${status}IconBgColor`;
  const iconBorderColorKey: keyof StepsToken = `${status}IconBorderColor`;
  const dotColorKey: keyof StepsToken = `${status}DotColor`;
  return {
    [`${prefix}-${status} ${prefix}-icon`]: {
      backgroundColor: token[iconBgColorKey],
      borderColor: token[iconBorderColorKey],
      [`> ${token.componentCls}-icon`]: {
        color: token[iconColorKey],
        [`${token.componentCls}-icon-dot`]: {
          background: token[dotColorKey],
        },
      },
    },
    [`${prefix}-${status}${prefix}-custom ${prefix}-icon`]: {
      [`> ${token.componentCls}-icon`]: {
        color: token[dotColorKey],
      },
    },
    [`${prefix}-${status} > ${prefix}-container > ${prefix}-content > ${prefix}-title`]: {
      color: token[titleColorKey],

      '&::after': {
        backgroundColor: token[tailColorKey],
      },
    },
    [`${prefix}-${status} > ${prefix}-container > ${prefix}-content > ${prefix}-description`]: {
      color: token[descriptionColorKey],
    },
    [`${prefix}-${status} > ${prefix}-container > ${prefix}-tail::after`]: {
      backgroundColor: token[tailColorKey],
    },
  };
};

const genStepsItemStyle: GenerateStyle<StepsToken, CSSObject> = token => {
  const { componentCls, motionDurationSlow } = token;
  const stepsItemCls = `${componentCls}-item`; // .ant-steps-item

  return {
    [stepsItemCls]: {
      position: 'relative',
      display: 'inline-block',
      flex: 1,
      overflow: 'hidden',
      verticalAlign: 'top',
      '&:last-child': {
        flex: 'none',
        [`> ${stepsItemCls}-container > ${stepsItemCls}-tail, > ${stepsItemCls}-container >  ${stepsItemCls}-content > ${stepsItemCls}-title::after`]:
          {
            display: 'none',
          },
      },
    },
    [`${stepsItemCls}-container`]: {
      outline: 'none',
    },
    [`${stepsItemCls}-content`]: {
      display: 'inline-block',
      verticalAlign: 'top',
    },
    [`${stepsItemCls}-icon`]: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      verticalAlign: 'top',
      width: token.stepsIconSize,
      height: token.stepsIconSize,
      marginTop: 0,
      marginBottom: 0,
      marginInlineStart: 0,
      marginInlineEnd: token.marginXS,
      fontSize: token.stepsIconFontSize,
      fontFamily: token.fontFamily,
      lineHeight: 1,
      textAlign: 'center',
      borderRadius: token.stepsIconSize,
      border: `${unit(token.lineWidth)} ${token.lineType} transparent`,
      transition: `background-color ${motionDurationSlow}, border-color ${motionDurationSlow}`,
      [`${componentCls}-icon`]: {
        position: 'relative',
        top: 0,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: token.colorPrimary,
        lineHeight: 1,
      },
    },
    [`${stepsItemCls}-tail`]: {
      position: 'absolute',
      top: token.calc(token.stepsIconSize).div(2).sub(token.paddingXXS).equal(),
      insetInlineStart: 0,
      width: '100%',

      '&::after': {
        display: 'inline-block',
        width: '100%',
        height: token.lineWidth,
        background: token.colorSplit,
        borderRadius: token.lineWidth,
        transition: `background ${motionDurationSlow}`,
        content: '""',
      },
    },
    [`${stepsItemCls}-title`]: {
      position: 'relative',
      display: 'inline-block',
      paddingInlineEnd: token.padding,
      color: token.colorText,
      fontSize: token.fontSizeLG,
      lineHeight: `${unit(token.stepsTitleLineHeight)}`,

      '&::after': {
        position: 'absolute',
        top: token.calc(token.stepsTitleLineHeight).div(2).equal(),
        insetInlineStart: '100%',
        display: 'block',
        width: 9999,
        height: token.lineWidth,
        background: token.processTailColor,
        content: '""',
      },
    },
    [`${stepsItemCls}-subtitle`]: {
      display: 'inline',
      marginInlineStart: token.marginXS,
      color: token.colorTextDescription,
      fontWeight: 'normal',
      fontSize: token.fontSize,
    },
    [`${stepsItemCls}-description`]: {
      color: token.colorTextDescription,
      fontSize: token.fontSize,
    },
    ...genStepsItemStatusStyle(StepItemStatusEnum.wait, token),
    ...genStepsItemStatusStyle(StepItemStatusEnum.process, token),
    [`${stepsItemCls}-process > ${stepsItemCls}-container > ${stepsItemCls}-title`]: {
      fontWeight: token.fontWeightStrong,
    },
    ...genStepsItemStatusStyle(StepItemStatusEnum.finish, token),
    ...genStepsItemStatusStyle(StepItemStatusEnum.error, token),
    [`${stepsItemCls}${componentCls}-next-error > ${componentCls}-item-title::after`]: {
      background: token.colorError,
    },
    [`${stepsItemCls}-disabled`]: {
      cursor: 'not-allowed',
    },
  };
};

// ============================= Clickable ===========================
const genStepsClickableStyle: GenerateStyle<StepsToken, CSSObject> = token => {
  const { componentCls, motionDurationSlow } = token;

  return {
    [`& ${componentCls}-item`]: {
      [`&:not(${componentCls}-item-active)`]: {
        [`& > ${componentCls}-item-container[role='button']`]: {
          cursor: 'pointer',
          [`${componentCls}-item`]: {
            [`&-title, &-subtitle, &-description, &-icon ${componentCls}-icon`]: {
              transition: `color ${motionDurationSlow}`,
            },
          },

          '&:hover': {
            [`${componentCls}-item`]: {
              [`&-title, &-subtitle, &-description`]: {
                color: token.colorPrimary,
              },
            },
          },
        },

        [`&:not(${componentCls}-item-process)`]: {
          [`& > ${componentCls}-item-container[role='button']:hover`]: {
            [`${componentCls}-item`]: {
              '&-icon': {
                borderColor: token.colorPrimary,

                [`${componentCls}-icon`]: {
                  color: token.colorPrimary,
                },
              },
            },
          },
        },
      },
    },
    [`&${componentCls}-horizontal:not(${componentCls}-label-vertical):not(${componentCls}-panel):not(${componentCls}-navigation)`]:
      {
        [`${componentCls}-item`]: {
          paddingInlineStart: token.padding,
          whiteSpace: 'nowrap',

          '&:first-child': {
            paddingInlineStart: 0,
          },
          [`&:last-child ${componentCls}-item-title`]: {
            paddingInlineEnd: 0,
          },
          '&-tail': {
            display: 'none',
          },
          '&-description': {
            maxWidth: token.descriptionWidth,
            whiteSpace: 'normal',
          },
        },
      },
  };
};

const genStepsOutlinedStyle: GenerateStyle<StepsToken, CSSObject> = token => {
  const {
    componentCls,
    colorBgContainer,
    colorTextDisabled,
    colorFillTertiary,
    colorPrimary,
    colorPrimaryBg,
    colorPrimaryHover,
    colorError,
    colorErrorBg,
    colorErrorHover,
    lineWidthBold,
    lineType,
  } = token;
  const itemCls = `${componentCls}-item`;

  return {
    [`&${componentCls}-outlined`]: {
      [`&:not(${componentCls}-dot)`]: {
        [`${itemCls}-wait:not(${itemCls}-custom)`]: {
          [`${itemCls}-icon`]: {
            backgroundColor: colorBgContainer,
            borderColor: colorTextDisabled,
            [`> ${componentCls}-icon`]: {
              color: colorTextDisabled,
            },
          },
          [`&${itemCls}-active ${itemCls}-icon`]: {
            backgroundColor: colorFillTertiary,
          },
          [`&:not(${itemCls}-active) > ${itemCls}-container[role='button']:hover ${itemCls}-icon`]:
            {
              backgroundColor: 'transparent',
              borderColor: colorPrimaryHover,
              [`> ${componentCls}-icon`]: {
                color: colorPrimaryHover,
              },
            },
        },
        [`${itemCls}-process:not(${itemCls}-custom), ${itemCls}-finish:not(${itemCls}-custom)`]: {
          [`${itemCls}-icon`]: {
            backgroundColor: colorBgContainer,
            borderColor: colorPrimary,
            [`> ${componentCls}-icon`]: {
              color: colorPrimary,
            },
          },
          [`&${itemCls}-active ${itemCls}-icon`]: {
            backgroundColor: colorPrimaryBg,
          },
          [`&:not(${itemCls}-active) > ${itemCls}-container[role='button']:hover ${itemCls}-icon`]:
            {
              backgroundColor: 'transparent',
              borderColor: colorPrimaryHover,
              [`> ${componentCls}-icon`]: {
                color: colorPrimaryHover,
              },
            },
        },
        [`${itemCls}-error:not(${itemCls}-custom)`]: {
          [`${itemCls}-icon`]: {
            backgroundColor: colorBgContainer,
            borderColor: colorError,
            [`> ${componentCls}-icon`]: {
              color: colorError,
            },
          },
          [`&${itemCls}-active ${itemCls}-icon`]: {
            backgroundColor: colorErrorBg,
          },
          [`&:not(${itemCls}-active) > ${itemCls}-container[role='button']:hover ${itemCls}-icon`]:
            {
              backgroundColor: 'transparent',
              borderColor: colorErrorHover,
              [`> ${componentCls}-icon`]: {
                color: colorErrorHover,
              },
            },
        },
      },
      [`&${componentCls}-dot`]: {
        [`${itemCls}-wait ${itemCls}-icon > ${componentCls}-icon ${componentCls}-icon-dot`]: {
          background: 'transparent',
          border: `${unit(lineWidthBold)} ${lineType} ${colorTextDisabled}`,
        },
        [`${itemCls}-process ${itemCls}-icon > ${componentCls}-icon ${componentCls}-icon-dot, ${itemCls}-finish ${itemCls}-icon > ${componentCls}-icon ${componentCls}-icon-dot`]:
          {
            background: 'transparent',
            border: `${unit(lineWidthBold)} ${lineType} ${colorPrimary}`,
          },
        [`${itemCls}-error ${itemCls}-icon > ${componentCls}-icon ${componentCls}-icon-dot`]: {
          background: 'transparent',
          border: `${unit(lineWidthBold)} ${lineType} ${colorError}`,
        },
      },
    },
  };
};

const genStepsEllipsisStyle: GenerateStyle<StepsToken, CSSObject> = token => {
  const { componentCls } = token;
  const itemCls = `${componentCls}-item`;

  return {
    [`&${componentCls}-ellipsis`]: {
      [`${itemCls}-content`]: {
        minWidth: 0,
        overflow: 'hidden',
      },
      [`${itemCls}-title, ${itemCls}-subtitle, ${itemCls}-description`]: {
        ...textEllipsis,
        maxWidth: '100%',
      },
    },
  };
};

const genStepsStyle: GenerateStyle<StepsToken, CSSObject> = token => {
  const { componentCls } = token; // .ant-steps

  return {
    [componentCls]: {
      ...resetComponent(token),
      display: 'flex',
      width: '100%',
      fontSize: 0,
      textAlign: 'initial',
      // single Item
      ...genStepsItemStyle(token),
      // Clickable
      ...genStepsClickableStyle(token),
      // custom-icon
      ...genStepsCustomIconStyle(token),
      // small
      ...genStepsSmallStyle(token),
      // vertical
      ...genStepsVerticalStyle(token),
      // label-placement
      ...genStepsLabelPlacementStyle(token),
      // progress-dot
      ...genStepsProgressDotStyle(token),
      // nav
      ...genStepsNavStyle(token),
      // rtl
      ...genStepsRTLStyle(token),
      // progress
      ...genStepsProgressStyle(token),
      // inline
      ...genStepsInlineStyle(token),
      // panel
      ...genStepsPanelStyle(token),
      // outlined variant
      ...genStepsOutlinedStyle(token),
      // ellipsis
      ...genStepsEllipsisStyle(token),
      // maxCount ellipsis item
      [`&${componentCls}-max-count`]: {
        [`${componentCls}-item-ellipsis`]: {
          [`${componentCls}-item-title`]: {
            paddingInlineEnd: token.paddingXS,
          },
          [`${componentCls}-item-icon`]: {
            cursor: 'not-allowed',
          },
        },
      },
    },
  };
};

export const prepareComponentToken = (token: GlobalToken): ComponentToken => ({
  descriptionWidth: 140,
  descriptionMaxWidth: 140,
  titleLineHeight: token.controlHeight,
  customIconSize: token.controlHeight,
  customIconTop: 0,
  customIconFontSize: token.controlHeightSM,
  iconSize: token.controlHeight,
  iconTop: -0.5, // magic for ui experience
  iconFontSize: token.fontSize,
  iconSizeSM: token.fontSizeHeading3,
  dotSize: token.controlHeight / 4,
  dotCurrentSize: token.controlHeightLG / 4,
  navArrowColor: token.colorTextDisabled,
  navContentMaxWidth: 'auto',
  waitIconColor: token.wireframe ? token.colorTextDisabled : token.colorTextLabel,
  waitIconBgColor: token.wireframe ? token.colorBgContainer : token.colorFillContent,
  waitIconBorderColor: token.wireframe ? token.colorTextDisabled : 'transparent',
  finishIconBgColor: token.wireframe ? token.colorBgContainer : token.controlItemBgActive,
  finishIconBorderColor: token.wireframe ? token.colorPrimary : token.controlItemBgActive,
});

// ============================== Export ==============================
export default genComponentStyleHook(
  'Steps',
  (token, info) => {
    const {
      colorTextDisabled,
      controlHeightLG,
      colorTextLightSolid,
      colorText,
      colorPrimary,
      colorTextDescription,
      colorTextQuaternary,
      colorError,
      colorBorderSecondary,
    } = token;

    const stepsIconSize = token.iconSize;
    const processTailColor = token.colorSplit;
    const descriptionWidth =
      info.overrideComponentToken?.descriptionMaxWidth !== undefined
        ? token.descriptionMaxWidth!
        : token.descriptionWidth;

    const stepsToken = mergeToken<StepsToken>(token, {
      descriptionWidth,
      // Steps variable default.less
      processTailColor,
      stepsNavArrowColor: token.navArrowColor,
      stepsIconSize,
      stepsIconCustomSize: token.customIconSize,
      stepsIconCustomTop: token.customIconTop,
      stepsIconCustomFontSize: token.customIconFontSize,
      stepsIconTop: token.iconTop,
      stepsIconFontSize: token.iconFontSize,
      stepsTitleLineHeight: token.titleLineHeight,
      stepsSmallIconSize: token.iconSizeSM,
      stepsDotSize: token.dotSize,
      stepsCurrentDotSize: token.dotCurrentSize,
      stepsNavContentMaxWidth: unit(token.navContentMaxWidth),
      // Steps component less variable
      processIconColor: colorTextLightSolid,
      processTitleColor: colorText,
      processDescriptionColor: colorText,
      processIconBgColor: colorPrimary,
      processIconBorderColor: colorPrimary,
      processDotColor: colorPrimary,
      waitIconColor: token.waitIconColor,
      waitTitleColor: colorTextDescription,
      waitDescriptionColor: colorTextDescription,
      waitTailColor: processTailColor,
      waitIconBgColor: token.waitIconBgColor,
      waitIconBorderColor: token.waitIconBorderColor,
      waitDotColor: colorTextDisabled,
      finishIconColor: colorPrimary,
      finishTitleColor: colorText,
      finishDescriptionColor: colorTextDescription,
      finishTailColor: colorPrimary,
      finishIconBgColor: token.finishIconBgColor,
      finishIconBorderColor: token.finishIconBorderColor,
      finishDotColor: colorPrimary,
      errorIconColor: colorTextLightSolid,
      errorTitleColor: colorError,
      errorDescriptionColor: colorError,
      errorTailColor: processTailColor,
      errorIconBgColor: colorError,
      errorIconBorderColor: colorError,
      errorDotColor: colorError,
      stepsNavActiveColor: colorPrimary,
      stepsProgressSize: controlHeightLG,
      // Steps inline variable
      inlineDotSize: 6,
      inlineTitleColor: colorTextQuaternary,
      inlineTailColor: colorBorderSecondary,
    });

    return [genStepsStyle(stepsToken)];
  },
  prepareComponentToken,
);
