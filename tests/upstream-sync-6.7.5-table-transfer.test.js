import { mount } from '@vue/test-utils';
import { nextTick, ref, h } from 'vue';
import Table from '../components/table';
import { getColumnKey } from '../components/table/util';
import { flattenKeys, getFilterData } from '../components/table/hooks/useFilter';
import Transfer from '../components/transfer';
import List from '../components/list';
import Checkbox from '../components/checkbox';
import Radio from '../components/radio';
import Tag from '../components/tag';
import Form from '../components/form';
import ConfigProvider from '../components/config-provider';

const collectCss = () =>
  Array.from(document.querySelectorAll('style'))
    .map(s => s.innerHTML)
    .join('\n');

describe('Upstream antd@6.7.3-6.7.5 + master + 6.8.0 sync: Table, Transfer, List, Checkbox, Radio, Tag', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    document.head.innerHTML = '';
    jest.restoreAllMocks();
  });

  // =========================================================================
  // 1. #60045 (rc-table#1511): Table summary renders numeric 0
  // =========================================================================
  describe('Table summary numeric 0 (#60045)', () => {
    const columns = [{ title: 'Name', dataIndex: 'name', key: 'name' }];
    const dataSource = [{ key: '1', name: 'Alice' }];

    it('renders summary when slot returns numeric 0 in standard and fixed-header modes', async () => {
      const wrapper = mount(Table, {
        props: { columns, dataSource, pagination: false },
        slots: { summary: () => 0 },
      });
      await nextTick();
      const tfoot = wrapper.find('tfoot.ant-table-summary');
      expect(tfoot.exists()).toBe(true);
      expect(tfoot.text()).toBe('0');
      wrapper.unmount();

      const fixedWrapper = mount(Table, {
        props: { columns, dataSource, pagination: false, scroll: { y: 200 } },
        slots: { summary: () => 0 },
      });
      await nextTick();
      const fixedTfoot = fixedWrapper.find('tfoot.ant-table-summary');
      expect(fixedTfoot.exists()).toBe(true);
      expect(fixedTfoot.text()).toBe('0');
      fixedWrapper.unmount();
    });

    it('does not render summary when slot returns null, undefined, or boolean', async () => {
      for (const val of [null, undefined, false, true]) {
        const wrapper = mount(Table, {
          props: { columns, dataSource, pagination: false },
          slots: { summary: () => val },
        });
        await nextTick();
        expect(wrapper.find('tfoot.ant-table-summary').exists()).toBe(false);
        wrapper.unmount();
      }
    });
  });

  // =========================================================================
  // 2. #59856: preserveSelectedRowKeys + checkStrictly: false for unloaded rows
  // =========================================================================
  describe('Table preserveSelectedRowKeys with checkStrictly: false (#59856)', () => {
    it('retains unloaded keys across conductCheck and never emits undefined records', async () => {
      const onChange = jest.fn();
      const treeData = [
        {
          key: 'p1',
          name: 'Parent 1',
          children: [
            { key: 'c1', name: 'Child 1' },
            { key: 'c2', name: 'Child 2' },
          ],
        },
        { key: 'p2', name: 'Parent 2' },
      ];

      const wrapper = mount(Table, {
        props: {
          columns: [{ title: 'Name', dataIndex: 'name' }],
          dataSource: treeData,
          pagination: false,
          rowSelection: {
            checkStrictly: false,
            preserveSelectedRowKeys: true,
            defaultSelectedRowKeys: ['unloaded-1', 'c1'],
            onChange,
          },
        },
      });
      await nextTick();

      // Unloaded key is retained in derived selectedKeySet
      expect(wrapper.vm.table.selectedKeySet.has('unloaded-1')).toBe(true);
      expect(wrapper.vm.table.selectedKeySet.has('c1')).toBe(true);

      // Click checkbox for p2 -> should retain unloaded-1 & c1 and add p2 without emitting undefined records
      const checkboxes = wrapper.findAll('tbody input[type="checkbox"]');
      await checkboxes[1].trigger('change');
      await nextTick();

      expect(onChange).toHaveBeenCalledTimes(1);
      const [keys, rows] = onChange.mock.calls[0];
      expect(keys).toContain('unloaded-1');
      expect(keys).toContain('c1');
      expect(keys).toContain('p2');
      expect(rows.every(r => r !== undefined)).toBe(true);
      expect(rows.map(r => r.key)).toEqual(['c1', 'p2']);

      // Uncheck p2 -> unloaded-1 must still be retained
      await checkboxes[1].trigger('change');
      await nextTick();
      const [keys2, rows2] = onChange.mock.calls[1];
      expect(keys2).toContain('unloaded-1');
      expect(keys2).toContain('c1');
      expect(keys2).not.toContain('p2');
      expect(rows2.every(r => r !== undefined)).toBe(true);
      wrapper.unmount();
    });

    it('preserves cached records from unloaded pages when checkStrictly is false', async () => {
      const onChange = jest.fn();
      const page1 = [{ key: '1', name: 'Row 1', children: [{ key: '1-1', name: 'Child 1-1' }] }];
      const page2 = [{ key: '2', name: 'Row 2' }];
      const dataSource = ref(page1);

      const wrapper = mount({
        setup() {
          return () =>
            h(Table, {
              columns: [{ title: 'Name', dataIndex: 'name' }],
              dataSource: dataSource.value,
              pagination: false,
              rowSelection: {
                checkStrictly: false,
                preserveSelectedRowKeys: true,
                onChange,
              },
            });
        },
      });
      await nextTick();

      // Select Row 1 on page 1 (selects 1 and 1-1)
      await wrapper.find('tbody input[type="checkbox"]').trigger('change');
      await nextTick();
      expect(onChange).toHaveBeenLastCalledWith(
        expect.arrayContaining(['1', '1-1']),
        expect.arrayContaining([
          expect.objectContaining({ key: '1' }),
          expect.objectContaining({ key: '1-1' }),
        ]),
      );

      // Replace dataSource with page 2 (async pagination)
      dataSource.value = page2;
      await nextTick();

      // Select Row 2 on page 2
      await wrapper.find('tbody input[type="checkbox"]').trigger('change');
      await nextTick();
      const [keys, rows] = onChange.mock.calls[onChange.mock.calls.length - 1];
      expect(keys).toEqual(expect.arrayContaining(['1', '1-1', '2']));
      expect(rows.every(r => r !== undefined)).toBe(true);
      expect(rows.map(r => r.key)).toEqual(expect.arrayContaining(['1', '1-1', '2']));
      wrapper.unmount();
    });

    it('does not crash when dataSource is empty with checkStrictly: false and preserveSelectedRowKeys: true', async () => {
      const wrapper = mount(Table, {
        props: {
          columns: [{ title: 'Name', dataIndex: 'name' }],
          dataSource: [],
          pagination: false,
          rowSelection: {
            checkStrictly: false,
            preserveSelectedRowKeys: true,
            selectedRowKeys: ['missing-1'],
          },
        },
      });
      await nextTick();
      expect(wrapper.vm.table.selectedKeySet.has('missing-1')).toBe(true);
      wrapper.unmount();
    });
  });

  // =========================================================================
  // 3. #59926: numeric & boolean defaultFilteredValue preserved on sort & menu
  // =========================================================================
  describe('Table numeric and boolean defaultFilteredValue (#59926)', () => {
    it('preserves numeric and boolean defaultFilteredValue when sorting and highlights menu items', async () => {
      const onChange = jest.fn();
      const wrapper = mount(Table, {
        props: {
          pagination: false,
          onChange,
          columns: [
            {
              title: 'Level',
              dataIndex: 'level',
              key: 'level',
              filters: [
                { text: 'Zero', value: 0 },
                { text: 'One', value: 1 },
                { text: 'Two', value: 2 },
              ],
              defaultFilteredValue: [0, 1],
              onFilter: (value, record) => record.level === value,
              sorter: (a, b) => a.level - b.level,
            },
            {
              title: 'Active',
              dataIndex: 'active',
              key: 'active',
              filters: [
                { text: 'Yes', value: true },
                { text: 'No', value: false },
              ],
              defaultFilteredValue: [false],
              onFilter: (value, record) => record.active === value,
              filterDropdownOpen: true,
            },
          ],
          dataSource: [
            { key: '1', level: 1, active: false },
            { key: '2', level: 0, active: false },
            { key: '3', level: 2, active: false },
            { key: '4', level: 1, active: true },
          ],
        },
        attachTo: document.body,
      });
      await nextTick();

      // Initially filtered to level in [0, 1] AND active === false -> rows key 1 & 2
      const initialRows = wrapper.findAll('tbody tr.ant-table-row');
      expect(initialRows).toHaveLength(2);
      expect(initialRows.map(r => r.attributes('data-row-key'))).toEqual(['1', '2']);

      // Filter menu for Active (filterDropdownOpen: true) should have 'No' (value: false) checked
      const checkedMenuCheckboxes = document.body.querySelectorAll(
        '.ant-table-filter-dropdown .ant-checkbox-checked',
      );
      expect(checkedMenuCheckboxes.length).toBe(1);

      // Click Level header to sort ascending -> numeric and boolean filters must be preserved!
      await wrapper.find('thead th.ant-table-column-has-sorters').trigger('click');
      await nextTick();

      expect(onChange).toHaveBeenCalledTimes(1);
      const [, filtersArg] = onChange.mock.calls[0];
      expect(filtersArg.level).toEqual([0, 1]);
      expect(filtersArg.active).toEqual([false]);

      const sortedRows = wrapper.findAll('tbody tr.ant-table-row');
      expect(sortedRows.map(r => r.attributes('data-row-key'))).toEqual(['2', '1']);
      wrapper.unmount();
    });
  });

  // =========================================================================
  // 4. #60191: getColumnKey handles dataIndex === 0
  // =========================================================================
  describe('Table getColumnKey with dataIndex === 0 (#60191)', () => {
    it('recognizes dataIndex === 0 instead of falling back to defaultKey', () => {
      expect(getColumnKey({ dataIndex: 0 }, 'default-key')).toBe(0);
      expect(getColumnKey({ dataIndex: [0, 1] }, 'default-key')).toBe('0.1');
      expect(getColumnKey({ key: 0, dataIndex: 'name' }, 'default-key')).toBe(0);
      expect(getColumnKey({ dataIndex: '' }, 'default-key')).toBe('default-key');
      expect(getColumnKey({}, 'default-key')).toBe('default-key');
    });

    it('sorts tuple row data using dataIndex: 0 placed after another column', async () => {
      const onChange = jest.fn();
      const wrapper = mount(Table, {
        props: {
          pagination: false,
          rowKey: r => r[0],
          onChange,
          columns: [
            { title: 'Score', dataIndex: 1 },
            {
              title: 'Name',
              dataIndex: 0,
              sorter: (a, b) => a[0].localeCompare(b[0]),
            },
          ],
          dataSource: [
            ['Charlie', 10],
            ['Alice', 30],
            ['Bob', 20],
          ],
        },
      });
      await nextTick();

      await wrapper.find('th.ant-table-column-has-sorters').trigger('click');
      await nextTick();

      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange.mock.calls[0][2].field).toBe(0);
      const rows = wrapper.findAll('tbody tr.ant-table-row');
      expect(rows.map(r => r.findAll('td')[1].text())).toEqual(['Alice', 'Bob', 'Charlie']);
      wrapper.unmount();
    });
  });

  // =========================================================================
  // 5. #60272: useSorter clones customHeaderCell return object
  // =========================================================================
  describe('Table useSorter customHeaderCell cloning (#60272)', () => {
    it('does not mutate or recursively wrap a shared customHeaderCell object across sorts', async () => {
      const customClick = jest.fn();
      const onChange = jest.fn();
      const sharedHeaderCell = {
        class: 'shared-th',
        onClick: customClick,
      };

      const wrapper = mount(Table, {
        props: {
          pagination: false,
          onChange,
          columns: [
            {
              title: 'Name',
              dataIndex: 'name',
              key: 'name',
              sorter: (a, b) => a.name.localeCompare(b.name),
              customHeaderCell: () => sharedHeaderCell,
            },
          ],
          dataSource: [
            { key: '1', name: 'Bob' },
            { key: '2', name: 'Alice' },
          ],
        },
      });
      await nextTick();

      const getTh = () => wrapper.find('thead th');

      // Click 1 -> ascend
      await getTh().trigger('click');
      await nextTick();
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(customClick).toHaveBeenCalledTimes(1);
      expect(sharedHeaderCell.onClick).toBe(customClick);
      expect(sharedHeaderCell['aria-sort']).toBeUndefined();
      expect(sharedHeaderCell.class).toBe('shared-th');

      // Click 2 -> descend (must still fire only ONCE, not recursively twice!)
      await getTh().trigger('click');
      await nextTick();
      expect(onChange).toHaveBeenCalledTimes(2);
      expect(customClick).toHaveBeenCalledTimes(2);
      expect(onChange.mock.calls[1][2].order).toBe('descend');

      // Click 3 -> cancel sort
      await getTh().trigger('click');
      await nextTick();
      expect(onChange).toHaveBeenCalledTimes(3);
      expect(customClick).toHaveBeenCalledTimes(3);
      expect(onChange.mock.calls[2][2].order).toBeUndefined();
      wrapper.unmount();
    });
  });

  // =========================================================================
  // 6. #59967: Shift-click range selection completing partially selected range
  // =========================================================================
  describe('Table Shift-click partial range selection (#59967)', () => {
    it('selects missing rows and passes selected=true to onSelectMultiple when completing a partial range', async () => {
      const onSelectMultiple = jest.fn();
      const onChange = jest.fn();
      const dataSource = [
        { key: '0', name: 'R0' },
        { key: '1', name: 'R1' },
        { key: '2', name: 'R2' },
        { key: '3', name: 'R3' },
      ];

      const wrapper = mount(Table, {
        props: {
          columns: [{ title: 'Name', dataIndex: 'name' }],
          dataSource,
          pagination: false,
          rowSelection: {
            onSelectMultiple,
            onChange,
          },
        },
      });
      await nextTick();

      const bodyCheckboxes = () => wrapper.findAll('tbody input[type="checkbox"]');

      // Select row 3 first -> {3}
      await bodyCheckboxes()[3].trigger('change');
      await nextTick();
      // Select row 0 -> {3, 0}, lastSelectedKey = '0'
      await bodyCheckboxes()[0].trigger('change');
      await nextTick();

      // Shift-click row 3 (which is ALREADY checked, while 1 & 2 are unchecked) -> must SELECT 1 & 2!
      await bodyCheckboxes()[3].trigger('click', { shiftKey: true });
      await bodyCheckboxes()[3].trigger('change');
      await nextTick();

      expect(onSelectMultiple).toHaveBeenCalledTimes(1);
      const [selected, selectedRows, changeRows] = onSelectMultiple.mock.calls[0];
      expect(selected).toBe(true);
      expect(selectedRows.map(r => r.key).sort()).toEqual(['0', '1', '2', '3']);
      expect(changeRows.map(r => r.key)).toEqual(['1', '2']);

      // Now ALL [0, 1, 2, 3] are selected and lastSelectedKey = '3'.
      // Shift-click row 0 -> entire range IS selected, so it must DESELECT [0, 1, 2, 3] with selected=false!
      await bodyCheckboxes()[0].trigger('click', { shiftKey: true });
      await bodyCheckboxes()[0].trigger('change');
      await nextTick();

      expect(onSelectMultiple).toHaveBeenCalledTimes(2);
      const [selected2, selectedRows2, changeRows2] = onSelectMultiple.mock.calls[1];
      expect(selected2).toBe(false);
      expect(selectedRows2).toEqual([]);
      expect(changeRows2.map(r => r.key)).toEqual(['0', '1', '2', '3']);
      wrapper.unmount();
    });
  });

  // =========================================================================
  // 7. #60155 & #60268: useSelection & useFilter performance optimizations
  // =========================================================================
  describe('Table useSelection & useFilter perf optimizations (#60155, #60268)', () => {
    it('handles all-disabled and partially-disabled selection rows accurately', async () => {
      const dataSource = [
        { key: '1', name: 'A', disabled: true },
        { key: '2', name: 'B', disabled: true },
      ];
      const wrapper = mount(Table, {
        props: {
          columns: [{ title: 'Name', dataIndex: 'name' }],
          dataSource,
          pagination: false,
          rowSelection: {
            selectedRowKeys: ['1'],
            getCheckboxProps: record => ({ disabled: record.disabled }),
          },
        },
      });
      await nextTick();
      const headerCheckbox = wrapper.find('thead .ant-checkbox-wrapper');
      expect(headerCheckbox.classes()).toContain('ant-checkbox-wrapper-disabled');
      expect(wrapper.find('thead .ant-checkbox-indeterminate').exists()).toBe(true);
      wrapper.unmount();
    });

    it('flattenKeys and getFilterData handle nested filters with hoisted lookup accurately', () => {
      const filters = [
        {
          text: 'Group',
          value: 'group',
          children: [
            { text: 'Zero', value: 0 },
            { text: 'Flag', value: false },
          ],
        },
        { text: 'Two', value: 2 },
      ];
      expect(flattenKeys(filters)).toEqual(['group', 0, false, 2]);

      const onFilter = jest.fn((value, record) => record.v === value);
      const rows = [
        { key: 1, v: 0 },
        { key: 2, v: false },
        { key: 3, v: 99 },
      ];
      const result = getFilterData(rows, [
        {
          column: { filters, onFilter },
          key: 'v',
          filteredKeys: ['0', 'false'],
        },
      ]);
      expect(result).toEqual([
        { key: 1, v: 0 },
        { key: 2, v: false },
      ]);
      expect(onFilter).toHaveBeenCalledWith(0, rows[0]);
      expect(onFilter).toHaveBeenCalledWith(false, rows[1]);
    });
  });

  // =========================================================================
  // 8. #60432: forced-colors high-contrast mode for row expand icons
  // =========================================================================
  describe('Table expand icon forced-colors mode (#60432)', () => {
    it('emits @media (forced-colors: active) background ButtonText rule', async () => {
      document.head.innerHTML = '';
      const wrapper = mount(Table, {
        props: {
          columns: [{ title: 'Name', dataIndex: 'name' }],
          dataSource: [{ key: '1', name: 'Row 1' }],
          pagination: false,
          expandable: {
            expandedRowRender: ({ record }) => h('span', record.name),
          },
        },
      });
      await nextTick();
      const css = collectCss();
      expect(css).toMatch(/@media\s*\(forced-colors:\s*active\)/);
      expect(css).toMatch(/background:\s*ButtonText/i);
      wrapper.unmount();
    });
  });

  // =========================================================================
  // 9. FEATURE #60283 (6.8.0): expandable.showExpandAll for tree data
  // =========================================================================
  describe('Table expandable.showExpandAll for tree data (#60283)', () => {
    const treeData = [
      {
        key: '1',
        name: 'Root 1',
        children: [
          {
            key: '1-1',
            name: 'Child 1-1',
            children: [{ key: '1-1-1', name: 'Grandchild 1-1-1' }],
          },
          { key: '1-2', name: 'Child 1-2' },
        ],
      },
      {
        key: '2',
        name: 'Root 2',
        children: [{ key: '2-1', name: 'Child 2-1' }],
      },
      { key: '3', name: 'Leaf 3' },
    ];

    it('expands and collapses all nested tree levels on current page and calls onExpandAll', async () => {
      const onExpandAll = jest.fn();
      const onExpandedRowsChange = jest.fn();
      const wrapper = mount(Table, {
        props: {
          columns: [
            { title: 'Name', dataIndex: 'name', key: 'name' },
            { title: 'Key', dataIndex: 'key', key: 'key' },
          ],
          dataSource: treeData,
          pagination: false,
          expandable: {
            showExpandAll: true,
            onExpandAll,
            onExpandedRowsChange,
          },
        },
      });
      await nextTick();

      const headerBtn = () => wrapper.find('thead th button.ant-table-row-expand-icon');
      expect(headerBtn().exists()).toBe(true);
      expect(headerBtn().classes()).toContain('ant-table-row-expand-icon-collapsed');
      expect(wrapper.findAll('tbody tr.ant-table-row')).toHaveLength(3);

      // Expand all nested levels
      await headerBtn().trigger('click');
      await nextTick();
      expect(onExpandAll).toHaveBeenCalledWith(true);
      expect(onExpandedRowsChange).toHaveBeenLastCalledWith(['1', '1-1', '2']);
      expect(headerBtn().classes()).toContain('ant-table-row-expand-icon-expanded');
      expect(wrapper.findAll('tbody tr.ant-table-row')).toHaveLength(7);

      // Collapse all nested levels
      await headerBtn().trigger('click');
      await nextTick();
      expect(onExpandAll).toHaveBeenCalledWith(false);
      expect(onExpandedRowsChange).toHaveBeenLastCalledWith([]);
      expect(headerBtn().classes()).toContain('ant-table-row-expand-icon-collapsed');
      expect(wrapper.findAll('tbody tr.ant-table-row')).toHaveLength(3);
      wrapper.unmount();
    });

    it('places tree expand-all icon in first data column when rowSelection is enabled', async () => {
      const wrapper = mount(Table, {
        props: {
          columns: [{ title: 'Name', dataIndex: 'name', key: 'name' }],
          dataSource: treeData,
          pagination: false,
          rowSelection: {},
          expandable: { showExpandAll: true },
        },
      });
      await nextTick();

      const ths = wrapper.findAll('thead th');
      expect(ths).toHaveLength(2);
      // Column 0 is selection column (no expand icon)
      expect(ths[0].find('.ant-table-row-expand-icon').exists()).toBe(false);
      // Column 1 is Name column (has expand-all icon)
      expect(ths[1].find('button.ant-table-row-expand-icon').exists()).toBe(true);
      wrapper.unmount();
    });

    it('guards Enter key on tree expand-all button so sorting does not toggle', async () => {
      const onChange = jest.fn();
      const onExpandAll = jest.fn();
      const wrapper = mount(Table, {
        props: {
          columns: [
            {
              title: 'Name',
              dataIndex: 'name',
              key: 'name',
              sorter: (a, b) => a.name.localeCompare(b.name),
            },
          ],
          dataSource: treeData,
          pagination: false,
          onChange,
          expandable: {
            showExpandAll: true,
            onExpandAll,
          },
        },
      });
      await nextTick();

      const th = wrapper.find('thead th.ant-table-column-has-sorters');
      const expandBtn = th.find('button.ant-table-row-expand-icon');
      expect(expandBtn.exists()).toBe(true);

      // Click on expand-all button must NOT trigger sort
      await expandBtn.trigger('click');
      await nextTick();
      expect(onExpandAll).toHaveBeenCalledWith(true);
      expect(onChange).not.toHaveBeenCalled();

      // Pressing Enter while focused on expand-all button must NOT trigger sort
      await expandBtn.trigger('keydown', { keyCode: 13, key: 'Enter' });
      await nextTick();
      expect(onChange).not.toHaveBeenCalled();

      // Pressing Enter directly on the <th> itself MUST still trigger sort
      await th.trigger('keydown', { keyCode: 13, key: 'Enter' });
      await nextTick();
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange.mock.calls[0][2].order).toBe('ascend');
      wrapper.unmount();
    });

    it('scopes tree showExpandAll to current page when paginated', async () => {
      const wrapper = mount(Table, {
        props: {
          columns: [{ title: 'Name', dataIndex: 'name', key: 'name' }],
          dataSource: treeData,
          pagination: { pageSize: 1 },
          expandable: { showExpandAll: true },
        },
      });
      await nextTick();

      // Page 1 has Root 1 -> expand all on page 1
      await wrapper.find('thead th button.ant-table-row-expand-icon').trigger('click');
      await nextTick();
      expect(wrapper.findAll('tbody tr.ant-table-row')).toHaveLength(4);

      // Go to page 2 (Root 2 -> collapsed)
      await wrapper.find('.ant-pagination-item-2').trigger('click');
      await nextTick();
      const page2Btn = wrapper.find('thead th button.ant-table-row-expand-icon');
      expect(page2Btn.classes()).toContain('ant-table-row-expand-icon-collapsed');
      expect(wrapper.findAll('tbody tr.ant-table-row')).toHaveLength(1);

      // Go to page 3 (Leaf 3 -> no expandable children on page 3 -> spaced icon, no button)
      await wrapper.find('.ant-pagination-item-3').trigger('click');
      await nextTick();
      expect(wrapper.find('thead th button.ant-table-row-expand-icon').exists()).toBe(false);
      expect(wrapper.find('thead th span.ant-table-row-expand-icon-spaced').exists()).toBe(true);
      wrapper.unmount();
    });

    it('skips unreachable descendants when rowExpandable returns false for a tree parent', async () => {
      const onExpandAll = jest.fn();
      const onExpandedRowsChange = jest.fn();
      const wrapper = mount(Table, {
        props: {
          columns: [{ title: 'Name', dataIndex: 'name', key: 'name' }],
          dataSource: treeData,
          pagination: false,
          expandable: {
            showExpandAll: true,
            rowExpandable: record => record.key !== '1',
            onExpandAll,
            onExpandedRowsChange,
          },
        },
      });
      await nextTick();

      const headerBtn = () => wrapper.find('thead th button.ant-table-row-expand-icon');
      expect(headerBtn().classes()).toContain('ant-table-row-expand-icon-collapsed');

      // Expand all -> must collect only ['2'], NOT unreachable '1-1' under non-expandable parent '1'
      await headerBtn().trigger('click');
      await nextTick();
      expect(onExpandAll).toHaveBeenCalledWith(true);
      expect(onExpandedRowsChange).toHaveBeenLastCalledWith(['2']);
      expect(headerBtn().classes()).toContain('ant-table-row-expand-icon-expanded');

      // Collapse all -> must clear ['2'] and flip back to collapsed
      await headerBtn().trigger('click');
      await nextTick();
      expect(onExpandAll).toHaveBeenCalledWith(false);
      expect(onExpandedRowsChange).toHaveBeenLastCalledWith([]);
      expect(headerBtn().classes()).toContain('ant-table-row-expand-icon-collapsed');
      wrapper.unmount();
    });

    it('preserves header title tooltip on ellipsis columns and elevates custom ExpandIcon via cell-with-append', async () => {
      document.head.innerHTML = '';
      const onExpandAll = jest.fn();
      const onChange = jest.fn();
      const CustomExpandIcon = (props, { attrs }) =>
        h(
          'span',
          {
            class: 'custom-tree-expand-trigger',
            onClick: props.onClick || attrs.onClick,
          },
          props.expanded ? '-' : '+',
        );
      CustomExpandIcon.props = ['prefixCls', 'type', 'expanded', 'expandable', 'record', 'onClick'];

      // 1. Plain ellipsis column (string title)
      const wrapper = mount(Table, {
        props: {
          columns: [
            { title: 'Very Long Tree Name', dataIndex: 'name', key: 'name', ellipsis: true },
          ],
          dataSource: treeData,
          pagination: false,
          expandable: { showExpandAll: true },
        },
      });
      await nextTick();
      const th = wrapper.find('thead th');
      expect(th.classes()).toContain('ant-table-cell-with-append');
      expect(th.attributes('title')).toBe('Very Long Tree Name');
      wrapper.unmount();

      // 2. Ellipsis column with VNode title + explicit customHeaderCell title override respected
      const vnodeWrapper = mount(Table, {
        props: {
          columns: [
            {
              title: h('span', 'VNode Tree Header'),
              dataIndex: 'name',
              key: 'name',
              ellipsis: true,
            },
          ],
          dataSource: treeData,
          pagination: false,
          expandable: { showExpandAll: true },
        },
      });
      await nextTick();
      expect(vnodeWrapper.find('thead th').attributes('title')).toBe('VNode Tree Header');
      vnodeWrapper.unmount();

      const customTitleWrapper = mount(Table, {
        props: {
          columns: [
            {
              title: 'Original Title',
              dataIndex: 'name',
              key: 'name',
              ellipsis: true,
              customHeaderCell: () => ({ title: 'Explicit Custom Tooltip' }),
            },
          ],
          dataSource: treeData,
          pagination: false,
          expandable: { showExpandAll: true },
        },
      });
      await nextTick();
      expect(customTitleWrapper.find('thead th').attributes('title')).toBe(
        'Explicit Custom Tooltip',
      );
      customTitleWrapper.unmount();

      // 3. Sortable tree column with custom ExpandIcon (no .ant-table-row-expand-icon class)
      document.head.innerHTML = '';
      const sortableWrapper = mount(Table, {
        props: {
          columns: [
            {
              title: 'Sortable Ellipsis Name',
              dataIndex: 'name',
              key: 'name',
              ellipsis: true,
              showSorterTooltip: false,
              sorter: (a, b) => a.name.localeCompare(b.name),
            },
          ],
          dataSource: treeData,
          pagination: false,
          onChange,
          components: { ExpandIcon: CustomExpandIcon },
          expandable: { showExpandAll: true, onExpandAll },
        },
      });
      await nextTick();
      const sortTh = sortableWrapper.find('thead th.ant-table-column-has-sorters');
      expect(sortTh.classes()).toContain('ant-table-cell-with-append');
      expect(sortTh.attributes('title')).toBe('Sortable Ellipsis Name');
      const customTrigger = sortTh.find('.custom-tree-expand-trigger');
      expect(customTrigger.exists()).toBe(true);

      await customTrigger.trigger('click');
      await nextTick();
      expect(onExpandAll).toHaveBeenCalledWith(true);
      expect(onChange).not.toHaveBeenCalled();

      const css = collectCss();
      expect(css).toMatch(
        /\.ant-table-column-has-sorters\.ant-table-cell-with-append\s*>\s*:not\(:last-child\)/,
      );
      sortableWrapper.unmount();
    });
  });

  // =========================================================================
  // 10. #59971: Transfer skipGroup inside Checkbox.Group
  // =========================================================================
  describe('Transfer nested inside Checkbox.Group (#59971)', () => {
    it('does not pollute outer Checkbox.Group when interacting with Transfer checkboxes', async () => {
      const outerChange = jest.fn();
      const transferSelectChange = jest.fn();

      const wrapper = mount({
        render() {
          return h(
            Checkbox.Group,
            { defaultValue: ['outer-a'], onChange: outerChange },
            {
              default: () => [
                h(Checkbox, { value: 'outer-a' }, () => 'Outer A'),
                h(Transfer, {
                  dataSource: [
                    { key: 't1', title: 'Item 1' },
                    { key: 't2', title: 'Item 2' },
                  ],
                  targetKeys: [],
                  render: item => item.title,
                  onSelectChange: transferSelectChange,
                }),
              ],
            },
          );
        },
      });
      await nextTick();

      // Click Transfer item checkbox & header select-all checkbox
      await wrapper.find('.ant-transfer-list-content-item').trigger('click');
      await nextTick();
      const headerInput = wrapper.find('.ant-transfer-list-header input[type="checkbox"]');
      await headerInput.trigger('change');
      await nextTick();

      expect(transferSelectChange).toHaveBeenCalled();
      expect(outerChange).not.toHaveBeenCalled();
      wrapper.unmount();
    });
  });

  // =========================================================================
  // 11. #60085: Transfer RTL direction & notFoundContent not swapped
  // =========================================================================
  describe('Transfer RTL direction and notFoundContent (#60085)', () => {
    it('keeps logical source/target direction and notFoundContent order in RTL mode', async () => {
      const receivedDirections = [];
      const wrapper = mount(ConfigProvider, {
        props: { direction: 'rtl' },
        slots: {
          default: () =>
            h(Transfer, {
              dataSource: [],
              targetKeys: [],
              locale: {
                notFoundContent: ['Source Empty', 'Target Empty'],
              },
            }),
        },
      });
      await nextTick();

      expect(wrapper.find('.ant-transfer').classes()).toContain('ant-transfer-rtl');
      const notFoundNodes = wrapper.findAll('.ant-transfer-list-body-not-found');
      expect(notFoundNodes).toHaveLength(2);
      expect(notFoundNodes[0].text()).toBe('Source Empty');
      expect(notFoundNodes[1].text()).toBe('Target Empty');
      wrapper.unmount();

      // Verify custom renderList slot receives logical 'left' for source and 'right' for target in RTL
      const customWrapper = mount(ConfigProvider, {
        props: { direction: 'rtl' },
        slots: {
          default: () =>
            h(
              Transfer,
              { dataSource: [{ key: '1', title: 'One' }], targetKeys: [] },
              {
                children: ({ direction }) => {
                  receivedDirections.push(direction);
                  return h('div', { class: `custom-${direction}` }, direction);
                },
              },
            ),
        },
      });
      await nextTick();
      expect(receivedDirections.slice(0, 2)).toEqual(['left', 'right']);
      customWrapper.unmount();
    });
  });

  // =========================================================================
  // 12. #59762 / #60156 / #60202 / #60157: Transfer Set optimizations
  // =========================================================================
  describe('Transfer Set-based selection and oneWay bulk removal (#59762/#60156/#60202/#60157)', () => {
    it('handles large selectedKeys partitioning and oneWay bulk removal cleanly', async () => {
      const dataSource = Array.from({ length: 100 }, (_, i) => ({
        key: String(i),
        title: `Item ${i}`,
      }));
      const targetKeys = dataSource.slice(50).map(d => d.key);
      const selectedKeys = ['0', '1', '50', '51'];
      const onChange = jest.fn();

      const wrapper = mount(Transfer, {
        props: {
          dataSource,
          targetKeys,
          selectedKeys,
          oneWay: true,
          render: item => item.title,
          onChange,
        },
      });
      await nextTick();

      // Source list has 2 checked out of 50
      const lists = wrapper.findAll('.ant-transfer-list');
      expect(lists[0].find('.ant-transfer-list-header-selected').text()).toContain('2/50');

      // Remove a single item from target in oneWay mode
      await lists[1].find('.ant-transfer-list-content-item-remove').trigger('click');
      await nextTick();
      expect(onChange).toHaveBeenCalledTimes(1);
      const [nextTarget, dir, moveKeys] = onChange.mock.calls[0];
      expect(dir).toBe('left');
      expect(moveKeys).toEqual(['50']);
      expect(nextTarget).toHaveLength(49);
      expect(nextTarget).not.toContain('50');
      wrapper.unmount();
    });
  });

  // =========================================================================
  // 13. #60301: Transfer passes mergedStatus to semantic classNames/styles
  // =========================================================================
  describe('Transfer inherited status in semantic callbacks (#60301)', () => {
    it('passes Form.Item inherited status into semantic classNames/styles info.props', async () => {
      let receivedStatus;
      const wrapper = mount({
        render() {
          return h(Form, null, {
            default: () =>
              h(
                Form.Item,
                { validateStatus: 'error' },
                {
                  default: () =>
                    h(Transfer, {
                      dataSource: [{ key: '1', title: 'A' }],
                      targetKeys: [],
                      classNames: ({ props }) => {
                        receivedStatus = props.status;
                        return { root: `status-${props.status}` };
                      },
                      styles: ({ props }) => ({
                        root: { borderColor: props.status === 'error' ? 'red' : 'blue' },
                      }),
                    }),
                },
              ),
          });
        },
      });
      await nextTick();

      expect(receivedStatus).toBe('error');
      const root = wrapper.find('.ant-transfer');
      expect(root.classes()).toContain('status-error');
      expect(root.attributes('style')).toContain('border-color: red');
      wrapper.unmount();
    });
  });

  // =========================================================================
  // 14. #60395: Transfer suspends filtering when showSearch is falsy
  // =========================================================================
  describe('Transfer suspend filtering when showSearch becomes false (#60395)', () => {
    it('suspends active search filter when showSearch is turned off and resumes when re-enabled', async () => {
      const showSearch = ref(true);
      const wrapper = mount({
        setup() {
          return () =>
            h(Transfer, {
              dataSource: [
                { key: '1', title: 'Alpha' },
                { key: '2', title: 'Beta' },
                { key: '3', title: 'Gamma' },
              ],
              targetKeys: [],
              showSearch: showSearch.value,
              render: item => item.title,
            });
        },
      });
      await nextTick();

      // Filter source list for 'Beta'
      const searchInput = wrapper.find('.ant-transfer-list-body-search-wrapper input');
      await searchInput.setValue('Beta');
      await nextTick();
      expect(
        wrapper.findAll('.ant-transfer-list')[0].findAll('.ant-transfer-list-content-item'),
      ).toHaveLength(1);

      // Disable showSearch -> all 3 items should be visible again
      showSearch.value = false;
      await nextTick();
      expect(
        wrapper.findAll('.ant-transfer-list')[0].findAll('.ant-transfer-list-content-item'),
      ).toHaveLength(3);

      // Re-enable showSearch -> preserved query filters back to 1 item
      showSearch.value = true;
      await nextTick();
      expect(
        wrapper.findAll('.ant-transfer-list')[0].findAll('.ant-transfer-list-content-item'),
      ).toHaveLength(1);
      wrapper.unmount();
    });
  });

  // =========================================================================
  // 15. #59989: List pagination slices current page directly
  // =========================================================================
  describe('List pagination slicing (#59989)', () => {
    it('slices only the current page items and preserves async page data', async () => {
      const dataSource = ['A', 'B', 'C', 'D', 'E'];
      const wrapper = mount(List, {
        props: {
          dataSource,
          pagination: { pageSize: 2 },
          renderItem: ({ item }) => h(List.Item, null, () => item),
        },
      });
      await nextTick();

      expect(wrapper.findAll('.ant-list-item').map(n => n.text())).toEqual(['A', 'B']);

      await wrapper.find('.ant-pagination-item-2').trigger('click');
      await nextTick();
      expect(wrapper.findAll('.ant-list-item').map(n => n.text())).toEqual(['C', 'D']);

      await wrapper.find('.ant-pagination-item-3').trigger('click');
      await nextTick();
      expect(wrapper.findAll('.ant-list-item').map(n => n.text())).toEqual(['E']);
      wrapper.unmount();

      // Async pagination where dataSource only has current page items
      const asyncWrapper = mount(List, {
        props: {
          dataSource: ['Page2-A', 'Page2-B'],
          pagination: { current: 2, pageSize: 2, total: 10 },
          renderItem: ({ item }) => h(List.Item, null, () => item),
        },
      });
      await nextTick();
      expect(asyncWrapper.findAll('.ant-list-item').map(n => n.text())).toEqual([
        'Page2-A',
        'Page2-B',
      ]);
      asyncWrapper.unmount();
    });
  });

  // =========================================================================
  // 16. #60018 & #60229: Checkbox.Group typeof keys + Map/Set optimization
  // =========================================================================
  describe('Checkbox.Group typeof key disambiguation and perf (#60018, #60229)', () => {
    it('disambiguates numeric 1 and string "1" options without key collision and sorts toggled values cleanly', async () => {
      const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
      const onChange = jest.fn();
      const options = ref([
        { label: 'Num 1', value: 1 },
        { label: 'Str 1', value: '1' },
        { label: 'Num 2', value: 2 },
      ]);

      const wrapper = mount({
        setup() {
          return () =>
            h(Checkbox.Group, {
              options: options.value,
              defaultValue: [2],
              onChange,
            });
        },
      });
      await nextTick();

      const dupKeyWarns = warnSpy.mock.calls.filter(args =>
        String(args[0]).includes('Duplicate keys'),
      );
      expect(dupKeyWarns).toHaveLength(0);

      const inputs = () => wrapper.findAll('input[type="checkbox"]');
      expect(inputs()).toHaveLength(3);
      expect(inputs()[0].element.checked).toBe(false);
      expect(inputs()[1].element.checked).toBe(false);
      expect(inputs()[2].element.checked).toBe(true);

      // Check string '1' -> sorted order should be ['1', 2]
      await inputs()[1].setValue(true);
      await nextTick();
      expect(onChange).toHaveBeenLastCalledWith(['1', 2]);

      // Check number 1 -> sorted order should be [1, '1', 2]
      await inputs()[0].setValue(true);
      await nextTick();
      expect(onChange).toHaveBeenLastCalledWith([1, '1', 2]);

      // Remove numeric 1 from options -> only 'Str 1' and 'Num 2' remain
      options.value = [
        { label: 'Str 1', value: '1' },
        { label: 'Num 2', value: 2 },
      ];
      await nextTick();
      expect(wrapper.findAll('.ant-checkbox-wrapper').map(n => n.text())).toEqual([
        'Str 1',
        'Num 2',
      ]);
      expect(inputs()[0].element.checked).toBe(true);
      wrapper.unmount();
    });
  });

  // =========================================================================
  // 17. #60035: Radio.Group typeof key disambiguation
  // =========================================================================
  describe('Radio.Group typeof key disambiguation (#60035)', () => {
    it('disambiguates numeric 1 and string "1" for both primitive and object options', async () => {
      const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
      const options = ref([1, '1']);
      const onChange = jest.fn();

      const wrapper = mount({
        setup() {
          return () =>
            h(Radio.Group, {
              options: options.value,
              defaultValue: '1',
              onChange,
            });
        },
      });
      await nextTick();

      const dupKeyWarns = warnSpy.mock.calls.filter(args =>
        String(args[0]).includes('Duplicate keys'),
      );
      expect(dupKeyWarns).toHaveLength(0);

      const inputs = () => wrapper.findAll('input[type="radio"]');
      expect(inputs()[0].element.checked).toBe(false);
      expect(inputs()[1].element.checked).toBe(true);

      // Remove numeric 1 -> string '1' remains checked
      options.value = ['1'];
      await nextTick();
      expect(inputs()).toHaveLength(1);
      expect(inputs()[0].element.checked).toBe(true);
      wrapper.unmount();

      // Object options with mixed numeric and string values
      const objOptions = ref([
        { label: 'Num 1', value: 1 },
        { label: 'Str 1', value: '1' },
      ]);
      const objWrapper = mount({
        setup() {
          return () =>
            h(Radio.Group, {
              options: objOptions.value,
              defaultValue: 1,
            });
        },
      });
      await nextTick();
      const objDupWarns = warnSpy.mock.calls.filter(args =>
        String(args[0]).includes('Duplicate keys'),
      );
      expect(objDupWarns).toHaveLength(0);
      expect(objWrapper.findAll('input[type="radio"]')[0].element.checked).toBe(true);
      expect(objWrapper.findAll('input[type="radio"]')[1].element.checked).toBe(false);

      objOptions.value = [{ label: 'Str 1', value: '1' }];
      await nextTick();
      expect(objWrapper.findAll('.ant-radio-wrapper').map(n => n.text())).toEqual(['Str 1']);
      objWrapper.unmount();
    });
  });

  // =========================================================================
  // 18. #59290: Tag.CheckableTagGroup mode switching single <-> multiple
  // =========================================================================
  describe('Tag.CheckableTagGroup switching between single and multiple (#59290)', () => {
    it('normalizes value cleanly when switching single -> multiple -> single without crashing', async () => {
      const multiple = ref(false);
      const onChange = jest.fn();

      const wrapper = mount({
        setup() {
          return () =>
            h(Tag.CheckableTagGroup, {
              options: [0, 1, 2],
              multiple: multiple.value,
              defaultValue: 0,
              onChange,
            });
        },
      });
      await nextTick();

      const tags = () => wrapper.findAll('.ant-tag-checkable');
      expect(tags()[0].classes()).toContain('ant-tag-checkable-checked');

      // Switch single (0) -> multiple: must not crash and must preserve 0 as checked!
      multiple.value = true;
      await nextTick();
      expect(tags()[0].classes()).toContain('ant-tag-checkable-checked');
      expect(tags()[1].classes()).not.toContain('ant-tag-checkable-checked');

      // Click tag 1 in multiple mode -> emits [0, 1]
      await tags()[1].trigger('click');
      await nextTick();
      expect(onChange).toHaveBeenLastCalledWith([0, 1]);
      expect(tags()[0].classes()).toContain('ant-tag-checkable-checked');
      expect(tags()[1].classes()).toContain('ant-tag-checkable-checked');

      // Switch multiple ([0, 1]) -> single: must not crash and normalizes to first value (0)
      multiple.value = false;
      await nextTick();
      expect(tags()[0].classes()).toContain('ant-tag-checkable-checked');
      expect(tags()[1].classes()).not.toContain('ant-tag-checkable-checked');

      // Click tag 2 in single mode -> emits 2
      await tags()[2].trigger('click');
      await nextTick();
      expect(onChange).toHaveBeenLastCalledWith(2);
      expect(tags()[2].classes()).toContain('ant-tag-checkable-checked');

      // Uncheck tag 2 -> emits null
      await tags()[2].trigger('click');
      await nextTick();
      expect(onChange).toHaveBeenLastCalledWith(null);
      wrapper.unmount();
    });
  });

  // =========================================================================
  // 19. #60447: Checkbox moves direction: ltr from -inner to -inner:after
  // =========================================================================
  describe('Checkbox RTL direction: ltr scoping (#60447)', () => {
    it('applies direction: ltr on .ant-checkbox-inner:after rather than .ant-checkbox-inner', async () => {
      document.head.innerHTML = '';
      const wrapper = mount(ConfigProvider, {
        props: { direction: 'rtl' },
        slots: {
          default: () => h(Checkbox, null, () => 'RTL Check'),
        },
      });
      await nextTick();

      const css = collectCss();
      const innerRuleMatch = css.match(/\.ant-checkbox-inner\{([^}]*)\}/);
      expect(innerRuleMatch).not.toBeNull();
      expect(innerRuleMatch[1]).not.toMatch(/direction\s*:\s*ltr/);

      const afterRuleMatch = css.match(/\.ant-checkbox-inner:after\{([^}]*)\}/);
      expect(afterRuleMatch).not.toBeNull();
      expect(afterRuleMatch[1]).toMatch(/direction\s*:\s*ltr/);
      wrapper.unmount();
    });
  });
});
