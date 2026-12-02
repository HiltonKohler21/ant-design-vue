<docs>
---
order: 19
title:
  zh-CN: 登录框
  en-US: Login Form
---

## zh-CN

普通的登录框，可以容纳更多的元素。

## en-US

Normal login form which can contain more elements.

</docs>

<template>
  <a-form
    :model="formState"
    name="normal_login"
    style="max-width: 360px"
    @finish="onFinish"
    @finish-failed="onFinishFailed"
  >
    <a-form-item
      name="username"
      :rules="[{ required: true, message: 'Please input your Username!' }]"
    >
      <a-input v-model:value="formState.username" placeholder="Username">
        <template #prefix>
          <UserOutlined />
        </template>
      </a-input>
    </a-form-item>

    <a-form-item
      name="password"
      :rules="[{ required: true, message: 'Please input your Password!' }]"
    >
      <a-input-password v-model:value="formState.password" placeholder="Password">
        <template #prefix>
          <LockOutlined />
        </template>
      </a-input-password>
    </a-form-item>

    <a-form-item>
      <a-flex justify="space-between" align="center">
        <a-form-item name="remember" no-style>
          <a-checkbox v-model:checked="formState.remember">Remember me</a-checkbox>
        </a-form-item>
        <a href="" @click.prevent>Forgot password</a>
      </a-flex>
    </a-form-item>

    <a-form-item>
      <a-button block type="primary" html-type="submit">Log in</a-button>
      or
      <a href="" @click.prevent>Register now!</a>
    </a-form-item>
  </a-form>
</template>

<script lang="ts" setup>
import { reactive } from 'vue';
import { LockOutlined, UserOutlined } from '@ant-design/icons-vue';

interface FormState {
  username: string;
  password: string;
  remember: boolean;
}

const formState = reactive<FormState>({
  username: '',
  password: '',
  remember: true,
});

const onFinish = (values: FormState) => {
  console.log('Success:', values);
};

const onFinishFailed = (errorInfo: any) => {
  console.log('Failed:', errorInfo);
};
</script>
