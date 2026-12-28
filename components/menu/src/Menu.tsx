import type { CustomSlotsType, Key, VueNode } from '../../_util/type';
import { someType } from '../../_util/type';
import type { CSSProperties, ExtractPropTypes, PropType, VNode } from 'vue';
import {
  shallowRef,
  Teleport,
  computed,
  defineComponent,
  isVNode,
  ref,
  inject,
  watchEffect,
  watch,
  onMounted,
  unref,
} from 'vue';
import shallowEqual from '../../_util/shallowequal';
import classNames from '../../_util/classNames';
import { mergeClassNames, mergeStyles, resolveSemantic } from '../../_util/hooks/useMergeSemantic';
import type { StoreMenuInfo } from './hooks/useMenuContext';
import useProvideMenu, { MenuContextProvider, useProvideFirstLevel } from './hooks/useMenuContext';
import useConfigInject, { useComponentConfig } from '../../config-provider/hooks/useConfigInject';
import type {
  MenuTheme,
  MenuMode,
  BuiltinPlacements,
  TriggerSubMenuAction,
  MenuInfo,
  SelectInfo,
  MenuClickEventHandler,
  SelectEventHandler,
} from './interface';
import devWarning from '../../vc-util/devWarning';
import type { CSSMotionProps } from '../../_util/transition';
import uniq from 'lodash-es/uniq';
import { SiderCollapsedKey } from '../../layout/injectionKey';
import { flattenChildren } from '../../_util/props-util';
import Overflow from '../../vc-overflow';
import MenuItem from './MenuItem';
import SubMenu from './SubMenu';
import EllipsisOutlined from '@ant-design/icons-vue/EllipsisOutlined';
import { cloneElement } from '../../_util/vnode';
import { OVERFLOW_KEY, PathContext } from './hooks/useKeyPath';
import type { FocusEventHandler, MouseEventHandler } from '../../_util/EventInterface';
import collapseMotion from '../../_util/collapseMotion';
import type { ItemType } from './hooks/useItems';
import useItems from './hooks/useItems';
import useStyle from '../style';
import { useInjectOverride } from './OverrideContext';
import PropTypes from '../../_util/vue-types';
import type { TooltipProps } from '../../tooltip';

export type MenuSemanticName = 'root' | 'itemTitle' | 'list' | 'item' | 'itemIcon' | 'itemContent';

export type MenuSemanticClassNames = {
  root?: string;
  itemTitle?: string;
  list?: string;
  item?: string;
  itemIcon?: string;
  itemContent?: string;
};

export type MenuSemanticStyles = {
  root?: CSSProperties;
  itemTitle?: CSSProperties;
  list?: CSSProperties;
  item?: CSSProperties;
  itemIcon?: CSSProperties;
  itemContent?: CSSProperties;
};

export type SubMenuSemanticName = 'item' | 'itemTitle' | 'list' | 'itemContent' | 'itemIcon';

export type SubMenuSemanticClassNames = {
  item?: string;
  itemTitle?: string;
  list?: string;
  itemContent?: string;
  itemIcon?: string;
};

export type SubMenuSemanticStyles = {
  item?: CSSProperties;
  itemTitle?: CSSProperties;
  list?: CSSProperties;
  itemContent?: CSSProperties;
  itemIcon?: CSSProperties;
};

export type MenuPopupSemanticName = 'root';

export type MenuPopupSemanticClassNames = {
  root?: string;
};

export type MenuPopupSemanticStyles = {
  root?: CSSProperties;
};

export type MenuClassNamesSchemaType = MenuSemanticClassNames & {
  popup?: MenuPopupSemanticClassNames | string;
  subMenu?: SubMenuSemanticClassNames;
};

export type MenuStylesSchemaType = MenuSemanticStyles & {
  popup?: MenuPopupSemanticStyles | CSSProperties;
  subMenu?: SubMenuSemanticStyles;
};

export type ResolvedMenuClassNames = MenuSemanticClassNames & {
  popup?: MenuPopupSemanticClassNames;
  subMenu?: SubMenuSemanticClassNames;
};

export type ResolvedMenuStyles = MenuSemanticStyles & {
  popup?: MenuPopupSemanticStyles;
  subMenu?: SubMenuSemanticStyles;
};

export type MenuClassNamesType =
  | MenuClassNamesSchemaType
  | ((info: { props: MenuProps }) => MenuClassNamesSchemaType);

