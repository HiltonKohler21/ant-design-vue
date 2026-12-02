<docs>
---
order: 1
title:
  zh-CN: 步骤运行错误
  en-US: Error status
---

## zh-CN

使用 Steps 的 `status` 属性来指定当前步骤的状态。

## en-US

By using `status` of `Steps`, you can specify the state for current step.
</docs>
<template>
  <a-steps :current="1" status="error" :items="items" />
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
    title: 'In Process',
    content,
  },
  {
    title: 'Waiting',
    content,
  },
];
</script>
