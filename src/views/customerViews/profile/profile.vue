<template>
  <div class="wrapper">
    <div class="basic-info">
      <van-row>
        <van-col :span="6">
          <van-image :src="userInfo.avatar" radius="20" width="80" height="80" />
        </van-col>
        <van-col :span="18">
          <h2 class="nickname">{{ userInfo.nickname }}</h2>
          <p class="ip-info">IP 属地：中国</p>
          <div style="display: flex; justify-content: right;">
            <van-button type="default" round style="height: 30px; margin-right: 10px; padding: 0 10px;">编辑资料</van-button>
            <van-button round style="height: 30px; width: 30px;">
              <van-icon name="setting-o" />
            </van-button>
          </div>
          <!-- <p class="education">
            你已连续签到 1 天
          </p> -->
        </van-col>
        <van-col :span="6">
          <div style="display: flex; justify-content: space-between; font-size: 12px;;">
            <!-- <div style="text-align: center;">
              <van-icon name="service-o" size="20" />
              <p style="margin: 0;">编辑资料</p>
            </div>
            <div style="text-align: center;">
              <van-icon name="setting-o" size="20" />
              <p style="margin: 0;">设置</p>
            </div> -->
          </div>
        </van-col>
      </van-row>
    </div>
    <div class="notice-bar">
      <div>
        <van-tag plain type="danger" size="large">推广人计划</van-tag>
        <span style="margin-left: 10px;">查看校园推广人权益</span>
      </div>
      <van-button round type="warning" style="width: 80px; height: 25px; margin-top: 2px;">去看看</van-button>
    </div>
    <div class="account-action">
      <div>
        ¥<span style="font-size: 20px;">{{ balance.split('.')[0] }}</span>.<span>{{ balance.split('.')[1] }}</span>
        <p>钱包余额</p>
      </div>
      <div>
        <span style="font-size: 20px;">{{ coupon.length }}</span><span>张</span>
        <p>优惠券</p>
      </div>
      <div>
        <span style="font-size: 20px;">{{ attendanceCount }}</span>天
        <p>累计签到</p>
      </div>
      <div>
        ¥<span style="font-size: 20px;">{{ promoteAmount.split('.')[0] }}</span>.<span>{{ promoteAmount.split('.')[1] }}</span>
        <p>累计推广收益</p>
      </div>
    </div>
    <div class="order-section">
      <h3 class="order-section__title">我的需求</h3>
      <div class="order-section__content">
        <div>
          <van-icon name="paid" size="30" />
          <p>竞价中</p>
        </div>
        <div>
          <van-icon name="send-gift-o" size="30" />
          <p>待交付</p>
        </div>
        <div>
          <van-icon name="passed" size="30" />
          <p>待签收</p>
        </div>
        <div>
          <van-icon name="comment-o" size="30" />
          <p>待评价</p>
        </div>
        <div>
          <van-icon name="refund-o" size="30" />
          <p>退款/售后</p>
        </div>
      </div>
    </div>
    <div class="link-cell">
      <van-grid>
        <!-- <van-grid-item>
          <van-image
            src="https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg"
          />
          <p style="margin: 10px 0; font-size: 12px;">分享助力</p>
        </van-grid-item> -->
        <van-grid-item icon="photo-o" text="留学申诉" />
        <van-grid-item icon="photo-o" text="硕士申请" />
        <van-grid-item icon="photo-o" text="旅游/签证" />
        <van-grid-item icon="photo-o" text="校招/实习" />
      </van-grid>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useLoginStore } from '@/stores/loginStore';
import { storeToRefs } from 'pinia';
import { currencyStrFormat } from '@/utils/common';

const loginStore = useLoginStore()
const { userInfo } = storeToRefs(loginStore)

const balance = ref(currencyStrFormat(1000, ''))
const coupon = ref([1])
const attendanceCount = ref(3)
const promoteAmount = ref(currencyStrFormat(2000, ''))

</script>

<style scoped lang="less">
.wrapper {
  height: 100vh;
  background-color: #eff2f5;
}
.basic-info {
  padding: calc(env(safe-area-inset-top) + 20px) 20px 10px;
  background-color: var(--el-color-primary-light-3);
  .nickname {
    margin: 0;
    font-size: 20px;
    font-weight: 600;
  }
  .ip-info {
    margin: 0;
    font-size: 14px;
    color: var(--el-text-color-primary);
  }
}
.notice-bar {
  display: flex; 
  justify-content: space-between;
  padding: 5px 20px;
  line-height: 30px;
  background-color: var(--el-color-warning-light-7);
  font-size: 14px;
}
.account-action {
  margin-top: 20px;
  display: flex;
  justify-content: space-around;
  text-align: center;
  font-size: 14px;
  p {
    margin: 5px 0 0;
  }
}
.order-section {
  width: 96vw;
  margin: 20px auto;
  padding: 10px 0;
  border-radius: 10px;
  box-shadow: 2px 2px 5px 3px #ccc;
  background-color: white;
  .order-section__title {
    margin: 0;
    padding: 0 10px;
    font-size: 16px;
    font-weight: 500;
  }
  .order-section__content {
    margin-top: 10px;
    display: flex;
    justify-content: space-around;
    text-align: center;
    font-size: 14px;
  }
  p {
    margin: 5px 0 0;
  }
}
:deep(.van-button) {
  padding: 0px;
}
:deep(.van-cell-group--inset) {
  margin: 5px;
}
</style>