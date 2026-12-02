<docs>
---
order: 99
debug: true
title:
  zh-CN: 组件 Token
  en-US: Component Token
---

## zh-CN

自定义 Tour 组件 Token（`zIndexPopup`、`closeBtnSize`、`primaryPrevBtnBg`、`primaryNextBtnHoverBg`）。

## en-US

Customize Tour component tokens (`zIndexPopup`, `closeBtnSize`, `primaryPrevBtnBg`, `primaryNextBtnHoverBg`).

</docs>

<template>
  <a-config-provider :theme="themeConfig">
    <a-space orientation="vertical" size="middle" style="width: 100%">
      <a-space>
        <a-button type="primary" @click="open = true">Begin Tour</a-button>
        <a-button ref="ref1">Step 1 Target</a-button>
        <a-button ref="ref2">Step 2 Target</a-button>
      </a-space>
      <a-tour :open="open" :steps="steps" @close="open = false" />
      <div
        :style="{
          display: 'flex',
          flexDirection: 'column',
          rowGap: '16px',
          padding: '12px',
          borderRadius: '8px',
          background: 'var(--ant-color-fill-alter, rgba(0, 0, 0, 0.04))',
        }"
      >
        <InternalPanel
          title="Default Panel"
          description="Configured closeBtnSize: 28 and zIndexPopup: 2000."
          :current="0"
          :total="2"
        />
        <InternalPanel
          type="primary"
          title="Primary Panel"
          description="Configured primaryPrevBtnBg and primaryNextBtnHoverBg."
          :current="1"
          :total="2"
        />
      </div>
    </a-space>
  </a-config-provider>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { Tour } from '@hiltonkohler21/ant-design-vue';
import type { ConfigProviderProps, TourProps } from '@hiltonkohler21/ant-design-vue';

const InternalPanel = Tour._InternalPanelDoNotUseOrYouWillBeFired;

const open = ref<boolean>(false);
const ref1 = ref<any>(null);
const ref2 = ref<any>(null);

const steps: TourProps['steps'] = [
  {
    title: 'Step 1',
    description: 'Tour step using custom closeBtnSize and zIndexPopup.',
    target: () => ref1.value?.$el,
  },
  {
    title: 'Step 2 (Primary)',
    description: 'Primary tour step using custom primaryPrevBtnBg and primaryNextBtnHoverBg.',
    type: 'primary',
    target: () => ref2.value?.$el,
  },
];

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    Tour: {
      zIndexPopup: 2000,
      closeBtnSize: 28,
      primaryPrevBtnBg: 'rgba(255, 255, 255, 0.25)',
      primaryNextBtnHoverBg: 'rgba(255, 255, 255, 0.85)',
    },
  },
};
</script>
