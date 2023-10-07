<template>
  <div>
    <van-image width="100vw" :src="getOssFile(image)" />
    
  </div>
</template>

<script setup lang="ts">
import { getOssFile } from '@/utils/file';
import { ref } from 'vue';

defineProps({
  image: {
    type: String,
    required: true
  }
})

</script>

<style scoped lang="less">

</style>