export type MenuStylesType =
  | MenuStylesSchemaType
  | ((info: { props: MenuProps }) => MenuStylesSchemaType);

function normalizeMenuClassNames(
  raw?: MenuClassNamesSchemaType,
): ResolvedMenuClassNames | undefined {
  if (!raw || typeof raw !== 'object') {
    return undefined;
  }
  const next: ResolvedMenuClassNames = { ...raw } as ResolvedMenuClassNames;
  if (typeof raw.popup === 'string') {
    next.popup = { root: raw.popup };
  }
  if (typeof (raw as any).subMenu === 'string') {
    next.subMenu = { item: (raw as any).subMenu };
  }
  return next;
}

function normalizeMenuStyles(raw?: MenuStylesSchemaType): ResolvedMenuStyles | undefined {
  if (!raw || typeof raw !== 'object') {
    return undefined;
  }
  const next: ResolvedMenuStyles = { ...raw } as ResolvedMenuStyles;
  if (raw.popup && typeof raw.popup === 'object') {
    const popupObj = raw.popup as Record<string, any>;
    if (!('root' in popupObj) || typeof popupObj.root !== 'object' || popupObj.root === null) {
      next.popup = { root: raw.popup as CSSProperties };
    }
  }
  return next;
}

export const menuProps = () => ({
  id: String,
  prefixCls: String,
  rootClassName: String,
  // donot use items, now only support inner use
  items: Array as PropType<ItemType[]>,
  disabled: Boolean,
  inlineCollapsed: Boolean,
  disabledOverflow: Boolean,
  forceSubMenuRender: Boolean,
  defaultOpenKeys: Array as PropType<Key[]>,
  defaultSelectedKeys: Array as PropType<Key[]>,
  openKeys: Array as PropType<Key[]>,
  selectedKeys: Array as PropType<Key[]>,
  activeKey: String, // 内部组件使用
  selectable: { type: Boolean, default: true },
  multiple: { type: Boolean, default: false },
  tabindex: { type: [Number, String] },
  motion: Object as PropType<CSSMotionProps>,
  role: String,
  theme: { type: String as PropType<MenuTheme>, default: 'light' },
  mode: { type: String as PropType<MenuMode>, default: 'vertical' },

  inlineIndent: { type: Number, default: 24 },
  subMenuOpenDelay: { type: Number, default: 0 },
  subMenuCloseDelay: { type: Number, default: 0.1 },

  builtinPlacements: { type: Object as PropType<BuiltinPlacements> },

  triggerSubMenuAction: { type: String as PropType<TriggerSubMenuAction>, default: 'hover' },

  getPopupContainer: Function as PropType<(node: HTMLElement) => HTMLElement>,

  overflowedIndicator: PropTypes.any,
  tooltip: someType<false | TooltipProps>([Boolean, Object]),
  popupRender: Function as PropType<(node: any, info: { item: any; keys: Key[] }) => any>,
  classNames: someType<MenuClassNamesType>([Object, Function]),
  styles: someType<MenuStylesType>([Object, Function]),
  _internalDisableMenuItemTitleTooltip: { type: Boolean, default: undefined },
  _internalRenderMenuItem: Function as PropType<
    (originNode: any, menuItemProps: any, stateProps?: any) => any
  >,
  _internalRenderSubMenuItem: Function as PropType<
    (originNode: any, subMenuItemProps: any, stateProps?: any) => any
  >,

  expandIcon: someType<((p?: { isOpen: boolean; [key: string]: any }) => any) | VueNode>([
    Function,
    Object,
    String,
    Number,
    Boolean,
  ]),
  onOpenChange: Function as PropType<(keys: Key[]) => void>,
  onSelect: Function as PropType<SelectEventHandler>,
  onDeselect: Function as PropType<SelectEventHandler>,
  onClick: [Function, Array] as PropType<MenuClickEventHandler>,
  onFocus: Function as PropType<FocusEventHandler>,
  onBlur: Function as PropType<FocusEventHandler>,
  onMousedown: Function as PropType<MouseEventHandler>,
  'onUpdate:openKeys': Function as PropType<(keys: Key[]) => void>,
  'onUpdate:selectedKeys': Function as PropType<(keys: Key[]) => void>,
  'onUpdate:activeKey': Function as PropType<(key: Key) => void>,
});

export type MenuProps = Partial<ExtractPropTypes<ReturnType<typeof menuProps>>>;

