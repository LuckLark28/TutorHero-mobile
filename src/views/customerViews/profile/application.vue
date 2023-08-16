<template>
  <div>
    <div class="promotion-statistics">
      <div>
        <span style="font-size: 20px;">{{ applicationStatistics.offerCount }}</span>个
        <p>累计 offer 数量</p>
      </div>
      <div>
        <span style="font-size: 20px;">{{  applicationStatistics.applicationCount }}</span>个
        <p>24fall 申请中</p>
      </div>
    </div>
    <van-divider>扫码加入 24fall 申请交流群</van-divider>
    <div class="justify-center">
      <van-image />
    </div>
    <van-divider>申请案例</van-divider>
    <p></p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const applicationStatistics = ref({
  offerCount: 0,
  applicationCount: 0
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