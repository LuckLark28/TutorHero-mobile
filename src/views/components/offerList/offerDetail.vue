<template>
  <div class="nav-page" v-touch:swipe.right="routerStore.backToLastPage" v-on:touchmove.stop>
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
        <van-row :gutter="20">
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
              <van-tag type="danger" v-if="tutorProfileStore.statistics.rateCount > 0">
                综合评分 {{ tutorProfileStore.statistics.averageRate }}
              </van-tag>
              <van-tag v-else>暂无评分</van-tag>
              <van-tag type="warning" v-if="tutorProfileStore.statistics.wants > 0">{{ tutorProfileStore.statistics.wants + ' 人沟通想要～' }}</van-tag>
            </van-space>
          </van-col>
          <!-- <van-col :span="3">
            <div style="display: flex; justify-content: center; align-items: center; height: 100%;">
              <van-icon name="chat-o" size="20" />
            </div>
          </van-col> -->
        </van-row>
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
      </div>
      <div class="demand-detail" v-if="demandDetail">
        <van-divider>需求描述</van-divider>
        <van-text-ellipsis
          rows="3"
          :content="demandDetail.description"
          expand-text="展开"
          collapse-text="收起"
        />
        <van-divider>相关附件</van-divider>
        <template v-for="(image, index) in demandDetail.fileUrls" :key="index">
          <van-image
            v-if="getFileType(image) === 'image'"
            :src="image"
            fit="cover"
            width="65"
            height="65"
          />
          <van-image
            v-else
            :src="mapFileTypeToDefaultIcon(mapFileNameToMimeType(image))"
            fit="cover"
            width="65"
            height="65"
          />
        </template>
        <van-empty
          :image="getAssetsFile('static/empty-image.png')" 
          image-size="80" 
          description="没有其他附件" 
          v-if="demandDetail.fileUrls.length === 0" style="padding: 0;"
        />
      </div>
      <van-cell-group inset>
        <van-cell title="价格" :value="currencyStrFormat(offerData.price)" />
        <van-cell :value="currencyFormat(currency(offerData.price).multiply(currency(.05)))">
          <template #title>
            <span class="custom-title">服务费</span>
            <van-icon name="question-o" @click="showToast('服务费是针对银行的转账的手续费以及平台的技术服务费，占订单额的 5%')" />
          </template>
        </van-cell>
      </van-cell-group>
      <van-submit-bar 
        :hidden="routerStore.lastPage !== 'offer-detail'" 
        :price="paymentStore.customerViewPrice.intValue" 
        button-text="提交订单" 
        @submit="orderPayVisible = true"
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
      style="height: 80vh; padding-top: 4px;"
    >
      <h3 style="text-align: center; margin: 20px 0;">选择优惠券</h3>
      <div 
        class="coupon-card" 
        :class="{ 'coupon-selected': selectedCoupon?.id === coupon.id }" 
        v-for="(coupon, index) in walletStore.couponList" 
        :key="index"
        @click="handleChooseCoupon(coupon)"
      >
        <h3>{{ coupon.coupon.name }}</h3>
        <van-divider />
        <p>{{ coupon.coupon.description }}</p>
        <van-tag type="primary" size="large" plain>有效期至：{{ tsToStr(coupon.timeExpired) }}</van-tag>
      </div>
      <van-empty
        :image="getAssetsFile('static/empty-image.png')"
        image-size="80"
        description="暂无优惠券"
        v-if="walletStore.couponList.length === 0"
      />
    </van-popup>
    <van-popup size="large" v-model:show="orderPayVisible" position="bottom" style="height: 80vh; padding-top: 4px; background-color: var(--global-background-color);" round>
      <h3 style="text-align: center; margin-top: 10px;">支付确认</h3>
      <van-cell-group inset style="margin-top: 20px;">
        <van-cell title="价格" :value="currencyStrFormat(offerData.price)" />
        <van-cell :value="currencyFormat(currency(offerData.price).multiply(currency(.05)))">
          <template #title>
            <span class="custom-title">服务费</span>
            <van-icon name="question-o" @click="showToast('服务费是针对银行的转账的手续费以及平台的技术服务费，占订单额的 5%')" />
          </template>
        </van-cell>
        <van-cell 
          title="优惠券" 
          :value="couponCellValue" 
          :is-link="selectedCoupon === undefined"
          @click="showCouponList = true"
        />
      </van-cell-group>
      <van-radio-group v-model="balanceFirst">
        <van-cell-group inset style="margin-top: 10px;" v-if="!balanceEnough">
          <van-cell :title="'余额优先: ' + currencyStrFormat(walletStore.walletAccount.balance)" clickable @click="handleToggleBalanceFirst">
            <template #right-icon>
              <van-radio name="false" />
            </template>
          </van-cell>
        </van-cell-group>
      </van-radio-group>
      <van-radio-group v-model="paymentMethod">
        <van-cell-group size="large" inset style="margin-top: 10px;">
          <van-cell clickable @click="paymentMethod = 'alipay'">
            <template #title>
              <span>支付宝</span>
              <van-tag plain type="danger" style="margin-left: 5px;">推荐</van-tag>
            </template>
            <template #right-icon>
              <van-radio name="alipay" />
            </template>
          </van-cell>
          <!-- <van-cell title="微信支付" clickable @click="paymentMethod = 'wechatPay'"> -->
          <van-cell title="微信支付" clickable @click="developingNow">
            <template #right-icon>
              <van-radio name="wechatPay" disabled />
            </template>
          </van-cell>
          <van-cell
            :title="'余额支付: ' + currencyStrFormat(walletStore.walletAccount.balance)" 
            clickable 
            @click="paymentMethod = 'balance'"
            v-if="balanceEnough"
          >
            <template #right-icon>
              <van-radio name="balance" />
            </template>
          </van-cell>
        </van-cell-group>
      </van-radio-group>
      <van-submit-bar 
        :hidden="routerStore.lastPage !== 'offer-detail'" 
        :price="paymentStore.customerViewPrice.intValue" 
        button-text="提交订单" 
        @submit="onSubmitOrder"
        v-if="offerData.status === '待接受'"
      />
    </van-popup>
    <div id="paymentForm" v-html="formUrl" v-if="formUrl"></div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import currency from 'currency.js';
