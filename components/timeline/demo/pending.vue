<docs>
---
order: 2
title:
  zh-CN: 等待及排序
  en-US: Loading and Reversing
---

## zh-CN

当任务状态正在发生，还在记录过程中，可在 `items` 中通过 `loading: true` 表示当前进行中的时间节点。`reverse` 属性用于控制节点排序，为 `false` 时按正序排列，为 `true` 时按倒序排列。

## en-US

When the timeline is incomplete and ongoing, mark the ongoing item with `loading: true` in `items`. `reverse` is used for reversing nodes.

</docs>

<template>
  <div>
    <a-timeline :items="items" :reverse="reverse" />
    <a-button type="primary" style="margin-top: 16px" @click="handleClick">Toggle Reverse</a-button>
  </div>
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import type { TimelineItemType } from '@hiltonkohler21/ant-design-vue';

const reverse = ref<boolean>(false);

const items: TimelineItemType[] = [
  { content: 'Create a services site 2015-09-01' },
  { content: 'Solve initial network problems 2015-09-01' },
  { content: 'Technical testing 2015-09-01' },
  { content: 'Recording...', loading: true },
];

const handleClick = () => {
  reverse.value = !reverse.value;
};
</script>
