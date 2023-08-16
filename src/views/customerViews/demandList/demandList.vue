<template>
  <div class="nav-page" style="overflow: scroll;">
    <!-- <van-nav-bar
      left-text="返回"
      left-arrow
      @click-left="handleClickBack"
      class="nav-bar"
      title="我的需求"
      fixed
    /> -->
    <van-sticky>
      <div class="sticky-section">
        <form action="/">
          <!-- <van-search style="height: 40px;" :background="naviBackgroundColor" v-model="searchQuery" shape="round" placeholder="请输入搜索关键词" /> -->
        </form>
      </div>
      <van-nav-bar
        left-text="返回"
        left-arrow
        @click-left="handleClickBack"
        class="nav-bar"
        title="我的需求"
      />
      <van-tabs :background="naviBackgroundColor" title-active-color="white" color="white" title-inactive-color="white" v-model:active="demandManageStore.demandStatus" @change="onChange">
        <van-tab v-for="item in demandStatusList" :key="item.value" :title="item.label" :name="item.label" />
      </van-tabs>
    </van-sticky>
    <div >
      <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
        <van-list
          v-model:loading="loading"
          :finished="finished"
          finished-text="没有更多了"
          @load="onLoad"
        >
          <van-card
            num="2"
            price="2.00"
            desc="描述信息"
            title="商品标题"
            thumb="https://fastly.jsdelivr.net/npm/@vant/assets/ipad.jpeg"
            v-for="(demand, index) in demandManageStore.demandList" :key="index" @click="handleShowDemandDeatil(demand)"
          />
        </van-list>
      </van-pull-refresh>
    </div>
  </div>
</template>

<script setup lang="ts">
import { showLoadingToast } from 'vant';
import { ref } from 'vue';
import { useRouterStore } from '@/stores/routerStore';
import { useDemandManageStore } from '@/stores/demandStore';
import type { Demand } from '@/model';
import { demandStatusList } from '@/constants/demand'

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
  console.log(demand);
}


const naviBackgroundColor = '#409eff'



const routerStore = useRouterStore()
const handleClickBack = () => {
  routerStore.backToLastPage()
}

</script>

<style scoped lang="less">

</style>