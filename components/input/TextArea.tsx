import type { CSSProperties } from 'vue';
import {
  computed,
  defineComponent,
  getCurrentInstance,
  nextTick,
  shallowRef,
  watch,
  watchEffect,
} from 'vue';
import ClearableLabeledInput from './ClearableLabeledInput';
import ResizableTextArea from './ResizableTextArea';
import type { TextAreaSemanticClassNames, TextAreaSemanticStyles } from './inputProps';
import { textAreaProps } from './inputProps';
import type { InputFocusOptions } from '../vc-input/utils/commonUtils';
import { fixControlledValue, resolveOnChange, triggerFocus } from '../vc-input/utils/commonUtils';
import classNames from '../_util/classNames';
import { FormItemInputContext, useInjectFormItemContext } from '../form/FormItemContext';
import type { FocusEventHandler } from '../_util/EventInterface';
import useConfigInject from '../config-provider/hooks/useConfigInject';
import omit from '../_util/omit';
import type { VueNode } from '../_util/type';
import { getMergedStatus, getStatusClassNames } from '../_util/statusUtils';
import { mergeSemanticClassNames, mergeSemanticStyles, resolveSemanticValue } from './util';

// CSSINJS
import useStyle from './style';
import { useInjectDisabled } from '../config-provider/DisabledContext';
import useVariant from '../form/hooks/useVariant';
import { deprecated } from '../_util/warning';

function fixEmojiLength(value: string, maxLength: number) {
  return [...(value || '')].slice(0, maxLength).join('');
}

function setTriggerValue(
  isCursorInEnd: boolean,
  preValue: string,
  triggerValue: string,
  maxLength: number,
) {
  let newTriggerValue = triggerValue;
  if (isCursorInEnd) {
    // 光标在尾部，直接截断
    newTriggerValue = fixEmojiLength(triggerValue, maxLength);
  } else if (
    [...(preValue || '')].length < triggerValue.length &&
    [...(triggerValue || '')].length > maxLength
  ) {
    // 光标在中间，如果最后的值超过最大值，则采用原先的值
    newTriggerValue = preValue;
  }
  return newTriggerValue;
}

