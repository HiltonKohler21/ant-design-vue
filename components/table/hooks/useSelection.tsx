import DownOutlined from '@ant-design/icons-vue/DownOutlined';
import type { DataNode } from '../../tree';
import { INTERNAL_COL_DEFINE } from '../../vc-table';
import type { FixedType } from '../../vc-table/interface';
import type { GetCheckDisabled } from '../../vc-tree/interface';
import { arrAdd, arrDel } from '../../vc-tree/util';
import { conductCheck } from '../../vc-tree/utils/conductUtil';
import { convertDataToEntities } from '../../vc-tree/utils/treeUtil';
import devWarning from '../../vc-util/devWarning';
import useMergedState from '../../_util/hooks/useMergedState';
import useState from '../../_util/hooks/useState';
import type { Ref } from 'vue';
import { watchEffect, computed, shallowRef } from 'vue';
import type { CheckboxProps } from '../../checkbox';
import Checkbox from '../../checkbox';
import Dropdown from '../../dropdown';
import Menu from '../../menu';
import Radio from '../../radio';
import type {
  TableRowSelection,
  Key,
  ColumnsType,
  ColumnType,
  GetRowKey,
  TableLocale,
  SelectionItem,
  TransformColumns,
  ExpandType,
  GetPopupContainer,
} from '../interface';
import useMaxLevel from '../../vc-tree/useMaxLevel';
import classNames from '../../_util/classNames';

// TODO: warning if use ajax!!!

export const SELECTION_COLUMN = {} as const;
export const SELECTION_ALL = 'SELECT_ALL' as const;
export const SELECTION_INVERT = 'SELECT_INVERT' as const;
export const SELECTION_NONE = 'SELECT_NONE' as const;
const EMPTY_LIST: Key[] = [];
const EMPTY_DATA: any[] = [];
const EMPTY_CHECKBOX_PROPS_MAP = new Map<Key, Partial<CheckboxProps>>();

function hasKeyEntity(entities: Record<Key, any> | null | undefined, key: Key): boolean {
  return Boolean(entities && Object.prototype.hasOwnProperty.call(entities, key));
}
interface UseSelectionConfig<RecordType> {
  prefixCls: Ref<string>;
  pageData: Ref<RecordType[]>;
  data: Ref<RecordType[]>;
  getRowKey: Ref<GetRowKey<RecordType>>;
  getRecordByKey: (key: Key) => RecordType;
  expandType: Ref<ExpandType>;
  childrenColumnName: Ref<string>;
  locale: Ref<TableLocale>;
  getPopupContainer?: Ref<GetPopupContainer>;
}

export type INTERNAL_SELECTION_ITEM =
  | SelectionItem
  | typeof SELECTION_ALL
  | typeof SELECTION_INVERT
  | typeof SELECTION_NONE;

function flattenData<RecordType>(
  childrenColumnName: string,
  data: RecordType[],
  list: RecordType[] = [],
): RecordType[] {
  (data || []).forEach(record => {
    list.push(record);

    if (record && typeof record === 'object' && childrenColumnName in record) {
      flattenData<RecordType>(childrenColumnName, (record as any)[childrenColumnName], list);
    }
  });

  return list;
}

