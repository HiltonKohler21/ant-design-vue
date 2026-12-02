<docs>
---
order: 5
compact: true
title:
  zh-CN: 设置锚点滚动偏移量
  en-US: Set Anchor scroll offset
---

## zh-CN

锚点目标滚动到屏幕正中间。

## en-US

Anchor target scroll to screen center.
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
    <a-row>
      <a-col :span="18">
        <div ref="topRef" :style="fixedHeaderStyle">
          <div>Fixed Top Block</div>
        </div>
        <div
          id="offset-part-1"
          :style="{ height: '200px', background: 'rgba(255, 0, 0, 0.04)', padding: '8px 12px' }"
        >
          Part 1
        </div>
        <div
          id="offset-part-2"
          :style="{ height: '200px', background: 'rgba(0, 255, 0, 0.04)', padding: '8px 12px' }"
        >
          Part 2
        </div>
        <div
          id="offset-part-3"
          :style="{ height: '200px', background: 'rgba(0, 0, 255, 0.04)', padding: '8px 12px' }"
        >
          Part 3
        </div>
      </a-col>
      <a-col :span="6">
        <div :style="{ position: 'sticky', top: '0px', padding: '8px' }">
          <a-anchor
            :affix="false"
            :target-offset="targetOffset"
            :get-container="getContainer"
            :items="items"
          />
        </div>
      </a-col>
    </a-row>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import type { CSSProperties } from 'vue';
import type { AnchorProps } from '@hiltonkohler21/ant-design-vue';

const containerRef = ref<HTMLDivElement | null>(null);
const topRef = ref<HTMLDivElement | null>(null);
const targetOffset = ref<number | undefined>(undefined);
const getContainer = () => containerRef.value || window;

onMounted(() => {
  targetOffset.value = topRef.value?.clientHeight;
});

const fixedHeaderStyle: CSSProperties = {
  height: '60px',
  backgroundColor: 'rgba(0, 0, 0, 0.85)',
  position: 'sticky',
  top: '0px',
  zIndex: 1,
  color: '#fff',
  padding: '8px 12px',
  fontSize: '12px',
};

const items: AnchorProps['items'] = [
  { key: 'part-1', href: '#offset-part-1', title: 'Part 1' },
  { key: 'part-2', href: '#offset-part-2', title: 'Part 2' },
  { key: 'part-3', href: '#offset-part-3', title: 'Part 3' },
];
</script>
