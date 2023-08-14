<template>
  <div>
    <van-sticky @touchmove.prevent>
      <!-- <div class="sticky-section">
        <form action="/">
          <van-search style="height: 40px;" background="#409eff" v-model="searchQuery" shape="round" placeholder="请输入搜索关键词" />
        </form>
      </div> -->
      <van-tabs :background="naviBackgroundColor" title-active-color="white" color="white" title-inactive-color="white" v-model:active="active" @change="onChange">
        <van-tab v-for="item in tabList" :key="item.value" :title="item.label" />
      </van-tabs>
    </van-sticky>
  </div>
</template>

<script setup lang="ts">
import { showLoadingToast } from 'vant';
import { ref } from 'vue';

const active = ref(0)

const list = ref([])

const onChange = (index: number) => {
  const toast = showLoadingToast({
    message: '加载中...',
    forbidClick: true,
    loadingType: 'spinner',
    duration: 0
  });
  active.value = index
  // reload().then(() => {
  //   toast.close()
  // })
}

const reload = () => {
  list.value = []
  // await onLoad()
}

const naviBackgroundColor = '#409eff'

const tabList = [{
  label: '待竞价',
  value: -1
}, {
  label: '待交付',
  value: 1
}, {
  label: '待确认完成',
  value: 1
}, {
  label: '待评价',
  value: 1
}, {
  label: '退款/售后',
  value: 1
}]

</script>

<style scoped lang="less">

</style>