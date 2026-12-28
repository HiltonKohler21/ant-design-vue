import type { Ref } from 'vue';
import { computed } from 'vue';
import {
  genCalc,
  token2CSSVar,
  unit,
  useCSSVarRegister,
  useStyleRegister,
} from '../../_util/cssinjs';
import { getStyle as getCheckboxStyle } from '../../checkbox/style';
import { useConfigContextInject } from '../../config-provider/context';
import { genCommonStyle, genLinkStyle } from '../../style';
import type {
  AliasToken,
  FullToken,
  GenerateStyle,
  UseComponentStyleResult,
} from '../../theme/internal';
import { mergeToken, statisticToken, useDesignTokenInject, useToken } from '../../theme/internal';
import {
  ignore as CSS_VAR_IGNORE,
  preserve as CSS_VAR_PRESERVE,
  unitless as CSS_VAR_UNITLESS,
} from '../../theme/util/unitless';
import { genTreeStyle } from '../../tree/style';

interface TreeSelectToken extends FullToken<'TreeSelect'> {
  treePrefixCls: string;
}

// =============================== Base ===============================
const genBaseStyle: GenerateStyle<TreeSelectToken> = token => {
  const { componentCls, treePrefixCls, colorBgElevated } = token;
  const treeCls = `.${treePrefixCls}`;

  return [
    // ======================================================
    // ==                     Dropdown                     ==
    // ======================================================
    {
      [`${componentCls}-dropdown`]: [
        {
          padding: `${unit(token.paddingXS)} ${unit(token.calc(token.paddingXS).div(2).equal())}`,
        },

        // ====================== Tree ======================
        genTreeStyle(
          treePrefixCls,
          mergeToken<AliasToken>(token, { colorBgContainer: colorBgElevated }),
        ),
        {
          [treeCls]: {
            borderRadius: 0,
            '&-list-holder-inner': {
              alignItems: 'stretch',

              [`${treeCls}-treenode`]: {
                [`${treeCls}-node-content-wrapper`]: {
                  flex: 'auto',
                },
              },
            },
            '&-list-scrollbar-thumb': {
              background: `${token.colorTextTertiary} !important`,
              '&:hover, &-moving': {
                background: `${token.colorTextSecondary} !important`,
              },
            },
          },
        },

        // ==================== Checkbox ====================
        getCheckboxStyle(`${treePrefixCls}-checkbox`, token),

        // ====================== RTL =======================
        {
          '&-rtl': {
            direction: 'rtl',

            [`${treeCls}-switcher${treeCls}-switcher_close`]: {
              [`${treeCls}-switcher-icon svg`]: {
                transform: 'rotate(90deg)',
              },
            },
          },
        },
      ],
    },
  ];
};

// ============================== Export ==============================
export default function useTreeSelectStyle(
  prefixCls: Ref<string>,
  treePrefixCls: Ref<string>,
): UseComponentStyleResult {
  const [theme, token, hashId, realToken, cssVarConfig, themeSeqRef] = useToken();
  const designTokenContext = useDesignTokenInject();
  const { getPrefixCls, iconPrefixCls } = useConfigContextInject();
  const rootPrefixCls = computed(() => getPrefixCls());

  const getRawComponentToken = () => ({ ...(realToken.value.TreeSelect as Record<string, any>) });
  const toCompTokenKey = (key: string) => `TreeSelect${key.charAt(0).toUpperCase()}${key.slice(1)}`;

  const getComponentToken = () => {
    const raw = getRawComponentToken();
    const prefixed: Record<string, any> = {};
    Object.keys(raw).forEach(key => {
      prefixed[toCompTokenKey(key)] = raw[key];
    });
    return prefixed;
  };

  const getStyleComponentToken = (raw = getRawComponentToken()) => {
    if (!cssVarConfig.value) {
      return raw;
    }
    const prefix = cssVarConfig.value.prefix || 'ant';
    const result: Record<string, any> = {};
    Object.keys(raw).forEach(key => {
      const value = raw[key];
      result[key] =
        typeof value === 'string' || typeof value === 'number'
          ? `var(${token2CSSVar(toCompTokenKey(key), prefix)})`
          : value;
    });
    return result;
  };

  const mapCompFlags = (flags: Record<string, boolean>) => {
    const mapped: Record<string, boolean> = { ...flags };
    Object.keys(flags).forEach(key => {
      if (flags[key]) {
        mapped[toCompTokenKey(key)] = true;
      }
    });
    return mapped;
  };
  const compUnitless = mapCompFlags(CSS_VAR_UNITLESS);
  const compIgnore = mapCompFlags(CSS_VAR_IGNORE);
  const compPreserve = mapCompFlags(CSS_VAR_PRESERVE);

  const unitlessCssVar = computed(() => {
    const prefix = cssVarConfig.value?.prefix || 'ant';
    return new Set(
      Object.keys(compUnitless)
        .filter(key => compUnitless[key])
        .map(key => token2CSSVar(key, prefix)),
    );
  });

  useCSSVarRegister(
    computed(() => ({
      path: ['TreeSelect'],
      prefix: cssVarConfig.value?.prefix || 'ant',
      scope: cssVarConfig.value ? ':root' : '',
      unitless: compUnitless,
      ignore: compIgnore,
      preserve: compPreserve,
      tokenKey: (realToken.value as any)?._tokenKey,
      zeroRuntime: (designTokenContext.value as any)?.zeroRuntime,
      themeSeq: themeSeqRef.value,
    })),
    getComponentToken,
  );

  const calc = computed(() => genCalc(cssVarConfig.value ? 'css' : 'number', unitlessCssVar.value));

  const sharedInfo = computed(() => ({
    theme: theme.value,
    token: token.value,
    hashId: hashId.value,
    path: ['Shared', rootPrefixCls.value],
    zeroRuntime: (designTokenContext.value as any)?.zeroRuntime,
  }));
  useStyleRegister(sharedInfo, () => [
    {
      '&': genLinkStyle(token.value),
    },
  ]);

  const componentInfo = computed(() => ({
    theme: theme.value,
    token: token.value,
    hashId: hashId.value,
    path: ['TreeSelect', prefixCls.value, treePrefixCls.value, iconPrefixCls.value],
    zeroRuntime: (designTokenContext.value as any)?.zeroRuntime,
  }));

  return [
    useStyleRegister(componentInfo, () => {
      const { token: proxyToken, flush } = statisticToken(token.value);
      const rawComponentToken = getRawComponentToken();
      const mergedComponentToken = cssVarConfig.value
        ? getStyleComponentToken(rawComponentToken)
        : rawComponentToken;

      const treeSelectToken = mergeToken<TreeSelectToken>(
        proxyToken as any,
        {
          componentCls: `.${prefixCls.value}`,
          prefixCls: prefixCls.value,
          iconCls: `.${iconPrefixCls.value}`,
          antCls: `.${rootPrefixCls.value}`,
          calc: calc.value,
          treePrefixCls: treePrefixCls.value,
        },
        mergedComponentToken,
      );
      Object.defineProperty(treeSelectToken, '_realToken', {
        value: { ...realToken.value, ...rawComponentToken },
        enumerable: false,
        configurable: true,
      });
      const styleInterpolation = [genBaseStyle(treeSelectToken)];
      flush('TreeSelect', rawComponentToken);
      return [genCommonStyle(token.value, prefixCls.value), styleInterpolation];
    }),
    hashId,
  ];
}
