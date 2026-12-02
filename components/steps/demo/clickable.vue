<docs>
---
order: 3
title:
  zh-CN: 可点击
  en-US: Clickable
---

## zh-CN

设置 `v-model:current` 或 `onChange` 后，Steps 变为可点击状态。

## en-US

Setting `v-model:current` or `onChange` makes Steps clickable.
</docs>

<template>
  <div>
    <a-steps v-model:current="current" :items="items" />
    <a-divider />
    <a-steps v-model:current="current" orientation="vertical" :items="items" />
  </div>
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import type { StepsProps } from '@hiltonkohler21/ant-design-vue';

const current = ref<number>(0);
const content = 'This is a content.';

const items: StepsProps['items'] = [
  {
    title: 'Step 1',
    content,
  },
  {
    title: 'Step 2',
    content,
  },
  {
    title: 'Step 3',
    content,
  },
];
</script>
