<template>
  <div class="wrapper">
    <div class="basic-info">
      <van-row>
        <van-col :span="6">
          <van-image fit="cover" :src="userInfo.avatar" radius="20" width="80" height="80" />
        </van-col>
        <van-col :span="18">
          <h2 class="nickname">{{ userInfo.nickname }}</h2>
          <p class="ip-info">IP 属地：{{ loginStatus?.country }}</p>
          <div style="display: flex; justify-content: right;">
            <van-button type="default" round style="height: 30px; margin-right: 10px; padding: 0 10px;" @click="handleEditProfile">编辑资料</van-button>
            <van-button round style="height: 30px; width: 30px;" @click="showSetting = true">
              <van-icon name="setting-o" />
            </van-button>
          </div>
          <!-- <p class="education">
            你已连续签到 1 天
          </p> -->
        </van-col>
      </van-row>
    </div>
    <div class="notice-bar">
      <div>
        <van-tag plain type="danger" size="large">推广人计划</van-tag>
        <span style="margin-left: 10px;">查看校园推广人权益</span>
      </div>
      <van-button round type="warning" style="width: 80px; height: 25px; margin-top: 2px;" @click="promotionVisible = true">
        去看看
      </van-button>
    </div>
    <div class="account-action">
      <div @click="balanceDialogVisible = true">
        ¥<span style="font-size: 20px;">{{ walletStore.balanceStr.split('.')[0] }}</span>.<span>{{ walletStore.balanceStr.split('.')[1] }}</span>
        <p>钱包余额</p>
      </div>
      <div @click="couponListVisible = true">
        <span style="font-size: 20px;">{{ walletStore.couponList.length }}</span><span> 张</span>
        <p>优惠券</p>
      </div>
      <!-- <div @click="promotionVisible = true">
        ¥<span style="font-size: 20px;">{{ walletStore.promoteAmountStr.split('.')[0] }}</span>.<span>{{ walletStore.promoteAmountStr.split('.')[1] }}</span>
        <p>推广收益</p>
      </div> -->
    </div>
    <div class="order-section">
      <div style="display: flex; justify-content: space-between;">
        <h3 class="order-section__title">我的需求</h3>
        <div style="font-size: 14px; margin-right: 20px;" @click="handleOpenDemandPage('竞价中')">
          查看全部 <van-icon name="arrow" />
        </div>
      </div>
      <div class="order-section__content">
        <div v-for="(item, index) in demandStatusList.slice(0, 5)" :key="index" @click="handleOpenDemandPage(item.label)">
          <van-badge :content="demandManageStore.demandCount[index]" :show-zero="false">
            <van-icon :name="item.icon" size="30" />
          </van-badge>
          <p>{{ item.label }}</p>
        </div>
      </div>
    </div>
    <div class="link-cell">
      <van-grid :column-num="2">
        <!-- <van-grid-item>
          <van-image
            src="https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg"
          />
          <p style="margin: 10px 0; font-size: 12px;">分享助力</p>
        </van-grid-item> -->
        <!-- <van-grid-item icon="fire-o" text="留学申诉" @click="appealVisible = true" /> -->
        <van-grid-item icon="hotel-o" text="二手/租房/互助群" @click="helpGroupChatVisible = true" />
        <van-grid-item icon="service-o" text="官方客服" @click="wecomCodeVisible = true" />
        <van-grid-item icon="medal-o" text="硕士申请" @click="applicationVisible = true" />
        <!-- <van-grid-item icon="photo-o" text="旅游/签证" @click="travelVisible = true" /> -->
        <van-grid-item icon="balance-list-o" text="校招/实习" @click="carrerVisible = true" />
      </van-grid>
    </div>
    <van-popup v-model:show="showProfileEditPopup" round :style="{ padding: '32px' }">
      <van-form>
        <van-cell-group inset>
          <van-field name="uploader" label="头像" :rules="[{ required: true, message: '请完善头像' }]">
            <template #input>
              <van-uploader :max-count="1" v-model="profileForm.avatar" />
            </template>
          </van-field>
          <van-field
            v-model="profileForm.nickname"
            name="nickname"
            label="昵称"
            placeholder="e.g. 爱学习的小明"
            :rules="[{ required: true, message: '请填写昵称' }]"
          />
        </van-cell-group>
        <div style="margin: 16px;">
          <van-button round block type="primary" native-type="submit" @click="handleSubmitProfile">
            提交
          </van-button>
          <p style="text-align: center; font-size: 12px; color: var(--el-text-color-secondary);">点击空白区域取消</p>
        </div>
      </van-form>
    </van-popup>
    <van-popup v-model:show="balanceDialogVisible" round :style="{ padding: '10px 32px 20px', textAlign: 'center' }">
      <h3>钱包余额: {{ currencyFormat(walletStore.balanceCurrency) }}</h3>
      <van-button round block type="primary" @click="balanceDialogVisible = false; topUpVisible = true">
        充值
      </van-button>
      <van-button round block type="warning" @click="balanceDialogVisible = false; withdrawVisible = true" style="margin-top: 10px;">
        提现
      </van-button>
    </van-popup>
    <van-popup v-model:show="couponListVisible" position="bottom" round :style="{ height: '80vh', overflow: 'scroll', padding: '20px 32px' }">
      <van-field placeholder="输入优惠券兑换码" name="code" v-model="couponExchangeCode">
        <template #button>
          <van-button size="small" type="primary" plain style="width: 60px;" @click="handleExchangeCoupon">兑换</van-button>
        </template>
      </van-field>
      <van-divider />
      <div class="coupon-card" v-for="(coupon, index) in walletStore.couponList" :key="index">
        <h3>{{ coupon.coupon.name }}</h3>
        <van-divider />
        <p>{{ coupon.coupon.description }}</p>
        <van-tag type="primary" size="large" plain>有效期至：{{ tsToStr(coupon.timeExpired) }}</van-tag>
      </div>
      <van-empty
        :image="getAssetsFile('static/empty-image.png')"
        image-size="80"
        description="暂无优惠券"
        v-if="walletStore.couponList.length === 0"
      />
    </van-popup>
    <van-popup v-model:show="helpGroupChatVisible" position="bottom" :style="{height: '80%', padding: '20px'}" round>
      <helpGroupChat />
    </van-popup>
    <van-popup v-model:show="promotionVisible" position="bottom" :style="{height: '85%', padding: '20px'}" round>
      <promotion />
    </van-popup>
    <van-popup v-model:show="appealVisible" position="bottom" :style="{height: '80%', padding: '20px'}" round>
      <appeal />
    </van-popup>
    <van-popup v-model:show="applicationVisible" position="bottom" :style="{height: '80%', padding: '20px'}" round>
      <application />
    </van-popup>
    <van-popup v-model:show="travelVisible" position="bottom" :style="{height: '80%', padding: '20px'}" round>
      <travellerAndVisa />
    </van-popup>
    <van-popup v-model:show="carrerVisible" position="bottom" :style="{height: '80%', padding: '20px'}" round>
      <carrer />
    </van-popup>
    <van-popup v-model:show="topUpVisible" round :style="{ padding: '10px 32px 20px', textAlign: 'center' }">
      <h3>钱包余额: {{ currencyFormat(walletStore.balanceCurrency) }}</h3>
      <van-form>
        <van-cell-group>
          <van-field type="number" size="large" label="充值金额" v-model="topUpValue" />
        </van-cell-group>
        <div style="margin: 16px;">
          <van-button round block type="primary" native-type="submit" @click="handleTopUp">
            提交
          </van-button>
        </div>
      </van-form>
    </van-popup>
    <van-popup v-model:show="withdrawVisible" round :style="{ padding: '10px 32px 20px', textAlign: 'center' }">
      <h3>钱包余额: {{ currencyFormat(walletStore.balanceCurrency) }}</h3>
      <van-form>
        <van-cell-group>
          <van-field type="number" size="large" label="提现金额" v-model="withdrawValue" />
        </van-cell-group>
        <div style="margin: 16px;">
          <van-button round block type="primary" native-type="submit" @click="handleWithdraw">
            提交
          </van-button>
        </div>
      </van-form>
    </van-popup>
    <van-popup v-model:show="wecomCodeVisible" :style="{ width: '80vw', top: '40vh' }" round>
      <div style="text-align: center;">
        <h3>截图扫码，添加客服</h3>
        <van-image src="https://oss.tutorhero.top/static/qr_code/TutorHero%20%E5%AE%98%E6%96%B9%E5%AE%A2%E6%9C%8D.png" />
      </div>
    </van-popup>
    <transition name="right-to-left">
      <demandList v-if="routerStore.pageHistory.includes('demand-list')" />
    </transition>
    <van-action-sheet v-model:show="showSetting" :actions="actions" @select="onSelect" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useLoginStore } from '@/stores/loginStore';
