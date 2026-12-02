<docs>
---
order: 20
title:
  zh-CN: 无边框
  en-US: Bordered-less
---

## zh-CN

无边框样式。

## en-US

Bordered-less style component.

</docs>

<template>
  <a-space orientation="vertical" :size="12">
    <a-date-picker v-model:value="value1" variant="borderless" />
    <a-date-picker v-model:value="value2" picker="week" variant="borderless" />
    <a-date-picker v-model:value="value3" picker="month" variant="borderless" />
    <a-date-picker v-model:value="value4" picker="quarter" variant="borderless" />
    <a-date-picker v-model:value="value5" picker="year" variant="borderless" />

    <a-range-picker v-model:value="value6" variant="borderless" />
    <a-range-picker v-model:value="value7" picker="week" variant="borderless" />
    <a-range-picker v-model:value="value8" picker="month" variant="borderless" />
    <a-range-picker v-model:value="value9" picker="year" variant="borderless" />
  </a-space>
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import type { Dayjs } from 'dayjs';
const value1 = ref<Dayjs>();
const value2 = ref<Dayjs>();
const value3 = ref<Dayjs>();
const value4 = ref<Dayjs>();
const value5 = ref<Dayjs>();
const value6 = ref<[Dayjs, Dayjs]>();
const value7 = ref<[Dayjs, Dayjs]>();
const value8 = ref<[Dayjs, Dayjs]>();
const value9 = ref<[Dayjs, Dayjs]>();
</script>
