<docs>
---
order: 99
debug: true
title:
  zh-CN: 组件 Token
  en-US: Component Token
---

## zh-CN

自定义 Dropdown 组件 Token。

## en-US

Customize Dropdown component tokens.

</docs>

<template>
  <a-config-provider :theme="themeConfig">
    <a-space orientation="vertical" size="middle">
      <a-dropdown :menu="{ items }">
        <a-button>
          <a-space>
            Custom Dropdown Token
            <DownOutlined />
          </a-space>
        </a-button>
      </a-dropdown>
      <InternalDropdown :menu="{ items }" />
    </a-space>
  </a-config-provider>
</template>

<script lang="ts" setup>
import { DownOutlined } from '@ant-design/icons-vue';
import { Dropdown } from '@hiltonkohler21/ant-design-vue';
import type { ConfigProviderProps, MenuProps } from '@hiltonkohler21/ant-design-vue';

const InternalDropdown = Dropdown._InternalPanelDoNotUseOrYouWillBeFired;

const items: MenuProps['items'] = [
  {
    key: '1',
    label: '1st menu item (paddingBlock: 12)',
  },
  {
    key: '2',
    label: '2nd menu item (zIndexPopup: 2000)',
  },
  {
    key: '3',
    label: '3rd menu item',
    danger: true,
  },
];

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    Dropdown: {
      paddingBlock: 12,
      zIndexPopup: 2000,
    },
  },
};
</script>
