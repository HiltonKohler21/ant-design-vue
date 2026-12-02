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
    <div
      :style="{
        position: 'relative',
        height: '220px',
        padding: '16px',
        border: '1px solid var(--ant-color-border-secondary, rgba(0, 0, 0, 0.06))',
        borderRadius: '8px',
      }"
    >
      <span :style="{ color: 'var(--ant-color-text-secondary)' }">
        FloatButton with custom Component Token (zIndexPopup, colorPrimary, controlHeightLG)
      </span>
      <a-float-button
        type="primary"
        tooltip="Primary FloatButton"
        :style="{ position: 'absolute', insetInlineEnd: '96px', bottom: '24px' }"
      >
        <template #icon>
          <QuestionCircleOutlined />
        </template>
      </a-float-button>
      <a-float-button-group
        shape="square"
        :style="{ position: 'absolute', insetInlineEnd: '24px', bottom: '24px' }"
      >
        <a-float-button content="HELP">
          <template #icon>
            <FileTextOutlined />
          </template>
        </a-float-button>
        <a-float-button type="primary">
          <template #icon>
            <CustomerServiceOutlined />
          </template>
        </a-float-button>
      </a-float-button-group>
    </div>
  </a-config-provider>
</template>

<script lang="ts" setup>
import {
  CustomerServiceOutlined,
  FileTextOutlined,
  QuestionCircleOutlined,
} from '@ant-design/icons-vue';
import type { ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    FloatButton: {
      zIndexPopup: 2000,
      colorPrimary: '#722ed1',
      colorPrimaryHover: '#9254de',
      controlHeightLG: 48,
      borderRadiusLG: 12,
    },
  },
};
</script>
