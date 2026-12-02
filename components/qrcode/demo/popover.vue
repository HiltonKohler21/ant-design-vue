<docs>
---
order: 9
title:
  zh-CN: 高级用法
  en-US: Advanced Usage
---

## zh-CN

带气泡卡片的例子。

## en-US
With Popover.
</docs>

<template>
  <a-popover :styles="{ container: { padding: 0 } }">
    <template #content>
      <a-qrcode value="https://hiltonkohler21.github.io/ant-design-vue" :bordered="false" />
    </template>
    <img width="100" height="100" alt="Ant Design Vue" :src="logoSrc" />
  </a-popover>
</template>

<script lang="ts" setup>
const logoSrc =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='12' fill='%231677ff'/><path d='M18 46L32 16l14 30h-8l-6-13-6 13h-8z' fill='%23fff'/></svg>";
</script>
