<template>
  <demo-sort :cols="1">
    <basic />
    <simple />
    <customize />
    <config-provider />
    <style-class />
    <description />
    <component-token />
  </demo-sort>
</template>
<script lang="ts">
import Basic from './basic.vue';
import Simple from './simple.vue';
import Customize from './customize.vue';
import ConfigProvider from './config-provider.vue';
import StyleClass from './style-class.vue';
import Description from './description.vue';
import ComponentToken from './component-token.vue';
import CN from '../index.zh-CN.md';
import US from '../index.en-US.md';
import { defineComponent } from 'vue';
export default defineComponent({
  CN,
  US,
  components: {
    Basic,
    Simple,
    Customize,
    ConfigProvider,
    StyleClass,
    Description,
    ComponentToken,
  },
  setup() {
    return {};
  },
});
</script>
