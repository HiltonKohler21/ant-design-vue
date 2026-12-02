<docs>
---
order: 7
title:
  zh-CN: 回到顶部
  en-US: BackTop
---

## zh-CN

返回页面顶部的操作按钮。

## en-US

`BackTop` makes it easy to go back to the top of the page.

</docs>

<template>
  <div :style="{ position: 'relative' }">
    <div
      ref="scrollContainerRef"
      :style="{
        height: '220px',
        overflow: 'auto',
        padding: '16px',
        border: '1px solid var(--ant-color-border-secondary, rgba(0, 0, 0, 0.06))',
        borderRadius: '8px',
      }"
    >
      <p style="color: var(--ant-color-text-tertiary, #999)">向下滚动查看右下角回到顶部按钮</p>
      <div v-for="i in 30" :key="i" style="line-height: 28px">滚动内容行 {{ i }}</div>
    </div>
    <a-float-button-back-top
      :target="getTarget"
      :visibility-height="50"
      :style="{ position: 'absolute', insetInlineEnd: '24px', bottom: '24px' }"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const scrollContainerRef = ref<HTMLElement | null>(null);
const getTarget = () => scrollContainerRef.value || window;
</script>
