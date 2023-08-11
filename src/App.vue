<template>
  <div>
    <div style="max-height: calc(100vh - 50px - env(safe-area-inset-bottom)); overflow: scroll;">
      <home :hidden="tabPage !== 'home'" />
      <tutorList :hidden="tabPage !== 'tutor'" />
    </div>
    
    <van-tabbar v-model="tabPage" fixed v-if="showTabBar">
      <van-tabbar-item name="home" icon="home-o">首页</van-tabbar-item>
      <van-tabbar-item name="tutor" icon="friends-o">Tutor</van-tabbar-item>
      <!-- <van-tabbar-item icon="add">发布需求</van-tabbar-item> -->
      <van-tabbar-item name="chat" icon="chat-o">消息</van-tabbar-item>
      <van-tabbar-item name="profile" icon="manager-o">我的</van-tabbar-item>
    </van-tabbar>
    <van-popup
      v-model:show="loginStore.loginPageVisible"
      position="right"
      :style="{ width: '100%', height: '100%' }"
    >
      <login />
    </van-popup>
  </div>
</template>

<script setup lang="ts">
import home from './views/customerViews/home/home.vue';
import tutorList from './views/customerViews/tutorList/tutorList.vue';
import { useRouterStore } from './stores/routerStore';
import { storeToRefs } from 'pinia';
import { useLoginStore } from '@/stores/loginStore';
import login from './views/customerViews/login/login.vue';
import { watch } from 'vue';
import VConsole from 'vconsole';

const loginStore = useLoginStore()

const routerStore = useRouterStore()

const { tabPage, showTabBar } = storeToRefs(routerStore)

watch(tabPage, (newVal, oldVal) => {
  if (routerStore.loginRequired.includes(newVal) && loginStore.userInfo.id === '') {
    loginStore.loginPageVisible = true
    routerStore.pageHistory.push('login')
    tabPage.value = oldVal
    return
  }
})

var vConsole = new VConsole();
var dom = document.createElement('div');
dom.addEventListener('touchstart', function(){
    vConsole.show();
}, false);
document.body.appendChild(dom);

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
