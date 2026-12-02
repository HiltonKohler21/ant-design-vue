<docs>
---
order: 7
title:
  zh-CN: 自定义时间轴点
  en-US: Custom
---

## zh-CN

可以设置为图标或其他自定义元素。

## en-US

Set a node as an icon or other custom element.

</docs>

<template>
  <a-timeline :items="items" />
</template>
<script lang="ts" setup>
import { computed, h } from 'vue';
import { ClockCircleOutlined } from '@ant-design/icons-vue';
import { theme } from '@hiltonkohler21/ant-design-vue';
import type { TimelineProps } from '@hiltonkohler21/ant-design-vue';

const { token } = theme.useToken();

const items = computed<TimelineProps['items']>(() => [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
  },
  {
    icon: h(ClockCircleOutlined, {
      style: {
        fontSize: '20px',
        // Only need to set when `fontSize` is customized
        background: token.value.colorBgContainer,
      },
    }),
    color: 'red',
    content: 'Technical testing 2015-09-01',
  },
  {
    content: 'Network problems being solved 2015-09-01',
  },
]);
</script>
