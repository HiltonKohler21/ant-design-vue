<docs>
---
order: 3
title:
  zh-CN: 内容文字
  en-US: Content
---

## zh-CN

可以通过 `content` 属性或 `#content` 插槽设置文字内容（替代已废弃的 `description`）。

> 仅当 `shape` 属性为 `square` 时支持。由于空间较小，推荐使用比较精简的双数文字。

## en-US

Setting `content` prop or `#content` slot to show FloatButton with text content (replaces deprecated `description`).

> Supported only when `shape` is `square`. Due to narrow space for text, short text is recommended.
</docs>

<template>
  <a-float-button
    shape="square"
    content="HELP INFO"
    :style="{
      insetInlineEnd: '24px',
    }"
  >
    <template #icon>
      <FileTextOutlined />
    </template>
  </a-float-button>

  <a-float-button
    shape="square"
    content="HELP INFO"
    :style="{
      insetInlineEnd: '94px',
    }"
  />

  <a-float-button
    shape="square"
    :style="{
      insetInlineEnd: '164px',
    }"
  >
    <template #icon>
      <FileTextOutlined />
    </template>
    <template #content>HELP</template>
  </a-float-button>
</template>

<script lang="ts" setup>
import { FileTextOutlined } from '@ant-design/icons-vue';
</script>
