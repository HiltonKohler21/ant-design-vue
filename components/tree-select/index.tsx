import type { App, CSSProperties, ExtractPropTypes } from 'vue';
import { computed, ref, defineComponent } from 'vue';
import VcTreeSelect, {
  TreeNode,
  SHOW_ALL,
  SHOW_PARENT,
  SHOW_CHILD,
  treeSelectProps as vcTreeSelectProps,
} from '../vc-tree-select';
import classNames from '../_util/classNames';
import initDefaultProps from '../_util/props-util/initDefaultProps';
import type { SizeType } from '../config-provider';
import type { Variant } from '../config-provider/context';
import type { FieldNames, Key } from '../vc-tree-select/interface';
import omit from '../_util/omit';
import useMergedState from '../_util/hooks/useMergedState';
import PropTypes from '../_util/vue-types';
import useConfigInject from '../config-provider/hooks/useConfigInject';
import devWarning from '../vc-util/devWarning';
import useVariant from '../form/hooks/useVariant';
import getIcons from '../select/utils/iconUtil';
import genPurePanel from '../select/utils/purePanel';
import type { SwitcherIconProps } from '../tree/utils/iconUtil';
import renderSwitcherIcon from '../tree/utils/iconUtil';
import { warning } from '../vc-util/warning';
import { flattenChildren } from '../_util/props-util';
import { FormItemInputContext, useInjectFormItemContext } from '../form/FormItemContext';
import type { BaseSelectRef } from '../vc-select';
import type { BaseOptionType, DefaultOptionType } from '../vc-tree-select/TreeSelect';
import type { TreeProps } from '../tree';

import type { SelectCommonPlacement } from '../_util/transition';
import { getTransitionDirection } from '../_util/transition';
import type { InputStatus } from '../_util/statusUtils';
import { getStatusClassNames, getMergedStatus } from '../_util/statusUtils';
import { booleanType, stringType, objectType, someType, functionType } from '../_util/type';

// CSSINJS
import useSelectStyle from '../select/style';
import useStyle from './style';
import { useCompactItemContext } from '../space/Compact';
import { useInjectDisabled } from '../config-provider/DisabledContext';

import type { CustomSlotsType } from '../_util/type';
import {
  applySemanticToNode,
  mergeSemanticClassNames,
  mergeSemanticStyles,
  normalizePrefixNode,
  resolveSemanticValue,
} from '../select/utils/semanticUtil';
import type {
  SelectClassNamesType,
  SelectSemanticClassNames,
  SelectSemanticStyles,
  SelectStylesType,
} from '../select/utils/semanticUtil';

const getTransitionName = (rootPrefixCls: string, motion: string, transitionName?: string) => {
  if (transitionName !== undefined) {
    return transitionName;
  }
  return `${rootPrefixCls}-${motion}`;
};

type RawValue = string | number;

export interface LabeledValue {
  key?: string;
  value: RawValue;
  label?: any;
}

export type SelectValue = RawValue | RawValue[] | LabeledValue | LabeledValue[];

export type RefTreeSelectProps = BaseSelectRef;

export function treeSelectProps<
  ValueType = any,
  OptionType extends BaseOptionType | DefaultOptionType = DefaultOptionType,
