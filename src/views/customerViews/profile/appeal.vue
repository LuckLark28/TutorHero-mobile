<template>
  <div>
    <div class="promotion-statistics">
      <div>
        <span style="font-size: 20px;">{{ appealStatistics.appealCount }}</span>
        <p>累计申诉</p>
      </div>
      <div>
        <span style="font-size: 20px;">{{  appealStatistics.appealSuccessRate }}%</span>
        <p>申诉成功率</p>
      </div>
    </div>
    <van-divider>扫码免费咨询</van-divider>
    <div class="justify-center">
      <van-image />
    </div>
    <van-divider>申诉说明</van-divider>
    <p></p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const appealStatistics = ref({
  appealCount: 0,
  appealSuccessRate: 90.23
})

</script>

<style scoped lang="less">
.promotion-statistics {
  margin-top: 20px;
  display: flex;
  justify-content: space-around;
  text-align: center;
  font-size: 18px;
  p {
    margin: 5px 0 0;
  }
}
</style>