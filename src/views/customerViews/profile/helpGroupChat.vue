<template>
  <div>
    <!-- <div class="promotion-statistics">
      <div>
        <span style="font-size: 20px;">{{ promotionStatistics.lockFansCount }}</span>
        <p>本月新锁粉</p>
      </div>
      <div>
        ¥<span style="font-size: 20px;">{{ promotionStatistics.promoteAmount.split('.')[0] }}</span>.<span>{{ promotionStatistics.promoteAmount.split('.')[1] }}</span>
        <p>本月收益</p>
      </div>
    </div> -->
    <van-divider>群的类别</van-divider>
    <van-grid :column-num="2">
      <van-grid-item text="二手互助群" />
      <van-grid-item text="租房互助群" />
      <van-grid-item text="专业学科群" />
      <van-grid-item text="硕士申请 DIY 群" />
      <van-grid-item text="实习/求职群" />
      <van-grid-item text="地域老乡群" />
    </van-grid>
    <van-divider>添加前须知</van-divider>
    <p style="text-align: center; color: red;">部分群会要求验证留学生身份</p>
    <van-divider>截图扫码 小助手拉你进群</van-divider>
    <div class="justify-center">
      <van-image width="70vw" src="https://oss.tutorhero.top/static/qr_code/TutorHero%20%E7%95%99%E5%AD%A6%E4%BA%92%E5%8A%A9%E7%A4%BE%E7%BE%A4.png" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { userGetInviteCount } from '@/api';
import { responseUnwrapper } from '@/utils/common';
import { ref } from 'vue';

const promotionStatistics = ref({
  lockFansCount: 0,
  promoteAmount: '0.00'
})

userGetInviteCount().then(res => {
  const data = responseUnwrapper(res)
  if (data) {
    promotionStatistics.value.lockFansCount = data
  }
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