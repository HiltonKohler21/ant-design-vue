<docs>
---
order: 11
compact: true
debug: true
title:
  zh-CN: 组件 Token
  en-US: Component Token
---

## zh-CN

Component Token Debug.

## en-US

Component Token Debug.
</docs>

<template>
  <a-config-provider :theme="themeConfig">
    <div
      ref="containerRef"
      :style="{ height: '400px', overflowY: 'auto', overscrollBehavior: 'contain' }"
    >
      <a-row>
        <a-col :span="16">
          <div
            id="token-part-1"
            :style="{ height: '400px', background: 'rgba(255, 0, 0, 0.04)', padding: '8px 12px' }"
          >
            Part 1
          </div>
          <div
            id="token-part-2"
            :style="{ height: '400px', background: 'rgba(0, 255, 0, 0.04)', padding: '8px 12px' }"
          >
            Part 2
          </div>
          <div
            id="token-part-3"
            :style="{ height: '400px', background: 'rgba(0, 0, 255, 0.04)', padding: '8px 12px' }"
          >
            Part 3
          </div>
        </a-col>
        <a-col :span="8">
          <div :style="{ position: 'sticky', top: '0px' }">
            <a-anchor :affix="false" :get-container="getContainer" :items="items" />
          </div>
        </a-col>
      </a-row>
    </div>
  </a-config-provider>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import type { AnchorProps, ConfigProviderProps } from '@hiltonkohler21/ant-design-vue';

const containerRef = ref<HTMLDivElement | null>(null);
const getContainer = () => containerRef.value || window;

const items: AnchorProps['items'] = [
  {
    key: 'token-part-1',
    href: '#token-part-1',
    title: 'Part 1',
  },
  {
    key: 'token-part-2',
    href: '#token-part-2',
    title: 'Part 2',
  },
  {
    key: 'token-part-3',
    href: '#token-part-3',
    title: 'Part 3',
  },
];

const themeConfig: ConfigProviderProps['theme'] = {
  components: {
    Anchor: {
      linkPaddingBlock: 100,
      linkPaddingInlineStart: 50,
    },
  },
};
</script>