import { storeToRefs } from 'pinia';
import { showSuccessToast, type ActionSheetAction, type UploaderFileListItem, showFailToast } from 'vant';
import { useWalletStore } from '@/stores/walletStore'
import { userUpdateSelfBasicInfo, walletWithdraw, couponExchangeCouponByCode, imGetLastLogin } from '@/api';
import { currencyFormat, responseUnwrapper } from '@/utils/common';
import { useDemandManageStore } from '@/stores/demandStore';
import { getAssetsFile } from '@/utils/file';
import promotion from './promotion.vue'
import appeal from './appeal.vue';
import application from './application.vue';
import travellerAndVisa from './travellerAndVisa.vue';
import helpGroupChat from './helpGroupChat.vue'
import demandList from '../demandList/demandList.vue';
import { useRouterStore } from '@/stores/routerStore';
import { demandStatusList } from '@/constants/demand'
import { tsToStr } from '@/utils/timeUtils';
import type { UserLastLoginStatus } from '@/model';
import carrer from './carrer.vue';

const loginStore = useLoginStore()
const { userInfo } = storeToRefs(loginStore)

const walletStore = useWalletStore()
walletStore.loadBalance()

const demandManageStore = useDemandManageStore()
const handleOpenDemandPage = (demandStatus: string) => {
  demandManageStore.demandList = []
  demandManageStore.pageDTO.pageNum = 0
  demandManageStore.demandStatus = demandStatus
  routerStore.pageHistory.push('demand-list')
}

