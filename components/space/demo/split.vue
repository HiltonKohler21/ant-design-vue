<docs>
---
order: 5
title:
  zh-CN: 分隔符
  en-US: Separator
---

## zh-CN

相邻组件分隔符，支持通过 `separator` 属性或 `#separator` 插槽设置。

## en-US

Crowded components separator, configurable via `separator` prop or `#separator` slot.

</docs>

<template>
  <a-space orientation="vertical" size="middle">
    <a-space>
      <template #separator>
        <a-divider orientation="vertical" />
      </template>
      <a-typography-link>Link</a-typography-link>
      <a-typography-link>Link</a-typography-link>
      <a-typography-link>Link</a-typography-link>
    </a-space>
    <a-space separator="/">
      <a-typography-link>Home</a-typography-link>
      <a-typography-link>Components</a-typography-link>
      <a-typography-link>Space</a-typography-link>
    </a-space>
  </a-space>
</template>
