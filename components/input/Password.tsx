import classNames from '../_util/classNames';
import { isValidElement } from '../_util/props-util';
import { cloneElement } from '../_util/vnode';
import Input from './Input';
import EyeOutlined from '@ant-design/icons-vue/EyeOutlined';
import EyeInvisibleOutlined from '@ant-design/icons-vue/EyeInvisibleOutlined';
import type { InputProps, InputSemanticClassNames, InputSemanticStyles } from './inputProps';
import inputProps from './inputProps';
import type { PropType } from 'vue';
import { computed, defineComponent, shallowRef, watchEffect } from 'vue';
import useConfigInject from '../config-provider/hooks/useConfigInject';
import { useInjectDisabled } from '../config-provider/DisabledContext';
import useVariant from '../form/hooks/useVariant';
import omit from '../_util/omit';
import type { InputFocusOptions } from '../vc-input/utils/commonUtils';
import { mergeSemanticClassNames, mergeSemanticStyles, resolveSemanticValue } from './util';

const ActionMap = {
  click: 'onClick',
  hover: 'onMouseover',
};
const defaultIconRender = (visible: boolean) =>
  visible ? <EyeOutlined /> : <EyeInvisibleOutlined />;
export default defineComponent({
  compatConfig: { MODE: 3 },
  name: 'AInputPassword',
  inheritAttrs: false,
  props: {
    ...inputProps(),
    prefixCls: String,
    inputPrefixCls: String,
    action: { type: String, default: 'click' },
    visibilityToggle: { type: Boolean, default: true },
    visible: { type: Boolean, default: undefined },
    'onUpdate:visible': Function as PropType<(visible: boolean) => void>,
    iconRender: Function,
  },
  setup(props, { slots, attrs, expose, emit }) {
    const {
      configProvider,
      prefixCls,
      getPrefixCls,
      size: mergedSize,
    } = useConfigInject('input-password', props);
    const contextDisabled = useInjectDisabled();
    const mergedDisabled = computed(() => props.disabled ?? contextDisabled.value);
    const passwordConfig = computed(() => (configProvider as any).inputPassword?.value);
    const [mergedVariant] = useVariant(
      'inputPassword',
      computed(() => props.variant),
      computed(() => props.bordered),
    );
    const inputPrefixCls = computed(() => getPrefixCls('input', props.inputPrefixCls));
    const visible = shallowRef(false);
    const onVisibleChange = () => {
      if (mergedDisabled.value) {
        return;
      }
      visible.value = !visible.value;
      emit('update:visible', visible.value);
    };
    watchEffect(() => {
      if (props.visible !== undefined) {
        visible.value = !!props.visible;
      }
    });
    const inputRef = shallowRef();
    const focus = (option?: InputFocusOptions) => {
      inputRef.value?.focus(option);
    };
    const blur = () => {
      inputRef.value?.blur();
    };
    expose({
      focus,
      blur,
      get nativeElement() {
        return inputRef.value?.nativeElement;
      },
    });
    const getIcon = (prefixCls: string) => {
      const {
        action,
        iconRender = slots.iconRender || passwordConfig.value?.iconRender || defaultIconRender,
      } = props;
      const iconTrigger = ActionMap[action] || '';
      const icon = iconRender(visible.value);
      const iconProps = {
        [iconTrigger]: onVisibleChange,
        class: `${prefixCls}-icon`,
        key: 'passwordIcon',
        onMousedown: (e: MouseEvent) => {
          // Prevent focused state lost
          // https://github.com/ant-design/ant-design/issues/15173
          e.preventDefault();
        },
        onMouseup: (e: MouseEvent) => {
          // Prevent caret position change
          // https://github.com/ant-design/ant-design/issues/23524
          e.preventDefault();
        },
      };
      return cloneElement(isValidElement(icon) ? icon : <span>{icon}</span>, iconProps);
    };
    const renderPassword = () => {
      const {
        size: _propSize,
        visibilityToggle,
        classNames: propClassNames,
        styles: propStyles,
        ...restProps
      } = props;

      const suffixIcon = visibilityToggle && getIcon(prefixCls.value);
      const inputClassName = classNames(
        prefixCls.value,
        passwordConfig.value?.className,
        attrs.class,
        {
          [`${prefixCls.value}-${mergedSize.value}`]: !!mergedSize.value,
        },
      );
      const semanticInfo = {
        props: {
          ...props,
          size: mergedSize.value,
          disabled: mergedDisabled.value,
          variant: mergedVariant.value,
        },
      };
      const mergedClassNames = mergeSemanticClassNames<InputSemanticClassNames>(
        resolveSemanticValue(passwordConfig.value?.classNames, semanticInfo),
        resolveSemanticValue(propClassNames, semanticInfo),
      );
      const mergedStyles = mergeSemanticStyles<InputSemanticStyles>(
        resolveSemanticValue(passwordConfig.value?.styles, semanticInfo),
        resolveSemanticValue(propStyles, semanticInfo),
      );
      const mergedStyle = passwordConfig.value?.style
        ? [passwordConfig.value.style, attrs.style]
        : attrs.style;

      const omittedProps = {
        ...omit(restProps, ['suffix', 'iconRender', 'action']),
        ...attrs,
        type: visible.value ? 'text' : 'password',
        class: inputClassName,
        style: mergedStyle,
        variant: mergedVariant.value,
        classNames: Object.keys(mergedClassNames).length ? mergedClassNames : undefined,
        styles: Object.keys(mergedStyles).length ? mergedStyles : undefined,
        prefixCls: inputPrefixCls.value,
        suffix: suffixIcon,
      } as InputProps;

      if (mergedSize.value) {
        omittedProps.size = mergedSize.value;
      }

      return <Input ref={inputRef} {...omittedProps} v-slots={slots} />;
    };
    return () => {
      return renderPassword();
    };
  },
});