const routerStore = useRouterStore()

// 编辑资料
const showProfileEditPopup = ref(false)
const profileForm = ref<{
  avatar: UploaderFileListItem[]
  nickname: string
}>({
  avatar: [],
  nickname: ''
})
const handleEditProfile = () => {
  profileForm.value.avatar = [{
    url: userInfo.value.avatar
  }]
  profileForm.value.nickname = userInfo.value.nickname
  showProfileEditPopup.value = true
}
const handleSubmitProfile = () => {
  userUpdateSelfBasicInfo({
    nickname: profileForm.value.nickname,
    avatar: profileForm.value.avatar[0].url!,
    gender: '保密'
  }).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      loginStore.reloadUserInfo()
      showProfileEditPopup.value = false
      showSuccessToast('修改成功')
    }
  })
}

const showSetting = ref(false)
const actions = [
  { name: '退出登录', color: '#ee0a24' }
]
const onSelect = (action: ActionSheetAction) => {
  if (action.name === '退出登录') {
    loginStore.clearAll()
    routerStore.tabPage = 'home'
    routerStore.pageHistory = []
  }
}

// 余额管理
const balanceDialogVisible = ref(false)

demandManageStore.loadDemandCount()

// 优惠券管理
const couponListVisible = ref(false)

// 推广收益管理
const promotionVisible = ref(false)

// 申诉
const appealVisible = ref(false)

// 硕士申请
const applicationVisible = ref(false)

// 旅游/签证
const travelVisible = ref(false)

// 校招/实习
const carrerVisible = ref(false)

// 二手/租房/互助群
const helpGroupChatVisible = ref(false)

// 客服二维码
const wecomCodeVisible = ref(false)

const topUpVisible = ref(false)
const topUpValue = ref('')
const handleTopUp = () => {
  console.log(topUpValue.value);
}

const withdrawVisible = ref(false)
const withdrawValue = ref('')
const handleWithdraw = () => {
  // 金额的正则
  if (Number(withdrawValue.value) < 10) {
    showFailToast('提现金额不能小于10元')
    return
  } else if (Number(withdrawValue.value) > 20000) {
    showFailToast('提现金额不能大于20000元')
    return
  }
  // 新建 top up payment
  walletWithdraw(withdrawValue.value).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      showSuccessToast({
        message: '提现成功! 提现 24 小时内到账!',
        type: 'success'
      })
    }
  })
}

const couponExchangeCode = ref('')
const handleExchangeCoupon = () => {
  console.log(couponExchangeCode.value);
  couponExchangeCouponByCode(couponExchangeCode.value).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      showSuccessToast('兑换成功')
      walletStore.loadCouponList()
      couponExchangeCode.value = ''
    }
  })
}

const loginStatus = ref<UserLastLoginStatus>()
imGetLastLogin(userInfo.value.id).then(res => {
  const data = responseUnwrapper(res)
  if (data) {
    loginStatus.value = data
  }
})

</script>

<style scoped lang="less">
.wrapper {
  height: 100vh;
  background-color: #eff2f5;
}
.basic-info {
  padding: calc(env(safe-area-inset-top) + 20px) 20px 10px;
  background-color: var(--el-color-primary-light-3);
  .nickname {
    margin: 0;
    font-size: 20px;
    font-weight: 600;
  }
  .ip-info {
    margin: 0;
    font-size: 14px;
    color: var(--el-text-color-primary);
  }
}
.notice-bar {
  display: flex; 
  justify-content: space-between;
  padding: 5px 20px;
  line-height: 30px;
  background-color: var(--el-color-warning-light-7);
  font-size: 14px;
}
.account-action {
  margin-top: 20px;
  display: flex;
  justify-content: space-around;
  text-align: center;
  font-size: 14px;
  p {
    margin: 5px 0 0;
  }
}
.order-section {
  width: 96vw;
  margin: 20px auto;
  padding: 10px 0;
  border-radius: 10px;
  box-shadow: 2px 2px 5px 3px #ccc;
  background-color: white;
  .order-section__title {
    margin: 0;
    padding: 0 10px;
    font-size: 16px;
    font-weight: 500;
  }
  .order-section__content {
    margin-top: 10px;
    display: flex;
    justify-content: space-around;
    text-align: center;
    font-size: 14px;
  }
  p {
    margin: 5px 0 0;
  }
}

.coupon-card {
  margin: 10px 0;
  padding: 10px;
  border-radius: 10px;
  box-shadow: 1px 1px 2px 1px #ccc;
  background-color: white;
  text-align: center;
  
  h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 500;
  }
  p {
    // margin: 5px 0 0;
    font-size: 14px;
    color: var(--el-text-color-secondary);
    text-align: left;
    padding: 0 20px;
  }
}

:deep(.van-button) {
  padding: 0px;
}
:deep(.van-cell-group--inset) {
  margin: 5px;
}
</style>