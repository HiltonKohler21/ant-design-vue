<docs>
---
order: 6
title:
  zh-CN: 顶部公告
  en-US: Banner
---

## zh-CN

最简单的用法，适用于简短的警告提示。

## en-US

Display Alert as a banner at top of page.

</docs>

<template>
  <a-space orientation="vertical" style="width: 100%">
    <a-alert title="Warning text" banner />
    <a-alert
      title="Very long warning text warning text text text text text text text"
      banner
      closable
    />
    <a-alert :show-icon="false" title="Warning text without icon" banner />
    <a-alert type="error" title="Error text" banner />
  </a-space>
</template>
