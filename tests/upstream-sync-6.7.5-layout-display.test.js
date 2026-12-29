import { mount } from '@vue/test-utils';
import { h, nextTick, ref } from 'vue';
import fs from 'fs';
import path from 'path';
import { Row, Col } from '../components/grid';
import useBreakpoint from '../components/_util/hooks/useBreakpoint';
import useResponsiveObserver from '../components/_util/responsiveObserve';
import scrollTo from '../components/_util/scrollTo';
import Avatar from '../components/avatar';
import Layout from '../components/layout';
import Steps from '../components/steps';
import Progress from '../components/progress';
import Pagination from '../components/pagination';
import Statistic from '../components/statistic';
import Badge from '../components/badge';
import Menu from '../components/menu';
import Typography from '../components/typography';
import Tooltip from '../components/tooltip';
import Card from '../components/card';
import Skeleton from '../components/skeleton';
import Spin from '../components/spin';
import Breadcrumb from '../components/breadcrumb';
import ConfigProvider from '../components/config-provider';
import zhCN from '../components/locale/zh_CN';

describe('Upstream antd@6.7.3-6.7.5 + master + 6.8.0 layout-display regressions', () => {
  const defaultMatchMediaImpl = window.matchMedia.getMockImplementation?.();

  const mockMatchMedia = impl => {
    window.matchMedia.mockClear();
    window.matchMedia.mockImplementation(impl);
    return window.matchMedia;
  };

  afterEach(() => {
    if (defaultMatchMediaImpl) {
      window.matchMedia.mockImplementation(defaultMatchMediaImpl);
    }
    window.matchMedia.mockClear();
    document.body.innerHTML = '';
    document.head.innerHTML = '';
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  // 1. #60200 & #60267: Responsive perf + responsiveObserve xxxl media query fix
  describe('Responsive Perf & responsiveObserve (#60200, #60267)', () => {
    it('responsiveObserve uses valid parentheses for xxxl media query and tears down cleanly', () => {
      const listeners = [];
      const removeSpy = jest.fn();
      const queries = [];
      mockMatchMedia(query => {
        queries.push(query);
        return {
          matches: query.includes('min-width: 1920px') || query.includes('min-width: 2000px'),
          media: query,
          addListener: fn => listeners.push(fn),
          removeListener: removeSpy,
        };
      });

      let observerRef;
      const wrapper = mount({
        setup() {
          observerRef = useResponsiveObserver();
          return () => h('div');
        },
      });

      const xxxlQuery = observerRef.value.responsiveMap.xxxl;
      expect(xxxlQuery).toMatch(/^\(min-width: \d+px\)$/);
      expect(xxxlQuery).not.toContain('{');
      expect(xxxlQuery).not.toContain('}');

      const token = observerRef.value.subscribe(() => {});
      expect(queries).toContain(xxxlQuery);
      observerRef.value.unsubscribe(token);
      expect(removeSpy).toHaveBeenCalledTimes(Object.keys(observerRef.value.responsiveMap).length);
      expect(Object.keys(observerRef.value.matchHandlers)).toHaveLength(0);
      wrapper.unmount();
    });

    it('Grid Row does not subscribe to matchMedia for fixed layout and subscribes for responsive props (#60200)', async () => {
      const matchMediaSpy = mockMatchMedia(query => ({
        matches: query.includes('min-width: 768px'),
        media: query,
        addListener: jest.fn(),
        removeListener: jest.fn(),
      }));

      // Fixed Row (no responsive objects)
      const fixedWrapper = mount(Row, {
        props: { gutter: [16, 8], align: 'middle', justify: 'center' },
        slots: { default: () => h(Col, { span: 12 }, () => 'Fixed') },
      });
      await nextTick();
      expect(matchMediaSpy).not.toHaveBeenCalled();
      fixedWrapper.unmount();

      // Dynamic toggle: fixed -> responsive -> fixed
      const gutterRef = ref(16);
      const dynamicWrapper = mount({
        setup() {
          return () =>
            h(Row, { gutter: gutterRef.value }, { default: () => h(Col, { span: 12 }, () => 'D') });
        },
      });
      await nextTick();
      expect(matchMediaSpy).not.toHaveBeenCalled();

      gutterRef.value = { xs: 8, md: 24 };
      await nextTick();
      expect(matchMediaSpy).toHaveBeenCalled();
      expect(dynamicWrapper.find('.ant-row').attributes('style')).toContain('margin-left: -12px');

      // Responsive align / justify
      matchMediaSpy.mockClear();
      const alignWrapper = mount(Row, {
        props: { align: { md: 'bottom' }, justify: { md: 'space-between' } },
      });
      await nextTick();
      expect(matchMediaSpy).toHaveBeenCalled();
      expect(alignWrapper.find('.ant-row').classes()).toContain('ant-row-bottom');
      expect(alignWrapper.find('.ant-row').classes()).toContain('ant-row-space-between');

      // Mixed transition: mounted with one responsive prop, then another prop becomes responsive
      const mixedAlignRef = ref('top');
      const mixedWrapper1 = mount({
        setup() {
          return () =>
            h(Row, { gutter: { xs: 8, md: 24 }, align: mixedAlignRef.value }, () => 'M1');
        },
      });
      await nextTick();
      expect(mixedWrapper1.find('.ant-row').classes()).toContain('ant-row-top');
      mixedAlignRef.value = { xs: 'top', md: 'bottom' };
      await nextTick();
      expect(mixedWrapper1.find('.ant-row').classes()).toContain('ant-row-bottom');

      const mixedGutterRef = ref(16);
      const mixedWrapper2 = mount({
        setup() {
          return () =>
            h(Row, { gutter: mixedGutterRef.value, align: { md: 'middle' } }, () => 'M2');
        },
      });
      await nextTick();
      mixedGutterRef.value = { md: 24, lg: 40 };
      await nextTick();
      // Only md matches (lg is false), so gutter must resolve to md=24 (-12px), not stale lg=40 (-20px)
      expect(mixedWrapper2.find('.ant-row').attributes('style')).toContain('margin-left: -12px');

      dynamicWrapper.unmount();
      alignWrapper.unmount();
      mixedWrapper1.unmount();
      mixedWrapper2.unmount();
    });

    it('Avatar with fixed size does not subscribe to useBreakpoint, while responsive size does (#60267)', async () => {
      const matchMediaSpy = mockMatchMedia(query => ({
        matches: query.includes('min-width: 768px'),
        media: query,
        addListener: jest.fn(),
        removeListener: jest.fn(),
      }));

      // useBreakpoint(false) skips subscription
      const disabledBp = mount({
        setup() {
          const screens = useBreakpoint(false);
          return () => h('div', JSON.stringify(screens.value));
        },
      });
      await nextTick();
      expect(matchMediaSpy).not.toHaveBeenCalled();
      disabledBp.unmount();

      // Fixed Avatar sizes
      const fixedAvatar = mount({
        render() {
          return h('div', [
            h(Avatar, null, () => 'A'),
            h(Avatar, { size: 'large' }, () => 'B'),
            h(Avatar, { size: 48 }, () => 'C'),
          ]);
        },
      });
      await nextTick();
      expect(matchMediaSpy).not.toHaveBeenCalled();
      fixedAvatar.unmount();

      // Responsive Avatar size
      const sizeRef = ref(32);
      const responsiveAvatar = mount({
        setup() {
          return () => h(Avatar, { size: sizeRef.value }, () => 'R');
        },
      });
      await nextTick();
      expect(matchMediaSpy).not.toHaveBeenCalled();

      sizeRef.value = { xs: 24, md: 64 };
      await nextTick();
      expect(matchMediaSpy).toHaveBeenCalled();
      expect(responsiveAvatar.find('.ant-avatar').attributes('style')).toContain('width: 64px');
      responsiveAvatar.unmount();
    });
  });

  // 2. #60092 & #60379: Layout Sider xxxl breakpoint & zero-width trigger styles
  describe('Layout Sider (#60092, #60379)', () => {
    it('Sider breakpoint="xxxl" uses max-width: 1919.98px (#60092)', async () => {
      const queriedMedia = [];
      mockMatchMedia(query => {
        queriedMedia.push(query);
        return {
          matches: true,
          media: query,
          addEventListener: jest.fn(),
          removeEventListener: jest.fn(),
          addListener: jest.fn(),
          removeListener: jest.fn(),
        };
      });

      const onBreakpoint = jest.fn();
      const wrapper = mount(Layout, {
        slots: {
          default: () =>
            h(Layout.Sider, { breakpoint: 'xxxl', collapsedWidth: 0, onBreakpoint }, () => 'Nav'),
        },
      });
      await nextTick();
      expect(queriedMedia).toContain('(max-width: 1919.98px)');
      expect(onBreakpoint).toHaveBeenCalledWith(true);
      wrapper.unmount();
    });

    it('Sider zero-width trigger styles inherit border-radius on ::after and flip border/inset on -right (#60379)', async () => {
      document.head.innerHTML = '';
      const wrapper = mount(ConfigProvider, {
        props: { theme: { cssVar: true } },
        slots: {
          default: () =>
            h(Layout, null, {
              default: () =>
                h(
                  Layout.Sider,
                  { collapsible: true, collapsedWidth: 0, reverseArrow: true, theme: 'light' },
                  () => 'Right Sider',
                ),
            }),
        },
      });
      await nextTick();

      const css = Array.from(document.querySelectorAll('style'))
        .map(s => s.innerHTML)
        .join('\n');
      expect(css).toMatch(
        /\.ant-layout-sider-zero-width-trigger::after\{[^}]*border-radius:inherit/,
      );
      expect(css).toMatch(
        /\.ant-layout-sider-zero-width-trigger-right\{[^}]*inset-inline-end:auto/,
      );
      expect(css).toMatch(
        /\.ant-layout-sider-light \.ant-layout-sider-zero-width-trigger-right\{[^}]*border-inline-start:1px solid [^;]+;[^}]*border-inline-end:0/,
      );
      expect(css).not.toMatch(/NaN|undefined|\[object Object\]/);
      wrapper.unmount();
    });
  });

  // 3. #60134 & #60390: Steps & Progress percent clamping + useDisplaySteps guard
  describe('Steps & Progress (#60134, #60390)', () => {
    it('clamps Progress aria-valuenow and Steps circle percent strictly to [0, 100] (#60134)', async () => {
      const negProg = mount(Progress, { props: { percent: -25 } });
      expect(negProg.find('[role="progressbar"]').attributes('aria-valuenow')).toBe('0');
      expect(negProg.find('[role="progressbar"]').attributes('aria-valuemin')).toBe('0');
      expect(negProg.find('[role="progressbar"]').attributes('aria-valuemax')).toBe('100');
      negProg.unmount();

      const overProg = mount(Progress, { props: { percent: 150 } });
      expect(overProg.find('[role="progressbar"]').attributes('aria-valuenow')).toBe('100');
      overProg.unmount();

      const normalProg = mount(Progress, { props: { percent: 63 } });
      expect(normalProg.find('[role="progressbar"]').attributes('aria-valuenow')).toBe('63');
      normalProg.unmount();

      const negSteps = mount(Steps, {
        props: {
          responsive: false,
          current: 0,
          percent: -30,
          items: [{ title: 'One' }, { title: 'Two' }],
        },
      });
      await nextTick();
      expect(negSteps.findComponent(Progress).props('percent')).toBe(0);
      expect(negSteps.find('[role="progressbar"]').attributes('aria-valuenow')).toBe('0');
      negSteps.unmount();

      const overSteps = mount(Steps, {
        props: {
          responsive: false,
          current: 0,
          percent: 180,
          items: [{ title: 'One' }, { title: 'Two' }],
        },
      });
      await nextTick();
      expect(overSteps.findComponent(Progress).props('percent')).toBe(100);
      expect(overSteps.find('[role="progressbar"]').attributes('aria-valuenow')).toBe('100');
      overSteps.unmount();
    });

    it('Steps useDisplaySteps does not match ellipsis originIndex=-1 when current < initial (#60390)', async () => {
      const items = Array.from({ length: 6 }, (_, i) => ({ title: `Step ${i + 1}` }));
      const wrapper = mount(Steps, {
        props: {
          responsive: false,
          initial: 2,
          current: 1, // mappedCurrent = -1, must NOT match ellipsis step's originIndex === -1
          maxCount: 3,
          items,
        },
      });
      await nextTick();

      const ellipsisItem = wrapper.find('.ant-steps-item-ellipsis');
      expect(ellipsisItem.exists()).toBe(true);
      expect(ellipsisItem.classes()).not.toContain('ant-steps-item-active');
      expect(ellipsisItem.classes()).not.toContain('ant-steps-item-process');
      expect(wrapper.findAll('.ant-steps-item-finish')).toHaveLength(0);
      expect(wrapper.findAll('.ant-steps-item-active')).toHaveLength(0);
      wrapper.unmount();
    });
  });

  // 4. #59482: scrollTo uses container.scrollX instead of global window.scrollX
  it('scrollTo uses target window scrollX instead of global window.scrollX (#59482)', () => {
    jest.useFakeTimers();
    const scrollToSpy = jest.fn();
    const mockTargetWindow = {
      scrollX: 123,
      scrollY: 0,
      scrollTo: scrollToSpy,
    };
    mockTargetWindow.window = mockTargetWindow;

    const origScrollX = Object.getOwnPropertyDescriptor(window, 'scrollX');
    Object.defineProperty(window, 'scrollX', { configurable: true, value: 999 });
    try {
      scrollTo(250, {
        getContainer: () => mockTargetWindow,
        duration: 0,
      });
      jest.runAllTimers();
      expect(scrollToSpy).toHaveBeenCalledWith(123, 250);
    } finally {
      if (origScrollX) {
        Object.defineProperty(window, 'scrollX', origScrollX);
      } else {
        delete window.scrollX;
      }
    }
  });

  // 5. #60246 & FEATURE #60236: Pagination responsive size & ConfigProvider.pagination.align
  describe('Pagination (#60246, #60236)', () => {
    it('switches to mini on xs screen even when ConfigProvider componentSize is set (#60246)', async () => {
      mockMatchMedia(query => ({
        matches: query.includes('max-width'),
        media: query,
        addListener: jest.fn(),
        removeListener: jest.fn(),
      }));

      const wrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { componentSize: 'large' },
            {
              default: () => [
                h(Pagination, { class: 'auto-resp', responsive: true, total: 50 }),
                h(Pagination, {
                  class: 'explicit-size',
                  responsive: true,
                  size: 'default',
                  total: 50,
                }),
              ],
            },
          );
        },
      });
      await nextTick();
      expect(wrapper.find('.auto-resp').classes()).toContain('ant-pagination-mini');
      expect(wrapper.find('.explicit-size').classes()).not.toContain('ant-pagination-mini');
      wrapper.unmount();
    });

    it('inherits ConfigProvider.pagination.align and forwards merged align to semantic callbacks (#60236)', async () => {
      const wrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { pagination: { align: 'center' } },
            {
              default: () => [
                h(Pagination, {
                  class: 'ctx-align',
                  total: 50,
                  classNames: ({ props }) => ({ root: `sem-align-${props.align}` }),
                  styles: ({ props }) => ({
                    root: { paddingLeft: props.align === 'center' ? '12px' : '0px' },
                  }),
                }),
                h(Pagination, {
                  class: 'prop-align',
                  align: 'end',
                  total: 50,
                  classNames: ({ props }) => ({ root: `sem-align-${props.align}` }),
                }),
              ],
            },
          );
        },
      });
      await nextTick();
      const ctxEl = wrapper.find('.ctx-align');
      expect(ctxEl.classes()).toContain('ant-pagination-center');
      expect(ctxEl.classes()).toContain('sem-align-center');
      expect(ctxEl.attributes('style')).toContain('padding-left: 12px');

      const propEl = wrapper.find('.prop-align');
      expect(propEl.classes()).toContain('ant-pagination-end');
      expect(propEl.classes()).toContain('sem-align-end');
      wrapper.unmount();
    });
  });

  // 6. #60219: Progress steps IEEE-754 floating-point rounding
  it('Progress line steps and circle steps avoid floating-point rounding error for 57% of 50 steps (#60219)', () => {
    const lineWrapper = mount(Progress, { props: { steps: 50, percent: 57 } });
    expect(lineWrapper.findAll('.ant-progress-steps-item-active')).toHaveLength(29);
    lineWrapper.unmount();

    const circleWrapper = mount(Progress, { props: { type: 'circle', steps: 50, percent: 57 } });
    expect(circleWrapper.findAll('circle.ant-progress-circle-path')).toHaveLength(29);
    circleWrapper.unmount();
  });

  // 7. #60198: Statistic groupSeparator literal replacement
  it('Statistic treats special regex replacement tokens like $$ and $& literally in groupSeparator (#60198)', () => {
    const w1 = mount(Statistic, { props: { value: 1234567, groupSeparator: '$$' } });
    expect(w1.find('.ant-statistic-content-value').text()).toBe('1$$234$$567');
    w1.unmount();

    const w2 = mount(Statistic, { props: { value: 1234567, groupSeparator: "$'" } });
    expect(w2.find('.ant-statistic-content-value').text()).toBe("1$'234$'567");
    w2.unmount();

    const w3 = mount(Statistic, { props: { value: 1234567, groupSeparator: '$&' } });
    expect(w3.find('.ant-statistic-content-value').text()).toBe('1$&234$&567');
    w3.unmount();
  });

  // 8. #59931 & #60371: Badge SingleNumber prevCount & status title
  describe('Badge (#59931, #60371)', () => {
    it('SingleNumber updates prevCount even when digit stays unchanged so scroll direction stays accurate (#59931)', async () => {
      const count = ref(15);
      const wrapper = mount({
        setup() {
          return () => h(Badge, { count: count.value });
        },
      });
      await nextTick();

      // 15 -> 25: ones digit stays '5' while total count increases to 25
      count.value = 25;
      await nextTick();

      // 25 -> 24: total count decreases; ones digit should scroll down (positive translateY 100%)
      count.value = 24;
      await nextTick();

      const onlyNodes = wrapper.findAll('.ant-scroll-number-only');
      const onesDigitStyle = onlyNodes[onlyNodes.length - 1].attributes('style') || '';
      expect(onesDigitStyle).toContain('translateY(100%)');
      wrapper.unmount();
    });

    it('forwards title prop onto standalone status Badge (#60371)', () => {
      const wrapper = mount(Badge, {
        props: { status: 'success', text: 'Online', title: 'Healthy service' },
      });
      expect(wrapper.find('.ant-badge-status').attributes('title')).toBe('Healthy service');
      wrapper.unmount();

      const noTitle = mount(Badge, {
        props: { status: 'error', title: false },
      });
      expect(noTitle.find('.ant-badge-status').attributes('title')).toBeUndefined();
      noTitle.unmount();
    });
  });

  // 9. #59973: Menu preserves numeric 0 for icon and expandIcon
  it('Menu preserves numeric 0 for MenuItem icon, SubMenu icon, and expandIcon (#59973)', async () => {
    const wrapper = mount(Menu, {
      props: {
        mode: 'inline',
        expandIcon: 0,
        items: [
          { key: '1', label: 'Item One', icon: 0 },
          {
            key: 'sub',
            label: 'Sub Zero',
            icon: 0,
            children: [{ key: 'sub-1', label: 'Child' }],
          },
        ],
      },
    });
    await nextTick();

    const item = wrapper.find('.ant-menu-item');
    expect(item.text()).toBe('0Item One');
    expect(item.classes()).not.toContain('ant-menu-item-only-child');

    const subTitle = wrapper.find('.ant-menu-submenu-title');
    expect(subTitle.text()).toBe('0Sub Zero0');
    expect(subTitle.find('.ant-menu-submenu-arrow').exists()).toBe(false);
    wrapper.unmount();

    // Direct SubMenu expandIcon={0} & function returning 0
    const fnWrapper = mount({
      render() {
        return h(
          Menu,
          { mode: 'inline', expandIcon: () => 0 },
          {
            default: () => [
              h(
                Menu.SubMenu,
                { key: 's1', title: 'S1', icon: 0 },
                { default: () => h(Menu.Item, { key: 'i1', icon: 0 }, () => 'I1') },
              ),
              h(
                Menu.SubMenu,
                { key: 's2', title: 'S2', expandIcon: 0 },
                { default: () => h(Menu.Item, { key: 'i2' }, () => 'I2') },
              ),
            ],
          },
        );
      },
    });
    await nextTick();
    const titles = fnWrapper.findAll('.ant-menu-submenu-title');
    expect(titles[0].text()).toBe('0S10');
    expect(titles[1].text()).toBe('S20');
    expect(fnWrapper.findAll('.ant-menu-submenu-arrow')).toHaveLength(0);
    fnWrapper.unmount();
  });

  // 10. #60172, #60334, #60392: Typography edit aria-label, ellipsis aria-label reactivity, array tooltip
  describe('Typography (#60172, #60334, #60392)', () => {
    it('falls back edit button aria-label to localized Edit when editable.tooltip is false or non-string (#60172)', () => {
      const wFalse = mount(Typography.Paragraph, {
        props: { editable: { tooltip: false } },
        slots: { default: () => 'Editable text' },
      });
      expect(wFalse.find('.ant-typography-edit').attributes('aria-label')).toBe('Edit');
      wFalse.unmount();

      const wVNode = mount(Typography.Paragraph, {
        props: { editable: { tooltip: h('span', 'Rich Tooltip') } },
        slots: { default: () => 'Editable text' },
      });
      expect(wVNode.find('.ant-typography-edit').attributes('aria-label')).toBe('Edit');
      wVNode.unmount();

      const wCustom = mount(Typography.Paragraph, {
        props: { editable: { tooltip: 'Custom Edit Label' } },
        slots: { default: () => 'Editable text' },
      });
      expect(wCustom.find('.ant-typography-edit').attributes('aria-label')).toBe(
        'Custom Edit Label',
      );
      wCustom.unmount();
    });

    it('computes and updates ellipsis aria-label reactively when children change (#60334)', async () => {
      const textRef = ref('Initial long paragraph text');
      const wrapper = mount({
        setup() {
          return () =>
            h(
              Typography.Paragraph,
              { ellipsis: { rows: 1, expandable: true } },
              () => textRef.value,
            );
        },
      });
      await nextTick();
      expect(wrapper.find('.ant-typography').attributes('aria-label')).toBe(
        'Initial long paragraph text',
      );

      textRef.value = 'Updated paragraph text';
      await nextTick();
      expect(wrapper.find('.ant-typography').attributes('aria-label')).toBe(
        'Updated paragraph text',
      );
      wrapper.unmount();
    });

    it('supports Array.isArray(tooltip) in ellipsis resolveTooltipProps (#60392)', () => {
      const tooltipNodes = ['Hello ', h('strong', 'World')];
      const wrapper = mount(Typography.Paragraph, {
        props: { ellipsis: { tooltip: tooltipNodes } },
        slots: { default: () => 'Some long text' },
      });
      const tooltipComp = wrapper.findComponent(Tooltip);
      expect(tooltipComp.exists()).toBe(true);
      expect(tooltipComp.props('title')).toEqual(tooltipNodes);
      wrapper.unmount();
    });
  });

  // 11. #59688: Card merges tabProps.class/className and falls back to tabProps.tabBarExtraContent
  it('Card merges tabProps class/className with head-tabs and falls back to tabProps.tabBarExtraContent (#59688)', () => {
    const tabList = [
      { key: 'tab1', tab: 'Tab 1' },
      { key: 'tab2', tab: 'Tab 2' },
    ];
    const wrapper = mount(Card, {
      props: {
        tabList,
        tabProps: {
          class: 'custom-tabs-cls',
          className: 'custom-tabs-classname',
          tabBarExtraContent: h('span', { class: 'from-tab-props' }, 'ExtraFromTabProps'),
        },
      },
    });
    const tabsEl = wrapper.find('.ant-tabs');
    expect(tabsEl.classes()).toContain('ant-card-head-tabs');
    expect(tabsEl.classes()).toContain('custom-tabs-cls');
    expect(tabsEl.classes()).toContain('custom-tabs-classname');
    expect(wrapper.find('.from-tab-props').text()).toBe('ExtraFromTabProps');
    wrapper.unmount();

    const overrideWrapper = mount(Card, {
      props: {
        tabList,
        tabBarExtraContent: h('span', { class: 'direct-extra' }, 'DirectExtra'),
        tabProps: {
          tabBarExtraContent: h('span', { class: 'from-tab-props' }, 'FallbackExtra'),
        },
      },
    });
    expect(overrideWrapper.find('.direct-extra').text()).toBe('DirectExtra');
    expect(overrideWrapper.find('.from-tab-props').exists()).toBe(false);
    overrideWrapper.unmount();
  });

  // 12. #60302: Skeleton merges avatar/title/paragraph own class/className/style with semantic ones
  it('Skeleton merges avatar, title, and paragraph own class/className/style with semantic classNames/styles (#60302)', () => {
    const wrapper = mount(Skeleton, {
      props: {
        avatar: {
          class: 'own-av-cls',
          className: 'own-av-classname',
          style: { marginRight: '6px' },
        },
        title: {
          class: 'own-title-cls',
          className: 'own-title-classname',
          style: { marginTop: '4px' },
        },
        paragraph: {
          class: 'own-para-cls',
          className: 'own-para-classname',
          style: { paddingLeft: '5px' },
        },
        classNames: {
          avatar: 'sem-av-cls',
          title: 'sem-title-cls',
          paragraph: 'sem-para-cls',
        },
        styles: {
          avatar: { opacity: '0.8' },
          title: { height: '20px' },
          paragraph: { opacity: '0.7' },
        },
      },
    });

    const av = wrapper.find('.ant-skeleton-avatar');
    expect(av.classes()).toContain('own-av-cls');
    expect(av.classes()).toContain('own-av-classname');
    expect(av.classes()).toContain('sem-av-cls');
    expect(av.attributes('style')).toContain('margin-right: 6px');
    expect(av.attributes('style')).toContain('opacity: 0.8');

    const title = wrapper.find('.ant-skeleton-title');
    expect(title.classes()).toContain('own-title-cls');
    expect(title.classes()).toContain('own-title-classname');
    expect(title.classes()).toContain('sem-title-cls');
    expect(title.attributes('style')).toContain('margin-top: 4px');
    expect(title.attributes('style')).toContain('height: 20px');
    expect(title.attributes('classname')).toBeUndefined();

    const para = wrapper.find('.ant-skeleton-paragraph');
    expect(para.classes()).toContain('own-para-cls');
    expect(para.classes()).toContain('own-para-classname');
    expect(para.classes()).toContain('sem-para-cls');
    expect(para.attributes('style')).toContain('padding-left: 5px');
    expect(para.attributes('style')).toContain('opacity: 0.7');
    expect(para.attributes('classname')).toBeUndefined();
    wrapper.unmount();
  });

  // 13. #59133 & #60093: Spin numeric 0 description + native timeout without throttle-debounce
  describe('Spin (#59133, #60093)', () => {
    it('renders numeric 0 for description and tip (#59133)', () => {
      const wDesc = mount(Spin, { props: { description: 0 } });
      expect(wDesc.find('.ant-spin').classes()).toContain('ant-spin-show-text');
      expect(wDesc.find('.ant-spin-description').text()).toBe('0');
      wDesc.unmount();

      const wTip = mount(Spin, { props: { tip: 0 } });
      expect(wTip.find('.ant-spin').classes()).toContain('ant-spin-show-text');
      expect(wTip.find('.ant-spin-description').text()).toBe('0');
      wTip.unmount();
    });

    it('uses native setTimeout/clearTimeout without throttle-debounce import (#60093)', async () => {
      const spinSrc = fs.readFileSync(
        path.resolve(__dirname, '../components/spin/Spin.tsx'),
        'utf-8',
      );
      expect(spinSrc).not.toContain('throttle-debounce');

      jest.useFakeTimers();
      const wImmediate = mount(Spin, { props: { spinning: true, delay: 0 } });
      expect(wImmediate.find('.ant-spin').classes()).toContain('ant-spin-spinning');
      wImmediate.unmount();

      const clearSpy = jest.spyOn(global, 'clearTimeout');
      const wDelayed = mount(Spin, { props: { spinning: true, delay: 300 } });
      await nextTick();
      expect(wDelayed.find('.ant-spin').classes()).not.toContain('ant-spin-spinning');

      jest.advanceTimersByTime(300);
      await nextTick();
      expect(wDelayed.find('.ant-spin').classes()).toContain('ant-spin-spinning');

      await wDelayed.setProps({ spinning: false });
      await nextTick();
      expect(wDelayed.find('.ant-spin').classes()).not.toContain('ant-spin-spinning');

      await wDelayed.setProps({ spinning: true });
      await nextTick();
      const before = clearSpy.mock.calls.length;
      wDelayed.unmount();
      expect(clearSpy.mock.calls.length).toBeGreaterThan(before);
    });
  });

  // 14. FEATURE #59910: Breadcrumb nav aria-label & aria-current="page"
  describe('Breadcrumb a11y (#59910)', () => {
    it('adds localized aria-label on <nav> and respects custom aria-label / aria-labelledby', () => {
      const wDefault = mount(Breadcrumb, {
        props: { items: [{ title: 'Home', href: '#/' }, { title: 'Detail' }] },
      });
      expect(wDefault.find('nav').attributes('aria-label')).toBe('Breadcrumb');
      wDefault.unmount();

      const wZh = mount({
        render() {
          return h(
            ConfigProvider,
            { locale: zhCN },
            {
              default: () =>
                h(Breadcrumb, { items: [{ title: '首页', href: '#/' }, { title: '详情' }] }),
            },
          );
        },
      });
      expect(wZh.find('nav').attributes('aria-label')).toBe('面包屑导航');
      wZh.unmount();

      const wCustom = mount(Breadcrumb, {
        attrs: { 'aria-label': 'Custom Nav' },
        props: { items: [{ title: 'Home' }] },
      });
      expect(wCustom.find('nav').attributes('aria-label')).toBe('Custom Nav');
      wCustom.unmount();

      const wLabelledBy = mount(Breadcrumb, {
        attrs: { 'aria-labelledby': 'bc-heading' },
        props: { items: [{ title: 'Home' }] },
      });
      expect(wLabelledBy.find('nav').attributes('aria-labelledby')).toBe('bc-heading');
      expect(wLabelledBy.find('nav').attributes('aria-label')).toBeUndefined();
      wLabelledBy.unmount();
    });

    it('marks last breadcrumb item with aria-current="page" across items, routes, and children', () => {
      const wItems = mount(Breadcrumb, {
        props: {
          items: [
            { title: 'Home', href: '#/' },
            { type: 'separator', separator: '>' },
            { title: 'List', href: '#/list' },
            { type: 'separator', separator: '>' },
            { title: 'Current' },
          ],
        },
      });
      const itemLinks = wItems.findAll('.ant-breadcrumb-link');
      expect(itemLinks).toHaveLength(3);
      expect(itemLinks[0].attributes('aria-current')).toBeUndefined();
      expect(itemLinks[1].attributes('aria-current')).toBeUndefined();
      expect(itemLinks[2].attributes('aria-current')).toBe('page');
      wItems.unmount();

      const wRoutes = mount(Breadcrumb, {
        props: {
          routes: [
            { path: 'home', breadcrumbName: 'Home' },
            { path: 'detail', breadcrumbName: 'Detail' },
          ],
        },
      });
      const routeLinks = wRoutes.findAll('.ant-breadcrumb-link');
      expect(routeLinks[0].attributes('aria-current')).toBeUndefined();
      expect(routeLinks[1].attributes('aria-current')).toBe('page');
      wRoutes.unmount();

      const wChildren = mount({
        render() {
          return h(Breadcrumb, null, {
            default: () => [
              h(Breadcrumb.Item, null, () => 'Home'),
              h(Breadcrumb.Item, null, () => 'Current'),
            ],
          });
        },
      });
      const childLinks = wChildren.findAll('.ant-breadcrumb-link');
      expect(childLinks[0].attributes('aria-current')).toBeUndefined();
      expect(childLinks[1].attributes('aria-current')).toBe('page');
      wChildren.unmount();

      // Explicit aria-current override on last item
      const wOverride = mount(Breadcrumb, {
        props: {
          items: [{ title: 'Home' }, { title: 'Step 2', 'aria-current': 'step' }],
        },
      });
      expect(wOverride.findAll('.ant-breadcrumb-link')[1].attributes('aria-current')).toBe('step');
      wOverride.unmount();

      // Trailing empty JSX / slot Breadcrumb.Item must not steal aria-current="page" from last visible item
      const wTrailingEmptyJsx = mount({
        render() {
          return (
            <Breadcrumb>
              <Breadcrumb.Item>Home</Breadcrumb.Item>
              <Breadcrumb.Item>Current</Breadcrumb.Item>
              <Breadcrumb.Item>{undefined}</Breadcrumb.Item>
              <Breadcrumb.Item>{null}</Breadcrumb.Item>
              <Breadcrumb.Item>{false}</Breadcrumb.Item>
              <Breadcrumb.Item />
            </Breadcrumb>
          );
        },
      });
      const jsxLinks = wTrailingEmptyJsx.findAll('.ant-breadcrumb-link');
      expect(jsxLinks).toHaveLength(2);
      expect(jsxLinks[0].text()).toBe('Home');
      expect(jsxLinks[0].attributes('aria-current')).toBeUndefined();
      expect(jsxLinks[1].text()).toBe('Current');
      expect(jsxLinks[1].attributes('aria-current')).toBe('page');
      wTrailingEmptyJsx.unmount();

      // h() slot returning undefined and trailing numeric 0 item (0 IS visible!)
      const wTrailingEmptyFn = mount({
        render() {
          return h(Breadcrumb, null, {
            default: () => [
              h(Breadcrumb.Item, null, () => 'Home'),
              h(Breadcrumb.Item, null, () => 0),
              h(Breadcrumb.Item, null, () => undefined),
            ],
          });
        },
      });
      const fnLinks = wTrailingEmptyFn.findAll('.ant-breadcrumb-link');
      expect(fnLinks).toHaveLength(2);
      expect(fnLinks[0].attributes('aria-current')).toBeUndefined();
      expect(fnLinks[1].text()).toBe('0');
      expect(fnLinks[1].attributes('aria-current')).toBe('page');
      wTrailingEmptyFn.unmount();
    });
  });
});
