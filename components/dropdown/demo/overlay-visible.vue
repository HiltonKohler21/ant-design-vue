<docs>
---
order: 12
title:
  zh-CN: 菜单隐藏方式
  en-US: The way of hiding menu
---

## zh-CN

默认是点击关闭菜单，可通过受控的 `v-model:open` 控制菜单的展开与收起，点击特定菜单项时保持菜单不关闭。

## en-US

The default is to close the menu when you click on menu items; control visibility via `v-model:open` to keep the menu open on specific items.

</docs>

<template>
  <a-dropdown v-model:open="open" :menu="{ items, onClick: handleMenuClick }">
    <a class="ant-dropdown-link" @click.prevent>
      <a-space>
        Hover me
        <DownOutlined />
      </a-space>
    </a>
  </a-dropdown>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { DownOutlined } from '@ant-design/icons-vue';
import type { MenuProps } from '@hiltonkohler21/ant-design-vue';

const open = ref<boolean>(false);

const items: MenuProps['items'] = [
  {
    label: 'Clicking me will not close the menu.',
    key: '1',
  },
  {
    label: 'Clicking me will not close the menu also.',
    key: '2',
  },
  {
    label: 'Clicking me will close the menu.',
    key: '3',
  },
];

const handleMenuClick: MenuProps['onClick'] = e => {
  if (e.key === '3') {
    open.value = false;
  }
};
</script>
