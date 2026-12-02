import { unit } from '../../_util/cssinjs';
import type { FullToken, GenerateStyle } from '../../theme/internal';
import type { CSSObject } from '../../_util/cssinjs';
import { mergeToken, genComponentStyleHook } from '../../theme/internal';
import { resetComponent } from '../../style';

export interface ComponentToken {
  /**
   * @desc 拖拽元素显示大小
   * @descEN Display size of split bar
   */
  splitBarSize: number;
  /**
   * @desc 拖拽元素可响应大小
   * @descEN Trigger size of split bar
   */
  splitTriggerSize: number;
  /**
   * @desc 拖拽手柄大小
   * @descEN Draggable handle size of split bar
   */
  splitBarDraggableSize: number;
  /**
   * @desc 拖拽手柄默认大小
   * @descEN Default size of resize handle
   */
  resizeSpinnerSize: number;
}

interface SplitterToken extends FullToken<'Splitter'> {
  splitBarSize: number;
  splitTriggerSize: number;
  splitBarDraggableSize: number;
}

const centerStyle: CSSObject = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
};

const genSplitterStyle: GenerateStyle<SplitterToken, CSSObject> = token => {
  const {
    componentCls,
    colorFill,
    splitBarDraggableSize,
    splitBarSize,
    splitTriggerSize,
    controlItemBgHover,
    controlItemBgActive,
    controlItemBgActiveHover,
    colorPrimary,
    prefixCls,
  } = token;
  const splitBarCls = `${componentCls}-bar`;
  const splitMaskCls = `${componentCls}-mask`;
  const splitPanelCls = `${componentCls}-panel`;
  const halfTriggerSize = `${unit(token.calc(splitTriggerSize).div(2).equal())}`;
  const splitterBarPreviewOffsetVar = `${prefixCls}-bar-preview-offset`;

  const splitterBarPreviewStyle: CSSObject = {
    position: 'absolute',
    background: token.colorPrimary,
    opacity: 0.2,
    pointerEvents: 'none',
    transition: 'none',
    zIndex: 1,
    display: 'none',
  };

  return {
    [componentCls]: {
      ...resetComponent(token),
      display: 'flex',
      width: '100%',
      height: '100%',
      alignItems: 'stretch',
      '&-rtl': {
        direction: 'rtl',
      },
      [`> ${splitBarCls}`]: {
        flex: 'none',
        position: 'relative',
        userSelect: 'none',
        [`${splitBarCls}-dragger`]: {
          ...centerStyle,
          zIndex: 1,
          '&::before': {
            content: '""',
            background: controlItemBgHover,
            ...centerStyle,
          },
          '&::after': {
            content: '""',
            background: colorFill,
            ...centerStyle,
          },
          [`&:hover:not(${splitBarCls}-dragger-active)`]: {
            '&::before': {
              background: controlItemBgActive,
            },
          },
          '&-active': {
            zIndex: 2,
            '&::before': {
              background: controlItemBgActiveHover,
            },
          },
          [`&-active${splitBarCls}-dragger-customize`]: {
            [`${splitBarCls}-dragger-icon`]: {
              color: colorPrimary,
            },
          },
          [`&-disabled${splitBarCls}-dragger`]: {
            zIndex: 0,
            '&, &:hover, &-active': {
              cursor: 'default',
              '&::before': {
                background: controlItemBgHover,
              },
            },
            '&::after': {
              display: 'none',
            },
            [`${splitBarCls}-dragger-icon`]: {
              display: 'none',
            },
          },
          '&-customize': {
            [`${splitBarCls}-dragger-icon`]: {
              ...centerStyle,
              display: 'flex',
              alignItems: 'center',
              color: colorFill,
            },
            '&::after': {
              display: 'none',
            },
          },
        },
        [`${splitBarCls}-collapse-bar`]: {
          ...centerStyle,
          zIndex: token.zIndexPopupBase,
          background: controlItemBgHover,
          fontSize: token.fontSizeSM,
          borderRadius: token.borderRadiusXS,
          color: token.colorText,
          cursor: 'pointer',
          opacity: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          [`&:hover:not(${splitBarCls}-collapse-bar-customize)`]: {
            background: controlItemBgActive,
          },
          [`&:active:not(${splitBarCls}-collapse-bar-customize)`]: {
            background: controlItemBgActiveHover,
          },
          [`${splitBarCls}-collapse-icon`]: {
            display: 'flex',
            alignItems: 'center',
          },
        },
        [`${splitBarCls}-collapse-bar-customize`]: {
          background: 'transparent',
        },
        '&:hover, &:active, &:focus-within': {
          [`${splitBarCls}-collapse-bar-hover-only`]: {
            opacity: 1,
          },
        },
        [`${splitBarCls}-collapse-bar-hover-only`]: {
          '@media(hover:none)': {
            opacity: 1,
          },
        },
        [`${splitBarCls}-collapse-bar-always-hidden`]: {
          display: 'none',
        },
        [`${splitBarCls}-collapse-bar-always-visible`]: {
          opacity: 1,
        },
      },
      [splitMaskCls]: {
        position: 'fixed',
        zIndex: token.zIndexPopupBase,
        inset: 0,
        '&-horizontal': {
          cursor: 'col-resize',
        },
        '&-vertical': {
          cursor: 'row-resize',
        },
      },
      '&-horizontal': {
        flexDirection: 'row',
        [`> ${splitBarCls}`]: {
          width: 0,
          [`${splitBarCls}-preview`]: {
            height: '100%',
            width: splitBarSize,
            ...splitterBarPreviewStyle,
            [`&${splitBarCls}-preview-active`]: {
              display: 'block',
              transform: `translateX(var(--${splitterBarPreviewOffsetVar}))`,
            },
          },
          [`${splitBarCls}-dragger`]: {
            cursor: 'col-resize',
            height: '100%',
            width: splitTriggerSize,
            '&::before': {
              height: '100%',
              width: splitBarSize,
            },
            '&::after': {
              height: splitBarDraggableSize,
              width: splitBarSize,
            },
          },
          [`${splitBarCls}-collapse-bar`]: {
            width: token.fontSizeSM,
            height: token.controlHeightSM,
            '&-start': {
              left: 'auto',
              right: halfTriggerSize,
              transform: 'translateY(-50%)',
            },
            '&-end': {
              left: halfTriggerSize,
              right: 'auto',
              transform: 'translateY(-50%)',
            },
          },
        },
      },
      '&-vertical': {
        flexDirection: 'column',
        [`> ${splitBarCls}`]: {
          height: 0,
          [`${splitBarCls}-preview`]: {
            height: splitBarSize,
            width: '100%',
            ...splitterBarPreviewStyle,
            [`&${splitBarCls}-preview-active`]: {
              display: 'block',
              transform: `translateY(var(--${splitterBarPreviewOffsetVar}))`,
            },
          },
          [`${splitBarCls}-dragger`]: {
            cursor: 'row-resize',
            width: '100%',
            height: splitTriggerSize,
            '&::before': {
              width: '100%',
              height: splitBarSize,
            },
            '&::after': {
              width: splitBarDraggableSize,
              height: splitBarSize,
            },
          },
          [`${splitBarCls}-collapse-bar`]: {
            height: token.fontSizeSM,
            width: token.controlHeightSM,
            '&-start': {
              top: 'auto',
              bottom: halfTriggerSize,
              transform: 'translateX(-50%)',
            },
            '&-end': {
              top: halfTriggerSize,
              bottom: 'auto',
              transform: 'translateX(-50%)',
            },
          },
        },
      },
      [splitPanelCls]: {
        overflow: 'auto',
        padding: '0 1px',
        scrollbarWidth: 'thin',
        boxSizing: 'border-box',
        '&-hidden': {
          padding: 0,
          overflow: 'hidden',
        },
        [`&:has(${componentCls}:only-child)`]: {
          overflow: 'hidden',
        },
        '&-transition': {
          transition: `flex-basis ${token.motionDurationSlow} ${token.motionEaseInOut}`,
        },
      },
    },
  };
};

export default genComponentStyleHook<'Splitter'>(
  'Splitter',
  token => {
    const rawToken: any = (token as any)._realToken ?? token;
    const splitBarDraggableSize =
      rawToken.splitBarDraggableSize > 0 ? token.splitBarDraggableSize : token.resizeSpinnerSize;
    const splitterToken = mergeToken<SplitterToken>(token, {
      splitBarDraggableSize,
    });
    return genSplitterStyle(splitterToken);
  },
  () => ({
    splitBarSize: 2,
    splitTriggerSize: 6,
    splitBarDraggableSize: 0,
    resizeSpinnerSize: 20,
  }),
);
