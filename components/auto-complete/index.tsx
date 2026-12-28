import type { App, VNode, ExtractPropTypes, CSSProperties, PropType } from 'vue';
import { computed, defineComponent, ref } from 'vue';
import Select, { selectProps } from '../select';
import genPurePanel from '../select/utils/purePanel';
import type {
  SelectClassNamesType,
  SelectSemanticClassNames,
  SelectSemanticStyles,
  SelectStylesType,
} from '../select/utils/semanticUtil';
import {
  mergeSemanticClassNames,
  mergeSemanticStyles,
  resolveSemanticValue,
} from '../select/utils/semanticUtil';
import { isValidElement, flattenChildren } from '../_util/props-util';
import warning from '../_util/warning';
import Option from './Option';
import OptGroup from './OptGroup';
import omit from '../_util/omit';

import useConfigInject, { useComponentConfig } from '../config-provider/hooks/useConfigInject';
import classNames from '../_util/classNames';
import type { InputStatus } from '../_util/statusUtils';
import { getMergedStatus } from '../_util/statusUtils';
import { FormItemInputContext } from '../form/FormItemContext';
import useVariant from '../form/hooks/useVariant';
import { useCompactItemContext } from '../space/Compact';

import type { CustomSlotsType } from '../_util/type';
import { someType } from '../_util/type';

function isSelectOptionOrSelectOptGroup(child: any): boolean {
  return child?.type?.isSelectOption || child?.type?.isSelectOptGroup;
}

export const autoCompleteProps = () => ({
  ...omit(selectProps(), ['loading', 'mode', 'optionLabelProp', 'labelInValue']),
  dataSource: Array as PropType<{ value: any; text: any }[] | string[]>,
  dropdownMenuStyle: {
    type: Object as PropType<CSSProperties>,
    default: undefined as CSSProperties,
  },
  // optionLabelProp: String,
  dropdownMatchSelectWidth: { type: [Number, Boolean], default: undefined },
  /** @deprecated Please use `popupRender` instead */
  dropdownRender: { type: Function as PropType<(menu: any) => any>, default: undefined },
  /** @deprecated Please use `styles.popup.root` instead */
  dropdownStyle: { type: Object as PropType<CSSProperties>, default: undefined },
  /** @deprecated Please use `onOpenChange` instead */
  onDropdownVisibleChange: {
    type: Function as PropType<(open: boolean) => void>,
    default: undefined,
  },
  /** 语义化 classNames（支持对象与函数式），透传给 Select */
  classNames: someType<SelectClassNamesType>([Object, Function]),
  /** 语义化 styles（支持对象与函数式），透传给 Select */
  styles: someType<SelectStylesType>([Object, Function]),
  prefixCls: String,
  showSearch: {
    type: [Boolean, Object] as PropType<boolean | Record<string, any>>,
    default: undefined,
  },
  transitionName: String,
  choiceTransitionName: { type: String, default: 'zoom' },
  autofocus: { type: Boolean, default: undefined },
  backfill: { type: Boolean, default: undefined },
  // optionLabelProp: PropTypes.string.def('children'),
  filterOption: { type: [Boolean, Function], default: false },
  defaultActiveFirstOption: { type: Boolean, default: true },
  status: String as PropType<InputStatus>,
});

export type AutoCompleteProps = Partial<ExtractPropTypes<ReturnType<typeof autoCompleteProps>>>;

export const AutoCompleteOption = Option;

export const AutoCompleteOptGroup = OptGroup;

