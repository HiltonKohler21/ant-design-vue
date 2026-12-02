<template>
  <demo-sort>
    <Base />
    <Icon />
    <Status />
    <CustomStatusRender />
    <CustomType />
    <CustomSize />
    <CustomColor />
    <Download />
    <ErrorLevel />
    <Popover />
    <StyleClass />
    <ComponentToken />
  </demo-sort>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import CN from '../index.zh-CN.md';
import US from '../index.en-US.md';
import Base from './base.vue';
import Icon from './icon.vue';
import Status from './status.vue';
import CustomStatusRender from './custom-status-render.vue';
import CustomType from './customType.vue';
import CustomSize from './customSize.vue';
import CustomColor from './customColor.vue';
import Download from './download.vue';
import ErrorLevel from './errorLevel.vue';
import Popover from './popover.vue';
import StyleClass from './style-class.vue';
import ComponentToken from './component-token.vue';

export default defineComponent({
  components: {
    Base,
    Icon,
    Status,
    CustomStatusRender,
    CustomType,
    CustomSize,
    CustomColor,
    Download,
    ErrorLevel,
    Popover,
    StyleClass,
    ComponentToken,
  },
  category: 'Components',
  subtitle: '二维码',
  type: 'Data Display',
  title: 'QRCode',
  CN,
  US,
});
</script>
