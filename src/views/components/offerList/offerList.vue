<template>
  <div>
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        :finished-text="offerList.length > 0 ? '没有更多了' : ''"
        @load="onLoad"
      >
        <div class="quote-card" v-for="(quote,index) in offerList" :key="index" @click="handleClickQuote(quote)">
          <van-row :gutter="5">
            <van-col :span="5">
              <div>
                <van-image :src="quote.tutorBasicInfo.avatar" width="65" height="65" fit="cover" style="border-radius: 10px; overflow: hidden;" />
              </div>
            </van-col>
            <van-col :span="13">
              <h3 style="font-weight: 500;">{{ quote.tutorBasicInfo.nickname }}</h3>
              <van-text-ellipsis style="line-height: 18px; margin-top: 4px; color: var(--el-text-color-regular);" :content="quote.description" rows="2" />
            </van-col>
            <van-col :span="6">
              <div style="position: absolute; right: 0px;">
                <van-tag :type="mapTagType(quote.status)">{{ quote.status }}</van-tag>
              </div>
              <div class="price">
                ¥<span style="font-size: 20px;">{{ currencyStrFormat(quote.price, '').split('.')[0] }}</span>.<span>{{ currencyStrFormat(quote.price, '').split('.')[1] }}</span>
              </div>
            </van-col>
          </van-row>
          <p style="text-align: right; color: var(--el-text-color-secondary);">{{ tsToFamiliarStr(quote.timeCreated!, true) }}</p>
        </div>
      </van-list>
    </van-pull-refresh>
    <van-empty v-if="offerList.length === 0" description="暂无报价" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { CustomOffer } from '@/model';
import { currencyStrFormat, responseUnwrapper } from '@/utils/common';
import { tsToFamiliarStr } from '@/utils/timeUtils';
import type { TagType } from 'vant';
import { usePaymentStore } from '@/stores/payment';
import { useRouterStore } from '@/stores/routerStore';
import { customOfferGetByDemandId, offerGetUserReceived } from '@/api';
import { useIMStore } from '@/stores/imStore';

const imStore = useIMStore()

const props = defineProps({
  demandId: {
    type: String,
  }
})

const finished = ref(false)
const loading = ref(false)
const refreshing = ref(false)

const offerList = ref<CustomOffer[]>([])
let pageNum = 0
const pageSize = 15
let total = 0
const onLoad = () => {
  if ((pageNum - 1) * pageSize < total) {
    pageNum++
  }
  if (props.demandId) {
    customOfferGetByDemandId(props.demandId).then((res) => {
      const offerData = responseUnwrapper(res)
      if (offerData) {
        offerList.value = offerData
        total = offerData.length
        loading.value = false
        refreshing.value = false
        finished.value = true
      }
    })
  } else {
    offerGetUserReceived(pageNum, pageSize).then(res => {
      const data = responseUnwrapper(res)
      if (data) {
        offerList.value = data.list
        total = Number(data.total)
        loading.value = false
        refreshing.value = false
        if (Number(data.total) <= Number(data.current) * data.list.length) {
          finished.value = true;
        }
        imStore.unreadOfferCount = 0
      }
    })
  }
}

const onRefresh = () => {
  // 清空列表数据
  finished.value = false;

  // 重新加载数据
  // 将 loading 设置为 true，表示处于加载状态
  loading.value = true;
  pageNum = 0
  onLoad();
};


const paymentStore = usePaymentStore()
const routerStore = useRouterStore()
const handleClickQuote = (quote: CustomOffer) => {
  paymentStore.setCustomOffer(quote)
  routerStore.pageHistory.push('offer-detail')
}

const mapTagType = (status: string): TagType => {
  switch (status) {
    case '待接受':
      return 'primary'
    case '已接受':
      return 'success'
    default:
      return 'default'
  }
}

</script>

<style scoped lang="less">
.quote-card {
  position: relative;
  width: 90vw;
  margin: 0 auto;
  background-color: white;
  padding: 2vw 3vw;
  margin-top: 10px;
  border-radius: 15px;
  .price {
    margin: 30px 0 10px;
    text-align: right;
    font-weight: 600;
    color: var(--el-color-danger);
  }
}
p, h3 {
  margin: 0;
}
</style>