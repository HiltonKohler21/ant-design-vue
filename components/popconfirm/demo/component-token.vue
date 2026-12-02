<docs>
---
order: 99
debug: true
title:
  zh-CN: 组件 Token
  en-US: Component Token
---

## zh-CN

自定义 Popconfirm 组件 Token。

## en-US

Customize Popconfirm component tokens.

</docs>

<template>
  <a-config-provider :theme="themeConfig">
    <a-space orientation="vertical" size="middle">
      <a-popconfirm
        title="Delete the task"
        description="Popconfirm uses zIndexPopup: 2000 from component token."
        ok-text="Yes"
        cancel-text="No"
      >
        <a-button type="primary">Open Popconfirm (zIndexPopup: 2000)</a-button>
      </a-popconfirm>
      <InternalPopconfirm
        title="Component Token Preview"
        description="Configured zIndexPopup: 2000 via ConfigProvider."
      />
    </a-space>
  </a-config-provider>
</template>

<script lang="ts" setup>
import { Popconfirm } from '@hiltonkohler21/ant-design-vue';
import type { ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

const InternalPopconfirm = Popconfirm._InternalPanelDoNotUseOrYouWillBeFired;

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    Popconfirm: {
      zIndexPopup: 2000,
    },
  },
};
</script>