const EMPTY_LIST: string[] = [];
export default defineComponent({
  compatConfig: { MODE: 3 },
  name: 'AMenu',
  inheritAttrs: false,
  props: menuProps(),
  slots: Object as CustomSlotsType<{
    expandIcon?: { isOpen: boolean; [key: string]: any };
    overflowedIndicator?: any;
    default: any;
  }>,
  setup(props, { slots, emit, attrs }) {
    const { direction, getPrefixCls } = useConfigInject('menu', props);
    const {
      componentConfig: menuConfig,
      className: contextClassName,
      style: contextStyle,
      classNames: contextClassNames,
      styles: contextStyles,
    } = useComponentConfig('menu');
    const override = useInjectOverride();
    const prefixCls = computed(() => {
      return getPrefixCls('menu', props.prefixCls || override?.prefixCls?.value);
    });
    const [wrapSSR, hashId] = useStyle(
      prefixCls,
      computed(() => {
        return !override;
      }),
    );
    const store = shallowRef(new Map<string, StoreMenuInfo>());
    const siderCollapsed = inject(SiderCollapsedKey, ref(undefined));
    const inlineCollapsed = computed(() => {
      if (siderCollapsed.value !== undefined) {
        return siderCollapsed.value;
      }
      return props.inlineCollapsed;
    });
    const { itemsNodes } = useItems(props);
    const isMounted = shallowRef(false);
    onMounted(() => {
      isMounted.value = true;
    });
    watchEffect(() => {
      devWarning(
        !(props.inlineCollapsed === true && props.mode !== 'inline'),
        'Menu',
        '`inlineCollapsed` should only be used when `mode` is inline.',
      );

      devWarning(
        !(siderCollapsed.value !== undefined && props.inlineCollapsed === true),
        'Menu',
        '`inlineCollapsed` not control Menu under Sider. Should set `collapsed` on Sider instead.',
      );
      // devWarning(
      //   !!props.items && !slots.default,
      //   'Menu',
      //   '`children` will be removed in next major version. Please use `items` instead.',
      // );
    });

    const activeKeys = ref([]);
    const mergedSelectedKeys = ref<Key[]>(
      props.selectedKeys?.slice() ?? props.defaultSelectedKeys?.slice() ?? [],
    );
    const keyMapStore = ref<Record<Key, StoreMenuInfo>>({});
    watch(
      store,
      () => {
        const newKeyMapStore = {};
        for (const menuInfo of store.value.values()) {
          newKeyMapStore[menuInfo.key] = menuInfo;
        }
        keyMapStore.value = newKeyMapStore;
      },
      { flush: 'post' },
    );
    watchEffect(() => {
      if (props.activeKey !== undefined) {
        let keys = [];
        const menuInfo = props.activeKey ? keyMapStore.value[props.activeKey] : undefined;
        if (menuInfo && props.activeKey !== undefined) {
          keys = uniq([].concat(unref(menuInfo.parentKeys), props.activeKey));
        } else {
          keys = [];
        }
        if (!shallowEqual(activeKeys.value, keys)) {
          activeKeys.value = keys;
        }
      }
    });

    watch(
      () => props.selectedKeys,
      selectedKeys => {
        if (selectedKeys) {
          mergedSelectedKeys.value = selectedKeys.slice();
        }
      },
      { immediate: true, deep: true },
    );

    const selectedSubMenuKeys = ref([]);
    watch(
      [keyMapStore, mergedSelectedKeys],
      () => {
        let subMenuParentKeys = [];
        mergedSelectedKeys.value.forEach(key => {
          const menuInfo = keyMapStore.value[key];
          if (menuInfo) {
            subMenuParentKeys = subMenuParentKeys.concat(unref(menuInfo.parentKeys));
          }
        });

        subMenuParentKeys = uniq(subMenuParentKeys);
        if (!shallowEqual(selectedSubMenuKeys.value, subMenuParentKeys)) {
          selectedSubMenuKeys.value = subMenuParentKeys;
        }
      },
      { immediate: true },
    );

    // >>>>> Trigger select
    const triggerSelection = (info: MenuInfo) => {
      if (props.selectable) {
        // Insert or Remove
        const { key: targetKey } = info;
        const exist = mergedSelectedKeys.value.includes(targetKey);
        let newSelectedKeys: Key[];

        if (props.multiple) {
          if (exist) {
            newSelectedKeys = mergedSelectedKeys.value.filter(key => key !== targetKey);
          } else {
            newSelectedKeys = [...mergedSelectedKeys.value, targetKey];
          }
        } else {
          newSelectedKeys = [targetKey];
        }

        // Trigger event
        const selectInfo: SelectInfo = {
          ...info,
          selectedKeys: newSelectedKeys,
        };
        if (!shallowEqual(newSelectedKeys, mergedSelectedKeys.value)) {
          if (props.selectedKeys === undefined) {
            mergedSelectedKeys.value = newSelectedKeys;
          }
          emit('update:selectedKeys', newSelectedKeys);
          if (exist && props.multiple) {
            emit('deselect', selectInfo);
          } else {
            emit('select', selectInfo);
          }
        }
      }
      // Whatever selectable, always close it
      if (mergedMode.value !== 'inline' && !props.multiple && mergedOpenKeys.value.length) {
        triggerOpenKeys(EMPTY_LIST);
      }
    };

    const mergedOpenKeys = ref<Key[]>(
      props.openKeys?.slice() ?? props.defaultOpenKeys?.slice() ?? [],
    );

    watch(
      () => props.openKeys,
      (openKeys = mergedOpenKeys.value) => {
        if (!shallowEqual(mergedOpenKeys.value, openKeys)) {
          mergedOpenKeys.value = openKeys.slice();
        }
      },
      { immediate: true, deep: true },
    );

    let timeout: any;
    const changeActiveKeys = (keys: Key[]) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        if (props.activeKey === undefined) {
          activeKeys.value = keys;
        }
        emit('update:activeKey', keys[keys.length - 1]);
      });
    };

    const disabled = computed(() => !!props.disabled);
    const isRtl = computed(() => direction.value === 'rtl');
    const mergedMode = ref<MenuMode>('vertical');
    const mergedInlineCollapsed = shallowRef(false);

    watchEffect(() => {
      if ((props.mode === 'inline' || props.mode === 'vertical') && inlineCollapsed.value) {
        mergedMode.value = 'vertical';
        mergedInlineCollapsed.value = inlineCollapsed.value;
      } else {
        mergedMode.value = props.mode;
        mergedInlineCollapsed.value = false;
      }
      if (override?.mode?.value) {
        mergedMode.value = override.mode.value;
      }
    });

    const isInlineMode = computed(() => mergedMode.value === 'inline');

    const triggerOpenKeys = (keys: Key[]) => {
      mergedOpenKeys.value = keys;
      emit('update:openKeys', keys);
      emit('openChange', keys);
    };

    // >>>>> Cache & Reset open keys when inlineCollapsed changed
    const inlineCacheOpenKeys = ref(mergedOpenKeys.value);

    const mountRef = shallowRef(false);

    // Cache
    watch(
      mergedOpenKeys,
      () => {
        if (isInlineMode.value) {
          inlineCacheOpenKeys.value = mergedOpenKeys.value;
        }
      },
      { immediate: true },
    );

    // Restore
    watch(
      isInlineMode,
      () => {
        if (!mountRef.value) {
          mountRef.value = true;
          return;
        }

        if (isInlineMode.value) {
          mergedOpenKeys.value = inlineCacheOpenKeys.value;
        } else {
          // Trigger open event in case its in control
          triggerOpenKeys(EMPTY_LIST);
        }
      },
      { immediate: true },
    );

    const className = computed(() => {
      return {
        [`${prefixCls.value}`]: true,
        [`${prefixCls.value}-root`]: true,
        [`${prefixCls.value}-${mergedMode.value}`]: true,
        [`${prefixCls.value}-inline-collapsed`]: mergedInlineCollapsed.value,
        [`${prefixCls.value}-rtl`]: isRtl.value,
        [`${prefixCls.value}-${props.theme}`]: true,
      };
    });
    const rootPrefixCls = computed(() => getPrefixCls());
    const defaultMotions = computed(() => ({
      horizontal: { name: `${rootPrefixCls.value}-slide-up` },
      inline: collapseMotion(`${rootPrefixCls.value}-motion-collapse`),
      other: { name: `${rootPrefixCls.value}-zoom-big` },
    }));

    useProvideFirstLevel(true);

    const getChildrenKeys = (eventKeys: string[] = []): Key[] => {
      const keys = [];
      const storeValue = store.value;
      eventKeys.forEach(eventKey => {
        const { key, childrenEventKeys } = storeValue.get(eventKey);
        keys.push(key, ...getChildrenKeys(unref(childrenEventKeys)));
      });
      return keys;
    };

    // ========================= Open =========================
    /**
     * Click for item. SubMenu do not have selection status
     */
    const onInternalClick = (info: MenuInfo) => {
      emit('click', info);
      triggerSelection(info);
      override?.onClick?.();
    };

    const onInternalOpenChange = (key: Key, open: boolean) => {
      const childrenEventKeys = keyMapStore.value[key]?.childrenEventKeys || [];
      let newOpenKeys = mergedOpenKeys.value.filter(k => k !== key);

      if (open) {
        newOpenKeys.push(key);
      } else if (mergedMode.value !== 'inline') {
        // We need find all related popup to close
        const subPathKeys = getChildrenKeys(unref(childrenEventKeys));
        newOpenKeys = uniq(newOpenKeys.filter(k => !subPathKeys.includes(k)));
      }

      if (!shallowEqual(mergedOpenKeys, newOpenKeys)) {
        triggerOpenKeys(newOpenKeys);
      }
    };

    const registerMenuInfo = (key: string, info: StoreMenuInfo) => {
      store.value.set(key, info);
      store.value = new Map(store.value);
    };
    const unRegisterMenuInfo = (key: string) => {
      store.value.delete(key);
      store.value = new Map(store.value);
    };

    const hasValidIcon = (icon: any): boolean =>
      icon !== undefined && icon !== null && icon !== false && icon !== '';

    const resolveExpandIconSource = () => {
      if (hasValidIcon(props.expandIcon)) return props.expandIcon;
      if (slots.expandIcon) return slots.expandIcon;
      if (hasValidIcon(override?.expandIcon?.value)) return override?.expandIcon?.value;
      if (hasValidIcon(menuConfig.value.expandIcon)) return menuConfig.value.expandIcon;
      return undefined;
    };

    const lastVisibleIndex = ref(0);
    const expandIcon = computed<((p?: { isOpen: boolean; [key: string]: any }) => any) | null>(() =>
      resolveExpandIconSource() !== undefined
        ? opt => {
            const rawIcon = resolveExpandIconSource();
            const icon = typeof rawIcon === 'function' ? rawIcon(opt) : rawIcon;
            if (!hasValidIcon(icon)) {
              return null;
            }
            if (isVNode(icon) || Array.isArray(icon)) {
              return cloneElement(
                icon as unknown as VNode,
                {
                  class: `${prefixCls.value}-submenu-expand-icon`,
                },
                false,
              );
            }
            return icon;
          }
        : null,
    );
    const mergedProps = computed<MenuProps>(() => ({
      ...props,
      mode: mergedMode.value,
      inlineCollapsed: mergedInlineCollapsed.value,
      selectable: props.selectable,
      theme: props.theme,
    }));

    const mergedClassNames = computed<ResolvedMenuClassNames>(() => {
      const info = { props: mergedProps.value };
      return mergeClassNames<ResolvedMenuClassNames>(
        normalizeMenuClassNames(
          resolveSemantic(contextClassNames.value as MenuClassNamesType, info),
        ),
        normalizeMenuClassNames(resolveSemantic(props.classNames, info)),
      );
    });

    const mergedStyles = computed<ResolvedMenuStyles>(() => {
      const info = { props: mergedProps.value };
      return mergeStyles<ResolvedMenuStyles>(
        normalizeMenuStyles(resolveSemantic(contextStyles.value as MenuStylesType, info)),
        contextStyle.value ? { root: contextStyle.value } : undefined,
        normalizeMenuStyles(resolveSemantic(props.styles, info)),
        attrs.style ? { root: attrs.style as CSSProperties } : undefined,
      );
    });

    useProvideMenu({
      prefixCls,
      activeKeys,
      openKeys: mergedOpenKeys,
      selectedKeys: mergedSelectedKeys,
      changeActiveKeys,
      disabled,
      rtl: isRtl,
      mode: mergedMode,
      inlineIndent: computed(() => props.inlineIndent),
      subMenuCloseDelay: computed(() => props.subMenuCloseDelay),
      subMenuOpenDelay: computed(() => props.subMenuOpenDelay),
      builtinPlacements: computed(() => props.builtinPlacements),
      triggerSubMenuAction: computed(() => props.triggerSubMenuAction),
      getPopupContainer: computed(() => props.getPopupContainer),
      inlineCollapsed: mergedInlineCollapsed,
      theme: computed(() => props.theme),
      siderCollapsed,
      defaultMotions: computed(() => (isMounted.value ? defaultMotions.value : null)),
      motion: computed(() => (isMounted.value ? props.motion : null)),
      overflowDisabled: shallowRef(undefined),
      onOpenChange: onInternalOpenChange,
      onItemClick: onInternalClick,
      registerMenuInfo,
      unRegisterMenuInfo,
      selectedSubMenuKeys,
      expandIcon,
      forceSubMenuRender: computed(() => props.forceSubMenuRender),
      rootClassName: computed(() => classNames(hashId.value, props.rootClassName)),
      classNames: mergedClassNames,
      styles: mergedStyles,
      tooltip: computed(() => props.tooltip),
      disableMenuItemTitleTooltip: computed(() => props._internalDisableMenuItemTitleTooltip),
      popupRender: computed(() => props.popupRender),
      _internalRenderMenuItem: computed(() => props._internalRenderMenuItem),
      _internalRenderSubMenuItem: computed(() => props._internalRenderSubMenuItem),
    });

    const getChildrenList = () => itemsNodes.value || flattenChildren(slots.default?.());
    return () => {
      const childList = getChildrenList();
      const allVisible =
        lastVisibleIndex.value >= childList.length - 1 ||
        mergedMode.value !== 'horizontal' ||
        props.disabledOverflow;
      // >>>>> Children
      const getWrapperList = childList => {
        return mergedMode.value !== 'horizontal' || props.disabledOverflow
          ? childList
          : // Need wrap for overflow dropdown that do not response for open
            childList.map((child, index) => (
              // Always wrap provider to avoid sub node re-mount
              <MenuContextProvider
                key={child.key}
                overflowDisabled={index > lastVisibleIndex.value}
                v-slots={{ default: () => child }}
              ></MenuContextProvider>
            ));
      };
      const overflowedIndicator = props.overflowedIndicator ?? slots.overflowedIndicator?.() ?? (
        <EllipsisOutlined />
      );
      const { class: attrClass, style: _attrStyle, ...restAttrs } = attrs;
      const rootStyle =
        mergedStyles.value.root && Object.keys(mergedStyles.value.root).length > 0
          ? mergedStyles.value.root
          : undefined;

      return wrapSSR(
        <Overflow
          {...restAttrs}
          onMousedown={props.onMousedown}
          prefixCls={`${prefixCls.value}-overflow`}
          component="ul"
          itemComponent={MenuItem}
          class={[
            className.value,
            contextClassName.value,
            mergedClassNames.value.root,
            props.rootClassName,
            attrClass,
            hashId.value,
          ]}
          style={rootStyle}
          role="menu"
          id={props.id}
          data={getWrapperList(childList)}
          renderRawItem={node => node}
          renderRawRest={omitItems => {
            // We use origin list since wrapped list use context to prevent open
            const len = omitItems.length;

            const originOmitItems = len ? childList.slice(-len) : null;

            return (
              <>
                <SubMenu
                  eventKey={OVERFLOW_KEY}
                  key={OVERFLOW_KEY}
                  title={overflowedIndicator}
                  disabled={allVisible}
                  internalPopupClose={len === 0}
                  v-slots={{ default: () => originOmitItems }}
                ></SubMenu>
                <PathContext>
                  <SubMenu
                    eventKey={OVERFLOW_KEY}
                    key={OVERFLOW_KEY}
                    title={overflowedIndicator}
                    disabled={allVisible}
                    internalPopupClose={len === 0}
                    v-slots={{ default: () => originOmitItems }}
                  ></SubMenu>
                </PathContext>
              </>
            );
          }}
          maxCount={
            mergedMode.value !== 'horizontal' || props.disabledOverflow
              ? Overflow.INVALIDATE
              : Overflow.RESPONSIVE
          }
          ssr="full"
          data-menu-list
          onVisibleChange={newLastIndex => {
            lastVisibleIndex.value = newLastIndex;
          }}
        >
          <Teleport to="body">
            <div style={{ display: 'none' }} aria-hidden>
              <PathContext>{getWrapperList(getChildrenList())}</PathContext>
            </div>
          </Teleport>
        </Overflow>,
      );
    };
  },
});
