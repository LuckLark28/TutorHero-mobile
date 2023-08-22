<template>
  <div style="position: relative;">
    <div class="topper-bg" />
    <div class="intro">
      <div v-if="loginStore.userInfo.id">
        <div style="display: flex; justify-content: right; padding-top: 10px;">
          <textButton :button-text="'炫耀一下'" @click="showShare = true" />
        </div>
        <div style="font-size: 16px;">
          你是第
          <van-rolling-text class="user-number" :start-num="0" :target-num="userCount" :duration="1" />
          个被 TutorHero 守护的人！
        </div>
      </div>
      <div v-else>
        <div style="display: flex; justify-content: right;">
          <textButton :button-text="'我也想被守护'" @click="handleLogin" />
        </div>
        已经有
        <van-rolling-text class="user-number" :start-num="0" :target-num="userCount" :duration="1" />
        人被 TutorHero 守护！
      </div>
      <van-share-sheet
        v-model:show="showShare"
        title="立即分享给好友"
        :options="options"
        @select="onSelectShare"
      />
    </div>
    <!-- <div class="banner-section">
      <div class="banner-card" v-for="item in 4" :key="item">
        <van-row>
          <van-col :span="16">
            <h1 class="banner-card-title">学习有问题需要帮助？</h1>
            <van-button style="width: 100px; height: 40px;" type="warning">发布需求</van-button>
          </van-col>
          <van-col :span="8">
            <van-image :src="getAssetsFile('static/illustration.png')" />
          </van-col>
        </van-row>
      </div>
    </div> -->
    <div ref="roll" class="roll-panel">
      <div v-for="item in listData" :key="item.name">
        <van-notice-bar
          :scrollable="false"
          :text="item.name"
          :background="item.backgroundColor"
          :color="item.color"
          style="margin: 10px 0; border-radius: 5px;"
        />
      </div>
    </div>
    <div class="justify-center">
      <van-button type="primary" style="width: 50vw;" @click="handleNewDemand">去发布需求</van-button>
    </div>
    <van-floating-bubble
      :gap="24"
      axis="xy"
      icon="chat"
      magnetic="x"
      v-model:offset="offset"
      @click="wecomCodeVisible = true"
      v-if="routerStore.tabPage === 'home' && !routerStore.lastPage"
    />
    <van-popup v-model:show="wecomCodeVisible" :style="{ width: '80vw' }" round>
      <div style="text-align: center;">
        <h3>微信扫描二维码，添加客服</h3>
        <van-image src="/" />
      </div>
    </van-popup>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import textButton from '@/components/textButton.vue';
import { type PickerOption } from 'vant';
import { useLoginStore } from '@/stores/loginStore'
import { useRouterStore } from '@/stores/routerStore';

const loginStore = useLoginStore()

// 分享
const showShare = ref(false);
const options = [
  { name: '微信', icon: 'wechat' },
  { name: '朋友圈', icon: 'weibo' },
  { name: '复制链接', icon: 'link' },
  { name: '分享海报', icon: 'poster' },
  // { name: '二维码', icon: 'qrcode' },
];
const onSelectShare = (option: PickerOption) => {
  // showToast(option.name);
  showShare.value = false;
};

// ============== 滚动的消息板块 ===========================
import { reactive, onBeforeUnmount, onUnmounted, onMounted, nextTick } from 'vue'
import { userGetUserCount, userGetUserNumber } from '@/api';
import { responseUnwrapper } from '@/utils/common';
//定时器初始化
let timer: any = ref(null)
//ref绑定初始化
let roll: any = ref(null)
//列表数据初始化
const listData = reactive<{
  name: string
  backgroundColor: string
  color: string
}[]>([])

