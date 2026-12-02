<docs>
---
order: 2
title:
  zh-CN: 竖直方向的步骤条
  en-US: Vertical
---

## zh-CN

简单的竖直方向的步骤条。

## en-US

A simple step bar in the vertical orientation.
</docs>

<template>
  <a-flex>
    <div :style="{ flex: 1 }">
      <a-steps orientation="vertical" :current="1" :items="items" />
    </div>
    <div :style="{ flex: 1 }">
      <a-steps orientation="vertical" :current="1" :items="items" size="small" />
    </div>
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
  },
  {
    title: 'Waiting',
    content,
  },
];
</script>
