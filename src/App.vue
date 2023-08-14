<template>
  <!-- <div v-if="showStartUp">
    <van-image width="100vw" :src="getAssetsFile('static/startup-image/2048x2732.jpg')" />
  </div> -->
  <div>
    <div style="max-height: calc(100vh - 50px - env(safe-area-inset-bottom)); overflow: scroll; ">
      <home :hidden="tabPage !== 'home'" />
      <!-- <tutorList :hidden="tabPage !== 'tutor'" /> -->
      <profile :hidden="tabPage !== 'profile'" />
    </div>

    <transition name="right-to-left">
      <login v-if="loginStore.loginPageVisible" />
    </transition>

    <transition name="right-to-left">
      <publishDemand v-if="routerStore.lastPage === 'publishDemand'" />
    </transition>
    
    <van-tabbar v-model="tabPage" fixed>
      <van-tabbar-item name="home" icon="home-o">首页</van-tabbar-item>
      <!-- <van-tabbar-item name="demand-list" icon="friends-o">Tutor</van-tabbar-item> -->
      <!-- <van-tabbar-item icon="add">发布需求</van-tabbar-item> -->
      <van-tabbar-item name="chat" icon="chat-o">消息</van-tabbar-item>
      <van-tabbar-item name="profile" icon="manager-o">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import home from './views/customerViews/home/home.vue';
// import tutorList from './views/customerViews/tutorList/tutorList.vue';
// import demandList from './views/customerViews/demandList/demandList.vue'
import profile from './views/customerViews/profile/profile.vue';
import { useRouterStore } from './stores/routerStore';
import { storeToRefs } from 'pinia';
import { useLoginStore } from '@/stores/loginStore';
import login from './views/customerViews/login/login.vue';
import { watch } from 'vue';
import VConsole from 'vconsole';
import { onMounted } from 'vue';
import publishDemand from '@/views/customerViews/publishDemand/publishDemand.vue';


const loginStore = useLoginStore()

const routerStore = useRouterStore()

const { tabPage } = storeToRefs(routerStore)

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