>() {
  return {
    ...omit(vcTreeSelectProps<ValueType, OptionType>(), [
      'showTreeIcon',
      'treeMotion',
      'inputIcon',
      'getInputElement',
      'treeLine',
      'customSlots',
      'showSearch',
    ]),
    prefix: PropTypes.any,
    /** 自定义后缀（antd v6 替代 suffixIcon） */
    suffix: PropTypes.any,
    suffixIcon: PropTypes.any,
    size: stringType<SizeType>(),
    bordered: booleanType(),
    variant: stringType<Variant>(),
    /** 最大可选中数量（仅在 multiple=true 且非 SHOW_ALL/SHOW_PARENT 策略时生效） */
    maxCount: Number,
    /** 搜索配置（支持 boolean 或对象形式） */
    showSearch: someType<boolean | Record<string, any>>([Boolean, Object]),
    /** 自定义弹层宽度（antd 5.25 起替代 dropdownMatchSelectWidth） */
    popupMatchSelectWidth: { type: [Number, Boolean], default: undefined },
    rootClassName: String,
    /** 语义化 classNames（支持对象与函数式） */
    classNames: someType<SelectClassNamesType>([Object, Function]),
    /** 语义化 styles（支持对象与函数式） */
    styles: someType<SelectStylesType>([Object, Function]),
    /** 展开/收起回调（antd 5.25 起替代 onDropdownVisibleChange） */
    onOpenChange: functionType<(open: boolean) => void>(),
    treeLine: someType<TreeProps['showLine']>([Boolean, Object]),
    replaceFields: objectType<FieldNames>(),
    placement: stringType<SelectCommonPlacement>(),
    status: stringType<InputStatus>(),
    popupClassName: String,
    /** @deprecated Please use `popupClassName` instead */
    dropdownClassName: String,
    /** 自定义下拉内容渲染（popupRender 别名） */
    dropdownRender: functionType<(menu: any) => any>(),
    popupRender: functionType<(menu: any) => any>(),
    dropdownStyle: objectType<CSSProperties>(),
    'onUpdate:value': functionType<(value: any) => void>(),
    'onUpdate:treeExpandedKeys': functionType<(keys: Key[]) => void>(),
    'onUpdate:searchValue': functionType<(value: string) => void>(),
  };
}
export type TreeSelectProps = Partial<ExtractPropTypes<ReturnType<typeof treeSelectProps>>>;

