<docs>
---
order: 9
title:
  zh-CN: 点状步骤条
  en-US: Dot Style
---

## zh-CN

包含步骤点的进度条。

## en-US

Steps with progress dot style.
</docs>

<template>
  <a-flex vertical gap="middle">
    <a-steps type="dot" :current="1" :items="items" />
    <a-steps type="dot" :current="1" :items="items" variant="outlined" />
    <a-divider />
    <a-flex gap="middle">
      <a-steps
        type="dot"
        :current="1"
        :items="items"
        orientation="vertical"
        :style="{ flex: 'auto' }"
      />
      <a-steps
        type="dot"
        :current="1"
        :items="items"
        orientation="vertical"
        variant="outlined"
        :style="{ flex: 'auto' }"
      />
    </a-flex>
  </a-flex>
</template>
<script lang="ts" setup>
import type { StepsProps } from '@hiltonkohler21/ant-design-vue';

const items: StepsProps['items'] = [
  {
    title: 'Finished',
    content: 'This is a content.',
  },
  {
    title: 'In Progress',
    content: 'This is a content.',
  },
  {
    title: 'Waiting',
    content: 'This is a content.',
  },
];
</script>
