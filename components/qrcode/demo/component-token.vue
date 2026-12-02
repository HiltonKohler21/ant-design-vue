<docs>
---
order: 11
debug: true
title:
  zh-CN: 组件 Token
  en-US: Component Token
---

## zh-CN

自定义组件 Token。

## en-US

Custom component token.
</docs>

<template>
  <a-config-provider :theme="themeConfig">
    <a-space wrap size="middle">
      <a-qrcode :value="value" status="expired" @refresh="handleRefresh" />
      <a-qrcode :value="value" status="scanned" />
      <a-qrcode :value="value" status="loading" />
    </a-space>
  </a-config-provider>
</template>

<script lang="ts" setup>
import { message } from '@hiltonkohler21/ant-design-vue';
import type { ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

const value = 'https://hiltonkohler21.github.io/ant-design-vue/';

const handleRefresh = () => {
  message.info('QRCode refreshed');
};

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    QRCode: {
      QRCodeCoverBackgroundColor: 'rgba(22, 119, 255, 0.88)',
      QRCodeTextColor: '#ffffff',
    },
  },
};
</script>
