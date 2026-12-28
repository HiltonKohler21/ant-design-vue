import PropTypes from '../../_util/vue-types';
import type { CSSProperties, PropType, ExtractPropTypes, VNode } from 'vue';
import {
  computed,
  defineComponent,
  getCurrentInstance,
  isVNode,
  shallowRef,
  watch,
  onBeforeUnmount,
} from 'vue';
import useProvideKeyPath, { useInjectKeyPath, useMeasure } from './hooks/useKeyPath';
import {
  useInjectFirstLevel,
  useInjectMenu,
  useProvideFirstLevel,
  MenuContextProvider,
  useProvideForceRender,
  useInjectForceRender,
} from './hooks/useMenuContext';
import { flattenChildren, getPropsSlot, isValidElement } from '../../_util/props-util';
import classNames from '../../_util/classNames';
import useDirectionStyle from './hooks/useDirectionStyle';
import PopupTrigger from './PopupTrigger';
import SubMenuList from './SubMenuList';
import InlineSubMenuList from './InlineSubMenuList';
import { cloneElement } from '../../_util/vnode';
import Overflow from '../../vc-overflow';
import devWarning from '../../vc-util/devWarning';
import isValid from '../../_util/isValid';
import type { MouseEventHandler } from '../../_util/EventInterface';
import type { Key, CustomSlotsType, VueNode } from '../../_util/type';
import { objectType, someType } from '../../_util/type';
import type { ItemType, MenuTheme } from './interface';

let indexGuid = 0;

export const subMenuProps = () => ({
  icon: PropTypes.any,
  title: PropTypes.any,
  disabled: Boolean,
  level: Number,
  popupClassName: String,
  popupStyle: Object as PropType<CSSProperties>,
  popupOffset: Array as unknown as PropType<[number, number]>,
  popupRender: Function as PropType<(node: any, info: { item: any; keys: Key[] }) => any>,
  internalPopupClose: Boolean,
  eventKey: String,
  expandIcon: someType<((p?: { isOpen: boolean; [key: string]: any }) => any) | VueNode>([
    Function,
    Object,
    String,
    Number,
    Boolean,
  ]),
  theme: String as PropType<MenuTheme>,
  onMouseenter: Function as PropType<MouseEventHandler>,
  onMouseleave: Function as PropType<MouseEventHandler>,
  onTitleClick: Function as PropType<(e: MouseEvent, key: Key) => void>,

  // Internal user prop
  originItemValue: objectType<ItemType>(),
});

export type SubMenuProps = Partial<ExtractPropTypes<ReturnType<typeof subMenuProps>>>;