export default defineComponent({
  compatConfig: { MODE: 3 },
  name: 'ATextarea',
  inheritAttrs: false,
  props: textAreaProps(),
  setup(props, { attrs, expose, emit }) {
    const formItemContext = useInjectFormItemContext();
    const formItemInputContext = FormItemInputContext.useInject();
    const mergedStatus = computed(() => getMergedStatus(formItemInputContext.status, props.status));
    const stateValue = shallowRef(props.value ?? props.defaultValue);
    const resizableTextArea = shallowRef();
    const mergedValue = shallowRef('');
    const { configProvider, prefixCls, size, direction } = useConfigInject('input', props);
    const textAreaConfig = computed(() => (configProvider as any).textArea?.value);

    // ====================== Variant =======================
    const [mergedVariant, enableVariantCls] = useVariant(
      'textArea' as any,
      computed(() => {
        if (props.variant !== undefined) return props.variant;
        if (props.bordered === false) return undefined;
        return (
          (configProvider as any).textArea?.value?.variant ??
          (configProvider as any).input?.value?.variant
        );
      }),
      computed(() => props.bordered),
    );
    deprecated(props.bordered === undefined, 'bordered', 'variant', 'TextArea');

    // Style
    const [wrapSSR, hashId] = useStyle(prefixCls);
    const disabled = useInjectDisabled();

    const showCount = computed(() => {
      if (props.count) {
        return props.count.show ?? false;
      }
      return (props.showCount as any) === '' || props.showCount || false;
    });
    // Max length value
    const hasMaxLength = computed(() => Number(props.maxlength) > 0);
    const compositing = shallowRef(false);

    const applyCountExceedFormat = (rawVal: string) => {
      const countConfig = props.count;
      if (!countConfig || !countConfig.exceedFormatter) {
        return rawVal;
      }
      const max = countConfig.max ?? props.maxlength;
      if (max === undefined) {
        return rawVal;
      }
      const strategy = countConfig.strategy ?? ((v: string) => v.length);
      if (strategy(rawVal) > max) {
        return countConfig.exceedFormatter(rawVal, { max });
      }
      return rawVal;
    };

    const oldCompositionValueRef = shallowRef<string>();
    const oldSelectionStartRef = shallowRef<number>(0);
    const onInternalCompositionStart = (e: CompositionEvent) => {
      compositing.value = true;
      // 拼音输入前保存一份旧值
      oldCompositionValueRef.value = mergedValue.value;
      // 保存旧的光标位置
      oldSelectionStartRef.value = (e.currentTarget as any).selectionStart;
      emit('compositionstart', e);
    };

    const onInternalCompositionEnd = (e: CompositionEvent) => {
      compositing.value = false;
      let triggerValue = (e.currentTarget as any).value;
      if (props.count?.exceedFormatter) {
        triggerValue = applyCountExceedFormat(triggerValue);
      } else if (hasMaxLength.value) {
        const isCursorInEnd =
          oldSelectionStartRef.value >= props.maxlength + 1 ||
          oldSelectionStartRef.value === oldCompositionValueRef.value?.length;
        triggerValue = setTriggerValue(
          isCursorInEnd,
          oldCompositionValueRef.value,
          triggerValue,
          props.maxlength,
        );
      }
      // Patch composition onChange when value changed
      if (triggerValue !== mergedValue.value) {
        setValue(triggerValue);
        resolveOnChange(e.currentTarget as any, e, triggerChange, triggerValue);
      }

      emit('compositionend', e);
    };
    const instance = getCurrentInstance();
    watch(
      () => props.value,
      () => {
        if ('value' in instance.vnode.props || {}) {
          stateValue.value = props.value ?? '';
        }
      },
    );

    const focus = (option?: InputFocusOptions) => {
      triggerFocus(resizableTextArea.value?.textArea, option);
    };

    const blur = () => {
      resizableTextArea.value?.textArea?.blur();
    };

    const setValue = (value: string | number, callback?: Function) => {
      if (stateValue.value === value) {
        return;
      }
      if (props.value === undefined) {
        stateValue.value = value;
      } else {
        nextTick(() => {
          if (resizableTextArea.value.textArea.value !== mergedValue.value) {
            resizableTextArea.value?.instance.update?.();
          }
        });
      }
      nextTick(() => {
        callback && callback();
      });
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.keyCode === 13) {
        emit('pressEnter', e);
      }
      emit('keydown', e);
    };

    const onBlur: FocusEventHandler = e => {
      const { onBlur } = props;
      onBlur?.(e);
      formItemContext.onFieldBlur();
    };
    const triggerChange = (e: Event) => {
      emit('update:value', (e.target as HTMLInputElement).value);
      emit('change', e);
      emit('input', e);
      formItemContext.onFieldChange();
    };

    const handleReset = (e: MouseEvent) => {
      resolveOnChange(resizableTextArea.value.textArea, e, triggerChange);
      emit('clear');
      setValue('', () => {
        focus();
      });
    };

    const handleChange = (e: Event) => {
      let triggerValue = (e.target as any).value;
      if (stateValue.value === triggerValue) return;

      if (props.count?.exceedFormatter && !compositing.value) {
        triggerValue = applyCountExceedFormat(triggerValue);
      } else if (hasMaxLength.value) {
        // 1. 复制粘贴超过maxlength的情况 2.未超过maxlength的情况
        const target = e.target as any;
        const isCursorInEnd =
          target.selectionStart >= props.maxlength + 1 ||
          target.selectionStart === triggerValue.length ||
          !target.selectionStart;
        triggerValue = setTriggerValue(
          isCursorInEnd,
          mergedValue.value,
          triggerValue,
          props.maxlength,
        );
      }
      resolveOnChange(e.currentTarget as any, e, triggerChange, triggerValue);
      setValue(triggerValue);
    };
    const semanticInfo = computed(() => ({
      props: {
        ...props,
        disabled: props.disabled ?? disabled.value,
        size: size.value,
        variant: mergedVariant.value,
        status: mergedStatus.value,
      },
    }));
    const mergedSemanticClassNamesRef = computed<TextAreaSemanticClassNames>(() =>
      mergeSemanticClassNames(
        resolveSemanticValue(textAreaConfig.value?.classNames, semanticInfo.value),
        resolveSemanticValue(props.classNames, semanticInfo.value),
      ),
    );
    const mergedSemanticStylesRef = computed<TextAreaSemanticStyles>(() =>
      mergeSemanticStyles(
        resolveSemanticValue(textAreaConfig.value?.styles, semanticInfo.value),
        resolveSemanticValue(props.styles, semanticInfo.value),
      ),
    );

    const renderTextArea = () => {
      const { class: customClass, style: customStyle } = attrs;
      const isBorderless = mergedVariant.value === 'borderless';
      const variantCls =
        enableVariantCls.value && mergedVariant.value !== 'outlined'
          ? `${prefixCls.value}-${mergedVariant.value}`
          : undefined;
      const mergedSemanticClassNames = mergedSemanticClassNamesRef.value;
      const mergedSemanticStyles = mergedSemanticStylesRef.value;
      const hasOuterWrapper =
        showCount.value || formItemInputContext.hasFeedback || props.allowClear;
      const mergedTextareaStyle =
        !hasOuterWrapper && (textAreaConfig.value?.style || mergedSemanticStyles.root)
          ? [textAreaConfig.value?.style, mergedSemanticStyles.root, customStyle]
          : customStyle;
      const resolvedAutoComplete =
        props.autoComplete ??
        (props as any).autocomplete ??
        (attrs.autocomplete as string) ??
        textAreaConfig.value?.autoComplete ??
        (configProvider as any).input?.value?.autoComplete;
      const resizeProps = {
        ...omit(props, ['allowClear', 'rootClassName', 'autoComplete']),
        ...attrs,
        autocomplete: resolvedAutoComplete,
        classNames: mergedSemanticClassNames,
        styles: mergedSemanticStyles,
        style: mergedTextareaStyle,
        class: [
          {
            [`${prefixCls.value}-borderless`]: isBorderless,
            [variantCls]: !!variantCls,
            [`${customClass}`]: customClass && !showCount.value,
            [`${prefixCls.value}-sm`]: size.value === 'small',
            [`${prefixCls.value}-lg`]: size.value === 'large',
            [`${prefixCls.value}-rtl`]: direction.value === 'rtl',
          },
          !hasOuterWrapper && textAreaConfig.value?.className,
          !hasOuterWrapper && props.rootClassName,
          !hasOuterWrapper && mergedSemanticClassNames.root,
          getStatusClassNames(prefixCls.value, mergedStatus.value),
          hashId.value,
        ],
        disabled: disabled.value,
        showCount: null,
        prefixCls: prefixCls.value,
        onInput: handleChange,
        onChange: handleChange,
        onBlur,
        onKeydown: handleKeyDown,
        onCompositionstart: onInternalCompositionStart,
        onCompositionend: onInternalCompositionEnd,
      };
      if (props.valueModifiers?.lazy) {
        delete resizeProps.onInput;
      }
      return (
        <ResizableTextArea
          {...resizeProps}
          id={resizeProps?.id ?? formItemContext.id.value}
          ref={resizableTextArea}
          maxlength={props.maxlength}
          lazy={props.lazy}
        />
      );
    };

    const rootRef = shallowRef<HTMLElement>();

    expose({
      focus,
      blur,
      resizableTextArea,
      get nativeElement() {
        return rootRef.value || resizableTextArea.value?.textArea;
      },
    });

    watchEffect(() => {
      let val = fixControlledValue(stateValue.value);
      if (
        !compositing.value &&
        !props.count &&
        hasMaxLength.value &&
        (props.value === null || props.value === undefined)
      ) {
        // fix #27612 将value转为数组进行截取，解决 '😂'.length === 2 等emoji表情导致的截取乱码的问题
        val = fixEmojiLength(val, props.maxlength);
      }
      mergedValue.value = val;
    });
    return () => {
      const { maxlength, hidden, count } = props;
      const { style, class: customClass } = attrs;
      const mergedSemanticClassNames = mergedSemanticClassNamesRef.value;
      const mergedSemanticStyles = mergedSemanticStylesRef.value;
      const mergedOuterStyle =
        textAreaConfig.value?.style || mergedSemanticStyles.root
          ? [textAreaConfig.value?.style, mergedSemanticStyles.root, style]
          : style;
      const hasShowCountWrapper = !!showCount.value || formItemInputContext.hasFeedback;
      const clearableClass = !hasShowCountWrapper
        ? classNames(
            textAreaConfig.value?.className,
            props.rootClassName,
            mergedSemanticClassNames.root,
            customClass,
          )
        : customClass;
      const inputProps: any = {
        ...omit(props, ['classNames', 'styles', 'rootClassName', 'count', 'onClear']),
        ...attrs,
        class: clearableClass,
        prefixCls: prefixCls.value,
        inputType: 'text',
        handleReset,
        direction: direction.value,
        bordered: mergedVariant.value !== 'borderless',
        variant: mergedVariant.value,
        style: hasShowCountWrapper ? undefined : mergedOuterStyle,
        hashId: hashId.value,
        disabled: props.disabled ?? disabled.value,
      };

      let textareaNode = (
        <ClearableLabeledInput
          {...inputProps}
          value={mergedValue.value}
          v-slots={{ element: renderTextArea }}
          status={props.status}
        />
      );

      if (hasShowCountWrapper) {
        const countStrategy =
          count?.strategy ?? (count ? (v: string) => v.length : (v: string) => [...v].length);
        const countMax = count?.max ?? maxlength;
        const hasCountMax = countMax !== undefined && Number(countMax) > 0;
        const valueLength = countStrategy(mergedValue.value);
        const isOutOfRange = countMax !== undefined && valueLength > countMax;
        let dataCount: VueNode = '';
        if (count && typeof count.show === 'function') {
          dataCount = count.show({
            value: mergedValue.value,
            count: valueLength,
            maxLength: countMax,
          });
        } else if (typeof showCount.value === 'object') {
          dataCount = showCount.value.formatter({
            value: mergedValue.value,
            count: valueLength,
            maxlength: countMax,
          });
        } else {
          dataCount = `${valueLength}${hasCountMax ? ` / ${countMax}` : ''}`;
        }
        const useSemanticCountNode =
          showCount.value && !!(mergedSemanticClassNames.count || mergedSemanticStyles.count);
        textareaNode = (
          <div
            ref={rootRef}
            hidden={hidden}
            class={classNames(
              `${prefixCls.value}-textarea`,
              {
                [`${prefixCls.value}-textarea-rtl`]: direction.value === 'rtl',
                [`${prefixCls.value}-textarea-show-count`]: showCount.value,
                [`${prefixCls.value}-textarea-in-form-item`]: formItemInputContext.isFormItemInput,
                [`${prefixCls.value}-out-of-range`]: isOutOfRange,
              },
              `${prefixCls.value}-textarea-show-count`,
              textAreaConfig.value?.className,
              props.rootClassName,
              mergedSemanticClassNames.root,
              customClass,
              hashId.value,
            )}
            style={mergedOuterStyle as CSSProperties}
            data-count={
              !useSemanticCountNode && typeof dataCount !== 'object' ? dataCount : undefined
            }
          >
            {textareaNode}
            {useSemanticCountNode && (
              <span
                class={classNames(`${prefixCls.value}-data-count`, mergedSemanticClassNames.count)}
                style={mergedSemanticStyles.count}
              >
                {dataCount}
              </span>
            )}
            {formItemInputContext.hasFeedback && (
              <span
                class={classNames(
                  `${prefixCls.value}-textarea-suffix`,
                  mergedSemanticClassNames.suffix,
                )}
                style={mergedSemanticStyles.suffix}
              >
                {formItemInputContext.feedbackIcon}
              </span>
            )}
          </div>
        );
      }
      return wrapSSR(textareaNode);
    };
  },
});
