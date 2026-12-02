<docs>
---
order: 5.5
title:
  zh-CN: 大数据量
  en-US: Large data
---

## zh-CN

结合分页和单向模式处理大数据量穿梭框。

## en-US

Handle a large dataset in Transfer with pagination and one-way mode toggles.

</docs>

<template>
  <a-space orientation="vertical" size="middle">
    <a-transfer
      v-model:target-keys="targetKeys"
      :data-source="mockData"
      :one-way="oneWay"
      :pagination="usePagination"
      :render="item => item.title"
      show-search
      @change="handleChange"
    />
    <a-space>
      <a-switch v-model:checked="oneWay" un-checked-children="oneWay" checked-children="oneWay" />
      <a-switch
        v-model:checked="usePagination"
        un-checked-children="pagination"
        checked-children="pagination"
      />
    </a-space>
  </a-space>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import type { TransferProps } from '@hiltonkohler21/ant-design-vue';

interface RecordType {
  key: string;
  title: string;
  description: string;
  chosen: boolean;
}

const mockData = ref<RecordType[]>([]);
const targetKeys = ref<string[]>([]);
const oneWay = ref<boolean>(false);
const usePagination = ref<boolean>(true);

const initData = () => {
  const keys: string[] = [];
  const data: RecordType[] = [];
  for (let i = 0; i < 2000; i++) {
    const chosen = i % 3 > 1;
    const item: RecordType = {
      key: i.toString(),
      title: `content${i + 1}`,
      description: `description of content${i + 1}`,
      chosen,
    };
    if (chosen) {
      keys.push(item.key);
    }
    data.push(item);
  }
  mockData.value = data;
  targetKeys.value = keys;
};

onMounted(() => {
  initData();
});

const handleChange: TransferProps['onChange'] = (newTargetKeys, direction, moveKeys) => {
  console.log(newTargetKeys, direction, moveKeys);
};
</script>