const AutoComplete = defineComponent({
  compatConfig: { MODE: 3 },
  name: 'AAutoComplete',
  inheritAttrs: false,
  props: autoCompleteProps(),
  // emits: ['change', 'select', 'focus', 'blur'],
  slots: Object as CustomSlotsType<{
    option: any;
    // deprecated, should use props `options` instead, not slot
    options: any;
    default: any;
    notFoundContent: any;
    dataSource: any;
    clearIcon: any;
    prefix?: any;
    suffix?: any;
    suffixIcon?: any;
    popupRender?: any;
  }>,
  setup(props, { slots, attrs, expose }) {
    warning(
      !('dataSource' in slots),
      'AutoComplete',
      '`dataSource` slot is deprecated, please use props `options` instead.',
    );
    warning(
      !('options' in slots),
      'AutoComplete',
      '`options` slot is deprecated, please use props `options` instead.',
    );
    warning(
      !props.dropdownClassName,
      'AutoComplete',
      '`dropdownClassName` is deprecated, please use `popupClassName` instead.',
    );
    const selectRef = ref();
    const getInputElement = () => {
      const children = flattenChildren(slots.default?.());
      const element = children.length ? children[0] : undefined;
      return element;
    };

    const focus = () => {
      selectRef.value?.focus();
    };

    const blur = () => {
      selectRef.value?.blur();
    };

    expose({
      focus,
      blur,
    });
    const {
      prefixCls,
      direction,
      dropdownMatchSelectWidth,
      size: contextSize,
      disabled: mergedDisabled,
    } = useConfigInject('select', props);
    const { compactSize } = useCompactItemContext(prefixCls, direction);
    const mergedSize = computed(() => compactSize.value || contextSize.value);
    const formItemInputContext = FormItemInputContext.useInject();
    const mergedStatus = computed(() => getMergedStatus(formItemInputContext.status, props.status));
    const [mergedVariant] = useVariant(
      'autoComplete',
      computed(() => props.variant),
      computed(() => props.bordered),
    );
    const {
      componentConfig: autoCompleteConfig,
      className: contextClassName,
      style: contextStyle,
      classNames: contextClassNames,
      styles: contextStyles,
    } = useComponentConfig('autoComplete');
    return () => {
      const { dataSource, notFoundContent = slots.notFoundContent?.() } = props;
      let optionChildren: VNode[];
      const { class: className, style } = attrs;
      const cls = classNames(contextClassName.value, className as any, {
        [`${prefixCls.value}-lg`]: mergedSize.value === 'large',
        [`${prefixCls.value}-sm`]: mergedSize.value === 'small',
        [`${prefixCls.value}-show-search`]: true,
        [`${prefixCls.value}-auto-complete`]: true,
      });
      if (props.options === undefined) {
        const childArray = slots.dataSource?.() || slots.options?.() || [];
        if (childArray.length && isSelectOptionOrSelectOptGroup(childArray[0])) {
          optionChildren = childArray;
        } else {
          optionChildren = dataSource
            ? dataSource.map((item: any) => {
                if (isValidElement(item)) {
                  return item;
                }
                switch (typeof item) {
                  case 'string':
                    return (
                      <Option key={item} value={item}>
                        {item}
                      </Option>
                    );
                  case 'object':
                    return (
                      <Option key={item.value} value={item.value}>
                        {item.text}
                      </Option>
                    );
                  default:
                    throw new Error(
                      'AutoComplete[dataSource] only supports type `string[] | Object[]`.',
                    );
                }
              })
            : [];
        }
      }

      const mergedAllowClear = props.allowClear ?? autoCompleteConfig.value.allowClear;
      const semanticInfo = {
        props: {
          ...props,
          allowClear: mergedAllowClear,
          variant: mergedVariant.value,
          size: mergedSize.value,
          disabled: mergedDisabled.value,
          status: mergedStatus.value,
        },
      };
      const mergedClassNames = mergeSemanticClassNames<SelectSemanticClassNames>(
        resolveSemanticValue(contextClassNames.value as any, semanticInfo),
        resolveSemanticValue(props.classNames, semanticInfo),
      );
      const mergedStyles = mergeSemanticStyles<SelectSemanticStyles>(
        resolveSemanticValue(contextStyles.value as any, semanticInfo),
        resolveSemanticValue(props.styles, semanticInfo),
      );
      const hasExplicitSuffix =
        props.suffix !== undefined ||
        !!slots.suffix ||
        props.suffixIcon !== undefined ||
        !!slots.suffixIcon;
      const mergedSuffix =
        props.suffix !== undefined
          ? props.suffix
          : slots.suffix
          ? slots.suffix()
          : props.suffixIcon !== undefined
          ? props.suffixIcon
          : slots.suffixIcon
          ? slots.suffixIcon()
          : undefined;
      const mergedShowArrow =
        props.showArrow !== undefined
          ? props.showArrow
          : hasExplicitSuffix && mergedSuffix !== null
          ? true
          : undefined;
      const hasShowSearchFilter =
        props.showSearch &&
        typeof props.showSearch === 'object' &&
        (props.showSearch as Record<string, any>).filterOption !== undefined;
      const selectProps = omit(
        {
          ...props,
          ...(attrs as any),
          allowClear: mergedAllowClear,
          variant: mergedVariant.value,
          dropdownMatchSelectWidth: dropdownMatchSelectWidth.value,
          classNames: Object.keys(mergedClassNames).length ? mergedClassNames : undefined,
          styles: Object.keys(mergedStyles).length ? mergedStyles : undefined,
          ...(hasExplicitSuffix ? { suffix: mergedSuffix } : {}),
          showArrow: mergedShowArrow,
          mode: Select.SECRET_COMBOBOX_MODE_DO_NOT_USE,
          // optionLabelProp,
          getInputElement,
          notFoundContent,
          // placeholder: '',
          class: cls,
          style: contextStyle.value ? [contextStyle.value, style as CSSProperties] : style,
          popupClassName: props.popupClassName || props.dropdownClassName,
          ref: selectRef,
        },
        hasShowSearchFilter
          ? ['dataSource', 'loading', 'suffixIcon', 'filterOption']
          : ['dataSource', 'loading', 'suffixIcon'],
      );
      return (
        <Select
          {...selectProps}
          v-slots={omit(slots, ['default', 'dataSource', 'options', 'suffix', 'suffixIcon'])}
        >
          {optionChildren}
        </Select>
      );
    };
  },
});

// We don't care debug panel
/* istanbul ignore next */
const PurePanel = genPurePanel(AutoComplete, 'dropdownAlign', (props: any) =>
  omit(props, ['visible']),
);

/* istanbul ignore next */
export default Object.assign(AutoComplete, {
  Option,
  OptGroup,
  _InternalPanelDoNotUseOrYouWillBeFired: PurePanel,
  install(app: App) {
    app.component(AutoComplete.name, AutoComplete);
    app.component(Option.displayName, Option);
    app.component(OptGroup.displayName, OptGroup);
    return app;
  },
}) as typeof AutoComplete & {
  readonly Option: typeof Option;
  readonly OptGroup: typeof OptGroup;
  readonly _InternalPanelDoNotUseOrYouWillBeFired: typeof PurePanel;
  install(app: App): App;
};