import { showToast } from 'vant';
import { currencyStrFormat, currencyFormat, responseUnwrapper, developingNow } from '@/utils/common';
import type { CouponUserMap, Demand } from '@/model';
import { renderPriceExtraFields } from '@/utils/offer';
import { useRouterStore } from '@/stores/routerStore';
import tutorDetail from '@/views/customerViews/tutorList/tutorDetail.vue';
import { useTutorProfileStore } from '@/stores/tutorProfile';
import { alipayTradeWapPay, demandGetDemand, tutorGetProfile } from '@/api'
import { useWalletStore } from '@/stores/walletStore';
import { tsToStr } from '@/utils/timeUtils';
import { getAssetsFile, getFileType, mapFileNameToMimeType, mapFileTypeToDefaultIcon } from '@/utils/file';
import { usePaymentStore } from '@/stores/payment';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

const routerStore = useRouterStore()
const walletStore = useWalletStore()
const paymentStore = usePaymentStore()

const { offerData, selectedCoupon, paymentMethod, balanceFirst } = storeToRefs(paymentStore)

const handleToggleBalanceFirst = () => {
  if (balanceFirst.value === 'true') {
    balanceFirst.value = 'false'
  } else {
    balanceFirst.value = 'true'
  }
}

const balanceEnough = computed(() => {
  return currency(walletStore.walletAccount.balance).subtract(paymentStore.customerViewPrice).value >= 0
})

if (balanceEnough.value) {
  paymentMethod.value = 'balance'
} else {
  paymentMethod.value = 'alipay'
  balanceFirst.value = 'true'
}

const renderExtraFields: Function = renderPriceExtraFields(offerData.value.businessType)

const tutorProfileStore = useTutorProfileStore()
tutorGetProfile(offerData.value.tutorBasicInfo.id).then(res => {
  const data = responseUnwrapper(res)
  if (data) {
    tutorProfileStore.setTutorProfile(data)
  }
})
const handleShowTutorProfile = () => {
  routerStore.pageHistory.push('tutor-detail')
}

const demandDetail = ref<Demand>()
demandGetDemand(offerData.value.demandId!).then(res => {
  const data = responseUnwrapper(res)
  if (data) {
    demandDetail.value = data
  }
})

const showCouponList = ref(false)
const handleChooseCoupon = (coupon: CouponUserMap) => {
  selectedCoupon.value = coupon
  showCouponList.value = false
}
const couponCellValue = computed(() => {
  if (selectedCoupon.value.id) {
    return currencyFormat(paymentStore.couponDiscount)
  } else if (walletStore.couponList.length > 0) {
    return `${walletStore.couponList.length} 张可用`
  } else {
    return '暂无可用优惠券'
  }
})

const orderPayVisible = ref(false)
const formUrl = ref()
const onSubmitOrder = () => {
  paymentStore.createOrder().then(() => {
    console.log(paymentStore.orderInfo);
    
    switch (paymentMethod.value) {
      case 'alipay':
        alipayTradeWapPay(paymentStore.orderInfo.id, balanceFirst.value === 'true').then(res => {
          const paymentUrl = responseUnwrapper(res)
          if (paymentUrl) {
            formUrl.value = paymentUrl
            document.write(paymentUrl)
          }
        })
    }
  })
}

</script>

<style scoped lang="less">
.demand-detail {
  width: 90vw;
  margin: 0 auto;
  background-color: white;
  padding: 1vw 3vw 3vw;
  border-radius: 15px;
  p {
    margin: 0;
  }
}
.tutor-info {
  width: 90vw;
  margin: 10px auto;
  background-color: white;
  padding: 10px;
  border-radius: 15px;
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
.coupon-card {
  margin: 10px;
  padding: 10px;
  border-radius: 10px;
  box-shadow: 1px 1px 2px 1px #ccc;
  background-color: white;
  text-align: center;
  
  h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 500;
  }
  p {
    // margin: 5px 0 0;
    font-size: 14px;
    color: var(--el-text-color-secondary);
    text-align: left;
    padding: 0 20px 10px;
  }
}
.coupon-selected {
  border: 1px 1px 2px 2px var(--el-color-primary);
  border: 2px solid var(--el-color-primary);
}
</style>