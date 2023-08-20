<template>
  <div class="nav-page">
    <van-nav-bar
      left-text="返回"
      left-arrow
      title="需求详情"
      @click-left="routerStore.backToLastPage"
      class="nav-bar"
      fixed
    />
    <div class="nav-page__content" :hidden="routerStore.lastPage !== 'demand-detail'">
      <van-tabs :background="'#409eff'" title-active-color="white" color="white" title-inactive-color="white" sticky offset-top="76px" v-model:active="activeTab" swipeable>
        <van-tab title="需求详情" name="1">
          <div style="margin-bottom: calc(30px + env(safe-area-inset-bottom));">
            <div class="demand-detail">
              <van-divider>需求描述</van-divider>
              <van-text-ellipsis
                rows="3"
                :content="currentDemandData.description"
                expand-text="展开"
                collapse-text="收起"
              />
              <van-divider>相关附件</van-divider>
              <template v-for="(image, index) in currentDemandData.fileUrls" :key="index">
                <van-image
                  v-if="getFileType(image) === 'image'"
                  :src="image"
                  fit="cover"
                  width="65"
                  height="65"
                />
                <van-image
                  v-else
                  :src="mapFileTypeToDefaultIcon(getFileType(image))"
                  fit="cover"
                  width="65"
                  height="65"
                />
              </template>
              <van-empty
                :image="getAssetsFile('static/empty-image.png')" 
                image-size="80" 
                description="没有其他附件" 
                v-if="currentDemandData.fileUrls.length === 0" style="padding: 0;"
              />
            </div>
            <div class="demand-detail" style="margin-top: 20px;">
              <van-cell-group>
                <van-cell title="业务类型" :value="currentDemandData.businessType" />
                <van-cell title="专业方向" :value="currentDemandData.ability.chineseName" />
                <van-cell title="预算" :value="badgetStrMap[currentDemandData.budget]" />
                <van-cell title="Deadline" :value="currentDemandData.deadline !== '0' ? tsToStr(currentDemandData.deadline) : '没有明确时间'" />
              </van-cell-group>
              <van-divider>需求进度</van-divider>
              <van-steps :active="demandSteps.indexOf(currentDemandData.status!)" active-icon="fire-o" finish-icon="checked">
                <van-step>发布需求</van-step>
                <van-step>Tutor 竞价中</van-step>
                <van-step>等待交付</van-step>
                <van-step>交付完成</van-step>
              </van-steps>
            </div>
          </div>
        </van-tab>
        <van-tab title="报价列表" name="2">
          <div class="quote-card" v-for="(quote,index) in offerList" :key="index" @click="handleClickQuote(quote)">
            <van-row>
              <van-col :span="5">
                <div>
                  <van-image :src="quote.tutorBasicInfo.avatar" width="65" height="65" fit="cover" style="border-radius: 10px; overflow: hidden;" />
                </div>
              </van-col>
              <van-col :span="12">
                <h3 style="font-weight: 500;">{{ quote.tutorBasicInfo.nickname }}</h3>
                <van-text-ellipsis :content="quote.description" rows="2" />
              </van-col>
              <van-col :span="7">
                <div style="position: absolute; right: 0px;">
                  <van-tag type="success">{{ quote.status }}</van-tag>
                </div>
                <div class="price">
                  ¥<span style="font-size: 20px;">{{ currencyStrFormat(quote.price, '').split('.')[0] }}</span>.<span>{{ currencyStrFormat(quote.price, '').split('.')[1] }}</span>
                </div>
              </van-col>
            </van-row>
          </div>
          <van-empty v-if="offerList.length === 0" description="暂无报价" />
        </van-tab>
        <van-tab title="交付记录" name="3">
          <div></div>
        </van-tab>
      </van-tabs>
    </div>
    <transition name="right-to-left">
      <offerDeatil :current-offer-data="currentOfferData!" v-if="routerStore.pageHistory.includes('offer-detail')" />
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouterStore } from '@/stores/routerStore';
import { useDemandManageStore } from '@/stores/demandStore';
import { storeToRefs } from 'pinia';
import { getAssetsFile, getFileType, mapFileTypeToDefaultIcon } from '@/utils/file';
import { customOfferGetByDemandId, demandGetDemand } from '@/api';
import { currencyStrFormat, responseUnwrapper } from '@/utils/common';
import { badgetStrMap } from '@/constants/demand'
import { tsToStr } from '@/utils/timeUtils';
import type { CustomOffer } from '@/model';

import offerDeatil from './offerDetail.vue'

const demandManageStore = useDemandManageStore()
const { currentDemandData } = storeToRefs(demandManageStore)

const offerList = ref<CustomOffer[]>([])

const demandSteps = ['发布需求', 'Tutor 竞价中', '等待交付', '交付完成']

const routerStore = useRouterStore()
if (routerStore.params['demandId']) {
  demandGetDemand(routerStore.params['demandId']).then(res => {
    const data = responseUnwrapper(res)
    if (data) {
      currentDemandData.value = data
      customOfferGetByDemandId(data.id).then((res) => {
        const offerData = responseUnwrapper(res)
        if (offerData) {
          offerList.value = offerData
        }
      })
    }
  })
} else if (currentDemandData.value.id) {
  customOfferGetByDemandId(currentDemandData.value.id).then((res) => {
    const offerData = responseUnwrapper(res)
    if (offerData) {
      console.log(offerData);
      
      offerList.value = offerData
    }
  })
}

const currentOfferData = ref<CustomOffer>()
// const showOfferDetail = ref(false)
// const activeNames = ref<string[]>(['1', '2'])
const handleClickQuote = (quote: CustomOffer) => {
  currentOfferData.value = quote
  routerStore.pageHistory.push('offer-detail')
  // showOfferDetail.value = true
}

const activeTab = ref('1')

</script>

<style scoped lang="less">
.demand-detail {
  width: 90vw;
  margin: 0 auto;
  background-color: white;
  padding: 1vw 3vw 3vw;
  border-radius: 15px;
  margin-top: 10px;
  p {
    margin: 0;
  }
}
.quote-card {
  position: relative;
  width: 90vw;
  margin: 0 auto;
  background-color: white;
  padding: 2vw 3vw;
  margin-top: 10px;
  border-radius: 15px;
  .price {
    margin: 20px 0;
    text-align: right;
  }
}
p, h3 {
  margin: 0;
}

:deep(.van-text-ellipsis) {
  font-size: 14px;
  line-height: 20px;
  color: var(--el-text-color-primary);
}
.nav-page__content {
  :deep(.van-sticky--fixed ) {
    top: calc(36px + env(safe-area-inset-top)) !important;
  }
}
.van-hairline--bottom:after {
  border-bottom-width: 0;
}
</style>