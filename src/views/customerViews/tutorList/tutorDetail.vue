<template>
  <div id="wrapper" class="nav-page">
    <van-nav-bar
      left-text="返回"
      left-arrow
      @click-left="routerStore.backToLastPage"
      @click-right="handleClickRight"
      class="nav-bar"
      fixed
    >
      <template #title>
        <div class="justify-center" v-if="showNavBarTitle">
          <div style="min-width: 25px; max-width: 25px; margin-top: 8px; margin-right: 5px;">
            <van-image style="border: 1px solid white" width="25px" height="25px" :src="tutor.avatar" radius="20" fit="cover" />
          </div>
          <h2 style="font-size: 14px; color: white">{{ tutor.nickname }}</h2>
        </div>
        <div v-else>
          tutor 详情
        </div>
      </template>
      <template #right>
        <van-icon name="ellipsis" size="30" />
      </template>
    </van-nav-bar>
    <div class="nav-page__content">
      <div class="tutor-info" ref="tutorInfoRef">
        <van-row :gutter="20">
          <van-col :span="6">
            <van-image :src="tutor.avatar" radius="10" width="80" height="80" fit="cover" />
          </van-col>
          <van-col :span="18">
            <h2 class="nickname">{{ tutor.nickname }}</h2>
            <p class="education">
              {{ educations[0].universityBasicInfo.chineseName }} - {{ DEGREE_MAP[educations[0].degree] }}
              <van-tag plain type="warning" v-if="educations[0].verified === 1">已认证</van-tag>
              <van-tag plain v-else>未认证</van-tag>
            </p>
          </van-col>
        </van-row>
      </div>
      <van-text-ellipsis
        style="margin: 0 25px; font-size: 14px; color: var(--el-text-color-regular);"
        rows="3"
        :content="tutor.biography"
        expand-text="展开"
        collapse-text="收起"
      />
      <div class="statistics-section">
        <van-row>
          <van-col :span="10">
            <div style="display: flex; justify-content: space-between; text-align: center;">
              <div>
                <div class="tutor-value">{{ `${statistics.averageRate}(${statistics.rateCount})` }}</div>
                <div class="tutor-label">综合评分</div>
              </div>
              <div>
                <div class="tutor-value">{{ statistics.collect }}</div>
                <div class="tutor-label">收藏</div>
              </div>
              <div>
                <div class="tutor-value">{{ statistics.wants }}</div>
                <div class="tutor-label">沟通想要</div>
              </div>
            </div>
          </van-col>
          <van-col :span="14" align="right">
            <van-button
              plain
              round
              style="width: 50%; height: 30px;"
              type="primary"
              @click="handleToChat"
            >发消息</van-button>
            <van-button
              :plain="!isCollected"
              round 
              style="width: 30px; height: 30px; margin-left: 5%;" 
              type="primary"
              @click="handleCollect"
            ><van-icon name="star-o" /></van-button>
          </van-col>
        </van-row>
      </div>
      <van-tabs v-model:active="active" swipeable sticky :offset-top="46 + getTopSafeArea()">
        <van-tab title="案例">
          <div id="case-container">
            <caseCard :order-case="item" v-for="(item, index) in cases" class="case-card" :key="index" @click="handleOpenCase(item)" />
          </div>
        </van-tab>
        <van-tab title="评价">
          <rate :order-case="item" v-for="(item, index) in rates" :key="index" />
        </van-tab>
        <van-tab title="订单数据">
          <rate :order-case="item" v-for="(item, index) in rates" :key="index" />
        </van-tab>
      </van-tabs>
    </div>
    <van-action-sheet
      v-model:show="cancelCollectActionSheetVisible"
      :actions="actions"
      cancel-text="取消"
      description="你确定要取消收藏吗？"
      close-on-click-action
      @select="handleCancelCollect"
    />
    <van-share-sheet
      v-model:show="showShare"
      title="这个 tutor 不错，立即分享给好友"
      :options="options"
    />
    <van-popup v-model:show="casePopUpVisible" round v-if="casePopUpVisible">
      <div style="padding: 2vw; max-height: 60vh; overflow: scroll;" v-if="selectedCase">
        <h3 style="font-weight: 500;">{{ selectedCase.description }}</h3>
        <van-image v-for="image in selectedCase.files" :key="image" :src="image" width="100%" @click="showImagePreview(selectedCase.files)" />
      </div>
    </van-popup>
    <!-- <transition name="right-to-left">
      <chatroom v-if="routerStore.lastPage === 'chatroom'" />
    </transition> -->
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useTutorProfileStore} from '@/stores/tutorProfile'
import { storeToRefs } from 'pinia';
import caseCard from './components/caseCard.vue';
import rate from './components/rate.vue';
import { getTopSafeArea, responseUnwrapper } from '@/utils/common'
import { DEGREE_MAP } from '@/constants/tutor'
import { onMounted } from 'vue';
import { useRect } from '@vant/use';
import type { Case } from '@/model';
import { showImagePreview } from 'vant';
import { useRouterStore } from '@/stores/routerStore';
import { useIMStore } from '@/stores/imStore';
import { userGetUserBasicInfo } from '@/api';
import chatroom from '@/views/sharedViews/chatroom/chatroom.vue';

