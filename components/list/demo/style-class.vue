<docs>
---
order: 16
version: 4.3.0
title:
  zh-CN: 自定义语义结构的样式和类
  en-US: Custom semantic dom styling
---

## zh-CN

通过 `List.Item` 的 `classNames` 和 `styles` 传入对象/函数可以自定义列表项的[语义化结构](#semantic-dom)样式（`actions`、`extra`）。

## en-US

You can customize the [semantic dom](#semantic-dom) style of `List.Item` (`actions`, `extra`) by passing objects/functions through `classNames` and `styles`.
</docs>

<template>
  <a-space orientation="vertical" size="large" class="demo-list-style-class" style="width: 100%">
    <a-list item-layout="vertical" bordered :data-source="data">
      <template #renderItem="{ item, index }">
        <a-list-item :class-names="itemClassNames" :styles="index === 0 ? stylesObject : stylesFn">
          <template #actions>
            <span>
              <StarOutlined style="margin-inline-end: 6px" />
              {{ item.stars }}
            </span>
            <span>
              <LikeOutlined style="margin-inline-end: 6px" />
              {{ item.likes }}
            </span>
            <span>
              <MessageOutlined style="margin-inline-end: 6px" />
              {{ item.comments }}
            </span>
          </template>
          <template #extra>
            <img width="160" alt="preview" :src="item.cover" style="border-radius: 6px" />
          </template>
          <a-list-item-meta :description="item.description">
            <template #title>
              <a href="https://hiltonkohler21.github.io/ant-design-vue/">{{ item.title }}</a>
            </template>
            <template #avatar>
              <a-avatar :src="item.avatar" />
            </template>
          </a-list-item-meta>
          {{ item.content }}
        </a-list-item>
      </template>
    </a-list>
  </a-space>
</template>

<script lang="ts" setup>
import { LikeOutlined, MessageOutlined, StarOutlined } from '@ant-design/icons-vue';
import type { ListItemProps } from '@hiltonkohler21/ant-design-vue';

const avatarBlue =
  'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2232%22%20fill%3D%22%23e6f4ff%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2211%22%20fill%3D%22%231677ff%22%2F%3E%3Cpath%20d%3D%22M14%2055c2.5-11%209.5-17%2018-17s15.5%206%2018%2017%22%20fill%3D%22%231677ff%22%2F%3E%3C%2Fsvg%3E';
const avatarPurple =
  'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2232%22%20fill%3D%22%23f9f0ff%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2211%22%20fill%3D%22%23722ed1%22%2F%3E%3Cpath%20d%3D%22M14%2055c2.5-11%209.5-17%2018-17s15.5%206%2018%2017%22%20fill%3D%22%23722ed1%22%2F%3E%3C%2Fsvg%3E';
const coverBlue =
  'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%2096%22%3E%3Crect%20width%3D%22160%22%20height%3D%2296%22%20rx%3D%228%22%20fill%3D%22%231677ff%22%20fill-opacity%3D%220.14%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2242%22%20r%3D%2216%22%20fill%3D%22%231677ff%22%20fill-opacity%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M20%2080l34-28%2026%2020%2024-30%2036%2038z%22%20fill%3D%22%231677ff%22%20fill-opacity%3D%220.75%22%2F%3E%3C%2Fsvg%3E';
const coverPurple =
  'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20160%2096%22%3E%3Crect%20width%3D%22160%22%20height%3D%2296%22%20rx%3D%228%22%20fill%3D%22%23722ed1%22%20fill-opacity%3D%220.14%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2242%22%20r%3D%2216%22%20fill%3D%22%23722ed1%22%20fill-opacity%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M20%2080l34-28%2026%2020%2024-30%2036%2038z%22%20fill%3D%22%23722ed1%22%20fill-opacity%3D%220.75%22%2F%3E%3C%2Fsvg%3E';

const data = [
  {
    title: 'Static Object Semantic Styles',
    description: 'Ant Design Vue List.Item semantic styling via static object.',
    content: 'Customizes the actions bar and extra slot with object-based semantic styles.',
    avatar: avatarBlue,
    cover: coverBlue,
    stars: 156,
    likes: 88,
    comments: 12,
  },
  {
    title: 'Function Semantic Styles',
    description: 'Ant Design Vue List.Item semantic styling via callback function.',
    content: 'Computes semantic styles dynamically based on component props.',
    avatar: avatarPurple,
    cover: coverPurple,
    stars: 214,
    likes: 129,
    comments: 24,
  },
];

const itemClassNames: ListItemProps['classNames'] = {
  actions: 'demo-list-item-actions',
  extra: 'demo-list-item-extra',
};

const stylesObject: ListItemProps['styles'] = {
  actions: {
    padding: '4px 12px',
    borderRadius: '6px',
    backgroundColor: 'var(--ant-color-primary-bg)',
  },
  extra: {
    padding: '6px',
    borderRadius: '8px',
    border: '1px solid var(--ant-color-primary-border)',
  },
};

const stylesFn: ListItemProps['styles'] = info => ({
  actions: {
    padding: '4px 12px',
    borderRadius: '6px',
    backgroundColor: info.props.grid
      ? 'var(--ant-color-fill-secondary)'
      : 'var(--ant-color-fill-alter)',
  },
  extra: {
    padding: '6px',
    borderRadius: '8px',
    border: '1px dashed var(--ant-color-border)',
  },
});
</script>

<style scoped>
.demo-list-style-class :deep(.demo-list-item-actions) {
  display: inline-flex;
  align-items: center;
}
.demo-list-style-class :deep(.demo-list-item-extra) {
  display: flex;
  align-items: center;
}
</style>
