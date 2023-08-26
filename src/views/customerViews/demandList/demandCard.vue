<template>
  <div class="wrapper">
    <van-row justify="center" @click="handleShowDemandDeatil">
      <van-col :span="4">
        <van-tag class="demand-tag" plain type="primary">{{ demand.businessType }}</van-tag>
        <!-- <van-image fit="cover" :src="demand.fileUrls.length > 0 ? demand.fileUrls[0] : ''" radius="10" width="80" height="80" /> -->
        <van-image
          v-if="getFileType(demand.fileUrls.length > 0 ? demand.fileUrls[0] : '') === 'image' || (isSafari && getFileType(demand.fileUrls.length > 0 ? demand.fileUrls[0] : '') === 'pdf')"
          :src="demand.fileUrls.length > 0 ? demand.fileUrls[0] : ''"
          fit="cover"
          width="65"
          height="65"
        />
        <van-image
          v-else
          :src="mapFileTypeToDefaultIcon(mapFileNameToMimeType(demand.fileUrls[0] || ''))"
          fit="cover"
          width="65"
          height="65"
        />
      </van-col>
      <van-col :span="14" :offset="1">
        <van-text-ellipsis style="font-size: 14px; color: var(--el-text-color-primary);" :content="demand.description" rows="2" />
        <van-tag type="primary">{{ demand.ability.chineseName }}</van-tag>
        <van-tag type="warning" style="margin-left: 4px;" v-if="demand.deadline !== '0'">{{ tsToStr(demand.deadline) }}</van-tag>
        <van-tag style="margin-left: 4px;" v-else>没有交付日期</van-tag>
      </van-col>
      <van-col :span="4" :offset="1">
        <p>
          <span style="font-size: 22px;">{{ demand.offerCount }}</span><span style="font-size: 14px;"> 人报价</span>
        </p>
      </van-col>
    </van-row>
    <div class="operation-section" v-if="demand.status === '待评价'">
      <van-button type="primary" class="operation-btn" @click="handleNavToRate">评价</van-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Demand } from '@/model';
import { getFileType, mapFileNameToMimeType } from '@/utils/file';
import { mapFileTypeToDefaultIcon } from '@/utils/file';
import { tsToStr } from '@/utils/timeUtils';
import type { PropType } from 'vue';
import { useDemandManageStore } from '@/stores/demandStore';
import { useRouterStore } from '@/stores/routerStore';
import { orderGetOrderDetail } from '@/api'
import { responseUnwrapper } from '@/utils/common';
import { computed } from 'vue';

const demandManageStore = useDemandManageStore()
const routerStore = useRouterStore()


const props = defineProps({
  demand: {
    type: Object as PropType<Demand>,
    required: true
  }
})

const handleShowDemandDeatil = () => {
  demandManageStore.setDemandData(props.demand)
  routerStore.pageHistory.push('demand-detail')
}

const handleNavToRate = () => {
  orderGetOrderDetail(props.demand.orderId!).then(res => {
    const orderData = responseUnwrapper(res)
    if (orderData) {
      demandManageStore.currentDemandOrder = orderData
      routerStore.pageHistory.push('demand-rate')
    }
  })
}

const isSafari = computed(() => {
  return /Safari/.test(navigator.userAgent) && /Apple Computer/.test(navigator.vendor)
})

</script>

<style scoped lang="less">
.wrapper {
  padding: 10px;
  // border: 1px solid #eee;
  margin-bottom: 10px;
  position: relative;
  .demand-tag {
    position: absolute; top: 20px; z-index: 10;
  }
  .operation-section {
    display: flex;
    justify-content: flex-end;
    margin-top: 5px;
    .operation-btn {
      width: 60px;
      height: 30px;
      font-size: 14px;
    }
  }
}
</style>