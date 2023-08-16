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
    <div class="promotion-statistics">
      <div>
        <span style="font-size: 20px;">{{ promotionStatistics.lockFansCount }}</span>
        <p>累计锁粉数</p>
      </div>
      <div>
        ¥<span style="font-size: 20px;">{{ promotionStatistics.promoteAmount.split('.')[0] }}</span>.<span>{{ promotionStatistics.promoteAmount.split('.')[1] }}</span>
        <p>累计收益</p>
      </div>
    </div>
    <van-divider>推广大使的权益</van-divider>
    <p>
      1. 通过分享链接/二维码等形式，邀请新用户注册并发布一个需求，即可获得
      <van-tag plain type="danger" size="large">10 元奖励</van-tag> 。
    </p>
    <p>
      2. 推广人身份持续状态，被锁粉用户的任意消费订单，推广人均可获得
      <van-tag plain type="danger" size="large">订单成交额的 5% 的返佣</van-tag> 。
    </p>
    <van-divider>什么是“锁粉”机制？</van-divider>
    <p>
      只要通过你的分享链接/二维码等方式，进入 TutorHero 平台完成注册的用户即被你“锁粉”。被“锁粉”用户在 TutorHero 的所有消费行为，均会给你带来收益。
      <van-tag plain type="danger" size="large">“锁粉”关系终身有效，返佣次数没有限制</van-tag> 。
    </p>
    <van-divider>举例说明</van-divider>
    <p>
      1. 你邀请了小明注册 TutorHero，小明发布了一个需求，你将获得 <span style="font-weight: bold;">10 元奖励</span> 。
    </p>
    <p>
      2. 小明发布的课业需求，被小刚接单，小刚成功完成了需求，小明支付了 <span style="font-weight: bold;">1000 元</span>，你将获得 <span style="font-weight: bold;">50 元</span>的返佣。
    </p>
    <p>
      3. 小明在海外留学4年期间，在 TutorHero 平台累计消费 <span style="font-weight: bold;">100,000 元</span>，你将总共获得 <span style="font-weight: bold;">5,010 元</span>的收益。
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const promotionStatistics = ref({
  lockFansCount: 0,
  promoteAmount: '0.00'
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