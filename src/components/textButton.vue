<template>
  <div>
    <van-button plain :size="size" :type="type">
      {{ buttonText }}
    </van-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps({
  type: {
    type: String,
    default: 'primary'
  },
  buttonText: {
    type: String,
    default: '主要按钮'
  },
  size: {
    type: String,
    default: 'normal'
  }
})

</script>

<style scoped lang="less">
:deep(.van-button) {
  border: transparent;
  border-radius: 10px;
}
</style>