const tutorProfileStore = useTutorProfileStore()
const { tutor, statistics, educations, cases, rates, isCollected } = storeToRefs(tutorProfileStore)

const routerStore = useRouterStore()

const active = ref(0)

const imStore = useIMStore()
const handleToChat = () => {
  if (routerStore.pageHistory.includes('chatroom')) {
    routerStore.backToLastPage()
    return
  }
  userGetUserBasicInfo(tutor.value.id).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      // currentSelectedUserId.value = conversation.targetId
      imStore.setCurrentUser(data)
      // emits('changeConversation')
      routerStore.pageHistory.push('chatroom');
    }
  })

}

// 取消收藏
const cancelCollectActionSheetVisible = ref(false)
const actions = [
  { name: '确定取消', color: '#ee0a24' },
];
const handleCollect = () => {
  if (tutorProfileStore.isCollected) {
    cancelCollectActionSheetVisible.value = true
    return
  }
  tutorProfileStore.isCollected = true
  console.log('handleCollect')
}
const handleCancelCollect = () => {
  tutorProfileStore.isCollected = false
  console.log('handleCancelCollect')
}

// 右上角的三个点
const showShare = ref(false);
const options = [
  [
    { name: '微信', icon: 'wechat' },
    { name: '朋友圈', icon: 'wechat-moments' },
    // { name: '微博', icon: 'weibo' },
    // { name: 'QQ', icon: 'qq' },
  ],
  [
    { name: '复制链接', icon: 'link' },
    { name: '分享海报', icon: 'poster' },
  ],
];
const handleClickRight = () => {
  showShare.value = true
}

const tutorInfoRef = ref()

// 案例库
let leftColumnHeight = 5
let rightColumnHeight = 5
setTimeout(() => {
  const caseContainer = document.getElementById('case-container')
  if (caseContainer) {
    for (let index = 0; index < caseContainer.children.length; index++) {
      const element = caseContainer.children[index] as HTMLElement;
      element.style.position = 'absolute'
      if (leftColumnHeight < rightColumnHeight) {
        element.style.left = '0'
        element.style.top = leftColumnHeight + 'px'
        leftColumnHeight += element.clientHeight + 5
      } else {
        element.style.left = '50vw'
        element.style.top = rightColumnHeight + 'px'
        rightColumnHeight += element.clientHeight + 5
      }
    }
  }
}, 100)

const casePopUpVisible = ref(false)
const selectedCase = ref<Case>()
const handleOpenCase = (caseItem: Case) => {
  selectedCase.value = caseItem
  casePopUpVisible.value = true
}

const showNavBarTitle = ref(false)
onMounted(() => {
  document.getElementById('wrapper')!.onscroll = () => {
    if (useRect(tutorInfoRef).bottom < 0) {
      showNavBarTitle.value = true
    } else {
      showNavBarTitle.value = false
    }
  }
})
</script>

<style scoped lang="less">
.tutor-info {
  margin: 20px 20px 10px;
  .nickname {
    font-size: 18px;
    margin: 0;
    font-weight: 600;
  }
  .education, .good-at {
    margin: 0;
    font-size: 16px;
    color: var(--el-text-color-primary);
    margin-top: 5px;
    // color: #999;
  }
}

.statistics-section {
  margin: 20px 20px 10px;
  .tutor-value {
    font-size: 14px;
    color: var(--el-text-color-primary);
    font-weight: bold;
  }
  .tutor-label {
    margin-top: 2px;
    font-size: 12px;
    color: var(--el-text-color-regular);
    // font-weight: bold;
  }
}

#case-container {
  // display: flex;
  // flex-direction: row;
  // flex-wrap: wrap;
  /* 需要指定高度 */
  padding-top: 15px;
  height: 800px;
  position: relative;
  // background-color: lightgray;
  // justify-content: center;
  // align-items: flex-start;
  .case-card {
    position: absolute;
  }
}
</style>