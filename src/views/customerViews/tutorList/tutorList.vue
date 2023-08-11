<template>
  <div>
    <van-sticky @touchmove.prevent>
      <div class="sticky-section">
        <form action="/">
          <van-search style="height: 40px;" :background="naviBackgroundColor" v-model="searchQuery" shape="round" placeholder="请输入搜索关键词" />
        </form>
      </div>
      <van-tabs :background="naviBackgroundColor" title-active-color="white" color="white" title-inactive-color="white" v-model:active="active" @change="onChange">
        <van-tab v-for="item in tabList" :key="item.value" :title="item.label" />
      </van-tabs>
    </van-sticky>

    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        @load="onLoad"
      >
        <tutorCard :tutor="tutor" v-for="(tutor, index) in list" :key="index" @click="handleShowTutorDetail(tutor)" />
      </van-list>
    </van-pull-refresh>
    <transition>
      <tutorDetail class="tutor-detail" @back="routerStore.backToLastPage" v-if="routerStore.pageHistory.includes('tutorDetail')" />
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import tutorCard from './tutorCard.vue';
import type { Tutor } from '@/model/user';
import { getAssetsFile } from '@/utils/file';
import tutorDetail from './tutorDetail.vue';
import { useTutorProfileStore } from '@/stores/tutorProfile'
import { showLoadingToast } from 'vant';
import { useRouterStore } from '@/stores/routerStore';

const tutorProfileStore = useTutorProfileStore()
const routerStore = useRouterStore()

const list = ref<Tutor[]>([]);
const finished = ref(false);

const searchQuery = ref('')

const refreshing = ref(false);
const loading = ref(false)
const onLoad = async () => {
  // 异步更新数据
  // setTimeout 仅做示例，真实场景中一般为 ajax 请求
  setTimeout(() => {
    if (refreshing.value) {
      list.value = [];
      refreshing.value = false;
    }
    for (let i = 0; i < 20; i++) {
      list.value.push({
        id: '',
        nickname: '擅长计算机的小王' + i,
        avatar: getAssetsFile('static/title-icon.jpg'),
        gender: '男',
        biography: `欢迎参观个人网站：boyouchen.github.io

教育背景：UMich- Rackham PhD student in 工业系统工程
UCL- Bartlett School of Planning- MSc in 交通城市规划，全论文presentation考核导向课程Award: Distinction

擅长：RP辅导，文书撰写，学生潜力挖掘，熟悉英美港（及国内部分合办如HKUST(GZ)）硕博申请录取流程，爱聊天，认真负责。`,
        level: '铜牌',
        timeCreated: '1685300146351452162'
      });
    }

    loading.value = false;

    // 数据全部加载完成
    if (list.value.length >= 40) {
      finished.value = true;
    }
  }, 1000);
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve('')
    }, 1000);
  })
}

const onRefresh = () => {
  // 清空列表数据
  finished.value = false;

  // 重新加载数据
  // 将 loading 设置为 true，表示处于加载状态
  loading.value = true;
  onLoad();
};

onLoad()

const reload = async () => {
  list.value = []
  await onLoad()
}

const handleShowTutorDetail = (tutor: Tutor) => {
  tutorProfileStore.tutor = tutor
  routerStore.pageHistory.push('tutorDetail')
}

const tabList = [{
  label: '全部',
  value: -1
}, {
  label: '理工',
  value: 1
}, {
  label: '商科',
  value: 1
}, {
  label: '社科',
  value: 1
}, {
  label: '艺术',
  value: 1
}, {
  label: '计算机',
  value: 1
}]

const active = ref(0)

const onChange = (index: number) => {
  const toast = showLoadingToast({
    message: '加载中...',
    forbidClick: true,
    loadingType: 'spinner',
    duration: 0
  });
  active.value = index
  reload().then(() => {
    toast.close()
  })
}

const scrollHeight = ref(0)
window.onscroll = () => {
  scrollHeight.value = window.scrollY
}

const naviBackgroundColor = '#409eff'

</script>

<style scoped lang="less">
.sticky-section {
  background-color: white; 
  padding-top: env(safe-area-inset-top);
  background-color: var(--el-color-primary);
}
.category-section {
  width: 100vw;
  overflow-x: scroll;
  display: flex;
  .category-card {
    min-width: 50vw;
    height: 120px;
    margin: 20px;
    border-radius: 10px;
    background-color: #fff;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  }
}

.tutor-detail {
  position: absolute;
  top: 0;
  width: 100%;
  height: 100%;
  overflow: auto;
  z-index: 1000;
}

.v-enter-from,
.v-leave-to {
  right: -100%;
}

.v-enter-to,
.v-leave-from {
  right: 0;
}

.v-enter-active,
.v-leave-active {
  transition: all 0.5s;
}
</style>