export default defineComponent({
  compatConfig: { MODE: 3 },
  name: 'ASubMenu',
  inheritAttrs: false,
  props: subMenuProps(),
  slots: Object as CustomSlotsType<{
    icon?: any;
    title?: any;
    expandIcon?: { isOpen: boolean; [key: string]: any };
    default?: any;
  }>,
  setup(props, { slots, attrs, emit }) {
    const firstLevel = useInjectFirstLevel();
    useProvideFirstLevel(false);
    const isMeasure = useMeasure();
    const instance = getCurrentInstance();
    const vnodeKey =
      typeof instance.vnode.key === 'symbol' ? String(instance.vnode.key) : instance.vnode.key;
    devWarning(
      typeof instance.vnode.key !== 'symbol',
      'SubMenu',
      `SubMenu \`:key="${String(vnodeKey)}"\` not support Symbol type`,
    );
    const key = isValid(vnodeKey) ? vnodeKey : `sub_menu_${++indexGuid}_$$_not_set_key`;
    const eventKey =
      props.eventKey ??
      (isValid(vnodeKey) ? `sub_menu_${++indexGuid}_$$_${vnodeKey}` : (key as string));
    const { parentEventKeys, parentInfo, parentKeys } = useInjectKeyPath();
    const keysPath = computed(() => [...parentKeys.value, key]);
    const childrenEventKeys = shallowRef([]);
    const menuInfo = {
      eventKey,
      key,
      parentEventKeys,
      childrenEventKeys,
      parentKeys,
    };
    parentInfo.childrenEventKeys?.value.push(eventKey);
    onBeforeUnmount(() => {
      if (parentInfo.childrenEventKeys) {
        parentInfo.childrenEventKeys.value = parentInfo.childrenEventKeys?.value.filter(
          k => k != eventKey,
        );
      }
    });

    useProvideKeyPath(eventKey, key, menuInfo);

    const {
      prefixCls,
      activeKeys,
      disabled: contextDisabled,
      changeActiveKeys,
      mode,
      inlineCollapsed,
      openKeys,
      overflowDisabled,
      onOpenChange,
      registerMenuInfo,
      unRegisterMenuInfo,
      selectedSubMenuKeys,
      expandIcon: menuExpandIcon,
      theme,
      classNames: semanticClassNames,
      styles: semanticStyles,
      popupRender: contextPopupRender,
      _internalRenderSubMenuItem,
    } = useInjectMenu();

    const hasKey = vnodeKey !== undefined && vnodeKey !== null;
    // If not set key, use forceRender = true for children
    // 如果没有 key，强制 render 子元素
    const forceRender = !isMeasure && (useInjectForceRender() || !hasKey);
    useProvideForceRender(forceRender);

    if ((isMeasure && hasKey) || (!isMeasure && !hasKey) || forceRender) {
      registerMenuInfo(eventKey, menuInfo);

      onBeforeUnmount(() => {
        unRegisterMenuInfo(eventKey);
      });
    }

    const subMenuPrefixCls = computed(() => `${prefixCls.value}-submenu`);
    const mergedDisabled = computed(() => contextDisabled.value || props.disabled);
    const elementRef = shallowRef();
    const popupRef = shallowRef();

    // // ================================ Icon ================================
    // const mergedItemIcon = itemIcon || contextItemIcon;
    // const mergedExpandIcon = expandIcon || contextExpandIcon;

    // ================================ Open ================================
    const originOpen = computed(() => openKeys.value.includes(key));
    const open = computed(() => !overflowDisabled.value && originOpen.value);

    // =============================== Select ===============================
    const childrenSelected = computed(() => {
      return selectedSubMenuKeys.value.includes(key);
    });

    const isActive = shallowRef(false);
    watch(
      activeKeys,
      () => {
        isActive.value = !!activeKeys.value.find(val => val === key);
      },
      { immediate: true },
    );

    // =============================== Events ===============================
    // >>>> Title click
    const onInternalTitleClick = (e: Event) => {
      // Skip if disabled
      if (mergedDisabled.value) {
        return;
      }
      emit('titleClick', e, key);

      // Trigger open by click when mode is `inline`
      if (mode.value === 'inline') {
        onOpenChange(key, !originOpen.value);
      }
    };

    const onMouseEnter = (event: MouseEvent) => {
      if (!mergedDisabled.value) {
        changeActiveKeys(keysPath.value);
        emit('mouseenter', event);
      }
    };
    const onMouseLeave = (event: MouseEvent) => {
      if (!mergedDisabled.value) {
        changeActiveKeys([]);
        emit('mouseleave', event);
      }
    };

    // ========================== DirectionStyle ==========================
    const directionStyle = useDirectionStyle(computed(() => keysPath.value.length));

    // >>>>> Visible change
    const onPopupVisibleChange = (newVisible: boolean) => {
      if (mode.value !== 'inline') {
        onOpenChange(key, newVisible);
      }
    };

    /**
     * Used for accessibility. Helper will focus element without key board.
     * We should manually trigger an active
     */
    const onInternalFocus = () => {
      changeActiveKeys(keysPath.value);
    };

    // =============================== Render ===============================
    const popupId = eventKey && `${eventKey}-popup`;

    const popupClassName = computed(() =>
      classNames(
        prefixCls.value,
        `${prefixCls.value}-${props.theme || theme.value}`,
        props.popupClassName,
        semanticClassNames?.value?.popup?.root,
      ),
    );
    const mergedPopupStyle = computed<CSSProperties | undefined>(() => {
      const semanticPopupStyle = semanticStyles?.value?.popup?.root;
      if (!props.popupStyle && !semanticPopupStyle) {
        return undefined;
      }
      return {
        ...(props.popupStyle || {}),
        ...(semanticPopupStyle || {}),
      };
    });
    const hasValidIcon = (icon: any): boolean =>
      icon !== undefined && icon !== null && icon !== false && icon !== '';

    const renderTitle = (title: any, icon: any) => {
      const resolvedIcon = typeof icon === 'function' ? icon(props.originItemValue) : icon;
      if (!hasValidIcon(resolvedIcon)) {
        return inlineCollapsed.value &&
          !parentKeys.value.length &&
          title &&
          typeof title === 'string' ? (
          <div class={`${prefixCls.value}-inline-collapsed-noicon`}>{title.charAt(0)}</div>
        ) : (
          <span class={`${prefixCls.value}-title-content`}>{title}</span>
        );
      }
      // inline-collapsed.md demo 依赖 span 来隐藏文字,有 icon 属性，则内部包裹一个 span
      // ref: https://github.com/ant-design/ant-design/pull/23456
      const titleIsSpan = isValidElement(title) && title.type === 'span';
      const subMenuIconClass = firstLevel
        ? semanticClassNames?.value?.itemIcon
        : semanticClassNames?.value?.subMenu?.itemIcon ?? semanticClassNames?.value?.itemIcon;
      const subMenuIconStyle = firstLevel
        ? semanticStyles?.value?.itemIcon
        : semanticStyles?.value?.subMenu?.itemIcon ?? semanticStyles?.value?.itemIcon;
      const iconNode =
        isVNode(resolvedIcon) || Array.isArray(resolvedIcon)
          ? cloneElement(
              resolvedIcon as unknown as VNode,
              {
                class: classNames(`${prefixCls.value}-item-icon`, subMenuIconClass),
                ...(subMenuIconStyle ? { style: subMenuIconStyle } : {}),
              },
              false,
            )
          : resolvedIcon;
      return (
        <>
          {iconNode}
          {titleIsSpan ? title : <span class={`${prefixCls.value}-title-content`}>{title}</span>}
        </>
      );
    };

    // Cache mode if it change to `inline` which do not have popup motion
    const triggerModeRef = computed(() => {
      return mode.value !== 'inline' && keysPath.value.length > 1 ? 'vertical' : mode.value;
    });

    const renderMode = computed(() => (mode.value === 'horizontal' ? 'vertical' : mode.value));

    const subMenuTriggerModeRef = computed(() =>
      triggerModeRef.value === 'horizontal' ? 'vertical' : triggerModeRef.value,
    );
    const baseTitleNode = () => {
      const subMenuPrefixClsValue = subMenuPrefixCls.value;
      const icon = props.icon ?? slots.icon?.(props);
      const expandIcon = hasValidIcon(props.expandIcon)
        ? props.expandIcon
        : slots.expandIcon ?? menuExpandIcon.value;
      const rawTitle = getPropsSlot(slots, props, 'title');
      const title = renderTitle(rawTitle, icon);
      const subTitleSemanticClass = semanticClassNames?.value?.subMenu?.itemTitle;
      const subTitleSemanticStyle = semanticStyles?.value?.subMenu?.itemTitle;
      const expandIconNode =
        mode.value !== 'horizontal' && hasValidIcon(expandIcon) ? (
          typeof expandIcon === 'function' ? (
            expandIcon({ ...props, isOpen: open.value })
          ) : isVNode(expandIcon) || Array.isArray(expandIcon) ? (
            cloneElement(
              expandIcon as unknown as VNode,
              {
                class: `${prefixCls.value}-submenu-expand-icon`,
              },
              false,
            )
          ) : (
            expandIcon
          )
        ) : (
          <i class={`${subMenuPrefixClsValue}-arrow`} />
        );
      return (
        <div
          style={{
            ...directionStyle.value,
            ...(subTitleSemanticStyle || {}),
          }}
          class={classNames(`${subMenuPrefixClsValue}-title`, subTitleSemanticClass)}
          tabindex={mergedDisabled.value ? null : -1}
          ref={elementRef}
          title={typeof rawTitle === 'string' ? rawTitle : null}
          data-menu-id={key}
          aria-expanded={open.value}
          aria-haspopup
          aria-controls={popupId}
          aria-disabled={mergedDisabled.value}
          onClick={onInternalTitleClick}
          onFocus={onInternalFocus}
        >
          {title}

          {/* Only non-horizontal mode shows the icon */}
          {expandIconNode}
        </div>
      );
    };
    return () => {
      if (isMeasure) {
        if (!hasKey) {
          return null;
        }
        return slots.default?.();
      }
      const subMenuPrefixClsValue = subMenuPrefixCls.value;
      let titleNode = () => null;
      if (!overflowDisabled.value && mode.value !== 'inline') {
        const popupOffset = mode.value === 'horizontal' ? [0, 8] : [10, 0];
        const mergedPopupRender = props.popupRender || contextPopupRender?.value;
        titleNode = () => (
          <PopupTrigger
            mode={triggerModeRef.value}
            prefixCls={subMenuPrefixClsValue}
            visible={!props.internalPopupClose && open.value}
            popupClassName={popupClassName.value}
            popupStyle={mergedPopupStyle.value}
            popupOffset={props.popupOffset || popupOffset}
            disabled={mergedDisabled.value}
            onVisibleChange={onPopupVisibleChange}
            v-slots={{
              popup: () => {
                const subMenuListNode = (
                  <MenuContextProvider mode={subMenuTriggerModeRef.value}>
                    <SubMenuList
                      id={popupId}
                      ref={popupRef}
                      v-slots={{ default: slots.default }}
                    ></SubMenuList>
                  </MenuContextProvider>
                );
                if (mergedPopupRender) {
                  return mergedPopupRender(subMenuListNode, {
                    item: {
                      ...props,
                      title: getPropsSlot(slots, props, 'title'),
                      children: flattenChildren(slots.default?.()),
                    },
                    keys: keysPath.value,
                  });
                }
                return subMenuListNode;
              },
            }}
          >
            {baseTitleNode()}
          </PopupTrigger>
        );
      } else {
        // 包裹一层，保持结构一致，防止动画丢失
        // https://github.com/vueComponent/ant-design-vue/issues/4325
        titleNode = () => <PopupTrigger v-slots={{ default: baseTitleNode }}></PopupTrigger>;
      }
      let subMenuNode: any = (
        <Overflow.Item
          component="li"
          {...attrs}
          role="none"
          class={classNames(
            subMenuPrefixClsValue,
            `${subMenuPrefixClsValue}-${mode.value}`,
            attrs.class,
            {
              [`${subMenuPrefixClsValue}-open`]: open.value,
              [`${subMenuPrefixClsValue}-active`]: isActive.value,
              [`${subMenuPrefixClsValue}-selected`]: childrenSelected.value,
              [`${subMenuPrefixClsValue}-disabled`]: mergedDisabled.value,
            },
          )}
          onMouseenter={onMouseEnter}
          onMouseleave={onMouseLeave}
          data-submenu-id={key}
          v-slots={{
            default: () => {
              return (
                <>
                  {titleNode()}

                  {/* Inline mode */}
                  {!overflowDisabled.value && (
                    <InlineSubMenuList
                      id={popupId}
                      open={open.value}
                      keyPath={keysPath.value}
                      v-slots={{ default: slots.default }}
                    ></InlineSubMenuList>
                  )}
                </>
              );
            },
          }}
        ></Overflow.Item>
      );
      if (_internalRenderSubMenuItem?.value) {
        subMenuNode = _internalRenderSubMenuItem.value(subMenuNode, { ...props, ...attrs });
      }
      return <MenuContextProvider mode={renderMode.value}>{subMenuNode}</MenuContextProvider>;
    };
  },
});
