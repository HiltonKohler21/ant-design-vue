<docs>
---
order: 8
title:
  zh-CN: 位置
  en-US: Placement
---

## zh-CN

有四个位置，`tab-placement="top|bottom|start|end"`（兼容 `left|right`）。在移动端下，`bottom|end` 会自动切换成 `top`。

## en-US

Tab's placement: `top`, `bottom`, `start`, or `end` (`left`/`right` also supported). Will auto switch to `top` on mobile.
</docs>

<template>
  <a-radio-group v-model:value="tabPlacement" style="margin-bottom: 8px">
    <a-radio-button value="top">top</a-radio-button>
    <a-radio-button value="bottom">bottom</a-radio-button>
    <a-radio-button value="start">start</a-radio-button>
    <a-radio-button value="end">end</a-radio-button>
  </a-radio-group>
  <a-tabs v-model:active-key="activeKey" :tab-placement="tabPlacement" animated>
    <a-tab-pane key="1" tab="Tab 1">Content of Tab 1</a-tab-pane>
    <a-tab-pane key="2" tab="Tab 2">Content of Tab 2</a-tab-pane>
    <a-tab-pane key="3" tab="Tab 3">Content of Tab 3</a-tab-pane>
  </a-tabs>
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import type { TabsProps } from '@hiltonkohler21/ant-design-vue';

const tabPlacement = ref<TabsProps['tabPlacement']>('top');
const activeKey = ref('1');
</script>