for (let index = 0; index < 100; index++) {
  if (index % 3 === 0) {
    listData.push({ 
      name: 'xxx 发布了【心理学】的【作业辅导】需求',
      backgroundColor: '#c6e2ff',
      color: '#409eff'
    })
  } else if (index % 3 === 1) {
    listData.push({
      name: 'xxx 成功交付【心理学】的【课程辅导】',
      backgroundColor: '#d1edc4',
      color: '#67c23a'
    })
  } else if (index % 3 === 2) {
    listData.push({
      name: 'xxx 已经匹配到 tutor，成绩有保障啦～',
      backgroundColor: '#fde2e2',
      color: '#f56c6c'
    })
  }
}

//等同于vue2中的beforeDestroy
onBeforeUnmount(() => {
  //清除定时器
  clearTimeout(timer.value)
})
//等同于vue2中的destroyed
onUnmounted(() => {
  //清除定时器
  clearTimeout(timer.value)
})

//开启定时器方法
function start() {
  //清除定时器
  clearTimeout(timer.value)
  //定时器触发周期
  let speed = ref(50)
  timer.value = setInterval(MarqueeTest, speed.value)
}
function MarqueeTest() {
  let test1 = roll.value
  //判断组件是否渲染完成
  if (test1.offsetHeight == 0) {
    test1 = roll.value
  } else {
    //如果列表数量过少不进行滚动
    if (test1.childNodes.length < 6) {
      clearTimeout(timer.value)
      return;
    }
    //组件进行滚动
    test1.scrollTop += 1
    //判断滚动条是否滚动到底部
    if (test1.scrollTop == (test1.scrollHeight - test1.clientHeight)) {
      //获取组件第一个节点
      let a = test1.childNodes[0]
      //删除节点
      test1.removeChild(a)
      //将该节点拼接到组件最后
      test1.append(a)
    }
  }
}

onMounted(() => {
  //启动定时器
  start()

  //注
  //示例中 listData 写的静态数据 可以直接调用start()
  //如果是接口获取 listData 列表时 需在 nextTick 中调用 start()；否则，
  //进入页面不会滚动 必须鼠标移入移出才会滚动
  //用nextTick 的原因是 需要等dom元素加载完毕后 再执行方法

  nextTick(() => {
    start()
  })
})

const userCount = ref(0)
setTimeout(() => {
  if (loginStore.userInfo.id !== '') {
    userGetUserNumber().then(res => {
      const data = responseUnwrapper(res)
      if (data) {
        userCount.value = data
      }
    })
  } else {
    userGetUserCount().then(res => {
      const data = responseUnwrapper(res)
      if (data) {
        userCount.value = data
      }
    })
  }
}, 400)

// ================ end 滚动消息的板块 ========================

const routerStore = useRouterStore()
const handleNewDemand = () => {
  if (loginStore.userInfo.id) {
    routerStore.pageHistory.push('publishDemand')
  } else {
    loginStore.loginPageVisible = true
  }
}

const safeTop = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--sat").replace('px', ''))
const offset = ref({x: window.innerWidth - 72, y: window.innerHeight - 100 - safeTop})

const wecomCodeVisible = ref(false)

const handleLogin = () => {
  loginStore.loginPageVisible = true
  routerStore.pageHistory.push('login')
}
</script>

<style scoped lang="less">
.topper-bg {
  // position: absolute;
  // top: 0;
  // background-color: var(--el-color-primary);
  background-size: cover;
  background-image: url('/src/assets/static/topper-bg.jpg');
  width: 100vw;
  height: 200px;
  
}

.intro {
  position: relative;
  margin-top: -30px;
  // padd-top: 170px;
  // top: 170px;
  width: 90vw;
  left: 5vw;
  // margin: 0 auto;
  height: 100px;
  border-radius: 10px;
  background-color: white;
  font-size: 14px;
  text-align: center;
  box-shadow: 2px 2px 10px 3px #ccc;
  .user-number {
    margin-top: 15px;
    color: #424243;
    font-weight: bold;
    font-size: 40px;
    --van-rolling-text-font-size: 36px;
    --van-rolling-text-gap: 0px;
    --van-rolling-text-item-width: 24px;
  }
}

.roll-panel {
  height: calc(100vh - 200px - 100px - 80px - 20px - 50px);
  overflow: hidden;
  margin:20px;
}

</style>