import { mount } from '@vue/test-utils';
import { nextTick, h, ref } from 'vue';
import scrollIntoView from 'scroll-into-view-if-needed';
import ConfigProvider from '../components/config-provider';
import theme from '../components/theme';
import zhCN from '../components/locale/zh_CN';
import Form from '../components/form';
import Input from '../components/input';
import InputNumber from '../components/input-number';
import AutoComplete from '../components/auto-complete';
import Mentions from '../components/mentions';
import Select from '../components/select';
import Cascader from '../components/cascader';
import TreeSelect from '../components/tree-select';
import Switch from '../components/switch';
import Slider from '../components/slider';
import ColorPicker from '../components/color-picker';
import { getMergedStatus } from '../components/_util/statusUtils';
import { pauseEvent } from '../components/vc-slider/src/utils';

jest.mock('scroll-into-view-if-needed', () => jest.fn());

describe('Upstream sync 6.7.3-6.7.5 + master + 6.8.0 (form-entry)', () => {
  let originGetComputedStyle;

  beforeAll(() => {
    originGetComputedStyle = window.getComputedStyle;
    window.getComputedStyle = (...args) => {
      try {
        return originGetComputedStyle(...args);
      } catch {
        return {
          getPropertyValue: () => '',
          marginBottom: '0px',
          transitionDelay: '0s',
          transitionDuration: '0s',
          animationDelay: '0s',
          animationDuration: '0s',
          transform: 'none',
        };
      }
    };
  });

  afterAll(() => {
    window.getComputedStyle = originGetComputedStyle;
  });

  afterEach(() => {
    document.body.innerHTML = '';
    jest.restoreAllMocks();
    jest.useRealTimers();
    scrollIntoView.mockClear();
  });

  // 1. #59991 Form.Item explicit child id association
  describe('Form.Item explicit child id (#59991)', () => {
    it('associates label htmlFor and click focus with explicit child id when htmlFor is undefined', async () => {
      const wrapper = mount(
        {
          render() {
            return h(Form, null, {
              default: () =>
                h(
                  Form.Item,
                  { label: 'Custom Field' },
                  {
                    default: () => h(Input, { id: 'custom-explicit-id' }),
                  },
                ),
            });
          },
        },
        { attachTo: document.body },
      );
      await nextTick();
      const label = wrapper.find('label');
      const input = wrapper.find('input#custom-explicit-id');
      expect(label.attributes('for')).toBe('custom-explicit-id');
      expect(input.exists()).toBe(true);

      const focusSpy = jest.spyOn(input.element, 'focus');
      await label.trigger('click');
      expect(focusSpy).toHaveBeenCalledTimes(1);
      wrapper.unmount();
    });

    it('prefers explicit child id over generated name fieldId, while explicit htmlFor still wins', async () => {
      const model = ref({ username: '', other: '' });
      const wrapper = mount({
        render() {
          return h(
            Form,
            { model: model.value, name: 'myform' },
            {
              default: () => [
                h(
                  Form.Item,
                  { label: 'User', name: 'username' },
                  { default: () => h(Input, { id: 'my-custom-user' }) },
                ),
                h(
                  Form.Item,
                  { label: 'Other', name: 'other', htmlFor: 'forced-for' },
                  { default: () => h(Input, { id: 'ignored-id' }) },
                ),
              ],
            },
          );
        },
      });
      await nextTick();
      const labels = wrapper.findAll('label');
      expect(labels[0].attributes('for')).toBe('my-custom-user');
      expect(labels[1].attributes('for')).toBe('forced-for');
      wrapper.unmount();
    });
  });

  // 2. #60001 statusUtils getMergedStatus with empty string
  describe('statusUtils getMergedStatus (#60001)', () => {
    it('uses nullish coalescing so explicit status="" overrides context status', () => {
      expect(getMergedStatus('error', '')).toBe('');
      expect(getMergedStatus('error', undefined)).toBe('error');
      expect(getMergedStatus('error', 'warning')).toBe('warning');
    });

    it('Input status="" clears inherited Form.Item error status', async () => {
      const wrapper = mount({
        render() {
          return h(Form, null, {
            default: () => [
              h(
                Form.Item,
                { validateStatus: 'error' },
                { default: () => h(Input, { class: 'cleared-input', status: '' }) },
              ),
              h(
                Form.Item,
                { validateStatus: 'error' },
                { default: () => h(Input, { class: 'inherited-input' }) },
              ),
            ],
          });
        },
      });
      await nextTick();
      expect(wrapper.find('input.cleared-input').classes()).not.toContain('ant-input-status-error');
      expect(wrapper.find('input.inherited-input').classes()).toContain('ant-input-status-error');
      wrapper.unmount();
    });
  });

  // 3. #60000 Form.Item array tooltip
  describe('Form.Item array tooltip (#60000)', () => {
    it('renders array tooltip as tooltip title without prop warnings', async () => {
      const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
      const wrapper = mount(
        {
          render() {
            return h(Form, null, {
              default: () =>
                h(
                  Form.Item,
                  {
                    label: 'Array Tooltip',
                    tooltip: ['First part ', h('strong', 'Second part')],
                  },
                  { default: () => h(Input) },
                ),
            });
          },
        },
        { attachTo: document.body },
      );
      await nextTick();
      const tooltipComp = wrapper.findComponent({ name: 'ATooltip' });
      expect(tooltipComp.exists()).toBe(true);
      expect(Array.isArray(tooltipComp.props('title'))).toBe(true);
      expect(tooltipComp.props('title')).toHaveLength(2);
      const invalidPropWarns = warnSpy.mock.calls.filter(args =>
        String(args[0]).includes('Invalid prop: type check failed for prop "tooltip"'),
      );
      expect(invalidPropWarns).toHaveLength(0);
      wrapper.unmount();
    });
  });

  // 4. #60120 Form.Item help={false} vs help={0}
  describe('Form.Item help={false} and help={0} (#60120)', () => {
    it('does not render empty ErrorList or -with-help when help is false, while help=0 renders', async () => {
      const wrapper = mount({
        render() {
          return h(Form, null, {
            default: () => [
              h(
                Form.Item,
                { class: 'item-false', label: 'False Help', help: false, validateStatus: 'error' },
                { default: () => h(Input) },
              ),
              h(
                Form.Item,
                { class: 'item-zero', label: 'Zero Help', help: 0, validateStatus: 'error' },
                { default: () => h(Input) },
              ),
            ],
          });
        },
      });
      await nextTick();
      const falseItem = wrapper.find('.item-false');
      expect(falseItem.classes()).not.toContain('ant-form-item-with-help');
      expect(falseItem.find('.ant-form-item-explain').exists()).toBe(false);

      const zeroItem = wrapper.find('.item-zero');
      expect(zeroItem.classes()).toContain('ant-form-item-with-help');
      expect(zeroItem.find('.ant-form-item-explain').text()).toBe('0');
      wrapper.unmount();
    });
  });

  // 5. #60269 Form scrollToFirstError DOM order
  describe('Form scrollToFirstError DOM order (#60269)', () => {
    it('scrolls to the first invalid field in DOM order rather than registration order', async () => {
      const showFirst = ref(false);
      const model = ref({ first: '', second: '' });
      const wrapper = mount(
        {
          render() {
            return h(
              Form,
              {
                name: 'domOrderForm',
                model: model.value,
                scrollToFirstError: true,
              },
              {
                default: () => [
                  showFirst.value
                    ? h(
                        Form.Item,
                        {
                          key: 'first',
                          name: 'first',
                          rules: [{ required: true, message: 'First required' }],
                        },
                        { default: () => h(Input) },
                      )
                    : null,
                  h(
                    Form.Item,
                    {
                      key: 'second',
                      name: 'second',
                      rules: [{ required: true, message: 'Second required' }],
                    },
                    { default: () => h(Input) },
                  ),
                ],
              },
            );
          },
        },
        { attachTo: document.body },
      );
      await nextTick();
      // Mount `first` AFTER `second` is already registered, but BEFORE `second` in the DOM
      showFirst.value = true;
      await nextTick();

      await wrapper.find('form').trigger('submit');
      await new Promise(resolve => setTimeout(resolve, 30));

      expect(scrollIntoView).toHaveBeenCalledTimes(1);
      const scrolledNode = scrollIntoView.mock.calls[0][0];
      expect(scrolledNode.id).toBe('domOrderForm_first');
      wrapper.unmount();
    });
  });

  // 6. #60239 Input.Search / Input.OTP / Input.Password inherited size & disabled in semantic callbacks
  describe('Input Search/OTP/Password inherited size & disabled in semantic callbacks (#60239)', () => {
    it('Input.Search passes inherited size and disabled to semantic callbacks and disables button', async () => {
      const searchInfo = {};
      const wrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { componentSize: 'large', componentDisabled: true },
            {
              default: () =>
                h(Input.Search, {
                  classNames: info => {
                    searchInfo.classNames = {
                      size: info.props.size,
                      disabled: info.props.disabled,
                    };
                    return { root: 'search-sem-root' };
                  },
                  styles: info => {
                    searchInfo.styles = {
                      size: info.props.size,
                      disabled: info.props.disabled,
                    };
                    return { root: { opacity: '0.9' } };
                  },
                }),
            },
          );
        },
      });
      await nextTick();
      expect(searchInfo.classNames).toEqual({ size: 'large', disabled: true });
      expect(searchInfo.styles).toEqual({ size: 'large', disabled: true });
      expect(wrapper.find('button.ant-input-search-button').attributes('disabled')).toBeDefined();
      expect(wrapper.find('input').attributes('disabled')).toBeDefined();
      wrapper.unmount();
    });

    it('Input.OTP passes inherited size and disabled to semantic callbacks and applies size/disabled', async () => {
      const otpInfo = {};
      const wrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { componentSize: 'small', componentDisabled: true },
            {
              default: () =>
                h(Input.OTP, {
                  length: 4,
                  classNames: info => {
                    otpInfo.classNames = {
                      size: info.props.size,
                      disabled: info.props.disabled,
                    };
                    return { root: 'otp-sem-root' };
                  },
                  styles: info => {
                    otpInfo.styles = {
                      size: info.props.size,
                      disabled: info.props.disabled,
                    };
                    return {};
                  },
                }),
            },
          );
        },
      });
      await nextTick();
      expect(otpInfo.classNames).toEqual({ size: 'small', disabled: true });
      expect(otpInfo.styles).toEqual({ size: 'small', disabled: true });
      expect(wrapper.find('.ant-otp').classes()).toContain('ant-otp-sm');
      expect(wrapper.findAll('input')[0].attributes('disabled')).toBeDefined();
      wrapper.unmount();
    });

    it('Input.Password passes inherited size and disabled to semantic callbacks and respects disabled toggle', async () => {
      const pwdInfo = {};
      const wrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { componentSize: 'large', componentDisabled: true },
            {
              default: () =>
                h(Input.Password, {
                  classNames: info => {
                    pwdInfo.classNames = {
                      size: info.props.size,
                      disabled: info.props.disabled,
                    };
                    return { root: 'pwd-sem-root' };
                  },
                  styles: info => {
                    pwdInfo.styles = {
                      size: info.props.size,
                      disabled: info.props.disabled,
                    };
                    return {};
                  },
                }),
            },
          );
        },
      });
      await nextTick();
      expect(pwdInfo.classNames).toEqual({ size: 'large', disabled: true });
      expect(pwdInfo.styles).toEqual({ size: 'large', disabled: true });
      expect(wrapper.find('input').attributes('type')).toBe('password');
      await wrapper.find('.ant-input-password-icon').trigger('click');
      expect(wrapper.find('input').attributes('type')).toBe('password');
      wrapper.unmount();
    });
  });

  // 7. #60256 AutoComplete semantic callback inherits size, disabled, status, variant
  describe('AutoComplete inherited semantic props (#60256)', () => {
    it('passes inherited size, disabled, status, and variant into semantic classNames/styles callbacks', async () => {
      const captured = {};
      const wrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { componentSize: 'small', componentDisabled: true },
            {
              default: () =>
                h(
                  Form,
                  { variant: 'filled' },
                  {
                    default: () =>
                      h(
                        Form.Item,
                        { validateStatus: 'warning' },
                        {
                          default: () =>
                            h(AutoComplete, {
                              options: [{ value: 'alpha' }],
                              classNames: info => {
                                captured.classNames = {
                                  size: info.props.size,
                                  disabled: info.props.disabled,
                                  status: info.props.status,
                                  variant: info.props.variant,
                                };
                                return { root: 'ac-sem-root' };
                              },
                              styles: info => {
                                captured.styles = {
                                  size: info.props.size,
                                  disabled: info.props.disabled,
                                  status: info.props.status,
                                  variant: info.props.variant,
                                };
                                return {};
                              },
                            }),
                        },
                      ),
                  },
                ),
            },
          );
        },
      });
      await nextTick();
      const expected = {
        size: 'small',
        disabled: true,
        status: 'warning',
        variant: 'filled',
      };
      expect(captured.classNames).toEqual(expected);
      expect(captured.styles).toEqual(expected);
      wrapper.unmount();
    });
  });

  // 8. #60261 Borderless uses borderColor: transparent (not border: none)
  describe('Borderless variant uses borderColor transparent (#60261)', () => {
    it('emits border-color:transparent instead of border:none for Input, InputNumber, and Mentions', async () => {
      const wrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { theme: { cssVar: { key: 'borderless-test-60261' } } },
            {
              default: () =>
                h('div', [
                  h(Input, { variant: 'borderless' }),
                  h(InputNumber, { variant: 'borderless' }),
                  h(Mentions, { variant: 'borderless' }),
                ]),
            },
          );
        },
      });
      await nextTick();
      const css = Array.from(document.querySelectorAll('style'))
        .map(s => s.innerHTML)
        .join('\n');

      const inputBorderlessBlocks = css.match(/\.ant-input-borderless[^{]*\{[^}]*\}/g) || [];
      expect(inputBorderlessBlocks.length).toBeGreaterThan(0);
      expect(inputBorderlessBlocks.some(b => b.includes('border-color:transparent'))).toBe(true);
      expect(inputBorderlessBlocks.some(b => /border\s*:\s*none/.test(b))).toBe(false);

      const numBorderlessBlocks = css.match(/\.ant-input-number-borderless[^{]*\{[^}]*\}/g) || [];
      expect(numBorderlessBlocks.length).toBeGreaterThan(0);
      expect(numBorderlessBlocks.some(b => b.includes('border-color:transparent'))).toBe(true);
      expect(numBorderlessBlocks.some(b => /border\s*:\s*none/.test(b))).toBe(false);

      const mentionsBorderlessBlocks = css.match(/\.ant-mentions-borderless[^{]*\{[^}]*\}/g) || [];
      expect(mentionsBorderlessBlocks.length).toBeGreaterThan(0);
      expect(mentionsBorderlessBlocks.some(b => b.includes('border-color:transparent'))).toBe(true);
      expect(mentionsBorderlessBlocks.some(b => /border\s*:\s*none/.test(b))).toBe(false);
      wrapper.unmount();
    });
  });

  // 9. #60366 TextArea RTL class on plain textarea
  describe('TextArea RTL class on plain textarea (#60366)', () => {
    it('applies ant-input-rtl directly on plain textarea in RTL direction', async () => {
      const wrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { direction: 'rtl' },
            {
              default: () => h(Input.TextArea, { placeholder: 'rtl textarea' }),
            },
          );
        },
      });
      await nextTick();
      const textarea = wrapper.find('textarea');
      expect(textarea.exists()).toBe(true);
      expect(textarea.classes()).toContain('ant-input-rtl');
      wrapper.unmount();
    });
  });

  // 10. #60355 InputNumber size on addonBefore / addonAfter
  describe('InputNumber size on addonBefore/addonAfter (#60355)', () => {
    it('emits lg/sm addon styles and propagates size via SizeContext to addon children', async () => {
      const wrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { theme: { cssVar: { key: 'input-number-addon-60355' } } },
            {
              default: () =>
                h('div', [
                  h(InputNumber, {
                    size: 'large',
                    addonBefore: '¥',
                    addonAfter: h(Select, {
                      defaultValue: 'RMB',
                      options: [{ value: 'RMB', label: 'RMB' }],
                    }),
                  }),
                  h(InputNumber, {
                    size: 'small',
                    addonBefore: '$',
                  }),
                ]),
            },
          );
        },
      });
      await nextTick();
      const css = Array.from(document.querySelectorAll('style'))
        .map(s => s.innerHTML)
        .join('\n');
      expect(css).toMatch(
        /\.ant-input-number-group-wrapper-lg\s+\.ant-input-number-group-addon\{[^}]*font-size:[^}]*padding:/,
      );
      expect(css).toMatch(
        /\.ant-input-number-group-wrapper-sm\s+\.ant-input-number-group-addon\{[^}]*font-size:[^}]*padding:/,
      );
      expect(wrapper.find('.ant-select').classes()).toContain('ant-select-lg');
      wrapper.unmount();
    });
  });

  // 11. #60388 Input removePasswordTimeout cleanup & vc-input double .input fix
  describe('Input removePasswordTimeout & vc-input .input ref (#60388)', () => {
    it('exposes real HTMLInputElement on vc-input, removes password value attr, and cleans up timers', async () => {
      jest.useFakeTimers();
      const clearTimeoutSpy = jest.spyOn(global, 'clearTimeout');
      const wrapper = mount(Input, {
        props: { type: 'password', value: 'secret123' },
      });
      await nextTick();

      // vc-input exposed .input should be the actual HTMLInputElement
      const vcInputInstance = wrapper.vm.input;
      expect(vcInputInstance).toBeTruthy();
      expect(vcInputInstance.input).toBeInstanceOf(HTMLInputElement);

      // Multiple focus/blur should cancel previous pending timer before scheduling new one
      const inputEl = wrapper.find('input');
      await inputEl.trigger('focus');
      await inputEl.trigger('blur');
      await inputEl.trigger('focus');
      expect(clearTimeoutSpy).toHaveBeenCalled();

      // Advance timers: password value attribute should be removed
      jest.runAllTimers();
      expect(inputEl.element.hasAttribute('value')).toBe(false);

      // Scheduling another timer and unmounting should clear it
      clearTimeoutSpy.mockClear();
      await inputEl.trigger('blur');
      wrapper.unmount();
      expect(clearTimeoutSpy).toHaveBeenCalled();
    });

    it('keeps Input.Search stateValue lookup working after vc-input ref fix', async () => {
      const onSearch = jest.fn();
      const wrapper = mount(Input.Search, {
        props: { defaultValue: 'hello world', onSearch },
      });
      await nextTick();
      await wrapper.find('button.ant-input-search-button').trigger('click');
      expect(onSearch).toHaveBeenCalledWith('hello world', expect.anything());
      wrapper.unmount();
    });
  });

  // 12. #60045 (rc-input-number#764) InputNumber readonly/disabled step guard
  describe('InputNumber readonly/disabled step guard (#60045)', () => {
    it('does not trigger onStep or onChange on arrow keys when readonly or disabled', async () => {
      const onStep = jest.fn();
      const onChange = jest.fn();
      const roWrapper = mount(InputNumber, {
        props: { defaultValue: 10, readonly: true, onStep, onChange },
      });
      await nextTick();
      const roInput = roWrapper.find('input');
      roInput.element.dispatchEvent(
        new KeyboardEvent('keydown', { which: 38, keyCode: 38, key: 'ArrowUp', bubbles: true }),
      );
      roInput.element.dispatchEvent(
        new KeyboardEvent('keydown', { which: 40, keyCode: 40, key: 'ArrowDown', bubbles: true }),
      );
      await nextTick();
      expect(onStep).not.toHaveBeenCalled();
      expect(onChange).not.toHaveBeenCalled();
      expect(roInput.element.value).toBe('10');
      roWrapper.unmount();

      const disWrapper = mount(InputNumber, {
        props: { defaultValue: 10, disabled: true, onStep, onChange },
      });
      await nextTick();
      const disInput = disWrapper.find('input');
      disInput.element.dispatchEvent(
        new KeyboardEvent('keydown', { which: 38, keyCode: 38, key: 'ArrowUp', bubbles: true }),
      );
      await nextTick();
      expect(onStep).not.toHaveBeenCalled();
      expect(onChange).not.toHaveBeenCalled();
      disWrapper.unmount();
    });
  });

  // 13. #59984 (rc-select#1262 & #1254) Select blurRef reset and falsy 0 checks
  describe('Select blurRef reset & falsy 0 checks (#59984)', () => {
    it('renders notFoundContent={0}, menuItemSelectedIcon={0}, and OptGroup label={0}', async () => {
      const emptyWrapper = mount(Select, {
        props: {
          open: true,
          options: [],
          notFoundContent: 0,
        },
        attachTo: document.body,
      });
      await nextTick();
      const emptyEl = document.body.querySelector('.ant-select-item-empty');
      expect(emptyEl).not.toBeNull();
      expect(emptyEl.textContent).toBe('0');
      emptyWrapper.unmount();
      document.body.innerHTML = '';

      const iconWrapper = mount(Select, {
        props: {
          open: true,
          mode: 'multiple',
          value: ['a'],
          menuItemSelectedIcon: 0,
          options: [
            { value: 'a', label: 'A' },
            { value: 'b', label: 'B' },
          ],
        },
        attachTo: document.body,
      });
      await nextTick();
      const optionStates = Array.from(
        document.body.querySelectorAll('.ant-select-item-option'),
      ).map(el => el.querySelector('.ant-select-item-option-state')?.textContent ?? null);
      expect(optionStates).toEqual(['0', null]);
      iconWrapper.unmount();
      document.body.innerHTML = '';

      const groupWrapper = mount(
        {
          render() {
            return h(
              Select,
              { open: true },
              {
                default: () => [
                  h(
                    Select.OptGroup,
                    { label: 0 },
                    {
                      default: () => [h(Select.Option, { value: 'v1' }, { default: () => 'V1' })],
                    },
                  ),
                ],
              },
            );
          },
        },
        { attachTo: document.body },
      );
      await nextTick();
      const groupEl = document.body.querySelector('.ant-select-item-group');
      expect(groupEl).not.toBeNull();
      expect(groupEl.textContent).toBe('0');
      groupWrapper.unmount();
    });

    it('resets blurRef when popup mousedown cancels delayed blur so later disabled clears focus', async () => {
      jest.useFakeTimers();
      const disabled = ref(false);
      const wrapper = mount(
        {
          render() {
            return h(Select, {
              open: true,
              disabled: disabled.value,
              options: [{ value: 'a', label: 'A' }],
            });
          },
        },
        { attachTo: document.body },
      );
      await nextTick();
      const input = wrapper.find('input');
      await input.trigger('focus');
      jest.advanceTimersByTime(20);
      await nextTick();
      expect(wrapper.find('.ant-select').classes()).toContain('ant-select-focused');

      // Blur starts delayed reset (blurRef = true), then mousedown on popup cancels it
      await input.trigger('blur');
      const popupItem = document.body.querySelector('.ant-select-item-option');
      popupItem?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
      jest.advanceTimersByTime(20);
      await nextTick();

      // Now disabling should clear mockFocused (would fail if blurRef stayed stuck at true)
      disabled.value = true;
      await nextTick();
      jest.advanceTimersByTime(20);
      await nextTick();
      expect(wrapper.find('.ant-select').classes()).not.toContain('ant-select-focused');
      wrapper.unmount();
    });
  });

  // 14. #60165 Cascader / Select / TreeSelect semantic clear classNames & styles
  describe('Cascader/Select/TreeSelect clear semantic classNames & styles (#60165)', () => {
    it('wires classNames.clear and styles.clear to clear button in Cascader, Select, and TreeSelect', async () => {
      const cascaderWrapper = mount(Cascader, {
        props: {
          value: ['zhejiang'],
          allowClear: true,
          options: [{ value: 'zhejiang', label: 'Zhejiang' }],
          classNames: { clear: 'cascader-clear-cls' },
          styles: { clear: { color: 'rgb(255, 0, 0)' } },
        },
      });
      await nextTick();
      const cascaderClear = cascaderWrapper.find('.ant-select-clear');
      expect(cascaderClear.exists()).toBe(true);
      expect(cascaderClear.classes()).toContain('cascader-clear-cls');
      expect(cascaderClear.attributes('style')).toContain('color: rgb(255, 0, 0)');
      cascaderWrapper.unmount();

      const selectWrapper = mount(Select, {
        props: {
          value: 'a',
          allowClear: true,
          options: [{ value: 'a', label: 'A' }],
          classNames: { clear: 'select-clear-cls' },
          styles: { clear: { opacity: '0.5' } },
        },
      });
      await nextTick();
      const selectClear = selectWrapper.find('.ant-select-clear');
      expect(selectClear.classes()).toContain('select-clear-cls');
      expect(selectClear.attributes('style')).toContain('opacity: 0.5');
      selectWrapper.unmount();

      const tsWrapper = mount(TreeSelect, {
        props: {
          value: 'n1',
          allowClear: true,
          treeData: [{ value: 'n1', title: 'Node 1' }],
          classNames: { clear: 'ts-clear-cls' },
          styles: { clear: { fontSize: '14px' } },
        },
      });
      await nextTick();
      const tsClear = tsWrapper.find('.ant-select-clear');
      expect(tsClear.classes()).toContain('ts-clear-cls');
      expect(tsClear.attributes('style')).toContain('font-size: 14px');
      tsWrapper.unmount();
    });
  });

  // 15. #60027 TreeSelect custom prefixCls dropdown tree styles, cache key & dark scrollbar
  describe('TreeSelect custom prefixCls & dark scrollbar styles (#60027)', () => {
    it('generates matching custom treePrefixCls styles, separates style cache keys, and emits themed scrollbar styles', async () => {
      const wrapper = mount(
        {
          render() {
            return h(
              ConfigProvider,
              { theme: { algorithm: theme.darkAlgorithm, cssVar: { key: 'ts-60027' } } },
              {
                default: () => [
                  h(TreeSelect, {
                    open: true,
                    treeData: [{ value: 'a', title: 'A' }],
                  }),
                  h(TreeSelect, {
                    prefixCls: 'ant-tree-select',
                    open: true,
                    treeData: [{ value: 'b', title: 'B' }],
                  }),
                  h(TreeSelect, {
                    prefixCls: 'custom-ts',
                    open: true,
                    treeData: [{ value: 'c', title: 'C' }],
                  }),
                ],
              },
            );
          },
        },
        { attachTo: document.body },
      );
      await nextTick();

      const css = Array.from(document.querySelectorAll('style'))
        .map(s => s.innerHTML)
        .join('\n');

      // Custom prefixCls="custom-ts" must style `.custom-ts-dropdown .custom-ts-tree`
      expect(css).toContain('.custom-ts-dropdown');
      expect(css).toContain('.custom-ts-tree');
      // Same treeSelectPrefixCls (`ant-tree-select`) with different treePrefixCls (`ant-select-tree` vs `ant-tree-select-tree`) must both exist (no cache collision)
      expect(css).toContain('.ant-select-tree');
      expect(css).toContain('.ant-tree-select-tree');
      // Dark theme scrollbar thumb style must be emitted
      expect(css).toContain('.custom-ts-tree-list-scrollbar-thumb');
      expect(css).toContain('.ant-select-tree-list-scrollbar-thumb');
      wrapper.unmount();
    });

    it('preserves theme.components.TreeSelect token overrides and CSS vars with custom prefixCls', async () => {
      const wrapper = mount(
        {
          render() {
            return h(
              ConfigProvider,
              {
                theme: {
                  cssVar: { key: 'ts-comp-token-60027' },
                  components: {
                    TreeSelect: {
                      paddingXS: 22,
                      colorBgElevated: '#123456',
                    },
                  },
                },
              },
              {
                default: () =>
                  h(TreeSelect, {
                    prefixCls: 'themed-ts',
                    open: true,
                    treeData: [{ value: 'a', title: 'A' }],
                  }),
              },
            );
          },
        },
        { attachTo: document.body },
      );
      await nextTick();
      const css = Array.from(document.querySelectorAll('style'))
        .map(s => s.innerHTML)
        .join('\n');
      expect(css).toContain('--ant-tree-select-padding-xs:22px');
      expect(css).toContain('--ant-tree-select-color-bg-elevated:#123456');
      expect(css).toContain('.themed-ts-dropdown');
      expect(css).toContain('.themed-ts-tree');
      wrapper.unmount();
    });
  });

  // 16. #60045 (rc-switch#183) Switch arrow key no-op guard
  describe('Switch arrow keys guard (#60045)', () => {
    it('does not re-emit change/update:checked when pressing arrow key for already-current state', async () => {
      const onChange = jest.fn();
      const onUpdateChecked = jest.fn();
      const wrapper = mount(Switch, {
        props: {
          onChange,
          'onUpdate:checked': onUpdateChecked,
        },
      });
      await nextTick();
      const btn = wrapper.find('button');

      // Initially unchecked: ArrowLeft is a no-op
      await btn.trigger('keydown', { keyCode: 37 });
      expect(onChange).not.toHaveBeenCalled();
      expect(onUpdateChecked).not.toHaveBeenCalled();

      // ArrowRight checks it once
      await btn.trigger('keydown', { keyCode: 39 });
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenLastCalledWith(true, expect.anything());
      expect(onUpdateChecked).toHaveBeenCalledTimes(1);

      // Second ArrowRight is a no-op
      await btn.trigger('keydown', { keyCode: 39 });
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onUpdateChecked).toHaveBeenCalledTimes(1);

      // ArrowLeft unchecks it once
      await btn.trigger('keydown', { keyCode: 37 });
      expect(onChange).toHaveBeenCalledTimes(2);
      expect(onChange).toHaveBeenLastCalledWith(false, expect.anything());
      wrapper.unmount();
    });
  });

  // 17. #59984 (rc-slider#1101) & #60365 Slider cancelable touch guard & formatter returning null
  describe('Slider cancelable touch guard & formatter returning null (#59984, #60365)', () => {
    it('pauseEvent only calls preventDefault when event is cancelable', () => {
      const nonCancelable = {
        cancelable: false,
        stopPropagation: jest.fn(),
        preventDefault: jest.fn(),
      };
      pauseEvent(nonCancelable);
      expect(nonCancelable.stopPropagation).toHaveBeenCalledTimes(1);
      expect(nonCancelable.preventDefault).not.toHaveBeenCalled();

      const cancelable = {
        cancelable: true,
        stopPropagation: jest.fn(),
        preventDefault: jest.fn(),
      };
      pauseEvent(cancelable);
      expect(cancelable.stopPropagation).toHaveBeenCalledTimes(1);
      expect(cancelable.preventDefault).toHaveBeenCalledTimes(1);
    });

    it('hides Slider tooltip when formatter(value) returns null', async () => {
      const val = ref(0);
      const wrapper = mount(
        {
          render() {
            return h(Slider, {
              value: val.value,
              tooltip: {
                open: true,
                formatter: v => (v === 0 ? null : `${v}%`),
              },
            });
          },
        },
        { attachTo: document.body },
      );
      await nextTick();
      const tooltipComp = wrapper.findComponent({ name: 'SliderTooltip' });
      expect(tooltipComp.props('open')).toBe(false);

      val.value = 50;
      await nextTick();
      expect(tooltipComp.props('open')).toBe(true);
      expect(tooltipComp.props('title')).toBe('50%');
      wrapper.unmount();
    });
  });

  // 18. Feature #59206, #59897, #59956 ColorPicker
  describe('ColorPicker a11y clear label, keyboard adjustment, and destroyOnHidden (#59206, #59897, #59956)', () => {
    it('#59206 renders localized aria-label on clear button with en/zh/custom fallback', async () => {
      const defaultWrapper = mount(ColorPicker, { props: { allowClear: true } });
      await nextTick();
      expect(defaultWrapper.find('.ant-color-picker-trigger-clear').attributes('aria-label')).toBe(
        'Clear color',
      );
      defaultWrapper.unmount();

      const zhWrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { locale: zhCN },
            { default: () => h(ColorPicker, { allowClear: true }) },
          );
        },
      });
      await nextTick();
      expect(zhWrapper.find('.ant-color-picker-trigger-clear').attributes('aria-label')).toBe(
        '清除颜色',
      );
      zhWrapper.unmount();

      const customWrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { locale: { locale: 'fr', ColorPicker: { clear: 'Effacer' } } },
            { default: () => h(ColorPicker, { allowClear: true }) },
          );
        },
      });
      await nextTick();
      expect(customWrapper.find('.ant-color-picker-trigger-clear').attributes('aria-label')).toBe(
        'Effacer',
      );
      customWrapper.unmount();
    });

    it('#59956 inherits ConfigProvider.colorPicker.destroyOnHidden, allows prop override, exposes it in semantic info.props, and isolates from popover config', async () => {
      const captured = [];
      const wrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { colorPicker: { destroyOnHidden: true } },
            {
              default: () => [
                h(ColorPicker, {
                  class: 'cp-inherited',
                  classNames: info => {
                    captured.push(info.props.destroyOnHidden);
                    return {};
                  },
                }),
                h(ColorPicker, {
                  class: 'cp-override',
                  destroyOnHidden: false,
                  classNames: info => {
                    captured.push(info.props.destroyOnHidden);
                    return {};
                  },
                }),
              ],
            },
          );
        },
      });
      await nextTick();
      const popovers = wrapper.findAllComponents({ name: 'APopover' });
      expect(popovers[0].props('destroyOnHidden')).toBe(true);
      expect(popovers[0].props('destroyTooltipOnHide')).toBe(true);
      expect(popovers[1].props('destroyOnHidden')).toBe(false);
      expect(popovers[1].props('destroyTooltipOnHide')).toBe(false);
      expect(captured).toEqual([true, false]);
      wrapper.unmount();

      const isolatedWrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { popover: { destroyOnHidden: true } },
            { default: () => h(ColorPicker) },
          );
        },
      });
      await nextTick();
      expect(isolatedWrapper.findComponent({ name: 'APopover' }).props('destroyOnHidden')).toBe(
        false,
      );
      isolatedWrapper.unmount();
    });

    it('#59897 adjusts SV palette, hue, alpha, and gradient stop via keyboard arrows', async () => {
      const PurePanel = ColorPicker._InternalPanelDoNotUseOrYouWillBeFired;
      const onChange = jest.fn();
      const onChangeComplete = jest.fn();
      const wrapper = mount(PurePanel, {
        props: {
          defaultValue: '#1677ff',
          onChange,
          onChangeComplete,
        },
      });
      await nextTick();

      const sat = wrapper.find('.ant-color-picker-panel-sat');
      const hue = wrapper.find('.ant-color-picker-panel-hue');
      const alpha = wrapper.find('.ant-color-picker-panel-alpha');

      expect(sat.attributes('role')).toBe('slider');
      expect(sat.attributes('tabindex')).toBe('0');
      expect(hue.attributes('role')).toBe('slider');
      expect(alpha.attributes('role')).toBe('slider');

      // SV keyboard Left/Down changes color
      await sat.trigger('keydown', { key: 'ArrowLeft' });
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChangeComplete).toHaveBeenCalledTimes(1);
      const afterSatLeft = onChange.mock.calls[0][0];
      expect(afterSatLeft).not.toBe('#1677ff');

      // Hue keyboard Shift+ArrowRight increases hue by 10 degrees
      const hueBefore = Number(hue.attributes('aria-valuenow'));
      await hue.trigger('keydown', { key: 'ArrowRight', shiftKey: true });
      await nextTick();
      const hueAfter = Number(hue.attributes('aria-valuenow'));
      expect(hueAfter).toBe(Math.min(360, hueBefore + 10));

      // Alpha keyboard ArrowLeft decreases alpha from 100 to 99
      expect(alpha.attributes('aria-valuenow')).toBe('100');
      await alpha.trigger('keydown', { key: 'ArrowLeft' });
      await nextTick();
      expect(alpha.attributes('aria-valuenow')).toBe('99');
      expect(onChange.mock.calls[onChange.mock.calls.length - 1][0]).toMatch(/^#[0-9a-f]{8}$/i);

      // Home/End on Alpha
      await alpha.trigger('keydown', { key: 'Home' });
      await nextTick();
      expect(alpha.attributes('aria-valuenow')).toBe('0');
      wrapper.unmount();

      // Disabled ignores keyboard events
      const disabledChange = jest.fn();
      const disabledWrapper = mount(PurePanel, {
        props: { defaultValue: '#1677ff', disabled: true, onChange: disabledChange },
      });
      await nextTick();
      await disabledWrapper.find('.ant-color-picker-panel-sat').trigger('keydown', {
        key: 'ArrowLeft',
      });
      await disabledWrapper.find('.ant-color-picker-panel-hue').trigger('keydown', {
        key: 'ArrowRight',
      });
      expect(disabledChange).not.toHaveBeenCalled();
      disabledWrapper.unmount();

      // Gradient bar arrow adjustment
      const gradChange = jest.fn();
      const gradWrapper = mount(PurePanel, {
        props: {
          mode: 'gradient',
          defaultValue: [
            { color: '#1677ff', percent: 20 },
            { color: '#52c41a', percent: 80 },
          ],
          onChange: gradChange,
        },
      });
      await nextTick();
      await gradWrapper.find('.ant-color-picker-panel-gradient-slider').trigger('keydown', {
        key: 'ArrowRight',
        shiftKey: true,
      });
      expect(gradChange).toHaveBeenCalledTimes(1);
      expect(gradChange.mock.calls[0][0]).toContain('30%');
      gradWrapper.unmount();
    });

    it('#48/#49 supports keyboard Enter/Space on clear button and sets data-color-picker-inject on internal Popover', async () => {
      const onClear = jest.fn();
      const onOpenChange = jest.fn();
      const wrapper = mount(ColorPicker, {
        props: { allowClear: true, defaultValue: '#ff0000', onClear, onOpenChange },
      });
      await nextTick();

      const popover = wrapper.findComponent({ name: 'APopover' });
      expect(popover.vm.$attrs['data-color-picker-inject']).toBe('');

      const clearBtn = wrapper.find('.ant-color-picker-trigger-clear');
      expect(clearBtn.attributes('tabindex')).toBe('0');
      await clearBtn.trigger('keydown', { key: 'Enter' });
      await nextTick();
      expect(onClear).toHaveBeenCalledTimes(1);
      expect(wrapper.find('.ant-color-picker-clear').exists()).toBe(true);
      wrapper.unmount();

      // ConfigProvider.popover className/style/mouseEnterDelay do not leak into ColorPicker's internal Popover
      const isoWrapper = mount(
        {
          render() {
            return h(
              ConfigProvider,
              {
                popover: {
                  className: 'leaked-popover-cls',
                  style: { borderWidth: '9px' },
                  mouseEnterDelay: 0.9,
                },
              },
              { default: () => h(ColorPicker, { open: true }) },
            );
          },
        },
        { attachTo: document.body },
      );
      await nextTick();
      const tooltipComp = isoWrapper.findComponent({ name: 'ATooltip' });
      expect(tooltipComp.props('overlayClassName')).not.toContain('leaked-popover-cls');
      expect(tooltipComp.props('mouseEnterDelay')).toBe(0.1);
      isoWrapper.unmount();

      // Space key also clears
      const onClearSpace = jest.fn();
      const spaceWrapper = mount(ColorPicker, {
        props: { allowClear: true, defaultValue: '#00ff00', onClear: onClearSpace },
      });
      await nextTick();
      await spaceWrapper.find('.ant-color-picker-trigger-clear').trigger('keydown', { key: ' ' });
      await nextTick();
      expect(onClearSpace).toHaveBeenCalledTimes(1);
      expect(spaceWrapper.find('.ant-color-picker-clear').exists()).toBe(true);
      spaceWrapper.unmount();

      // Disabled does not clear via keyboard
      const onClearDisabled = jest.fn();
      const disabledWrapper = mount(ColorPicker, {
        props: {
          allowClear: true,
          disabled: true,
          defaultValue: '#0000ff',
          onClear: onClearDisabled,
        },
      });
      await nextTick();
      const disClearBtn = disabledWrapper.find('.ant-color-picker-trigger-clear');
      expect(disClearBtn.attributes('tabindex')).toBe('-1');
      await disClearBtn.trigger('keydown', { key: 'Enter' });
      expect(onClearDisabled).not.toHaveBeenCalled();
      disabledWrapper.unmount();
    });
  });

  // 19. Follow-up #59442 Form.variant precedence over ConfigProvider in TextArea / Password / Search
  describe('Form.variant vs ConfigProvider variant precedence (#59442)', () => {
    it('lets Form.variant win over ConfigProvider input/textArea/inputPassword/inputSearch variant and passes resolved variant to semantic callbacks', async () => {
      const capturedVariants = {};
      const wrapper = mount({
        render() {
          return h(
            ConfigProvider,
            {
              input: { variant: 'filled' },
              textArea: { variant: 'filled' },
              inputPassword: { variant: 'filled' },
              inputSearch: { variant: 'filled' },
            },
            {
              default: () =>
                h(
                  Form,
                  { variant: 'borderless' },
                  {
                    default: () => [
                      h(Input.TextArea, {
                        class: 'ta-in-form',
                        classNames: info => {
                          capturedVariants.textArea = info.props.variant;
                          return {};
                        },
                      }),
                      h(Input.Password, {
                        class: 'pwd-in-form',
                        classNames: info => {
                          capturedVariants.password = info.props.variant;
                          return {};
                        },
                      }),
                      h(Input.Search, {
                        class: 'search-in-form',
                        classNames: info => {
                          capturedVariants.search = info.props.variant;
                          return {};
                        },
                      }),
                    ],
                  },
                ),
            },
          );
        },
      });
      await nextTick();

      expect(capturedVariants).toEqual({
        textArea: 'borderless',
        password: 'borderless',
        search: 'borderless',
      });
      expect(wrapper.find('textarea.ta-in-form').classes()).toContain('ant-input-borderless');
      expect(wrapper.find('textarea.ta-in-form').classes()).not.toContain('ant-input-filled');
      expect(wrapper.find('.pwd-in-form').classes()).toContain(
        'ant-input-affix-wrapper-borderless',
      );
      expect(wrapper.find('.pwd-in-form').classes()).not.toContain(
        'ant-input-affix-wrapper-filled',
      );
      expect(wrapper.find('.search-in-form').classes()).toContain(
        'ant-input-group-wrapper-borderless',
      );
      expect(wrapper.find('.search-in-form').classes()).not.toContain(
        'ant-input-group-wrapper-filled',
      );
      wrapper.unmount();

      // Outside Form, Password/Search/TextArea inherit ConfigProvider component & global variant
      const globalCaptured = {};
      const globalWrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { variant: 'underlined' },
            {
              default: () => [
                h(Input.Password, {
                  classNames: info => {
                    globalCaptured.password = info.props.variant;
                    return {};
                  },
                }),
                h(Input.Search, {
                  classNames: info => {
                    globalCaptured.search = info.props.variant;
                    return {};
                  },
                }),
              ],
            },
          );
        },
      });
      await nextTick();
      expect(globalCaptured).toEqual({ password: 'underlined', search: 'underlined' });
      globalWrapper.unmount();
    });
  });

  // 20. Follow-up #59223 nested semantic style resets & mixed string/object classNames in Select & Input families
  describe('Select & Input semantic merge delegation (#59223)', () => {
    it('Select preserves explicit undefined CSS resets and merges mixed string/object popup classNames', async () => {
      const wrapper = mount(
        {
          render() {
            return h(
              ConfigProvider,
              {
                select: {
                  classNames: { popup: 'ctx-popup-str' },
                  styles: {
                    popup: { root: { color: 'rgb(255, 0, 0)', backgroundColor: 'rgb(0, 0, 255)' } },
                  },
                },
              },
              {
                default: () =>
                  h(Select, {
                    open: true,
                    options: [{ value: 'a', label: 'A' }],
                    classNames: { popup: { root: 'prop-popup-obj' } },
                    styles: { popup: { root: { color: undefined } } },
                  }),
              },
            );
          },
        },
        { attachTo: document.body },
      );
      await nextTick();
      const dropdown = document.body.querySelector('.ant-select-dropdown');
      expect(dropdown).not.toBeNull();
      expect(dropdown.classList.contains('ctx-popup-str')).toBe(true);
      expect(dropdown.classList.contains('prop-popup-obj')).toBe(true);
      expect(dropdown.style.backgroundColor).toBe('rgb(0, 0, 255)');
      expect(dropdown.style.color).toBe('');
      wrapper.unmount();
      document.body.innerHTML = '';

      // Reverse mix: object in ConfigProvider, string in component props
      const revWrapper = mount(
        {
          render() {
            return h(
              ConfigProvider,
              {
                select: {
                  classNames: { popup: { root: 'ctx-popup-obj' } },
                },
              },
              {
                default: () =>
                  h(Select, {
                    open: true,
                    options: [{ value: 'a', label: 'A' }],
                    classNames: { popup: 'prop-popup-str' },
                  }),
              },
            );
          },
        },
        { attachTo: document.body },
      );
      await nextTick();
      const revDropdown = document.body.querySelector('.ant-select-dropdown');
      expect(revDropdown.classList.contains('ctx-popup-obj')).toBe(true);
      expect(revDropdown.classList.contains('prop-popup-str')).toBe(true);
      revWrapper.unmount();
    });

    it('Input & Input.Search preserve explicit undefined CSS resets and merge mixed string/object button classNames', async () => {
      const wrapper = mount({
        render() {
          return h(
            ConfigProvider,
            {
              input: {
                styles: { input: { color: 'rgb(255, 0, 0)', fontWeight: 'bold' } },
              },
              inputSearch: {
                classNames: { button: 'ctx-search-btn' },
              },
            },
            {
              default: () => [
                h(Input, {
                  class: 'reset-input',
                  styles: { input: { color: undefined } },
                }),
                h(Input.Search, {
                  classNames: { button: { root: 'prop-search-btn' } },
                }),
              ],
            },
          );
        },
      });
      await nextTick();
      const inputEl = wrapper.find('input.reset-input').element;
      expect(inputEl.style.fontWeight).toBe('bold');
      expect(inputEl.style.color).toBe('');

      const btn = wrapper.find('button.ant-input-search-button');
      expect(btn.classes()).toContain('ctx-search-btn');
      expect(btn.classes()).toContain('prop-search-btn');
      wrapper.unmount();
    });
  });

  // 21. Follow-up Locale consumption: Input.otpCell & global.clear on Mentions
  describe('Locale consumption: Input.otpCell & Mentions global.clear', () => {
    it('Input.OTP formats aria-label from Input.otpCell locale with en/zh/fallback support', async () => {
      const enWrapper = mount(Input.OTP, { props: { length: 4 } });
      await nextTick();
      const enInputs = enWrapper.findAll('input');
      expect(enInputs[0].attributes('aria-label')).toBe('Character 1 of 4');
      expect(enInputs[3].attributes('aria-label')).toBe('Character 4 of 4');
      expect(enInputs[0].attributes('total')).toBeUndefined();
      enWrapper.unmount();

      const zhWrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { locale: zhCN },
            { default: () => h(Input.OTP, { length: 4 }) },
          );
        },
      });
      await nextTick();
      const zhInputs = zhWrapper.findAll('input');
      expect(zhInputs[0].attributes('aria-label')).toBe('第 1 位，共 4 位');
      expect(zhInputs[2].attributes('aria-label')).toBe('第 3 位，共 4 位');
      zhWrapper.unmount();

      const fallbackWrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { locale: { locale: 'xx', Input: { otpCell: '' } } },
            { default: () => h(Input.OTP, { length: 2 }) },
          );
        },
      });
      await nextTick();
      expect(fallbackWrapper.findAll('input')[0].attributes('aria-label')).toBe('OTP Input 1');
      fallbackWrapper.unmount();
    });

    it('Mentions clear button uses global.clear locale with explicit allowClear.label override', async () => {
      const enWrapper = mount(Mentions, { props: { allowClear: true, defaultValue: 'abc' } });
      await nextTick();
      expect(enWrapper.find('.ant-mentions-clear-icon').attributes('aria-label')).toBe('Clear');
      enWrapper.unmount();

      const zhWrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { locale: zhCN },
            { default: () => h(Mentions, { allowClear: true, defaultValue: 'abc' }) },
          );
        },
      });
      await nextTick();
      expect(zhWrapper.find('.ant-mentions-clear-icon').attributes('aria-label')).toBe('清除');
      zhWrapper.unmount();

      const customWrapper = mount({
        render() {
          return h(
            ConfigProvider,
            { locale: zhCN },
            {
              default: () =>
                h(Mentions, { allowClear: { label: 'Reset text' }, defaultValue: 'abc' }),
            },
          );
        },
      });
      await nextTick();
      expect(customWrapper.find('.ant-mentions-clear-icon').attributes('aria-label')).toBe(
        'Reset text',
      );
      customWrapper.unmount();
    });
  });
});
