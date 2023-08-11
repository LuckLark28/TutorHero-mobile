<template>
  <div class="case-card">
    <div>
      <van-image :src="orderCase.files[0]" width="100%" />
    </div>
    <div style="padding: 2vw;">
      <van-text-ellipsis :content="orderCase.description" rows="2" />
    </div>
    
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Case } from '@/model/university';
import type { PropType } from 'vue'

defineProps({
  orderCase: {
    type: Object as PropType<Case>,
    required: true
  }
})




</script>

<style scoped lang="less">
.case-card {
  border-radius: 5px;
  max-width: 50vw;
  min-width: 50vw;
  background-color: white;
  overflow: hidden;
}
</style>