<template>
  <!-- <div v-if="showStartUp">
    <van-image width="100vw" :src="getAssetsFile('static/startup-image/2048x2732.jpg')" />
  </div> -->
  <div>
    <div v-if="!staticView">
      <div style="max-height: calc(100vh - 50px - env(safe-area-inset-bottom)); overflow: scroll; ">
        <home :hidden="tabPage !== 'home'" />
        <!-- <tutorList :hidden="tabPage !== 'tutor'" /> -->
        <chatroom :hidden="tabPage !== 'conversationList'" v-if="loginStore.userInfo.id !== ''" />
        <profile :hidden="tabPage !== 'profile'" v-if="loginStore.userInfo.id !== ''" />
      </div>
  
      <transition name="right-to-left">
        <login v-if="loginStore.loginPageVisible" />
      </transition>
  
      <transition name="right-to-left">
        <publishDemand v-if="routerStore.lastPage === 'publishDemand'" />
      </transition>
      
      <van-tabbar v-model="tabPage" fixed placeholder>
        <van-tabbar-item name="home" icon="home-o">首页</van-tabbar-item>
        <!-- <van-tabbar-item name="demand-list" icon="friends-o">Tutor</van-tabbar-item> -->
        <!-- <van-tabbar-item icon="add">发布需求</van-tabbar-item> -->
        <van-tabbar-item name="conversationList" icon="chat-o" :badge="imStore.unreadMessageCount" :badge-props="{showZero: false}">消息</van-tabbar-item>
        <van-tabbar-item name="profile" icon="manager-o" :badge="demandManageStore.totalDemandCount" :badge-props="{showZero: false}">
          我的
        </van-tabbar-item>
      </van-tabbar>
    </div>
    <div v-else>
      <imageView :image="staticView" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import home from './views/customerViews/home/home.vue';
// import tutorList from './views/customerViews/tutorList/tutorList.vue';
// import demandList from './views/customerViews/demandList/demandList.vue'
import chatroom from '@/views/sharedViews/chatroom/conversationList.vue';
import profile from './views/customerViews/profile/profile.vue';
import { useRouterStore } from './stores/routerStore';
import { storeToRefs } from 'pinia';
import { useLoginStore } from '@/stores/loginStore';
import login from './views/customerViews/login/login.vue';
import { watch } from 'vue';
import VConsole from 'vconsole';
import { onMounted } from 'vue';
import publishDemand from '@/views/customerViews/publishDemand/publishDemand.vue';
import { useIMStore } from './stores/imStore';
import * as RongIMLib from '@rongcloud/imlib-next'
import { imGetOnlineStatus, userGetPublicInfos } from './api';
import { responseUnwrapper } from './utils/common';
import type { UserBaseInfo } from './model';
import { useDemandManageStore } from './stores/demandStore';
import { useGlobalStaticStore } from './stores/globalStaticConfig';
import imageView from '@/views/staticViews/imageView.vue';

const loginStore = useLoginStore()
const routerStore = useRouterStore()
const demandManageStore = useDemandManageStore()
const globalStaticStore = useGlobalStaticStore()

globalStaticStore.loadGlobalStatic()

const { tabPage } = storeToRefs(routerStore)

watch(tabPage, (newVal, oldVal) => {
  if (routerStore.loginRequired.includes(newVal) && loginStore.userInfo.id === '') {
    loginStore.loginPageVisible = true
    routerStore.pageHistory.push('login')
    tabPage.value = oldVal
    return
  }
})

if (import.meta.env.VITE_APP_BASE_NAME === 'dev') {
  var vConsole = new VConsole();
  var dom = document.createElement('div');
  dom.addEventListener('touchstart', function(){
      vConsole.show();
  }, false);
  document.body.appendChild(dom);
}

const staticView = ref()
// if (location.href.includes('/staticViews')) {
const hrefSplit = location.href.split('?')
if (hrefSplit.length > 0 && hrefSplit[hrefSplit.length - 1]) {
  const params = hrefSplit[hrefSplit.length - 1].split('&')
  params.forEach((e) => {
    const keyValue = e.split('=')
    if (keyValue[0] === 'imageView') {
      staticView.value = keyValue[1]
    }
  })
}
// }

const showStartUp = ref(true)
window.onload = () => {
  setTimeout(() => {
    showStartUp.value = false
  }, 3000)
}

onMounted(() => {
  setTimeout(() => {
    document.getElementById('start-up-image')!.style.display = 'none'
  }, 800)
})

// RongCloud IM
const imStore = useIMStore()
const connectedEventListener = () => {
  RongIMLib.getConversationList({
    count: 100
  }).then((res) => {
    if (res.data) {
      imStore.conversationListLoaded = true
      const conversationList = res.data.sort(
        (a, b) => (b.latestMessage?.sentTime || 0) - (a.latestMessage?.sentTime || 0)
      )
      imStore.setConversationList(conversationList)
      const userIds = conversationList.slice(0, 20).map((item) => item.targetId)
      const conversationUserIdMap: Map<string, UserBaseInfo> = new Map()
      if (userIds && userIds.length > 0) {
        // 第一步，获取会话列表对应的用户信息
        userGetPublicInfos(userIds).then((res) => {
          const data = responseUnwrapper(res)
          if (data) {
            data.forEach((e) => {
              conversationUserIdMap.set(e.id, e)
            })
            imStore.setUserIdUserMap(conversationUserIdMap)
          }
          // 第二步，获取会话列表对应的用户在线状态
          getOnlineStatus()
        })
      }
    }
  })
}
// 监听连接
RongIMLib.addEventListener(RongIMLib.Events.CONNECTED, connectedEventListener)
const getOnlineStatus = () => {
  const userIds: string[] = []
  for (const key of imStore.userIdUserMap.keys()) {
    userIds.push(key)
  }
  const userIdIsOnlineMap = new Map()
  if (userIds.length > 0) {
    imGetOnlineStatus(userIds).then((res) => {
      const data = responseUnwrapper(res)
      if (data) {
        Object.keys(data).forEach((key) => {
          userIdIsOnlineMap.set(key, data[key])
        })
        imStore.setUserIdIsOnlineMap(userIdIsOnlineMap)
      } else {
        clearInterval(interval)
      }
    })
  }
}

// 60 秒重新渲染在线状态
const interval = setInterval(() => {
  getOnlineStatus()
}, 60000)

</script>

<style scoped>
/* .wrapper {
  padding-top: env(safe-area-inset-top);
} */
:deep(.van-tabbar) {
  padding: 0;
  margin: 0;
}
:deep(.van-safe-area-bottom) {
  padding: 0;
  margin: 0;
}
</style>
