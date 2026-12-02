<docs>
---
order: 12
version: 4.3.0
title:
  zh-CN: 自定义语义结构的样式和类
  en-US: Custom semantic dom styling
---

## zh-CN

通过 `classNames` 和 `styles` 传入对象/函数可以自定义 Layout 及 Sider 的[语义化结构](#semantic-dom)样式。

## en-US

You can customize the [semantic dom](#semantic-dom) style of Layout and Sider by passing objects/functions through `classNames` and `styles`.
</docs>

<template>
  <a-space orientation="vertical" :size="24" class="demo-layout-style-class" style="width: 100%">
    <a-layout :class-names="layoutClassNames" :styles="layoutStylesObject">
      <a-layout-header :styles="headerStyles">Header (Object styles)</a-layout-header>
      <a-layout-content :styles="contentStyles">Content</a-layout-content>
      <a-layout-footer :styles="footerStyles">Footer</a-layout-footer>
    </a-layout>

    <a-layout has-sider :class-names="layoutClassNames" :styles="layoutStylesFn">
      <a-layout-sider
        theme="light"
        :width="180"
        :class-names="siderClassNames"
        :styles="siderStylesFn"
      >
        <div style="padding: 16px; text-align: center">Sider (Function styles)</div>
      </a-layout-sider>
      <a-layout>
        <a-layout-header :styles="headerStyles">Header</a-layout-header>
        <a-layout-content :styles="contentStyles">Content with Sider</a-layout-content>
        <a-layout-footer :styles="footerStyles">Footer</a-layout-footer>
      </a-layout>
    </a-layout>
  </a-space>
</template>

<script lang="ts" setup>
import type { LayoutProps, SiderProps } from '@hiltonkohler21/ant-design-vue';

const layoutClassNames: LayoutProps['classNames'] = {
  root: 'demo-layout-semantic-root',
};

const layoutStylesObject: LayoutProps['styles'] = {
  root: {
    borderRadius: '8px',
    overflow: 'hidden',
    border: '1px solid var(--ant-color-primary-border, #91caff)',
  },
};

const layoutStylesFn: LayoutProps['styles'] = info => {
  if (info.props.hasSider) {
    return {
      root: {
        borderRadius: '8px',
        overflow: 'hidden',
        border: '1px dashed var(--ant-color-primary, #1677ff)',
      },
    };
  }
  return {};
};

const siderClassNames: SiderProps['classNames'] = {
  root: 'demo-layout-sider-root',
  body: 'demo-layout-sider-body',
};

const siderStylesFn: SiderProps['styles'] = info => {
  if (info.props.theme === 'light') {
    return {
      root: {
        backgroundColor: 'var(--ant-color-bg-container)',
        borderInlineEnd: '1px solid var(--ant-color-border-secondary)',
      },
      body: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--ant-color-text)',
      },
    };
  }
  return {};
};

const headerStyles: LayoutProps['styles'] = {
  root: {
    textAlign: 'center',
    color: '#fff',
    height: '56px',
    lineHeight: '56px',
    backgroundColor: 'var(--ant-color-primary, #1677ff)',
  },
};

const contentStyles: LayoutProps['styles'] = {
  root: {
    textAlign: 'center',
    minHeight: '96px',
    lineHeight: '96px',
    color: 'var(--ant-color-text)',
    backgroundColor: 'var(--ant-color-fill-alter)',
  },
};

const footerStyles: LayoutProps['styles'] = {
  root: {
    textAlign: 'center',
    padding: '12px 24px',
    color: 'var(--ant-color-text-secondary)',
    backgroundColor: 'var(--ant-color-bg-layout)',
  },
};
</script>

<style scoped>
.demo-layout-style-class :deep(.demo-layout-semantic-root) {
  box-shadow: var(--ant-box-shadow-tertiary);
}
.demo-layout-style-class :deep(.demo-layout-sider-body) {
  font-weight: 500;
}
</style>
