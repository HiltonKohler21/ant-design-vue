import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import dayjs from 'dayjs';
import TimePicker from '..';
import ConfigProvider from '../../config-provider';

jest.mock('../../_util/Portal');

describe('TimePicker v6 semantic classNames/styles & PurePanel', () => {
  it('supports object and function classNames/styles and merges ConfigProvider.timePicker', async () => {
    const wrapper = mount(ConfigProvider, {
      props: {
        timePicker: {
          className: 'ctx-tp',
          style: { marginTop: '4px' },
          classNames: { root: 'ctx-tp-root', popup: { root: 'ctx-tp-popup' } },
          styles: { suffix: { color: 'rgb(114, 46, 209)' } },
        },
      },
      slots: {
        default: () => (
          <TimePicker
            open
            size="large"
            prefix="TP"
            defaultValue={dayjs('12:30:00', 'HH:mm:ss')}
            classNames={({ props }) => ({
              root: props.size === 'large' ? 'tp-lg-root' : 'tp-sm-root',
              prefix: 'tp-prefix',
              input: 'tp-input',
              suffix: 'tp-suffix',
              popup: {
                root: 'tp-popup-root',
                container: 'tp-popup-container',
                content: 'tp-popup-content',
                item: 'tp-popup-item',
                footer: 'tp-popup-footer',
              },
            })}
            styles={({ props }) => ({
              root: props.size === 'large' ? { borderColor: 'rgb(114, 46, 209)' } : {},
              popup: {
                container: { border: '1px solid rgb(114, 46, 209)', borderRadius: '8px' },
              },
            })}
          />
        ),
      },
    });
    await nextTick();
    await nextTick();

    const root = wrapper.find('.ant-picker');
    expect(root.classes()).toContain('ctx-tp');
    expect(root.classes()).toContain('ctx-tp-root');
    expect(root.classes()).toContain('tp-lg-root');
    expect(root.attributes('style')).toContain('margin-top: 4px');
    expect(root.attributes('style')).toContain('border-color: rgb(114, 46, 209)');

    const prefix = wrapper.find('.ant-picker-prefix');
    expect(prefix.exists()).toBe(true);
    expect(prefix.classes()).toContain('tp-prefix');

    const input = wrapper.find('.ant-picker-input > input');
    expect(input.classes()).toContain('tp-input');

    const suffix = wrapper.find('.ant-picker-suffix');
    expect(suffix.classes()).toContain('tp-suffix');
    expect(suffix.attributes('style')).toContain('color: rgb(114, 46, 209)');

    const dropdown = wrapper.find('.ant-picker-dropdown');
    expect(dropdown.classes()).toContain('ctx-tp-popup');
    expect(dropdown.classes()).toContain('tp-popup-root');

    const container = wrapper.find('.ant-picker-panel-container');
    expect(container.classes()).toContain('tp-popup-container');
    expect(container.attributes('style')).toContain('border: 1px solid rgb(114, 46, 209)');

    expect(wrapper.find('.ant-picker-content').classes()).toContain('tp-popup-content');
    expect(wrapper.find('.ant-picker-time-panel-cell-inner').classes()).toContain('tp-popup-item');
    expect(wrapper.find('.ant-picker-footer').classes()).toContain('tp-popup-footer');

    wrapper.unmount();
  });

  it('supports semantic classNames/styles on TimeRangePicker', async () => {
    const wrapper = mount(TimePicker.RangePicker, {
      props: {
        open: true,
        prefix: 'TR',
        classNames: {
          root: 'trp-root',
          prefix: 'trp-prefix',
          popup: { root: 'trp-popup-root' },
        },
        styles: {
          root: { borderColor: 'rgb(22, 119, 255)' },
        },
      },
    });
    await nextTick();
    await nextTick();

    expect(wrapper.find('.ant-picker-range').classes()).toContain('trp-root');
    expect(wrapper.find('.ant-picker-prefix').classes()).toContain('trp-prefix');
    expect(wrapper.find('.ant-picker-dropdown').classes()).toContain('trp-popup-root');
    wrapper.unmount();
  });

  it('merges functional ConfigProvider.timePicker without duplicating classes or leaking datePicker on TimePicker', async () => {
    const ctxClassNamesFn = jest.fn(({ props }) => ({
      root: `ctx-fn-${props.size}-${props.variant}`,
      popup: 'ctx-popup-str',
    }));
    const ctxStylesFn = jest.fn(({ props }) => ({
      root: { color: props.size === 'small' ? 'rgb(1, 2, 3)' : 'rgb(4, 5, 6)', paddingTop: '2px' },
      popup: { root: { zIndex: 1080 } },
    }));

    const wrapper = mount(ConfigProvider, {
      props: {
        datePicker: {
          className: 'ctx-dp-should-not-leak',
          classNames: { root: 'ctx-dp-root-leak' },
          styles: { root: { backgroundColor: 'rgb(255, 0, 0)' } },
        },
        timePicker: {
          className: 'ctx-tp-single',
          style: { marginTop: '6px', color: 'rgb(9, 9, 9)' },
          classNames: ctxClassNamesFn,
          styles: ctxStylesFn,
        },
      },
      slots: {
        default: () => (
          <TimePicker
            open
            size="small"
            variant="filled"
            style={{ paddingLeft: '3px' }}
            classNames={({ props }) => ({
              root: `own-fn-${props.picker}`,
              popup: { root: 'own-popup-obj', container: 'own-popup-container' },
            })}
            styles={({ props }) => ({
              root: { paddingTop: props.variant === 'filled' ? '8px' : '4px' },
              popup: { container: { padding: '4px' } },
            })}
          />
        ),
      },
    });
    await nextTick();
    await nextTick();

    const rootEl = wrapper.find('.ant-picker').element;
    const tokens = rootEl.className.split(/\s+/).filter(Boolean);
    expect(tokens.filter(c => c === 'ctx-tp-single')).toHaveLength(1);
    expect(tokens.filter(c => c === 'ctx-fn-small-filled')).toHaveLength(1);
    expect(tokens.filter(c => c === 'own-fn-time')).toHaveLength(1);
    expect(tokens).not.toContain('ctx-dp-should-not-leak');
    expect(tokens).not.toContain('ctx-dp-root-leak');

    // style precedence: timePicker.style < timePicker.styles.root < prop styles.root < inline style
    expect(rootEl.style.marginTop).toBe('6px');
    expect(rootEl.style.color).toBe('rgb(1, 2, 3)');
    expect(rootEl.style.paddingTop).toBe('8px');
    expect(rootEl.style.paddingLeft).toBe('3px');
    expect(rootEl.style.backgroundColor).not.toBe('rgb(255, 0, 0)');

    // popup string shorthand from ConfigProvider merges with nested popup object from props
    const dropdown = wrapper.find('.ant-picker-dropdown');
    expect(dropdown.classes()).toContain('ctx-popup-str');
    expect(dropdown.classes()).toContain('own-popup-obj');
    expect(dropdown.element.style.zIndex).toBe('1080');
    expect(wrapper.find('.ant-picker-panel-container').classes()).toContain('own-popup-container');

    // Functional ConfigProvider semantic hooks are evaluated once (not double-invoked)
    expect(ctxClassNamesFn).toHaveBeenCalledTimes(1);
    expect(ctxStylesFn).toHaveBeenCalledTimes(1);
    wrapper.unmount();
  });

  it('merges static and functional ConfigProvider.timePicker on TimeRangePicker without double-merging or datePicker leakage', async () => {
    const ctxClassNamesFn = jest.fn(({ props }) => ({
      root: `ctx-trp-fn-${props.size}-${props.variant}`,
      popup: { root: 'ctx-trp-popup-fn' },
    }));
    const ctxStylesFn = jest.fn(() => ({
      root: { borderColor: 'rgb(10, 20, 30)', marginBottom: '2px' },
      suffix: { color: 'rgb(30, 40, 50)' },
    }));

    const wrapper = mount(ConfigProvider, {
      props: {
        datePicker: {
          className: 'ctx-dp-range-leak',
          classNames: { root: 'ctx-dp-range-root-leak' },
        },
        timePicker: {
          className: 'ctx-tp-range',
          style: { marginTop: '5px', borderColor: 'rgb(99, 99, 99)' },
          classNames: ctxClassNamesFn,
          styles: ctxStylesFn,
        },
        rangePicker: {
          className: 'ctx-rp-extra',
          classNames: { root: 'ctx-rp-root' },
          styles: { root: { marginBottom: '10px' } },
        },
      },
      slots: {
        default: () => (
          <TimePicker.TimeRangePicker
            open
            size="large"
            variant="filled"
            prefix="TR"
            classNames={({ props }) => ({
              root: `own-trp-${props.size}-${props.picker}`,
              prefix: 'own-trp-prefix',
              popup: { root: 'own-trp-popup', content: 'own-trp-content' },
            })}
            styles={({ props }) => ({
              root: props.variant === 'filled' ? { borderWidth: '2px' } : {},
              popup: { content: { padding: '6px' } },
            })}
          />
        ),
      },
    });
    await nextTick();
    await nextTick();

    const rootEl = wrapper.find('.ant-picker-range').element;
    const tokens = rootEl.className.split(/\s+/).filter(Boolean);
    expect(tokens.filter(c => c === 'ctx-tp-range')).toHaveLength(1);
    expect(tokens.filter(c => c === 'ctx-rp-extra')).toHaveLength(1);
    expect(tokens.filter(c => c === 'ctx-trp-fn-large-filled')).toHaveLength(1);
    expect(tokens.filter(c => c === 'ctx-rp-root')).toHaveLength(1);
    expect(tokens.filter(c => c === 'own-trp-large-time')).toHaveLength(1);
    expect(tokens).not.toContain('ctx-dp-range-leak');
    expect(tokens).not.toContain('ctx-dp-range-root-leak');

    // style merge precedence: timePicker.style < timePicker.styles < rangePicker.styles < prop styles
    expect(rootEl.style.marginTop).toBe('5px');
    expect(rootEl.style.borderColor).toBe('rgb(10, 20, 30)');
    expect(rootEl.style.marginBottom).toBe('10px');
    expect(rootEl.style.borderWidth).toBe('2px');

    expect(wrapper.find('.ant-picker-prefix').classes()).toContain('own-trp-prefix');
    expect(wrapper.find('.ant-picker-suffix').element.style.color).toBe('rgb(30, 40, 50)');

    const dropdown = wrapper.find('.ant-picker-dropdown');
    expect(dropdown.classes()).toContain('ctx-trp-popup-fn');
    expect(dropdown.classes()).toContain('own-trp-popup');
    expect(wrapper.find('.ant-picker-content').classes()).toContain('own-trp-content');
    expect(wrapper.find('.ant-picker-content').element.style.padding).toBe('6px');

    expect(ctxClassNamesFn).toHaveBeenCalledTimes(1);
    expect(ctxStylesFn).toHaveBeenCalledTimes(1);
    wrapper.unmount();
  });

  it('renders TimePicker._InternalPanelDoNotUseOrYouWillBeFired PurePanel', async () => {
    const PurePanel = TimePicker._InternalPanelDoNotUseOrYouWillBeFired;
    expect(PurePanel).toBeDefined();

    const wrapper = mount(PurePanel, {
      props: {
        defaultValue: dayjs('08:15:30', 'HH:mm:ss'),
      },
    });
    await nextTick();
    expect(wrapper.find('.ant-picker-dropdown-pure').exists()).toBe(true);
    expect(wrapper.find('.ant-picker-time-panel').exists()).toBe(true);
    wrapper.unmount();
  });
});
