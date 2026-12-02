<docs>
---
order: 0
compact: true
title:
  zh-CN: 基本
  en-US: Basic
---

## zh-CN

最简单的用法。

## en-US

The simplest usage.
</docs>

<template>
  <div
    ref="containerRef"
    :style="{ height: '200px', overflowY: 'auto', overscrollBehavior: 'contain' }"
  >
    <a-row>
      <a-col :span="16">
        <div
          id="basic-part-1"
          :style="{ height: '200px', background: 'rgba(255, 0, 0, 0.04)', padding: '8px 12px' }"
        >
          Part 1
        </div>
        <div
          id="basic-part-2"
          :style="{ height: '200px', background: 'rgba(0, 255, 0, 0.04)', padding: '8px 12px' }"
        >
          Part 2
        </div>
        <div
          id="basic-part-3"
          :style="{ height: '200px', background: 'rgba(0, 0, 255, 0.04)', padding: '8px 12px' }"
        >
          Part 3
        </div>
      </a-col>
      <a-col :span="8">
        <div :style="{ position: 'sticky', top: '0px', padding: '8px' }">
          <a-anchor :affix="false" :get-container="getContainer" :items="items" />
        </div>
      </a-col>
    </a-row>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import type { AnchorProps } from '@hiltonkohler21/ant-design-vue';

const containerRef = ref<HTMLDivElement | null>(null);
const getContainer = () => containerRef.value || window;

const items: AnchorProps['items'] = [
  {
    key: 'part-1',
    href: '#basic-part-1',
    title: 'Part 1',
  },
  {
    key: 'part-2',
    href: '#basic-part-2',
    title: 'Part 2',
  },
  {
    key: 'part-3',
    href: '#basic-part-3',
    title: 'Part 3',
  },
];
</script>
