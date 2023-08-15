import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'

import 'vant/lib/index.css';

import { useRouterStore } from './stores/routerStore'
import { useLoginStore } from './stores/loginStore';

// import VueTouch from 'vue-touch'

const app = createApp(App)

app.use(createPinia())
// app.use(VueTouch)
// app.use(router)

app.mount('#app')

const params = window.location.search.replace('?', '').split('&').reduce((acc: {
  [index: string]: string;
}, cur) => {
  const [key, value] = cur.split('=')
  acc[key] = value
  return acc
}, {})

const routerStore = useRouterStore()
routerStore.loadRoute(params)

const loginStore = useLoginStore()
loginStore.loadUserInfoFromCache()
const userInfo = loginStore.userInfo

if (!userInfo.id) {
  // 如果没有用户信息，说明 token 有问题
  // 清除 token
  loginStore.reloadUserInfo()
}

import '@/config/im'
