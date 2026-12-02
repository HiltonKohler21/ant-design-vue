<docs>
---
order: 0
title:
  zh-CN: 基本用法
  en-US: Basic
---

## zh-CN

简单的步骤条，使用 `variant` 属性来设置不同的样式，使用 `size` 控制大小。

## en-US

The most basic step bar. Use the `variant` property to set different styles and `size` to control the size.
</docs>
<template>
  <a-flex vertical gap="large">
    <a-steps :current="1" :items="items" />
    <a-steps :current="1" :items="items" variant="outlined" />
    <a-steps :current="1" :items="items" size="small" />
    <a-steps :current="1" :items="items" size="small" variant="outlined" />
  </a-flex>
</template>
<script lang="ts" setup>
import type { StepsProps } from '@hiltonkohler21/ant-design-vue';

const content = 'This is a content.';
const items: StepsProps['items'] = [
  {
    title: 'Finished',
    content,
  },
  {
    title: 'In Progress',
    content,
    subTitle: 'Left 00:00:08',
  },
  {
    title: 'Waiting',
    content,
  },
];
</script>
