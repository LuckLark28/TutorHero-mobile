<template>
  <div class="nav-page">
    <van-nav-bar
      left-text="返回"
      left-arrow
      title="报价详情"
      @click-left="routerStore.backToLastPage"
      class="nav-bar"
      fixed
    />
    <div v-if="offerData" class="nav-page__content">
      <van-notice-bar
        left-icon="volume-o"
        text="提交订单前，记得和 Tutor 聊一下（点击头像）噢！"
      />
      <div class="tutor-info" @click="handleShowTutorProfile">
        <van-row>
          <van-col :span="5">
            <div>
              <van-image fit="cover" :src="offerData.tutorBasicInfo.avatar" width="70" height="70" radius="10px" />
            </div>
          </van-col>
          <van-col :span="18" :offset="0">
            <h3 style="color: black;">
              {{ offerData.tutorBasicInfo.nickname }}
              <van-tag plain type="primary">{{ offerData.tutorBasicInfo.level }}</van-tag>
            </h3>
            <div class="education-info">
              {{ offerData.tutorBasicInfo.highestEducation.universityBasicInfo.chineseName }}
              -
              {{ offerData.tutorBasicInfo.highestEducation.degree }}
              <van-tag type="warning" plain>已认证</van-tag>
            </div>
            <van-space style="margin-top: 5px;">
              <van-tag type="danger">综合评分 {{ tutorProfileStore.statistics.averageRate }}</van-tag>
              <van-tag type="warning">{{ tutorProfileStore.statistics.wants + ' 人沟通想要～' }}</van-tag>
            </van-space>
          </van-col>
          <!-- <van-col :span="3">
            <div style="display: flex; justify-content: center; align-items: center; height: 100%;">
              <van-icon name="chat-o" size="20" />
            </div>
          </van-col> -->
        </van-row>
      </div>
      <div class="offer-detail">
        <van-text-ellipsis :content="offerData.description" rows="3" expand-text="展开" collapse-text="收起" style="font-size: 14px;" />
        <div style="display: flex; flex-wrap: wrap; justify-content: left; margin-top: 5px;">
          <van-tag
            v-for="(tag, index) in renderExtraFields!(offerData.extraFields!, ['country', 'degree', 'lessonCount', 'homeworkCount'])"
            :key="index"
            style="margin: 5px 4px 5px 0"
            type="primary"
          >
            {{ tag }}
          </van-tag>
        </div>
      </div>
      <van-cell title="价格" :value="currencyStrFormat(offerData.price)" />
      <van-cell :value="currencyFormat(currency(offerData.price).multiply(currency(.05)))">
        <template #title>
          <span class="custom-title">服务费</span>
          <van-icon name="question-o" @click="showToast('服务费是针对银行的转账的手续费以及平台的技术服务费，占订单额的 5%')" />
        </template>
      </van-cell>
      <van-cell title="优惠券" value="2 张可用" is-link />
      <van-submit-bar 
        :hidden="routerStore.lastPage !== 'offer-detail'" 
        :price="currency(offerData.price).multiply(currency(1.05)).intValue" 
        button-text="提交订单" 
        @submit="onSubmitOrder"
        v-if="offerData.status === '待接受'"
      />
    </div>
    <transition name="right-to-left">
      <tutorDetail v-if="routerStore.pageHistory.includes('tutor-detail')"  />
    </transition>
    <van-popup
      v-model:show="showCouponList"
      round
      position="bottom"
      style="height: 90%; padding-top: 4px;"
    >
    </van-popup>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import currency from 'currency.js';
import { showToast, type CouponInfo } from 'vant';
import { currencyStrFormat, currencyFormat, responseUnwrapper } from '@/utils/common';
import type { PropType } from 'vue';
import type { CustomOffer } from '@/model';
import { renderPriceExtraFields } from '@/utils/offer';
import { useRouterStore } from '@/stores/routerStore';
import tutorDetail from '@/views/customerViews/tutorList/tutorDetail.vue';
import { useTutorProfileStore } from '@/stores/tutorProfile';
import { tutorGetProfile } from '@/api'
import { useWalletStore } from '@/stores/walletStore';

const routerStore = useRouterStore()
const walletStore = useWalletStore()

const couponList = ref<CouponInfo[]>(walletStore.couponList.map(e => {
  return {
    id: e.id,
    name: e.coupon.name,
    condition: '无门槛',
    startAt: Number(e.timeCreated),
    endAt: Number(e.timeExpired),
    description: e.coupon.description,
    value: e.coupon.rate!,
    unitDesc: '折'
  }
}))

const props = defineProps({
  offerData: {
    type: Object as PropType<CustomOffer>,
    required: true
  }
})

// eslint-disable-next-line vue/no-setup-props-destructure
const renderExtraFields: Function = renderPriceExtraFields(props.offerData.businessType)

// const activeNames = 

const tutorProfileStore = useTutorProfileStore()
// eslint-disable-next-line vue/no-setup-props-destructure
tutorGetProfile(props.offerData.tutorBasicInfo.id).then(res => {
  const data = responseUnwrapper(res)
  if (data) {
    tutorProfileStore.setTutorProfile(data)
  }
})
const handleShowTutorProfile = () => {
  routerStore.pageHistory.push('tutor-detail')
}

const chosenCoupon = ref()
const showCouponList = ref(false)

const onSubmitOrder = () => {

}

</script>

<style scoped lang="less">
.tutor-info {
  padding: 10px;
  .education-info {
    font-size: 14px; 
    color: var(--el-text-color-primary);
  }
}
p, h3 {
  margin: 0;
}
.offer-detail {
  padding: 10px;
}
</style>