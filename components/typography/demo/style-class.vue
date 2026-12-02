<docs>
---
order: 15
version: 4.3.0
title:
  zh-CN: 自定义语义结构的样式和类
  en-US: Custom semantic dom styling
---

## zh-CN

通过 `classNames` 和 `styles` 传入对象/函数可以自定义 Typography 的[语义化结构](#semantic-dom)样式（`root`、`actions`、`action`、`textarea`）。

## en-US

You can customize the [semantic dom](#semantic-dom) style of Typography (`root`, `actions`, `action`, `textarea`) by passing objects/functions through `classNames` and `styles`.
</docs>

<template>
  <a-space
    orientation="vertical"
    size="middle"
    class="demo-typography-style-class"
    style="width: 100%"
  >
    <a-typography-paragraph
      v-model:content="editableStr1"
      editable
      copyable
      :class-names="classNames"
      :styles="stylesObject"
    />
    <a-typography-paragraph
      v-model:content="editableStr2"
      editable
      copyable
      type="secondary"
      :class-names="classNames"
      :styles="stylesFn"
    />
  </a-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import type { TypographyProps } from '@hiltonkohler21/ant-design-vue';

const editableStr1 = ref(
  'Object semantic styles: click edit or copy to inspect actions & textarea.',
);
const editableStr2 = ref(
  'Function semantic styles: adapts styles dynamically based on component props.',
);

const classNames: TypographyProps['classNames'] = {
  root: 'demo-typography-semantic-root',
  actions: 'demo-typography-semantic-actions',
  action: 'demo-typography-semantic-action',
  textarea: 'demo-typography-semantic-textarea',
};

const stylesObject: TypographyProps['styles'] = {
  root: {
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid var(--ant-color-primary-border)',
    backgroundColor: 'var(--ant-color-primary-bg)',
    marginBottom: 0,
  },
  actions: {
    marginInlineStart: '8px',
  },
  action: {
    color: 'var(--ant-color-primary)',
  },
  textarea: {
    borderColor: 'var(--ant-color-primary)',
  },
};

const stylesFn: TypographyProps['styles'] = info => {
  const isSecondary = info.props.type === 'secondary';
  return {
    root: {
      padding: '12px 16px',
      borderRadius: '8px',
      border: isSecondary
        ? '1px dashed var(--ant-color-border)'
        : '1px solid var(--ant-color-border-secondary)',
      backgroundColor: 'var(--ant-color-fill-alter)',
      marginBottom: 0,
    },
    action: {
      color: 'var(--ant-color-info)',
    },
    textarea: {
      backgroundColor: 'var(--ant-color-bg-container)',
    },
  };
};
</script>

<style scoped>
.demo-typography-style-class :deep(.demo-typography-semantic-root) {
  transition: border-color 0.2s;
}
.demo-typography-style-class :deep(.demo-typography-semantic-action) {
  font-size: 15px;
}
</style>
