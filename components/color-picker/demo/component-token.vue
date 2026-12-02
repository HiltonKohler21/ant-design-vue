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
    <a-flex vertical gap="middle" align="start">
      <a-color-picker v-model:value="color" show-text :presets="presets" />
      <PureRenderColorPicker v-model:value="color" :presets="presets" />
    </a-flex>
  </a-config-provider>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { ColorPicker } from '@hiltonkohler21/ant-design-vue';
import type { ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

const PureRenderColorPicker = ColorPicker._InternalPanelDoNotUseOrYouWillBeFired;

const color = ref('#1677ff');

const presets = [
  {
    label: 'Recommended',
    colors: ['#1677ff', '#52c41a', '#faad14', '#f5222d', '#722ed1', '#13c2c2'],
  },
];

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    ColorPicker: {
      colorPickerWidth: 280,
      colorPickerHandlerSize: 20,
      colorPickerHandlerSizeSM: 14,
      colorPickerSliderHeight: 12,
      colorPickerPreviewSize: 36,
      colorPickerPresetColorSize: 28,
      colorPickerAlphaInputWidth: 52,
      colorBgElevated: '#f6ffed',
    },
  },
};
</script>
