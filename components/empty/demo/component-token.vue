<docs>
---
order: 6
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
    <a-flex gap="large" wrap="wrap" align="center">
      <a-empty description="Default Empty (emptyImgHeight)" />
      <a-empty :image="simpleImage" description="Simple Empty (emptyImgHeightMD)" />
      <a-empty
        :image="simpleImage"
        class="ant-empty-small"
        description="Small Empty (emptyImgHeightSM)"
      />
    </a-flex>
  </a-config-provider>
</template>

<script lang="ts" setup>
import { Empty } from '@hiltonkohler21/ant-design-vue';
import type { ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

const simpleImage = Empty.PRESENTED_IMAGE_SIMPLE;

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    Empty: {
      emptyImgHeight: 140,
      emptyImgHeightMD: 64,
      emptyImgHeightSM: 48,
      colorTextDisabled: '#1677ff',
    },
  },
};
</script>
