<docs>
---
order: 99
debug: true
title:
  zh-CN: 组件 Token
  en-US: Component Token
---

## zh-CN

自定义 Spin 组件 Token。

## en-US

Customize Spin component tokens.

</docs>

<template>
  <a-config-provider :theme="themeConfig">
    <a-space orientation="vertical" size="large" style="width: 100%">
      <a-space size="large">
        <a-spin size="small" />
        <a-spin />
        <a-spin size="large" />
      </a-space>
      <a-spin description="Loading...">
        <a-alert
          type="info"
          title="Custom Spin Token"
          description="Configured dotSizeSM, dotSize, dotSizeLG, and contentHeight via ConfigProvider."
        />
      </a-spin>
    </a-space>
  </a-config-provider>
</template>

<script lang="ts" setup>
import type { ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    Spin: {
      dotSizeSM: 16,
      dotSize: 28,
      dotSizeLG: 48,
      contentHeight: 300,
    },
  },
};
</script>
