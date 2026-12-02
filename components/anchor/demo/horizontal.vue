<docs>
---
order: 1
compact: true
title:
  zh-CN: 横向 Anchor
  en-US: Horizontal Anchor
---

## zh-CN

横向 Anchor。

## en-US

Horizontally aligned anchors
</docs>

<template>
  <div
    ref="containerRef"
    :style="{
      height: '200px',
      overflowY: 'auto',
      position: 'relative',
      overscrollBehavior: 'contain',
    }"
  >
    <div
      :style="{
        position: 'sticky',
        top: '0px',
        zIndex: 1,
        padding: '12px 20px 4px',
        background: 'var(--component-background, #fff)',
      }"
    >
      <a-anchor
        direction="horizontal"
        :affix="false"
        :target-offset="48"
        :get-container="getContainer"
        :items="items"
      />
    </div>
    <div>
      <div
        id="horizontal-part-1"
        :style="{
          height: '200px',
          textAlign: 'center',
          paddingTop: '16px',
          background: 'rgba(0, 255, 0, 0.04)',
        }"
      >
        Part 1
      </div>
      <div
        id="horizontal-part-2"
        :style="{
          height: '200px',
          textAlign: 'center',
          paddingTop: '16px',
          background: 'rgba(0, 0, 255, 0.04)',
        }"
      >
        Part 2
      </div>
      <div
        id="horizontal-part-3"
        :style="{
          height: '200px',
          textAlign: 'center',
          paddingTop: '16px',
          background: 'rgba(250, 173, 20, 0.08)',
        }"
      >
        Part 3
      </div>
    </div>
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
    href: '#horizontal-part-1',
    title: 'Part 1',
  },
  {
    key: 'part-2',
    href: '#horizontal-part-2',
    title: 'Part 2',
  },
  {
    key: 'part-3',
    href: '#horizontal-part-3',
    title: 'Part 3',
  },
];
</script>
