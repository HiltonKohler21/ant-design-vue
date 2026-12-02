<docs>
---
order: 99
debug: true
title:
  zh-CN: 组件 Token
  en-US: Component Token
---

## zh-CN

在局部滚动容器内自定义 BackTop 的 `zIndexPopup` 组件 Token。

## en-US

Customize BackTop `zIndexPopup` component token inside a local scrollable container.

</docs>

<template>
  <a-config-provider :theme="themeConfig">
    <div style="position: relative">
      <div
        ref="containerRef"
        :style="{
          height: '240px',
          overflow: 'auto',
          padding: '16px',
          border: '1px solid var(--ant-color-border-secondary, #f0f0f0)',
          borderRadius: '8px',
        }"
      >
        <p :style="{ color: 'var(--ant-color-text-secondary, #999)', fontSize: '14px' }">
          Scroll down to see BackTop rendered with
          <span :style="{ color: 'var(--ant-color-primary, #1677ff)' }">zIndexPopup: 2000</span>
          .
        </p>
        <div v-for="i in 30" :key="i" style="line-height: 28px">Scroll content line {{ i }}</div>
      </div>
      <a-back-top
        :target="() => containerRef"
        :visibility-height="50"
        :style="{ position: 'absolute', right: '24px', bottom: '24px' }"
      />
    </div>
  </a-config-provider>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import type { ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

const containerRef = ref<HTMLElement>();

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    BackTop: {
      zIndexPopup: 2000,
    },
  },
};
</script>
