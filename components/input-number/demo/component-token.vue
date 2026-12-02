<docs>
---
order: 105
debug: true
title:
  zh-CN: 组件 Token
  en-US: Component Token
---

## zh-CN

自定义 InputNumber 组件 Token。

## en-US

Customize InputNumber component tokens.

</docs>

<template>
  <a-config-provider :theme="themeConfig">
    <a-space orientation="vertical" size="middle">
      <a-space wrap>
        <a-input-number v-model:value="value" />
        <a-input-number v-model:value="value" variant="filled" />
        <a-input-number v-model:value="value" prefix="￥" suffix="RMB" />
        <a-input-number v-model:value="value" mode="spinner" />
      </a-space>
    </a-space>
  </a-config-provider>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import type { ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

const value = ref<number>(100);

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    InputNumber: {
      controlWidth: 160,
      handleWidth: 32,
      handleFontSize: 10,
      handleVisible: true,
      activeBorderColor: '#722ed1',
      hoverBorderColor: '#9254de',
      handleHoverColor: '#722ed1',
      filledHandleBg: 'rgba(114, 46, 209, 0.12)',
    },
  },
};
</script>
