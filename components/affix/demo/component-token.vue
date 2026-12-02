<docs>
---
order: 99
debug: true
title:
  zh-CN: 组件 Token
  en-US: Component Token
---

## zh-CN

在局部滚动容器内自定义 Affix 的 `zIndexPopup` 组件 Token。

## en-US

Customize Affix `zIndexPopup` component token inside a local scrollable container.

</docs>

<template>
  <a-config-provider :theme="themeConfig">
    <div
      ref="containerRef"
      :style="{
        height: '200px',
        overflowY: 'auto',
        border: '1px solid var(--ant-color-border-secondary, #f0f0f0)',
        borderRadius: '8px',
        background: 'var(--ant-color-fill-alter, rgba(0, 0, 0, 0.02))',
      }"
    >
      <div :style="{ height: '480px', padding: '16px' }">
        <p :style="{ color: 'var(--ant-color-text-secondary, #666)', marginBottom: '24px' }">
          Scroll down inside this container to see Affix fixed with zIndexPopup: 20.
        </p>
        <a-affix :target="() => containerRef">
          <a-button type="primary">Fixed inside container (zIndexPopup: 20)</a-button>
        </a-affix>
        <div
          :style="{
            position: 'relative',
            zIndex: 15,
            marginTop: '48px',
            padding: '12px 16px',
            borderRadius: '6px',
            background: 'var(--ant-color-bg-container, #fff)',
            border: '1px dashed var(--ant-color-border, #d9d9d9)',
          }"
        >
          Layer with z-index: 15 (stays below Affix zIndexPopup: 20)
        </div>
      </div>
    </div>
  </a-config-provider>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import type { ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

const containerRef = ref<HTMLElement | null>(null);

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    Affix: {
      zIndexPopup: 20,
    },
  },
};
</script>
