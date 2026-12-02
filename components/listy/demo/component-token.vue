<docs>
---
order: 99
debug: true
title:
  zh-CN: 组件 Token
  en-US: Component Token
---

## zh-CN

自定义 Listy 组件 Token（`itemPaddingBlock`、`itemPaddingInline`）。

## en-US

Customize Listy component tokens (`itemPaddingBlock`, `itemPaddingInline`).

</docs>

<template>
  <a-config-provider :theme="themeConfig">
    <div
      :style="{
        border: '1px solid var(--ant-color-border-secondary, #f0f0f0)',
        borderRadius: '8px',
        overflow: 'hidden',
      }"
    >
      <a-listy :items="items" row-key="key" :group="{ key: 'group' }" :item-render="renderItem" />
    </div>
  </a-config-provider>
</template>

<script lang="ts" setup>
import { h } from 'vue';
import type { ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

interface ListItem {
  key: number;
  group: string;
  label: string;
}

const items: ListItem[] = [
  { key: 1, group: 'Group A', label: 'Item 1 (itemPaddingBlock: 20, itemPaddingInline: 28)' },
  { key: 2, group: 'Group A', label: 'Item 2 (custom padding token)' },
  { key: 3, group: 'Group B', label: 'Item 3 (custom padding token)' },
  { key: 4, group: 'Group B', label: 'Item 4 (custom padding token)' },
];

const renderItem = (item: ListItem) => h('span', item.label);

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    Listy: {
      itemPaddingBlock: 20,
      itemPaddingInline: 28,
    },
  },
};
</script>
