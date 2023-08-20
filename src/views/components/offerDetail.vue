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
    <div v-if="currentOfferData" class="nav-page__content">
      <van-notice-bar
        left-icon="volume-o"
        text="提交订单前，记得和 Tutor 聊一下（点击头像）噢！"
      />
      <div class="tutor-info" @click="handleShowTutorProfile">
        <van-row>
          <van-col :span="5">
            <div>
              <van-image fit="cover" :src="currentOfferData.tutorBasicInfo.avatar" width="70" height="70" radius="10px" />
            </div>
          </van-col>
          <van-col :span="18" :offset="0">
            <h3 style="color: black;">
              {{ currentOfferData.tutorBasicInfo.nickname }}
              <van-tag plain type="primary">{{ currentOfferData.tutorBasicInfo.level }}</van-tag>
            </h3>
            <div class="education-info">
              {{ currentOfferData.tutorBasicInfo.highestEducation.universityBasicInfo.chineseName }}
              -
              {{ currentOfferData.tutorBasicInfo.highestEducation.degree }}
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
        <van-text-ellipsis :content="currentOfferData.description" rows="3" expand-text="展开" collapse-text="收起" style="font-size: 14px;" />
        <div style="display: flex; flex-wrap: wrap; justify-content: left; margin-top: 5px;">
          <van-tag
            v-for="(tag, index) in renderExtraFields!(currentOfferData.extraFields!, ['country', 'degree', 'lessonCount', 'homeworkCount'])"
            :key="index"
            style="margin: 5px 4px 5px 0"
            type="primary"
          >
            {{ tag }}
          </van-tag>
        </div>
      </div>
      <van-cell title="价格" :value="currencyStrFormat(currentOfferData.price)" />
      <van-cell :value="currencyFormat(currency(currentOfferData.price).multiply(currency(.05)))">
        <template #title>
          <span class="custom-title">服务费</span>
          <van-icon name="question-o" @click="showToast('服务费是针对银行的转账的手续费以及平台的技术服务费，占订单额的 5%')" />
        </template>
      </van-cell>
      <van-submit-bar 
        :hidden="routerStore.lastPage !== 'offer-detail'" 
        :price="currency(currentOfferData.price).multiply(currency(1.05)).intValue" 
        button-text="提交订单" 
        @submit="onSubmitOrder"
        v-if="currentOfferData.status === '待接受'"
      />
    </div>
    <transition name="right-to-left">
      <tutorDetail v-if="routerStore.pageHistory.includes('tutor-detail')"  />
    </transition>
  </div>
</template>

<script setup lang="ts">
import currency from 'currency.js';
import { showToast } from 'vant';
import { currencyStrFormat, currencyFormat, responseUnwrapper } from '@/utils/common';
import type { PropType } from 'vue';
import type { CustomOffer } from '@/model';
import { renderPriceExtraFields } from '@/utils/offer';
import { useRouterStore } from '@/stores/routerStore';
import tutorDetail from '@/views/customerViews/tutorList/tutorDetail.vue';
import { useTutorProfileStore } from '@/stores/tutorProfile';
import { tutorGetProfile } from '@/api'

const routerStore = useRouterStore()

const props = defineProps({
  currentOfferData: {
    type: Object as PropType<CustomOffer>,
    required: true
  }
})

// eslint-disable-next-line vue/no-setup-props-destructure
const renderExtraFields: Function | undefined = renderPriceExtraFields(props.currentOfferData.businessType)

// const activeNames = 

const tutorProfileStore = useTutorProfileStore()
// eslint-disable-next-line vue/no-setup-props-destructure
tutorGetProfile(props.currentOfferData.tutorBasicInfo.id).then(res => {
  const data = responseUnwrapper(res)
  if (data) {
    tutorProfileStore.setTutorProfile(data)
  }
})
const handleShowTutorProfile = () => {
  routerStore.pageHistory.push('tutor-detail')
}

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