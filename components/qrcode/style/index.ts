import { TinyColor } from '@ctrl/tinycolor';
import { unit } from '../../_util/cssinjs';
import type { FullToken, GenerateStyle } from '../../theme/internal';
import type { GlobalToken } from '../../theme/interface';
import { genComponentStyleHook } from '../../theme/internal';
import { resetComponent } from '../../style';

export interface ComponentToken {
  /**
   * @desc QRCode 遮罩背景颜色
   * @descEN Cover background color of QRCode
   */
  QRCodeCoverBackgroundColor: string;
  /**
   * @desc QRCode 遮罩文字颜色
   * @descEN Text color of QRCode mask
   */
  QRCodeTextColor: string;
}

type QRCodeToken = FullToken<'QRCode'>;

const genQRCodeStyle: GenerateStyle<QRCodeToken> = token => {
  const { componentCls } = token;
  return {
    [componentCls]: {
      ...resetComponent(token),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: token.paddingSM,
      backgroundColor: token.colorWhite,
      borderRadius: token.borderRadiusLG,
      border: `${unit(token.lineWidth)} ${token.lineType} ${token.colorSplit}`,
      position: 'relative',
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      [`& > ${componentCls}-mask`]: {
        position: 'absolute',
        insetBlockStart: 0,
        insetInlineStart: 0,
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100%',
        color: token.colorText,
        lineHeight: token.lineHeight,
        background: token.QRCodeCoverBackgroundColor,
        textAlign: 'center',
        [`& > ${componentCls}-expired , & > ${componentCls}-scanned`]: {
          color: token.QRCodeTextColor,
        },
      },
      '&-icon': {
        marginBlockEnd: token.marginXS,
        fontSize: token.controlHeight,
      },
    },
    [`${componentCls}-borderless`]: {
      borderColor: 'transparent',
    },
  };
};

export const prepareComponentToken = (token: GlobalToken): ComponentToken => ({
  QRCodeCoverBackgroundColor: new TinyColor(token.colorBgContainer).setAlpha(0.96).toRgbString(),
  QRCodeTextColor: token.colorText,
});

export default genComponentStyleHook<'QRCode'>(
  'QRCode',
  token => genQRCodeStyle(token),
  prepareComponentToken,
);
