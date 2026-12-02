<docs>
---
order: 2
title:
  zh-CN: 等待及排序
  en-US: Loading and Reversing
---

## zh-CN

节点支持 `loading` 属性表示加载，`reverse` 属性用于控制节点排序。

## en-US

Node supports `loading` to indicate loading, and `reverse` property to control the order of nodes.

</docs>

<template>
  <a-flex vertical gap="middle" align="flex-start">
    <a-timeline :reverse="reverse" :items="items" />
    <a-button type="primary" @click="handleClick">Toggle Reverse</a-button>
  </a-flex>
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import type { TimelineProps } from '@hiltonkohler21/ant-design-vue';

const reverse = ref<boolean>(false);

const items: TimelineProps['items'] = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
  },
  {
    content: 'Technical testing 2015-09-01',
  },
  {
    loading: true,
    content: 'Recording...',
  },
];

const handleClick = () => {
  reverse.value = !reverse.value;
};
</script>
