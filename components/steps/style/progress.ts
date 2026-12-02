import type { CSSObject } from '../../_util/cssinjs';
import type { StepsToken } from '.';
import type { GenerateStyle } from '../../theme/internal';

const genStepsProgressStyle: GenerateStyle<StepsToken, CSSObject> = token => {
  const { antCls, componentCls } = token;
  const progressPadding = token.calc(token.paddingXXS).add(token.lineWidth).equal();

  return {
    [`&${componentCls}-with-progress`]: {
      [`${componentCls}-item`]: {
        paddingTop: progressPadding,

        [`&-process ${componentCls}-item-container ${componentCls}-item-icon ${componentCls}-icon`]:
          {
            color: token.processIconColor,
          },
      },

      [`&${componentCls}-vertical > ${componentCls}-item `]: {
        paddingInlineStart: progressPadding,
        [`> ${componentCls}-item-container > ${componentCls}-item-tail`]: {
          top: progressPadding,
          insetInlineStart: token
            .calc(token.stepsIconSize)
            .div(2)
            .sub(token.calc(token.lineWidth).div(2).equal())
            .add(progressPadding)
            .equal(),
        },
      },

      [`&, &${componentCls}-small`]: {
        [`&${componentCls}-horizontal ${componentCls}-item:first-child`]: {
          paddingBottom: progressPadding,
          paddingInlineStart: progressPadding,
        },
      },

      [`&${componentCls}-small${componentCls}-vertical > ${componentCls}-item > ${componentCls}-item-container > ${componentCls}-item-tail`]:
        {
          insetInlineStart: token
            .calc(token.stepsSmallIconSize)
            .div(2)
            .sub(token.calc(token.lineWidth).div(2).equal())
            .add(progressPadding)
            .equal(),
        },

      [`&${componentCls}-label-vertical`]: {
        [`${componentCls}-item ${componentCls}-item-tail`]: {
          top: token.calc(token.margin).sub(token.calc(token.lineWidth).mul(2).equal()).equal(),
        },
      },

      [`&${componentCls}-small${componentCls}-label-vertical`]: {
        [`${componentCls}-item ${componentCls}-item-tail`]: {
          top: token
            .calc(token.stepsSmallIconSize)
            .div(2)
            .sub(token.calc(token.lineWidth).mul(2).equal())
            .equal(),
        },
      },

      [`${componentCls}-item-icon`]: {
        position: 'relative',

        [`${componentCls}-progress-icon`]: {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
        },

        [`${antCls}-progress`]: {
          position: 'absolute',
          insetBlockStart: token
            .calc(token.stepsIconSize)
            .sub(token.stepsProgressSize)
            .sub(token.calc(token.lineWidth).mul(2).equal())
            .div(2)
            .equal(),
          insetInlineStart: token
            .calc(token.stepsIconSize)
            .sub(token.stepsProgressSize)
            .sub(token.calc(token.lineWidth).mul(2).equal())
            .div(2)
            .equal(),
        },
      },
    },
  };
};

export default genStepsProgressStyle;
