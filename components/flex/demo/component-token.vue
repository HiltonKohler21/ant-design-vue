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
    <a-flex vertical gap="middle">
      <a-flex gap="small" wrap="wrap">
        <a-button type="primary">Small 1</a-button>
        <a-button>Small 2</a-button>
        <a-button type="dashed">Small 3</a-button>
      </a-flex>
      <a-flex gap="middle" wrap="wrap">
        <a-button type="primary">Middle 1</a-button>
        <a-button>Middle 2</a-button>
        <a-button type="dashed">Middle 3</a-button>
      </a-flex>
      <a-flex gap="large" wrap="wrap">
        <a-button type="primary">Large 1</a-button>
        <a-button>Large 2</a-button>
        <a-button type="dashed">Large 3</a-button>
      </a-flex>
    </a-flex>
  </a-config-provider>
</template>

<script lang="ts" setup>
import type { ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    Flex: {
      flexGapSM: 12,
      flexGap: 24,
      flexGapLG: 40,
    },
  },
};
</script>