const TreeSelect = defineComponent({
  compatConfig: { MODE: 3 },
  name: 'ATreeSelect',
  inheritAttrs: false,
  props: initDefaultProps(treeSelectProps(), {
    choiceTransitionName: '',
    listHeight: 256,
    treeIcon: false,
    listItemHeight: 26,
  }),
  slots: Object as CustomSlotsType<{
    title?: any;
    titleRender?: any;
    placeholder?: any;
    maxTagPlaceholder?: any;
    treeIcon?: any;
    switcherIcon?: any;
    notFoundContent?: any;
    default?: any;
    leafIcon?: any;
    tagRender?: any;
    prefix?: any;
    suffix?: any;
    suffixIcon?: any;
    popupRender?: any;
    dropdownRender?: any;
  }>,
  setup(props, { attrs, slots, expose, emit }) {
    warning(
      !(props.treeData === undefined && slots.default),
      '`children` of TreeSelect is deprecated. Please use `treeData` instead.',
    );
    devWarning(
      props.multiple !== false || !props.treeCheckable,
      'TreeSelect',
      '`multiple` will always be `true` when `treeCheckable` is true',
    );
    devWarning(
      props.replaceFields === undefined,
      'TreeSelect',
      '`replaceFields` is deprecated, please use fieldNames instead',
    );
    devWarning(
      !props.dropdownClassName,
      'TreeSelect',
      '`dropdownClassName` is deprecated. Please use `popupClassName` instead.',
    );

    const formItemContext = useInjectFormItemContext();
    const formItemInputContext = FormItemInputContext.useInject();
    const mergedStatus = computed(() => getMergedStatus(formItemInputContext.status, props.status));
    const {
      prefixCls,
      renderEmpty,
      direction,
      virtual,
      dropdownMatchSelectWidth,
      size: contextSize,
      getPopupContainer,
      getPrefixCls,
      disabled,
      configProvider,
    } = useConfigInject('select', props);
    const { compactSize, compactItemClassnames } = useCompactItemContext(prefixCls, direction);
    const mergedSize = computed(() => compactSize.value || contextSize.value);
    const contextDisabled = useInjectDisabled();
    const mergedDisabled = computed(() => disabled.value ?? contextDisabled.value);

    // ===================== Popup API =====================
    const mergedPopupMatchSelectWidth = computed(
      () => props.popupMatchSelectWidth ?? dropdownMatchSelectWidth.value,
    );
    const handleOpenChange = (open: boolean) => {
      props.onDropdownVisibleChange?.(open);
      emit('openChange', open);
      emit('update:open', open);
    };
    const rootPrefixCls = computed(() => getPrefixCls());
    // ===================== Placement =====================
    const placement = computed(() => {
      if (props.placement !== undefined) {
        return props.placement;
      }
      return direction.value === 'rtl'
        ? ('bottomRight' as SelectCommonPlacement)
        : ('bottomLeft' as SelectCommonPlacement);
    });
    const transitionName = computed(() =>
      getTransitionName(
        rootPrefixCls.value,
        getTransitionDirection(placement.value),
        props.transitionName,
      ),
    );
    const choiceTransitionName = computed(() =>
      getTransitionName(rootPrefixCls.value, '', props.choiceTransitionName),
    );
    const treePrefixCls = computed(() => `${prefixCls.value}-tree`);

    // ====================== Variant =======================
    const [mergedVariant, enableVariantCls] = useVariant(
      'treeSelect',
      computed(() => props.variant),
      computed(() => props.bordered),
    );
    const treeSelectPrefixCls = computed(() => getPrefixCls('tree-select', props.prefixCls));

    // style
    const [wrapSelectSSR, hashId] = useSelectStyle(prefixCls);
    const [wrapTreeSelectSSR] = useStyle(treeSelectPrefixCls, treePrefixCls);

    const treeSelectConfig = computed(() => configProvider.treeSelect?.value);
    const semanticInfo = computed(() => ({
      props: {
        ...props,
        size: mergedSize.value,
        disabled: mergedDisabled.value,
        status: mergedStatus.value,
        variant: mergedVariant.value,
      },
    }));
    const mergedClassNames = computed<SelectSemanticClassNames>(() =>
      mergeSemanticClassNames(
        resolveSemanticValue(treeSelectConfig.value?.classNames, semanticInfo.value),
        resolveSemanticValue(props.classNames, semanticInfo.value),
      ),
    );
    const mergedStyles = computed<SelectSemanticStyles>(() =>
      mergeSemanticStyles(
        resolveSemanticValue(treeSelectConfig.value?.styles, semanticInfo.value),
        resolveSemanticValue(props.styles, semanticInfo.value),
      ),
    );

    const mergedDropdownClassName = computed(() =>
      classNames(
        mergedClassNames.value.popup?.root,
        props.popupClassName || props.dropdownClassName,
        `${treeSelectPrefixCls.value}-dropdown`,
        {
          [`${treeSelectPrefixCls.value}-dropdown-rtl`]: direction.value === 'rtl',
        },
        hashId.value,
      ),
    );

    const isMultiple = computed(() => !!(props.treeCheckable || props.multiple));
    const mergedMaxCount = computed(() => {
      if (
        props.maxCount &&
        ((props.showCheckedStrategy === 'SHOW_ALL' && !props.treeCheckStrictly) ||
          props.showCheckedStrategy === 'SHOW_PARENT')
      ) {
        return undefined;
      }
      return props.maxCount;
    });
    const isMaxCountActive = computed(
      () =>
        isMultiple.value && typeof mergedMaxCount.value === 'number' && mergedMaxCount.value >= 0,
    );

    const [innerValue, setInnerValue] = useMergedState<any>(props.defaultValue, {
      value: computed(() => props.value),
    });

    const extractRawValues = (val: any): RawValue[] => {
      if (val === undefined || val === null) return [];
      const list = Array.isArray(val) ? val : [val];
      return list.map(item => (item !== null && typeof item === 'object' ? item.value : item));
    };

    const selectedRawValues = computed(() => extractRawValues(innerValue.value));
    const selectedRawValueSet = computed(() => new Set(selectedRawValues.value));
    const isMaxCountReached = computed(
      () =>
        isMaxCountActive.value &&
        selectedRawValueSet.value.size >= (mergedMaxCount.value as number),
    );

    const searchConfig = computed<Record<string, any> | undefined>(() =>
      props.showSearch && typeof props.showSearch === 'object'
        ? (props.showSearch as Record<string, any>)
        : undefined,
    );
    const mergedShowSearchBool = computed<boolean | undefined>(() =>
      searchConfig.value ? true : (props.showSearch as boolean | undefined),
    );

    const mergedShowArrow = computed(() =>
      props.showArrow !== undefined ? props.showArrow : props.loading || !isMultiple.value,
    );

    const treeSelectRef = ref();
    expose({
      focus() {
        treeSelectRef.value.focus?.();
      },

      blur() {
        treeSelectRef.value.blur?.();
      },
    });

    const handleChange: TreeSelectProps['onChange'] = (...args: any[]) => {
      const nextVal = args[0];
      if (isMaxCountActive.value) {
        const max = mergedMaxCount.value as number;
        const nextLen = extractRawValues(nextVal).length;
        const prevLen = selectedRawValues.value.length;
        if (nextLen > max && nextLen > prevLen) {
          return;
        }
      }
      setInnerValue(nextVal);
      emit('update:value', nextVal);
      emit('change', ...args);
      formItemContext.onFieldChange();
    };
    const handleTreeExpand: TreeSelectProps['onTreeExpand'] = (keys: Key[]) => {
      emit('update:treeExpandedKeys', keys);
      emit('treeExpand', keys);
    };
    const handleSearch: TreeSelectProps['onSearch'] = (value: string) => {
      searchConfig.value?.onSearch?.(value);
      emit('update:searchValue', value);
      emit('search', value);
    };
    const handleBlur = (e: FocusEvent) => {
      emit('blur', e);
      formItemContext.onFieldBlur();
    };

    const applyMaxCountDisabledToTreeData = (
      data: any[] | undefined,
      fieldNames?: FieldNames,
    ): any[] | undefined => {
      if (!Array.isArray(data) || !isMaxCountReached.value) {
        return data;
      }
      const valueField = fieldNames?.value || 'value';
      const childrenField = fieldNames?.children || 'children';
      const selected = selectedRawValueSet.value;
      const checkable = !!props.treeCheckable && !props.treeCheckStrictly;

      if (props.treeDataSimpleMode) {
        return data.map(node => {
          if (!node || typeof node !== 'object') return node;
          const nodeVal = node[valueField];
          if (!selected.has(nodeVal) && !node.disabled) {
            return {
              ...node,
              disabled: true,
              ...(checkable ? { disableCheckbox: true } : {}),
            };
          }
          return node;
        });
      }

      const processNodes = (nodes: any[]): { list: any[]; allSelected: boolean } => {
        let allSelected = nodes.length > 0;
        const list = nodes.map(node => {
          if (!node || typeof node !== 'object') return node;
          const nodeVal = node[valueField];
          const children = node[childrenField];
          if (Array.isArray(children) && children.length > 0) {
            const childResult = processNodes(children);
            const nodeIsSelected = checkable ? childResult.allSelected : selected.has(nodeVal);
            if (!nodeIsSelected) {
              allSelected = false;
            }
            const shouldDisable = !nodeIsSelected && !node.disabled;
            return {
              ...node,
              [childrenField]: childResult.list,
              ...(shouldDisable
                ? { disabled: true, ...(checkable ? { disableCheckbox: true } : {}) }
                : {}),
            };
          }
          const isLeafSelected = selected.has(nodeVal);
          if (!isLeafSelected) {
            allSelected = false;
          }
          if (!isLeafSelected && !node.disabled) {
            return {
              ...node,
              disabled: true,
              ...(checkable ? { disableCheckbox: true } : {}),
            };
          }
          return node;
        });
        return { list, allSelected };
      };

      return processNodes(data).list;
    };

    return () => {
      const {
        notFoundContent = slots.notFoundContent?.(),
        prefixCls: customizePrefixCls,
        listHeight,
        listItemHeight,
        multiple,
        treeIcon,
        treeLine,
        showArrow,
        switcherIcon = slots.switcherIcon?.() ?? treeSelectConfig.value?.switcherIcon,
        fieldNames = props.replaceFields,
        id = formItemContext.id.value,
        placeholder = slots.placeholder?.(),
      } = props;
      const { isFormItemInput, hasFeedback, feedbackIcon } = formItemInputContext;
      const currentClassNames = mergedClassNames.value;
      const currentStyles = mergedStyles.value;

      const hasExplicitSuffix =
        props.suffix !== undefined ||
        !!slots.suffix ||
        props.suffixIcon !== undefined ||
        !!slots.suffixIcon;
      const isSuffixHidden =
        props.suffix === null ||
        (props.suffix === undefined && !slots.suffix && props.suffixIcon === null);
      const effectiveShowArrow =
        showArrow !== undefined
          ? showArrow
          : isSuffixHidden
          ? false
          : hasExplicitSuffix && isMultiple.value
          ? true
          : undefined;

      // ===================== Icons =====================
      const { suffixIcon, removeIcon, clearIcon } = getIcons(
        {
          ...props,
          multiple: isMultiple.value,
          showArrow: effectiveShowArrow !== undefined ? effectiveShowArrow : mergedShowArrow.value,
          hasFeedback,
          feedbackIcon,
          prefixCls: prefixCls.value,
          suffixClassName: currentClassNames.suffix,
          suffixStyle: currentStyles.suffix,
          contextSuffix: (treeSelectConfig.value as any)?.suffix,
          contextSuffixIcon: (treeSelectConfig.value as any)?.suffixIcon,
        },
        slots,
      );

      const rawPrefix = props.prefix !== undefined ? props.prefix : slots.prefix?.();
      const mergedPrefix = applySemanticToNode(
        normalizePrefixNode(rawPrefix),
        currentClassNames.prefix,
        currentStyles.prefix,
      );

      // ===================== Empty =====================
      let mergedNotFound;
      if (notFoundContent !== undefined) {
        mergedNotFound = notFoundContent;
      } else {
        mergedNotFound = renderEmpty('Select');
      }
      // ==================== Render =====================
      const selectProps = omit(props as typeof props & { itemIcon: any; switcherIcon: any }, [
        'prefix',
        'suffix',
        'suffixIcon',
        'itemIcon',
        'removeIcon',
        'clearIcon',
        'switcherIcon',
        'bordered',
        'variant',
        'status',
        'maxCount',
        'showSearch',
        'treeData',
        'value',
        'popupMatchSelectWidth',
        'popupRender',
        'dropdownRender',
        'onOpenChange',
        'rootClassName',
        'classNames',
        'styles',
        'onUpdate:value',
        'onUpdate:treeExpandedKeys',
        'onUpdate:searchValue',
      ]);

      const mergedClassName = classNames(
        !customizePrefixCls && treeSelectPrefixCls.value,
        {
          [`${prefixCls.value}-lg`]: mergedSize.value === 'large',
          [`${prefixCls.value}-sm`]: mergedSize.value === 'small',
          [`${prefixCls.value}-rtl`]: direction.value === 'rtl',
          [`${prefixCls.value}-borderless`]: mergedVariant.value === 'borderless',
          [`${prefixCls.value}-${mergedVariant.value}`]:
            enableVariantCls.value && mergedVariant.value !== 'outlined',
          [`${prefixCls.value}-in-form-item`]: isFormItemInput,
        },
        treeSelectConfig.value?.className,
        props.rootClassName,
        currentClassNames.root,
        getStatusClassNames(prefixCls.value, mergedStatus.value, hasFeedback),
        compactItemClassnames.value,
        attrs.class,
        hashId.value,
      );
      const otherProps: any = {};
      if (props.treeData === undefined && slots.default) {
        otherProps.children = flattenChildren(slots.default());
      }
      const mergedTreeData = applyMaxCountDisabledToTreeData(props.treeData, fieldNames);
      return wrapSelectSSR(
        wrapTreeSelectSSR(
          <VcTreeSelect
            {...attrs}
            {...selectProps}
            treeData={mergedTreeData}
            value={isMaxCountActive.value ? innerValue.value : props.value}
            showSearch={mergedShowSearchBool.value}
            filterTreeNode={searchConfig.value?.filterTreeNode ?? props.filterTreeNode}
            treeNodeFilterProp={searchConfig.value?.treeNodeFilterProp ?? props.treeNodeFilterProp}
            searchValue={searchConfig.value?.searchValue ?? props.searchValue}
            autoClearSearchValue={
              searchConfig.value?.autoClearSearchValue ?? props.autoClearSearchValue
            }
            disabled={mergedDisabled.value}
            virtual={virtual.value}
            dropdownMatchSelectWidth={mergedPopupMatchSelectWidth.value}
            onDropdownVisibleChange={handleOpenChange}
            id={id}
            fieldNames={fieldNames}
            ref={treeSelectRef}
            prefixCls={prefixCls.value}
            prefix={mergedPrefix}
            class={mergedClassName}
            style={[treeSelectConfig.value?.style, currentStyles.root, attrs.style as any]}
            listHeight={listHeight}
            listItemHeight={listItemHeight}
            treeLine={!!treeLine}
            inputIcon={suffixIcon}
            multiple={multiple}
            removeIcon={removeIcon}
            clearIcon={clearIcon}
            clearClassName={currentClassNames.clear}
            clearStyle={currentStyles.clear}
            switcherIcon={(nodeProps: SwitcherIconProps) =>
              renderSwitcherIcon(
                treePrefixCls.value,
                switcherIcon,
                nodeProps,
                slots.leafIcon,
                treeLine,
              )
            }
            showTreeIcon={treeIcon as any}
            notFoundContent={mergedNotFound}
            getPopupContainer={getPopupContainer?.value}
            treeMotion={null}
            dropdownClassName={mergedDropdownClassName.value}
            popupRender={props.popupRender ?? slots.popupRender}
            dropdownRender={props.dropdownRender ?? slots.dropdownRender}
            dropdownStyle={
              currentStyles.popup?.root || props.dropdownStyle
                ? { ...props.dropdownStyle, ...currentStyles.popup?.root }
                : undefined
            }
            choiceTransitionName={choiceTransitionName.value}
            onChange={handleChange}
            onBlur={handleBlur}
            onSearch={handleSearch}
            onTreeExpand={handleTreeExpand}
            v-slots={{
              ...slots,
              treeCheckable: () => <span class={`${prefixCls.value}-tree-checkbox-inner`} />,
            }}
            {...otherProps}
            transitionName={transitionName.value}
            customSlots={{
              ...slots,
              treeCheckable: () => <span class={`${prefixCls.value}-tree-checkbox-inner`} />,
            }}
            maxTagPlaceholder={props.maxTagPlaceholder || slots.maxTagPlaceholder}
            placement={placement.value}
            showArrow={hasFeedback || effectiveShowArrow}
            placeholder={placeholder}
          />,
        ),
      );
    };
  },
});

// We don't care debug panel
/* istanbul ignore next */
const PurePanel = genPurePanel(TreeSelect, 'dropdownAlign', (props: any) =>
  omit(props, ['visible']),
);

/* istanbul ignore next */
export const TreeSelectNode = TreeNode;
export default Object.assign(TreeSelect, {
  TreeNode,
  SHOW_ALL: SHOW_ALL as typeof SHOW_ALL,
  SHOW_PARENT: SHOW_PARENT as typeof SHOW_PARENT,
  SHOW_CHILD: SHOW_CHILD as typeof SHOW_CHILD,
  _InternalPanelDoNotUseOrYouWillBeFired: PurePanel,
  install: (app: App) => {
    app.component(TreeSelect.name, TreeSelect);
    app.component(TreeSelectNode.displayName, TreeSelectNode);
    return app;
  },
}) as typeof TreeSelect & {
  readonly TreeNode: typeof TreeNode;
  readonly SHOW_ALL: typeof SHOW_ALL;
  readonly SHOW_PARENT: typeof SHOW_PARENT;
  readonly SHOW_CHILD: typeof SHOW_CHILD;
  readonly _InternalPanelDoNotUseOrYouWillBeFired: typeof PurePanel;
  install: (app: App) => App;
};
