<docs>
---
order: 1
title:
  zh-CN: 变体样式
  en-US: Variant
---

## zh-CN

通过 `variant` 设置时间轴的样式。

## en-US

Use the `variant` to set the style of the timeline.

</docs>

<template>
  <a-timeline variant="filled" :items="items" />
</template>
<script lang="ts" setup>
import type { TimelineProps } from '@hiltonkohler21/ant-design-vue';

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
    content: 'Network problems being solved 2015-09-01',
  },
];
</script>
