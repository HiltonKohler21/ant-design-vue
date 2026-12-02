import type { FullToken, GenerateStyle } from '../../theme/internal';
import { genComponentStyleHook, mergeToken } from '../../theme/internal';
import genSpaceCompactStyle from './compact';

/**
 * @desc Space 组件的组件级 Token
 * @descEN Component token for Space
 */
// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface ComponentToken {
  // Component token here
}

/**
 * @desc Space 组件的 Token
 * @descEN Token for Space component
 */
interface SpaceToken extends FullToken<'Space'> {
  /**
   * @desc 小号间距尺寸
   * @descEN Small gap size of Space
   */
  spaceGapSmallSize: number;
  /**
   * @desc 中号间距尺寸
   * @descEN Middle gap size of Space
   */
  spaceGapMiddleSize: number;
  /**
   * @desc 大号间距尺寸
   * @descEN Large gap size of Space
   */
  spaceGapLargeSize: number;
}

const genSpaceStyle: GenerateStyle<SpaceToken> = token => {
  const { componentCls } = token;

  return {
    [componentCls]: {
      display: 'inline-flex',
      '&-rtl': {
        direction: 'rtl',
      },
      '&-vertical': {
        flexDirection: 'column',
      },
      '&-align': {
        flexDirection: 'column',
        '&-center': {
          alignItems: 'center',
        },
        '&-start': {
          alignItems: 'flex-start',
        },
        '&-end': {
          alignItems: 'flex-end',
        },
        '&-baseline': {
          alignItems: 'baseline',
        },
        '&-stretch': {
          alignItems: 'stretch',
        },
      },
      [`${componentCls}-item`]: {
        '&:empty': {
          display: 'none',
        },
      },
    },
  };
};

const genSpaceGapStyle: GenerateStyle<SpaceToken> = token => {
  const { componentCls } = token;

  return {
    [componentCls]: {
      '&-gap-row-small': {
        rowGap: token.spaceGapSmallSize,
      },
      '&-gap-row-medium, &-gap-row-middle': {
        rowGap: token.spaceGapMiddleSize,
      },
      '&-gap-row-large': {
        rowGap: token.spaceGapLargeSize,
      },
      '&-gap-col-small': {
        columnGap: token.spaceGapSmallSize,
      },
      '&-gap-col-medium, &-gap-col-middle': {
        columnGap: token.spaceGapMiddleSize,
      },
      '&-gap-col-large': {
        columnGap: token.spaceGapLargeSize,
      },
    },
  };
};

// ============================== Export ==============================
export const prepareComponentToken = (): ComponentToken => ({});

export default genComponentStyleHook(
  'Space',
  token => {
    const spaceToken = mergeToken<SpaceToken>(token, {
      spaceGapSmallSize: token.paddingXS,
      spaceGapMiddleSize: token.padding,
      spaceGapLargeSize: token.paddingLG,
    });

    return [
      genSpaceStyle(spaceToken),
      genSpaceGapStyle(spaceToken),
      genSpaceCompactStyle(spaceToken),
    ];
  },
  prepareComponentToken,
);
