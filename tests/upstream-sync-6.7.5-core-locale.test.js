import { mount } from '@vue/test-utils';
import { defineComponent, h, nextTick, ref } from 'vue';
import fs from 'fs';
import path from 'path';
import * as antColors from '@ant-design/colors';
import { StyleProvider, createCache } from '../components/_util/cssinjs';
import ConfigProvider, { useComponentConfig } from '../components/config-provider';
import {
  mergeSemanticClassNames,
  mergeSemanticStyles,
  useConfigContextInject,
} from '../components/config-provider/context';
import {
  fillObjectBySchema,
  mergeClassNames,
  mergeClassNamesBySchema,
  mergeSemantic,
  mergeStyles,
  useMergeSemantic,
} from '../components/_util/hooks/useMergeSemantic';
import defaultAlgorithm from '../components/theme/themes/default';
import darkAlgorithm from '../components/theme/themes/dark';
import { generateDarkPalette } from '../components/theme/themes/dark/colors';
import seedToken, { defaultPresetColors } from '../components/theme/themes/seed';
import formatToken from '../components/theme/util/alias';

describe('Upstream antd@6.7.3-6.7.5 + master + feature 6.8.0 (core-config-locale)', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    document.head.innerHTML = '';
    jest.restoreAllMocks();
  });

  // =========================================================================
  // 1. #60040: ConfigProvider zeroRuntime inheritance & icon reset styles
  // =========================================================================
  describe('#60040 ConfigProvider zeroRuntime inheritance', () => {
    it('skips runtime .anticon reset style injection for nested ConfigProvider under zeroRuntime: true', async () => {
      const cache = createCache();
      const wrapper = mount(StyleProvider, {
        props: { cache },
        slots: {
          default: () =>
            h(ConfigProvider, { theme: { zeroRuntime: true } }, () =>
              h(ConfigProvider, null, () =>
                h(ConfigProvider, { theme: { inherit: false } }, () =>
                  h('span', { class: 'anticon' }, 'icon'),
                ),
              ),
            ),
        },
        attachTo: document.body,
      });
      await nextTick();

      const styles = Array.from(document.querySelectorAll('style'));
      expect(styles.some(style => style.innerHTML.includes('.anticon'))).toBe(false);
      expect(styles.some(style => style.innerHTML.includes('loadingCircle'))).toBe(false);
      wrapper.unmount();
    });

    it('propagates zeroRuntime through nested ConfigProvider with custom token and allows explicit opt-out', async () => {
      let inheritedZeroRuntime;
      let inheritFalseZeroRuntime;
      let optOutZeroRuntime;

      const Probe = defineComponent({
        props: { onRead: Function },
        setup(props) {
          const ctx = useConfigContextInject();
          return () => {
            props.onRead(ctx.theme?.value?.zeroRuntime);
            return h('div');
          };
        },
      });

      const cache = createCache();
      const wrapper = mount(StyleProvider, {
        props: { cache },
        slots: {
          default: () =>
            h(ConfigProvider, { theme: { zeroRuntime: true } }, () => [
              h(ConfigProvider, { theme: { token: { colorPrimary: '#ff4d4f' } } }, () =>
                h(Probe, {
                  onRead: v => {
                    inheritedZeroRuntime = v;
                  },
                }),
              ),
              h(ConfigProvider, { theme: { inherit: false } }, () =>
                h(Probe, {
                  onRead: v => {
                    inheritFalseZeroRuntime = v;
                  },
                }),
              ),
              h(ConfigProvider, { theme: { zeroRuntime: false } }, () =>
                h(Probe, {
                  onRead: v => {
                    optOutZeroRuntime = v;
                  },
                }),
              ),
            ]),
        },
      });
      await nextTick();

      expect(inheritedZeroRuntime).toBe(true);
      expect(inheritFalseZeroRuntime).toBe(true);
      expect(optOutZeroRuntime).toBe(false);
      wrapper.unmount();
    });
  });

  // =========================================================================
  // 2. #60236 & #59950-#59959: ConfigProvider pagination.align & destroyOnHidden
  // =========================================================================
  describe('#60236 & #59950-#59959 ConfigProvider component config forwarding', () => {
    it('forwards pagination.align across nested ConfigProvider scopes', async () => {
      const reads = {};
      const ReadPagination = defineComponent({
        props: { name: String },
        setup(props) {
          const { componentConfig } = useComponentConfig('pagination');
          return () => {
            reads[props.name] = componentConfig.value.align;
            return h('div');
          };
        },
      });

      const wrapper = mount({
        render() {
          return h(ConfigProvider, { pagination: { align: 'end', showSizeChanger: true } }, () => [
            h(ReadPagination, { name: 'outer' }),
            h(ConfigProvider, null, () => h(ReadPagination, { name: 'inherited' })),
            h(ConfigProvider, { pagination: { align: 'center' } }, () =>
              h(ReadPagination, { name: 'inner' }),
            ),
            h(ConfigProvider, { pagination: {} }, () => h(ReadPagination, { name: 'replaced' })),
          ]);
        },
      });
      await nextTick();

      expect(reads.outer).toBe('end');
      expect(reads.inherited).toBe('end');
      expect(reads.inner).toBe('center');
      expect(reads.replaced).toBeUndefined();
      wrapper.unmount();
    });

    it('forwards destroyOnHidden for all 10 supported component configs', async () => {
      const components = [
        'modal',
        'drawer',
        'dropdown',
        'tooltip',
        'popover',
        'popconfirm',
        'colorPicker',
        'tabs',
        'collapse',
        'splitter',
      ];
      const outerProps = {};
      components.forEach(name => {
        outerProps[name] = { destroyOnHidden: true };
      });

      const results = {};
      const Probe = defineComponent({
        setup() {
          const configs = Object.fromEntries(components.map(c => [c, useComponentConfig(c)]));
          return () => {
            components.forEach(c => {
              results[c] = configs[c].componentConfig.value.destroyOnHidden;
            });
            return h('div');
          };
        },
      });

      const wrapper = mount(ConfigProvider, {
        props: outerProps,
        slots: {
          default: () => h(ConfigProvider, null, () => h(Probe)),
        },
      });
      await nextTick();

      components.forEach(name => {
        expect(results[name]).toBe(true);
      });
      wrapper.unmount();
    });
  });

  // =========================================================================
  // 3. #59223: Deep semantic styles/classNames merge & optional schema support
  // =========================================================================
  describe('#59223 useMergeSemantic and ConfigProvider semantic helpers', () => {
    it('preserves flat mergeStyles interface, explicit CSS resets, and frozen inputs', () => {
      const contextStyles = Object.freeze({
        root: Object.freeze({ color: 'red', padding: 12 }),
      });
      const localStyles = { root: { color: undefined, padding: 0 } };

      expect(
        mergeStyles(contextStyles, undefined, localStyles, {
          root: undefined,
        }),
      ).toStrictEqual({
        root: { color: undefined, padding: 0 },
      });
      expect(mergeStyles()).toEqual({});
      expect(contextStyles.root).toEqual({ color: 'red', padding: 12 });
    });

    it('deep-merges nested popup styles in mergeStyles and mergeSemanticStyles without overwriting sibling keys', () => {
      const ctxStyles = {
        popup: {
          root: { color: 'red', padding: '12px' },
          list: { margin: '8px' },
        },
      };
      const propStyles = {
        popup: {
          root: { color: 'blue' },
        },
      };

      expect(mergeStyles(ctxStyles, propStyles)).toEqual({
        popup: {
          root: { color: 'blue', padding: '12px' },
          list: { margin: '8px' },
        },
      });

      expect(mergeSemanticStyles(ctxStyles, propStyles)).toEqual({
        popup: {
          root: { color: 'blue', padding: '12px' },
          list: { margin: '8px' },
        },
      });

      expect(
        mergeSemanticClassNames(
          { source: { header: 'global-header' }, popup: { root: 'ctx-popup' } },
          { source: undefined, popup: { root: 'local-popup', list: 'local-list' } },
        ),
      ).toEqual({
        source: { header: 'global-header' },
        popup: { root: 'ctx-popup local-popup', list: 'local-list' },
      });
    });

    it('supports schema-aware multi-level merge and reactive schema updates in useMergeSemantic', async () => {
      const root = Object.freeze({ color: 'red', padding: 12 });
      const contextStyles = Object.freeze({
        popup: Object.freeze({ root, list: Object.freeze({ margin: 8 }) }),
      });
      const localStyles = Object.freeze({
        popup: Object.freeze({ root: Object.freeze({ color: 'blue' }) }),
      });
      const schemaRef = ref({ popup: { _default: 'root' } });

      const [, mergedStyles] = useMergeSemantic(
        [],
        [contextStyles, localStyles],
        { props: {} },
        schemaRef,
      );

      expect(mergedStyles.value.popup.root).toEqual({ color: 'blue' });

      schemaRef.value = { popup: { _default: 'root', root: {} } };
      await nextTick();
      expect(mergedStyles.value.popup).toEqual({
        root: { color: 'blue', padding: 12 },
        list: { margin: 8 },
      });
    });

    it('merges multiple semantic levels with explicit CSS property resets via schema', () => {
      const [, mergedStyles] = mergeSemantic(
        [],
        [
          {
            root: { color: 'red', padding: 12 },
            dragger: { default: { color: 'red', margin: 4 } },
            level1: { level2: { level3: { color: 'red', margin: 4, opacity: 0.5 } } },
          },
          undefined,
          {
            root: { padding: 0 },
            dragger: { default: undefined },
            level1: { level2: { level3: { color: undefined, opacity: 0 } } },
          },
        ],
        { props: {} },
        {
          dragger: { _default: 'default', default: {} },
          level1: { level2: { level3: {} } },
        },
      );

      expect(mergedStyles).toStrictEqual({
        root: { color: 'red', padding: 0 },
        dragger: { default: { color: 'red', margin: 4 } },
        level1: { level2: { level3: { color: undefined, margin: 4, opacity: 0 } } },
      });
    });

    it('mergeClassNamesBySchema & fillObjectBySchema preserve global class names on undefined local slot', () => {
      const merged = mergeClassNamesBySchema(
        { source: {}, popup: { _default: 'root', root: {} } },
        { source: { header: 'global-header' }, popup: 'ctx-popup' },
        { source: undefined, popup: { root: 'local-popup', list: 'local-list' } },
      );
      expect(merged).toEqual({
        source: { header: 'global-header' },
        popup: { root: 'ctx-popup local-popup', list: 'local-list' },
      });

      expect(
        fillObjectBySchema({ root: 'a' }, { popup: { _default: 'root' }, l1: { l2: {} } }),
      ).toEqual({
        root: 'a',
        popup: {},
        l1: { l2: {} },
      });

      expect(mergeClassNames({ popup: 'ctx' }, { popup: { root: 'local' } })).toEqual({
        popup: { root: 'ctx local' },
      });
    });
  });

  // =========================================================================
  // 4. #59979: Dark theme reuses presetDarkPalettes & #60092 screenXXXL=1920
  // =========================================================================
  describe('#59979 Dark theme presetDarkPalettes & #60092 screenXXXL', () => {
    it('generateDarkPalette matches generate(..., { theme: "dark" }) for all preset colors', () => {
      Object.keys(antColors.presetDarkPalettes).forEach(colorKey => {
        const color = antColors.presetPrimaryColors[colorKey];
        expect(generateDarkPalette(color)).toEqual([...antColors.presetDarkPalettes[colorKey]]);
        expect(generateDarkPalette(color.toLowerCase())).toEqual([
          ...antColors.presetDarkPalettes[colorKey],
        ]);
      });

      Object.keys(defaultPresetColors).forEach(colorKey => {
        const hex = defaultPresetColors[colorKey];
        expect(generateDarkPalette(hex)).toEqual(antColors.generate(hex, { theme: 'dark' }));
      });
    });

    it('darkAlgorithm produces accurate palettes for both default and custom preset colors', () => {
      const darkToken = darkAlgorithm(seedToken, defaultAlgorithm(seedToken));
      expect(darkToken['blue-6']).toBe(antColors.generate(seedToken.blue, { theme: 'dark' })[5]);
      expect(darkToken['magenta-6']).toBe(antColors.presetDarkPalettes.magenta[5]);
      expect(darkToken['pink-6']).toBe(antColors.presetDarkPalettes.magenta[5]);
      expect(darkToken['red-6']).toBe(antColors.presetDarkPalettes.red[5]);

      const customHex = '#123456';
      const customDarkToken = darkAlgorithm(
        { ...seedToken, red: customHex },
        defaultAlgorithm({ ...seedToken, red: customHex }),
      );
      expect(customDarkToken['red-6']).toBe(antColors.generate(customHex, { theme: 'dark' })[5]);
    });

    it('#60092 formatToken sets screenXXXL to 1920 aligned with upstream Sider xxxl breakpoint', () => {
      const mapToken = defaultAlgorithm(seedToken);
      const aliasToken = formatToken({ ...mapToken, override: {} });
      expect(aliasToken.screenXXXL).toBe(1920);
      expect(aliasToken.screenXXXLMin).toBe(1920);
      expect(aliasToken.screenXXLMax).toBe(1919);
    });
  });

  // =========================================================================
  // 5. Locales: 6.7.3-6.7.5 + master + feature #59206 + #59910 across 74 packs
  // =========================================================================
  describe('Locale sync (6.7.3-6.7.5 + master + feature #59206/#59910)', () => {
    const localeDir = path.resolve(__dirname, '../components/locale');
    const loadLocale = name => {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const mod = require(path.join(localeDir, `${name}.ts`));
      return mod.default || mod;
    };

    it('loads all 74 locale packs cleanly and preserves ant-design-vue 4.x compatibility keys', () => {
      const localeFiles = fs
        .readdirSync(localeDir)
        .filter(f => /^[a-z]{2,3}_[A-Z]{2}\.ts$/.test(f))
        .sort();
      expect(localeFiles.length).toBe(74);

      localeFiles.forEach(file => {
        const loc = loadLocale(file.replace(/\.ts$/, ''));
        expect(typeof loc.locale).toBe('string');
        expect(loc.Pagination).toBeTruthy();
        expect(loc.DatePicker).toBeTruthy();
        expect(loc.TimePicker).toBeTruthy();
        expect(loc.Calendar).toBeTruthy();
        expect(loc.Table).toBeTruthy();
        expect(loc.Table.filterConfirm).toBeTruthy();
        expect(loc.Table.expandAll).toBeTruthy();
        expect(loc.Table.collapseAll).toBeTruthy();
        expect(loc.global?.close).toBeTruthy();
        expect(loc.Breadcrumb?.label).toBeTruthy();
      });

      const enUS = loadLocale('en_US');
      const zhCN = loadLocale('zh_CN');
      expect(enUS.Image?.preview).toBe('Preview');
      expect(enUS.PageHeader?.back).toBe('Back');
      expect(enUS.Table?.filterCheckall).toBe('Select all items');
      expect(enUS.global?.close).toBe('Close');
      expect(enUS.Text?.expand).toBe('Expand');
      expect(enUS.Text?.collapse).toBe('Collapse');
      expect(zhCN.Image?.preview).toBe('预览');
      expect(zhCN.PageHeader?.back).toBe('返回');
    });

    it('exports ColorPicker.clear (#59206) and Breadcrumb.label (#59910) on target locales', () => {
      expect(loadLocale('en_US').ColorPicker?.clear).toBe('Clear color');
      expect(loadLocale('en_GB').ColorPicker?.clear).toBe('Clear colour');
      expect(loadLocale('zh_CN').ColorPicker?.clear).toBe('清除颜色');
      expect(loadLocale('zh_HK').ColorPicker?.clear).toBe('清除顏色');
      expect(loadLocale('zh_TW').ColorPicker?.clear).toBe('清除顏色');

      expect(loadLocale('en_US').Breadcrumb?.label).toBe('Breadcrumb');
      expect(loadLocale('zh_CN').Breadcrumb?.label).toBe('面包屑导航');
      expect(loadLocale('es_US').Breadcrumb?.label).toBe('Ruta de navegación');
    });

    it('exports own global.clear and Input.otpCell across all synced locales (#60059/#60100/#60223/#60238)', () => {
      const syncedLocales = [
        'ar_EG',
        'az_AZ',
        'bg_BG',
        'bn_BD',
        'by_BY',
        'ca_ES',
        'da_DK',
        'el_GR',
        'en_GB',
        'en_US',
        'es_ES',
        'fa_IR',
        'fi_FI',
        'fr_BE',
        'fr_CA',
        'gl_ES',
        'he_IL',
        'hi_IN',
        'hr_HR',
        'hu_HU',
        'ja_JP',
        'ko_KR',
        'lt_LT',
        'lv_LV',
        'mk_MK',
        'ms_MY',
        'nb_NO',
        'nl_BE',
        'nl_NL',
        'pl_PL',
        'pt_BR',
        'pt_PT',
        'ro_RO',
        'ru_RU',
        'sk_SK',
        'sl_SI',
        'sq_AL',
        'sr_RS',
        'sv_SE',
        'th_TH',
        'tr_TR',
        'uk_UA',
        'vi_VN',
        'zh_CN',
        'zh_HK',
        'zh_TW',
      ];

      syncedLocales.forEach(name => {
        const loc = loadLocale(name);
        expect(Object.prototype.hasOwnProperty.call(loc.global || {}, 'clear')).toBe(true);
        expect(typeof loc.global.clear).toBe('string');
        expect(loc.global.clear.length).toBeGreaterThan(0);

        expect(Object.prototype.hasOwnProperty.call(loc.Input || {}, 'otpCell')).toBe(true);
        expect(loc.Input.otpCell).toMatch(/\$\{index\}/);
        expect(loc.Input.otpCell).toMatch(/\$\{total\}/);
      });
    });

    it('includes upstream translation fixes for pt_BR, hi_IN, ms_MY, id_ID, ar_EG, tr_TR, az_AZ, ru_RU, fi_FI', () => {
      expect(loadLocale('pt_BR').Transfer.itemsUnit).toBe('itens');
      expect(loadLocale('pt_BR').Form.defaultValidateMessages.date.format).toBe(
        'O formato de data ${label} é inválido',
      );
      expect(loadLocale('hi_IN').Modal.okText).toBe('ठीक है');
      expect(loadLocale('hi_IN').Input.otpCell).toBe('अक्षर ${index} / ${total}');
      expect(loadLocale('ms_MY').ColorPicker.transparent).toBe('Lut sinar');
      expect(loadLocale('id_ID').Table.filterReset).toBe('Atur ulang');
      expect(loadLocale('id_ID').Text.collapse).toBe('Ciutkan');
      expect(loadLocale('ar_EG').Table.selectAll).toBe('تحديد صفوف الصفحة الحالية');
      expect(loadLocale('ar_EG').Text.copied).toBe('تم النسخ');
      expect(loadLocale('tr_TR').Table.selectNone).toBe('Seçimi kaldır');
      expect(loadLocale('tr_TR').Input.otpCell).toBe('Karakter ${index} / ${total}');
      expect(loadLocale('az_AZ').Transfer.itemUnit).toBe('element');
      expect(loadLocale('az_AZ').global.clear).toBe('Təmizlə');
      expect(loadLocale('ru_RU').global.placeholder).toBe('Пожалуйста, выберите');
      expect(loadLocale('fi_FI').Input.otpCell).toBe('Merkki ${index} / ${total}');
    });

    it('includes complete keys in ckb_IQ.ts and matches sync-status.json exact locale key counts', () => {
      const ckbIQ = loadLocale('ckb_IQ');
      expect(ckbIQ.global?.close).toBeTruthy();
      expect(ckbIQ.global?.clear).toBeTruthy();
      expect(ckbIQ.Input?.otpCell).toMatch(/\$\{index\}/);
      expect(ckbIQ.Input?.otpCell).toMatch(/\$\{total\}/);
      expect(ckbIQ.ColorPicker?.clear).toBeTruthy();
      expect(ckbIQ.Breadcrumb?.label).toBeTruthy();
      expect(ckbIQ.Table?.expandAll).toBeTruthy();
      expect(ckbIQ.Table?.collapseAll).toBeTruthy();

      const localeFiles = fs
        .readdirSync(localeDir)
        .filter(f => /^[a-z]{2,3}_[A-Z]{2}\.ts$/.test(f))
        .sort();
      const counts = {
        total: localeFiles.length,
        breadcrumbLabel: 0,
        globalClose: 0,
        tableExpandAll: 0,
        tableCollapseAll: 0,
        globalClear: 0,
        inputOtpCell: 0,
        colorPickerClear: 0,
      };
      localeFiles.forEach(file => {
        const loc = loadLocale(file.replace(/\.ts$/, ''));
        if (loc.Breadcrumb?.label) counts.breadcrumbLabel += 1;
        if (loc.global?.close) counts.globalClose += 1;
        if (loc.Table?.expandAll) counts.tableExpandAll += 1;
        if (loc.Table?.collapseAll) counts.tableCollapseAll += 1;
        if (loc.global?.clear) counts.globalClear += 1;
        if (loc.Input?.otpCell) counts.inputOtpCell += 1;
        if (loc.ColorPicker?.clear) counts.colorPickerClear += 1;
      });

      const syncStatus = JSON.parse(
        fs.readFileSync(
          path.resolve(__dirname, '../scripts/upstream-sync/sync-status.json'),
          'utf8',
        ),
      );
      expect(syncStatus.baseline.antd).toBe('6.7.5');
      expect(syncStatus.baseline.antdMasterCommit).toBe('6f0f1de2c5125fdfde08ece263780bf450676af5');
      expect(counts).toEqual(syncStatus.knownGaps.localeKeyCoverage);
      expect(counts).toEqual({
        total: 74,
        breadcrumbLabel: 74,
        globalClose: 74,
        tableExpandAll: 74,
        tableCollapseAll: 74,
        globalClear: 53,
        inputOtpCell: 53,
        colorPickerClear: 6,
      });
    });

    it('declares all 4.3.0+ global components in typings/global.d.ts', () => {
      const globalDts = fs.readFileSync(path.resolve(__dirname, '../typings/global.d.ts'), 'utf8');
      const requiredDeclarations = [
        'AApp',
        'ABorderBeam',
        'AColorPicker',
        'AListy',
        'AMasonry',
        'ASplitter',
        'ASplitterPanel',
        'AFloatButtonBackTop',
        'ASkeletonTitle',
        'ASkeletonNode',
        'AAlertErrorBoundary',
        'ACheckableTagGroup',
        'AInputOTP',
      ];
      requiredDeclarations.forEach(name => {
        expect(globalDts).toMatch(new RegExp(`\\b${name}:\\s*typeof import\\(`));
      });
    });
  });
});
