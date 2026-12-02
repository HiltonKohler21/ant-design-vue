<docs>
---
order: 1
title:
  zh-CN: 位置
  en-US: Placement
---

## zh-CN

通过 `dot-placement` 设置指示点位置，支持 `top`、`bottom`、`start`、`end` 四个方向。

## en-US

There are 4 dot placement options available via `dot-placement`: `top`, `bottom`, `start`, and `end`.
</docs>

<template>
  <a-radio-group v-model:value="dotPlacement" style="margin-bottom: 8px">
    <a-radio-button value="top">Top</a-radio-button>
    <a-radio-button value="bottom">Bottom</a-radio-button>
    <a-radio-button value="start">Start</a-radio-button>
    <a-radio-button value="end">End</a-radio-button>
  </a-radio-group>
  <a-carousel :dot-placement="dotPlacement">
    <div><h3>1</h3></div>
    <div><h3>2</h3></div>
    <div><h3>3</h3></div>
    <div><h3>4</h3></div>
  </a-carousel>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import type { CarouselProps } from '@hiltonkohler21/ant-design-vue';

const dotPlacement = ref<CarouselProps['dotPlacement']>('top');
</script>

<style scoped>
/* For demo */
:deep(.slick-slide) {
  text-align: center;
  height: 160px;
  line-height: 160px;
  background: #364d79;
  overflow: hidden;
}

:deep(.slick-slide h3) {
  color: #fff;
}
</style>
