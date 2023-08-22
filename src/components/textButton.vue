<template>
  <div>
    <van-button plain :size="size" :type="type" style="height: 14px;">
      {{ buttonText }}
    </van-button>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';

defineProps({
  type: {
    type: String as PropType<'primary' | 'warning' | 'danger'>,
    default: 'primary'
  },
  buttonText: {
    type: String,
    default: '主要按钮'
  },
  size: {
    type: String as PropType<'normal' | 'large' | 'small'>,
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