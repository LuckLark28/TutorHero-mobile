<template>
  <div>
    <div class="quote-card" v-for="(quote,index) in offerList" :key="index" @click="handleClickQuote(quote)">
      <van-row>
        <van-col :span="5">
          <div>
            <van-image :src="quote.tutorBasicInfo.avatar" width="65" height="65" fit="cover" style="border-radius: 10px; overflow: hidden;" />
          </div>
        </van-col>
        <van-col :span="12">
          <h3 style="font-weight: 500;">{{ quote.tutorBasicInfo.nickname }}</h3>
          <van-text-ellipsis style="line-height: 18px;" :content="quote.description" rows="2" />
        </van-col>
        <van-col :span="7">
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
    <van-empty v-if="offerList.length === 0" description="暂无报价" />
  </div>
</template>

<script setup lang="ts">
import type { CustomOffer } from '@/model';
import { currencyStrFormat } from '@/utils/common';
import { tsToFamiliarStr } from '@/utils/timeUtils';
import type { TagType } from 'vant';
import { usePaymentStore } from '@/stores/payment';
import { useRouterStore } from '@/stores/routerStore';

defineProps({
  offerList: {
    type: Array<CustomOffer>,
    required: true
  }
})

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
    margin: 20px 0;
    text-align: right;
  }
}
p, h3 {
  margin: 0;
}
</style>