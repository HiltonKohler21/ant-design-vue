<docs>
---
order: 99
debug: true
title:
  zh-CN: 组件 Token
  en-US: Component Token
---

## zh-CN

自定义 Masonry 组件 Token（`columnGap`、`rowGap`）。

## en-US

Customize Masonry component tokens (`columnGap`, `rowGap`).

</docs>

<template>
  <a-config-provider :theme="themeConfig">
    <a-masonry :items="items" :columns="3">
      <template #item="{ item }">
        <div
          :style="{
            height: `${item.height}px`,
            background: item.color,
            borderRadius: '8px',
            padding: '12px',
            color: '#fff',
          }"
        >
          {{ item.label }}
        </div>
      </template>
    </a-masonry>
  </a-config-provider>
</template>

<script lang="ts" setup>
import type { ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

const colors = ['#1677ff', '#52c41a', '#faad14', '#eb2f96', '#722ed1', '#13c2c2'];
const heights = [100, 150, 90, 130, 160, 110];

const items = heights.map((height, index) => ({
  key: index,
  height,
  label: `Item ${index + 1}`,
  color: colors[index % colors.length],
}));

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    Masonry: {
      columnGap: 24,
      rowGap: 24,
    },
  },
};
</script>
