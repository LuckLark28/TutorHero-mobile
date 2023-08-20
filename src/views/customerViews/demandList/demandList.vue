<template>
  <div class="nav-page">
    <van-sticky>
      <van-nav-bar
        left-text="返回"
        left-arrow
        @click-left="handleClickBack"
        class="nav-bar"
        title="我的需求"
      />
      <van-tabs :background="naviBackgroundColor" title-active-color="white" color="white" title-inactive-color="white" v-model:active="demandManageStore.demandStatus" @change="onChange">
        <van-tab v-for="item in demandStatusList" :key="item.label" :title="item.label" :name="item.label" />
      </van-tabs>
    </van-sticky>
    <div style="height: calc(100vh - 90px - env(safe-area-inset-bottom)); overflow: scroll; padding-bottom: env(safe-area-inset-bottom);">
      <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
        <van-empty 
          description="没有数据噢，快去发布需求吧！" 
          v-if="finished && demandManageStore.demandList.length == 0"
        />
        <van-list
          v-model:loading="loading"
          :finished="finished"
          finished-text="没有更多了"
          @load="onLoad"
          v-else
        >
          <demandCard
            v-for="(demand, index) in demandManageStore.demandList"
            :key="index"
            @click="handleShowDemandDeatil(demand)"
            :demand="demand"
          />
        </van-list>
      </van-pull-refresh>
    </div>
    <transition name="right-to-left">
      <demandDetail v-if="routerStore.pageHistory.includes('demand-detail')" />
    </transition>
  </div>
</template>

<script setup lang="ts">
import { showLoadingToast } from 'vant';
import { ref } from 'vue';
import { useRouterStore } from '@/stores/routerStore';
import { useDemandManageStore } from '@/stores/demandStore';
import type { Demand } from '@/model';
import { demandStatusList } from '@/constants/demand'
import demandCard from './demandCard.vue';
import demandDetail from './demandDetail.vue';

const demandManageStore = useDemandManageStore()

const refreshing = ref(false);
const loading = ref(false)
const finished = ref(false)

const onChange = (name: string) => {
  const toast = showLoadingToast({
    message: '加载中...',
    forbidClick: true,
    loadingType: 'spinner',
    duration: 0
  });
  demandManageStore.demandStatus = name

  finished.value = false;
  // 重新加载数据
  // 将 loading 设置为 true，表示处于加载状态
  loading.value = true
  demandManageStore.refreshData().then(() => {
    loading.value = false
    toast.close()
  })
  
}

const onLoad = () => {
  demandManageStore.loadTableData().then(() => {
    loading.value = false
    finished.value = (demandManageStore.pageDTO.pageNum - 1) * demandManageStore.pageDTO.pageSize >= demandManageStore.total ? true :  false
  })
}

const onRefresh = () => {
  finished.value = false;
  // 重新加载数据
  // 将 loading 设置为 true，表示处于加载状态
  // loading.value = true
  demandManageStore.refreshData().then(() => {
    refreshing.value = false
    loading.value = false
  })
};

const handleShowDemandDeatil = (demand: Demand) => {
  demandManageStore.currentDemandData = demand
  routerStore.pageHistory.push('demand-detail')
  // demandDetailVisible.value = true
}

const naviBackgroundColor = '#409eff'
const routerStore = useRouterStore()
const handleClickBack = () => {
  routerStore.backToLastPage()
}

// const demandDetailVisible = ref(false)

</script>

<style scoped lang="less">
.van-hairline--bottom:after {
  border-bottom-width: 0;
}
</style>