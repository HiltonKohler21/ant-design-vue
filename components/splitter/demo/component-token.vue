<docs>
---
order: 99
debug: true
title:
  zh-CN: 组件 Token
  en-US: Component Token
---

## zh-CN

自定义 Splitter 组件 Token（`splitBarSize`、`splitTriggerSize`、`splitBarDraggableSize`、`resizeSpinnerSize`）。

## en-US

Customize Splitter component tokens (`splitBarSize`, `splitTriggerSize`, `splitBarDraggableSize`, `resizeSpinnerSize`).

</docs>

<template>
  <a-config-provider :theme="themeConfig">
    <a-splitter
      :style="{
        height: '200px',
        border: '1px solid var(--ant-color-border-secondary, #f0f0f0)',
        borderRadius: '8px',
      }"
    >
      <a-splitter-panel default-size="40%" min="20%" max="70%" collapsible>
        <div style="padding: 16px">First Panel</div>
      </a-splitter-panel>
      <a-splitter-panel collapsible>
        <div style="padding: 16px">Second Panel</div>
      </a-splitter-panel>
    </a-splitter>
  </a-config-provider>
</template>

<script lang="ts" setup>
import type { ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    Splitter: {
      splitBarSize: 4,
      splitTriggerSize: 12,
      splitBarDraggableSize: 32,
      resizeSpinnerSize: 28,
    },
  },
};
</script>
