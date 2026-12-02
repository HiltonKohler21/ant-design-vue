<docs>
---
order: 5
title:
  zh-CN: 图标
  en-US: Icon
---

## zh-CN

可口的图标让信息类型更加醒目。

## en-US

Decent icon make information more clear and more friendly.

</docs>

<template>
  <a-space orientation="vertical" style="width: 100%">
    <a-alert title="Success Tips" type="success" show-icon />
    <a-alert title="Informational Notes" type="info" show-icon />
    <a-alert title="Warning" type="warning" show-icon />
    <a-alert title="Error" type="error" show-icon />
    <a-alert
      title="Success Tips"
      description="Detailed description and advices about successful copywriting."
      type="success"
      show-icon
    />
    <a-alert
      title="Informational Notes"
      description="Additional description and informations about copywriting."
      type="info"
      show-icon
    />
    <a-alert
      title="Warning"
      description="This is a warning notice about copywriting."
      type="warning"
      show-icon
    />
    <a-alert
      title="Error"
      description="This is an error message about copywriting."
      type="error"
      show-icon
    />
  </a-space>
</template>