export default function useSelection<RecordType>(
  rowSelectionRef: Ref<TableRowSelection<RecordType> | undefined>,
  configRef: UseSelectionConfig<RecordType>,
): [TransformColumns<RecordType>, Ref<Set<Key>>] {
  const mergedRowSelection = computed(() => {
    const temp = rowSelectionRef.value || {};
    const { checkStrictly = true } = temp;
    return { ...temp, checkStrictly };
  });

  // ========================= Keys =========================
  const [mergedSelectedKeys, setMergedSelectedKeys] = useMergedState(
    mergedRowSelection.value.selectedRowKeys ||
      mergedRowSelection.value.defaultSelectedRowKeys ||
      EMPTY_LIST,
    {
      value: computed(() => mergedRowSelection.value.selectedRowKeys),
    },
  );

  // ======================== Caches ========================
  const preserveRecordsRef = shallowRef(new Map<Key, RecordType>());

  const updatePreserveRecordsCache = (keys: Key[]) => {
    if (mergedRowSelection.value.preserveSelectedRowKeys) {
      const newCache = new Map<Key, RecordType>();
      // Keep key if mark as preserveSelectedRowKeys
      (keys || []).forEach(key => {
        let record = configRef.getRecordByKey(key);

        if (!record && preserveRecordsRef.value.has(key)) {
          record = preserveRecordsRef.value.get(key)!;
        }

        if (record !== undefined) {
          newCache.set(key, record);
        }
      });
      // Refresh to new cache
      preserveRecordsRef.value = newCache;
    }
  };

  watchEffect(() => {
    updatePreserveRecordsCache(mergedSelectedKeys.value);
  });

  const keyEntities = computed(() =>
    mergedRowSelection.value.checkStrictly
      ? null
      : convertDataToEntities(configRef.data.value as unknown as DataNode[], {
          externalGetKey: configRef.getRowKey.value as any,
          childrenPropName: configRef.childrenColumnName.value,
        }).keyEntities,
  );

  // Get flatten data
  const flattedData = computed(() =>
    rowSelectionRef.value
      ? flattenData(configRef.childrenColumnName.value, configRef.pageData.value)
      : (EMPTY_DATA as RecordType[]),
  );

  // Get all checkbox props
  const checkboxPropsMap = computed(() => {
    if (!rowSelectionRef.value) {
      return EMPTY_CHECKBOX_PROPS_MAP;
    }
    const map = new Map<Key, Partial<CheckboxProps>>();
    const getRowKey = configRef.getRowKey.value;
    const getCheckboxProps = mergedRowSelection.value.getCheckboxProps;
    flattedData.value.forEach((record, index) => {
      const key = getRowKey(record, index);
      const checkboxProps = (getCheckboxProps ? getCheckboxProps(record) : null) || {};
      map.set(key, checkboxProps);

      if (
        process.env.NODE_ENV !== 'production' &&
        ('checked' in checkboxProps || 'defaultChecked' in checkboxProps)
      ) {
        devWarning(
          false,
          'Table',
          'Do not set `checked` or `defaultChecked` in `getCheckboxProps`. Please use `selectedRowKeys` instead.',
        );
      }
    });
    return map;
  });
  const { maxLevel, levelEntities } = useMaxLevel(keyEntities);
  const isCheckboxDisabled: GetCheckDisabled<RecordType> = (r: RecordType) =>
    !!checkboxPropsMap.value.get(configRef.getRowKey.value(r))?.disabled;

  const selectKeysState = computed(() => {
    if (mergedRowSelection.value.checkStrictly) {
      return [mergedSelectedKeys.value || [], []];
    }
    const rawKeys = mergedSelectedKeys.value || [];
    const entities = keyEntities.value;
    if (mergedRowSelection.value.preserveSelectedRowKeys) {
      const preservedKeys: Key[] = [];
      const existKeys: Key[] = [];
      rawKeys.forEach(key => {
        if (hasKeyEntity(entities, key)) {
          existKeys.push(key);
        } else {
          preservedKeys.push(key);
        }
      });
      const { checkedKeys, halfCheckedKeys } = conductCheck(
        existKeys,
        true,
        entities,
        maxLevel.value,
        levelEntities.value,
        isCheckboxDisabled as any,
      );
      if (preservedKeys.length) {
        const mergedSet = new Set(preservedKeys);
        (checkedKeys || []).forEach(key => mergedSet.add(key));
        return [Array.from(mergedSet), halfCheckedKeys];
      }
      return [checkedKeys || [], halfCheckedKeys];
    }
    const { checkedKeys, halfCheckedKeys } = conductCheck(
      rawKeys,
      true,
      entities,
      maxLevel.value,
      levelEntities.value,
      isCheckboxDisabled as any,
    );
    return [checkedKeys || [], halfCheckedKeys];
  });

  const derivedSelectedKeys = computed(() => selectKeysState.value[0]);
  const derivedHalfSelectedKeys = computed(() => selectKeysState.value[1]);

  const derivedSelectedKeySet = computed<Set<Key>>(() => {
    const keys =
      mergedRowSelection.value.type === 'radio'
        ? derivedSelectedKeys.value.slice(0, 1)
        : derivedSelectedKeys.value;
    return new Set(keys);
  });
  const derivedHalfSelectedKeySet = computed(() =>
    mergedRowSelection.value.type === 'radio' ? new Set() : new Set(derivedHalfSelectedKeys.value),
  );

  // Save last selected key to enable range selection
  const [lastSelectedKey, setLastSelectedKey] = useState<Key | null>(null);

  // // Reset if rowSelection reset
  // we use computed to reset, donot need setMergedSelectedKeys again like react
  // https://github.com/vueComponent/ant-design-vue/issues/4885
  // watchEffect(() => {
  //   if (!rowSelectionRef.value) {
  //     setMergedSelectedKeys([]);
  //   }
  // });

  const setSelectedKeys = (keys: Key[]) => {
    let availableKeys: Key[];
    let records: RecordType[];
    updatePreserveRecordsCache(keys);
    const { preserveSelectedRowKeys, onChange: onSelectionChange } = mergedRowSelection.value;
    const { getRecordByKey } = configRef;
    if (preserveSelectedRowKeys) {
      availableKeys = keys;
      records = keys
        .map(key => preserveRecordsRef.value.get(key))
        .filter((record): record is RecordType => record !== undefined);
    } else {
      // Filter key which not exist in the `dataSource`
      availableKeys = [];
      records = [];

      keys.forEach(key => {
        const record = getRecordByKey(key);
        if (record !== undefined) {
          availableKeys.push(key);
          records.push(record);
        }
      });
    }

    setMergedSelectedKeys(availableKeys);

    onSelectionChange?.(availableKeys, records);
  };

  // ====================== Selections ======================
  // Trigger single `onSelect` event
  const triggerSingleSelection = (key: Key, selected: boolean, keys: Key[], event: Event) => {
    const { onSelect } = mergedRowSelection.value;
    const { getRecordByKey } = configRef || {};
    if (onSelect) {
      const rows = keys.map(k => getRecordByKey(k));
      onSelect(getRecordByKey(key), selected, rows, event);
    }

    setSelectedKeys(keys);
  };

  const mergedSelections = computed(() => {
    const { onSelectInvert, onSelectNone, selections, hideSelectAll } = mergedRowSelection.value;

    const { data, pageData, getRowKey, locale: tableLocale } = configRef;

    if (!selections || hideSelectAll) {
      return null;
    }

    const selectionList: INTERNAL_SELECTION_ITEM[] =
      selections === true ? [SELECTION_ALL, SELECTION_INVERT, SELECTION_NONE] : selections;

    return selectionList.map((selection: INTERNAL_SELECTION_ITEM) => {
      if (selection === SELECTION_ALL) {
        return {
          key: 'all',
          text: tableLocale.value.selectionAll,
          onSelect() {
            setSelectedKeys(
              data.value
                .map((record, index) => getRowKey.value(record, index))
                .filter(key => {
                  const checkProps = checkboxPropsMap.value.get(key);
                  return !checkProps?.disabled || derivedSelectedKeySet.value.has(key);
                }),
            );
          },
        };
      }
      if (selection === SELECTION_INVERT) {
        return {
          key: 'invert',
          text: tableLocale.value.selectInvert,
          onSelect() {
            const keySet = new Set(derivedSelectedKeySet.value);
            pageData.value.forEach((record, index) => {
              const key = getRowKey.value(record, index);
              const checkProps = checkboxPropsMap.value.get(key);
              if (!checkProps?.disabled) {
                if (keySet.has(key)) {
                  keySet.delete(key);
                } else {
                  keySet.add(key);
                }
              }
            });

            const keys = Array.from(keySet);
            if (onSelectInvert) {
              devWarning(
                false,
                'Table',
                '`onSelectInvert` will be removed in future. Please use `onChange` instead.',
              );
              onSelectInvert(keys);
            }

            setSelectedKeys(keys);
          },
        };
      }
      if (selection === SELECTION_NONE) {
        return {
          key: 'none',
          text: tableLocale.value.selectNone,
          onSelect() {
            onSelectNone?.();
            setSelectedKeys(
              Array.from(derivedSelectedKeySet.value).filter(key => {
                const checkProps = checkboxPropsMap.value.get(key);
                return checkProps?.disabled;
              }),
            );
          },
        };
      }
      return selection as SelectionItem;
    });
  });
  const flattedDataLength = computed(() => flattedData.value.length);

  // Stable body selection cell renderer so column resize does not invalidate selection cells
  const renderSelectionCell: ColumnType<RecordType>['customRender'] = ({ record, index }) => {
    const {
      type: selectionType,
      renderCell: customizeRenderCell,
      checkStrictly,
      onSelectMultiple,
    } = mergedRowSelection.value;
    const { getRecordByKey, getRowKey, expandType } = configRef;
    const key = getRowKey.value(record, index);
    const checked = derivedSelectedKeySet.value.has(key);

    let node: any;
    if (selectionType === 'radio') {
      node = (
        <Radio
          {...checkboxPropsMap.value.get(key)}
          checked={checked}
          onClick={e => e.stopPropagation()}
          onChange={event => {
            if (!derivedSelectedKeySet.value.has(key)) {
              triggerSingleSelection(key, true, [key], event.nativeEvent);
            }
          }}
        />
      );
    } else {
      const indeterminate = derivedHalfSelectedKeySet.value.has(key);
      const checkboxProps = checkboxPropsMap.value.get(key);
      let mergedIndeterminate: boolean;
      if (expandType.value === 'nest') {
        mergedIndeterminate = indeterminate;
        devWarning(
          typeof checkboxProps?.indeterminate !== 'boolean',
          'Table',
          'set `indeterminate` using `rowSelection.getCheckboxProps` is not allowed with tree structured dataSource.',
        );
      } else {
        mergedIndeterminate = checkboxProps?.indeterminate ?? indeterminate;
      }
      node = (
        <Checkbox
          {...checkboxProps}
          indeterminate={mergedIndeterminate}
          checked={checked}
          skipGroup
          onClick={e => e.stopPropagation()}
          onChange={({ nativeEvent }) => {
            const { shiftKey } = nativeEvent;
            const currentChecked = derivedSelectedKeySet.value.has(key);
            const recordKeys = flattedData.value
              .map(getRowKey.value)
              .filter(k => !checkboxPropsMap.value.get(k)?.disabled);

            let startIndex = -1;
            let endIndex = -1;

            // Get range of this
            if (shiftKey && checkStrictly) {
              const pointKeys = new Set([lastSelectedKey.value, key]);

              recordKeys.some((recordKey, recordIndex) => {
                if (pointKeys.has(recordKey)) {
                  if (startIndex === -1) {
                    startIndex = recordIndex;
                  } else {
                    endIndex = recordIndex;
                    return true;
                  }
                }

                return false;
              });
            }

            if (endIndex !== -1 && startIndex !== endIndex && checkStrictly) {
              // Batch update selections
              const rangeKeys = recordKeys.slice(startIndex, endIndex + 1);
              const changedKeys: Key[] = [];
              const nextKeySet = new Set(derivedSelectedKeySet.value);
              const isAllRangeSelected = rangeKeys.every(recordKey => nextKeySet.has(recordKey));
              const nextSelected = !isAllRangeSelected;

              if (!nextSelected) {
                rangeKeys.forEach(recordKey => {
                  if (nextKeySet.has(recordKey)) {
                    changedKeys.push(recordKey);
                    nextKeySet.delete(recordKey);
                  }
                });
              } else {
                rangeKeys.forEach(recordKey => {
                  if (!nextKeySet.has(recordKey)) {
                    changedKeys.push(recordKey);
                    nextKeySet.add(recordKey);
                  }
                });
              }

              const keys = Array.from(nextKeySet);
              onSelectMultiple?.(
                nextSelected,
                keys.map(recordKey => getRecordByKey(recordKey)),
                changedKeys.map(recordKey => getRecordByKey(recordKey)),
              );

              setSelectedKeys(keys);
            } else {
              // Single record selected
              const originCheckedKeys = derivedSelectedKeys.value;
              if (checkStrictly) {
                const checkedKeys = currentChecked
                  ? arrDel(originCheckedKeys, key)
                  : arrAdd(originCheckedKeys, key);
                triggerSingleSelection(key, !currentChecked, checkedKeys, nativeEvent);
              } else {
                const entities = keyEntities.value;
                const preserveKeys = mergedRowSelection.value.preserveSelectedRowKeys;
                const preservedKeys: Key[] = [];
                const existOriginKeys: Key[] = [];
                if (preserveKeys) {
                  originCheckedKeys.forEach(k => {
                    if (hasKeyEntity(entities, k)) {
                      existOriginKeys.push(k);
                    } else {
                      preservedKeys.push(k);
                    }
                  });
                }
                // Always fill first
                const result = conductCheck(
                  [...(preserveKeys ? existOriginKeys : originCheckedKeys), key],
                  true,
                  entities,
                  maxLevel.value,
                  levelEntities.value,
                  isCheckboxDisabled as any,
                );
                const { checkedKeys, halfCheckedKeys } = result;
                let nextCheckedKeys = checkedKeys;

                // If remove, we do it again to correction
                if (currentChecked) {
                  const tempKeySet = new Set(checkedKeys);
                  tempKeySet.delete(key);
                  nextCheckedKeys = conductCheck(
                    Array.from(tempKeySet),
                    { checked: false, halfCheckedKeys },
                    entities,
                    maxLevel.value,
                    levelEntities.value,
                    isCheckboxDisabled as any,
                  ).checkedKeys;
                }

                if (preservedKeys.length) {
                  const nextKeySet = new Set(preservedKeys);
                  nextCheckedKeys.forEach(k => nextKeySet.add(k));
                  nextCheckedKeys = Array.from(nextKeySet);
                }

                triggerSingleSelection(key, !currentChecked, nextCheckedKeys, nativeEvent);
              }
            }

            setLastSelectedKey(key);
          }}
        />
      );
    }

    if (customizeRenderCell) {
      return customizeRenderCell(checked, record, index, node);
    }

    return node;
  };

  // ======================= Columns ========================
  const transformColumns = (columns: ColumnsType<RecordType>): ColumnsType<RecordType> => {
    const {
      onSelectAll,
      columnWidth: selectionColWidth,
      type: selectionType,
      fixed,
      hideSelectAll,
    } = mergedRowSelection.value;

    const { prefixCls, getRecordByKey, getRowKey, getPopupContainer } = configRef;
    if (!rowSelectionRef.value) {
      if (process.env.NODE_ENV !== 'production') {
        devWarning(
          !columns.includes(SELECTION_COLUMN),
          'Table',
          '`rowSelection` is not config but `SELECTION_COLUMN` exists in the `columns`.',
        );
      }

      return columns.filter(col => col !== SELECTION_COLUMN);
    }

    // Support selection
    let cloneColumns = columns.slice();
    const keySet = new Set(derivedSelectedKeySet.value);

    // Record key only need check with enabled
    const recordKeys = flattedData.value
      .map(getRowKey.value)
      .filter(key => !checkboxPropsMap.value.get(key)?.disabled);
    const checkedCurrentAll = recordKeys.every(key => keySet.has(key));
    const checkedCurrentSome = recordKeys.some(key => keySet.has(key));

    const onSelectAllChange = () => {
      const changeKeys: Key[] = [];

      if (checkedCurrentAll) {
        recordKeys.forEach(key => {
          keySet.delete(key);
          changeKeys.push(key);
        });
      } else {
        recordKeys.forEach(key => {
          if (!keySet.has(key)) {
            keySet.add(key);
            changeKeys.push(key);
          }
        });
      }

      const keys = Array.from(keySet);

      onSelectAll?.(
        !checkedCurrentAll,
        keys.map(k => getRecordByKey(k)),
        changeKeys.map(k => getRecordByKey(k)),
      );

      setSelectedKeys(keys);
    };

    // ===================== Render =====================
    // Title Cell
    let title;
    if (selectionType !== 'radio') {
      let customizeSelections;
      if (mergedSelections.value) {
        const menu = (
          <Menu getPopupContainer={getPopupContainer.value}>
            {mergedSelections.value.map((selection, index) => {
              const { key, text, onSelect: onSelectionClick } = selection;
              return (
                <Menu.Item
                  key={key || index}
                  onClick={() => {
                    onSelectionClick?.(recordKeys);
                  }}
                >
                  {text}
                </Menu.Item>
              );
            })}
          </Menu>
        );
        customizeSelections = (
          <div class={`${prefixCls.value}-selection-extra`}>
            <Dropdown overlay={menu} getPopupContainer={getPopupContainer.value}>
              <span>
                <DownOutlined />
              </span>
            </Dropdown>
          </div>
        );
      }

      let allDisabled = false;
      let allDisabledAndChecked = false;
      let allDisabledSomeChecked = false;
      if (flattedDataLength.value > 0 && recordKeys.length === 0) {
        const allDisabledData = flattedData.value
          .map((record, index) => {
            const key = getRowKey.value(record, index);
            const checkboxProps = checkboxPropsMap.value.get(key) || {};
            return { checked: keySet.has(key), ...checkboxProps };
          })
          .filter(({ disabled }) => disabled);

        allDisabled =
          !!allDisabledData.length && allDisabledData.length === flattedDataLength.value;
        allDisabledAndChecked = allDisabled && allDisabledData.every(({ checked }) => checked);
        allDisabledSomeChecked = allDisabled && allDisabledData.some(({ checked }) => checked);
      }

      const titleCheckboxProps = mergedRowSelection.value.getTitleCheckboxProps?.() || {};
      title = !hideSelectAll && (
        <div class={`${prefixCls.value}-selection`}>
          <Checkbox
            {...titleCheckboxProps}
            checked={
              !allDisabled ? !!flattedDataLength.value && checkedCurrentAll : allDisabledAndChecked
            }
            indeterminate={
              !allDisabled
                ? !checkedCurrentAll && checkedCurrentSome
                : !allDisabledAndChecked && allDisabledSomeChecked
            }
            onChange={onSelectAllChange}
            disabled={titleCheckboxProps.disabled ?? (flattedDataLength.value === 0 || allDisabled)}
            aria-label={
              titleCheckboxProps['aria-label'] ||
              (customizeSelections ? 'Custom selection' : 'Select all')
            }
            skipGroup
          />
          {customizeSelections}
        </div>
      );
    }

    // Insert selection column if not exist
    if (!cloneColumns.includes(SELECTION_COLUMN)) {
      // Always after expand icon
      if (
        cloneColumns.findIndex(
          (col: any) => col[INTERNAL_COL_DEFINE]?.columnType === 'EXPAND_COLUMN',
        ) === 0
      ) {
        const [expandColumn, ...restColumns] = cloneColumns;
        cloneColumns = [expandColumn, SELECTION_COLUMN, ...restColumns];
      } else {
        // Normal insert at first column
        cloneColumns = [SELECTION_COLUMN, ...cloneColumns];
      }
    }

    // Deduplicate selection column
    const selectionColumnIndex = cloneColumns.indexOf(SELECTION_COLUMN);
    if (
      process.env.NODE_ENV !== 'production' &&
      cloneColumns.filter(col => col === SELECTION_COLUMN).length > 1
    ) {
      devWarning(false, 'Table', 'Multiple `SELECTION_COLUMN` exist in `columns`.');
    }
    cloneColumns = cloneColumns.filter(
      (column, index) => column !== SELECTION_COLUMN || index === selectionColumnIndex,
    );

    // Fixed column logic
    const prevCol: ColumnType<RecordType> & Record<string, any> =
      cloneColumns[selectionColumnIndex - 1];
    const nextCol: ColumnType<RecordType> & Record<string, any> =
      cloneColumns[selectionColumnIndex + 1];

    const normalizeFixed = (val: any): FixedType | undefined => {
      if (val === 'start') return 'left';
      if (val === 'end') return 'right';
      return val;
    };

    let mergedFixed: FixedType | undefined = normalizeFixed(fixed);

    if (mergedFixed === undefined) {
      if (nextCol?.fixed !== undefined) {
        mergedFixed = normalizeFixed(nextCol.fixed);
      } else if (prevCol?.fixed !== undefined) {
        mergedFixed = normalizeFixed(prevCol.fixed);
      }
    }

    if (
      mergedFixed &&
      prevCol &&
      prevCol[INTERNAL_COL_DEFINE]?.columnType === 'EXPAND_COLUMN' &&
      prevCol.fixed === undefined
    ) {
      prevCol.fixed = mergedFixed;
    }

    const customColumnTitle = mergedRowSelection.value.columnTitle;
    const resolvedTitle =
      typeof customColumnTitle === 'function'
        ? customColumnTitle(title)
        : customColumnTitle || title;

    // Replace with real selection column
    const selectionColumn = {
      fixed: mergedFixed,
      width: selectionColWidth,
      align: mergedRowSelection.value.align,
      className: `${prefixCls.value}-selection-column`,
      title: resolvedTitle,
      customRender: renderSelectionCell,
      customCell: mergedRowSelection.value.customCell || mergedRowSelection.value.onCell,
      [INTERNAL_COL_DEFINE]: {
        class: classNames(`${prefixCls.value}-selection-col`, {
          [`${prefixCls.value}-selection-col-with-dropdown`]:
            mergedRowSelection.value.selections && selectionType !== 'radio',
        }),
      },
    };

    return cloneColumns.map(col => (col === SELECTION_COLUMN ? selectionColumn : col));
  };

  return [transformColumns, derivedSelectedKeySet];
}
