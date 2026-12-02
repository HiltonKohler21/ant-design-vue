<docs>
---
order: 16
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
    <a-space orientation="vertical" size="middle">
      <a-space wrap>
        <a-tooltip title="Custom colorBgDefault, maxWidth and zIndexPopup tooltip content.">
          <a-button type="primary">Hover me</a-button>
        </a-tooltip>
        <a-tooltip
          placement="right"
          title="Long tooltip text that wraps according to the custom maxWidth component token."
        >
          <a-button>Long text</a-button>
        </a-tooltip>
      </a-space>
      <InternalTooltip
        title="PurePanel preview with custom colorBgDefault and maxWidth token."
        placement="top"
      />
    </a-space>
  </a-config-provider>
</template>

<script lang="ts" setup>
import { Tooltip } from '@hiltonkohler21/ant-design-vue';
import type { ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

const InternalTooltip = Tooltip._InternalPanelDoNotUseOrYouWillBeFired;

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    Tooltip: {
      zIndexPopup: 2070,
      colorBgDefault: '#531dab',
      maxWidth: 180,
    },
  },
};
</script>
