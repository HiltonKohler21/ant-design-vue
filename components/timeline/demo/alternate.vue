<docs>
---
order: 4
title:
  zh-CN: 交替展现
  en-US: Alternate
---

## zh-CN

内容在时间轴两侧轮流出现。

## en-US

Alternate timeline.

</docs>

<template>
  <a-timeline mode="alternate" :items="items" />
</template>
<script lang="ts" setup>
import { h } from 'vue';
import { ClockCircleOutlined } from '@ant-design/icons-vue';
import type { TimelineProps } from '@hiltonkohler21/ant-design-vue';

const items: TimelineProps['items'] = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
    color: 'green',
  },
  {
    icon: h(ClockCircleOutlined, { style: { fontSize: '16px' } }),
    content:
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
  },
  {
    color: 'red',
    content: 'Network problems being solved 2015-09-01',
  },
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    icon: h(ClockCircleOutlined, { style: { fontSize: '16px' } }),
    content: 'Technical testing 2015-09-01',
  },
];
</script>
