<template>
  <div class="nav-page" v-touch:swipe.right="routerStore.backToLastPage">
    <van-nav-bar
      left-text="返回"
      left-arrow
      title="需求详情"
      @click-left="routerStore.backToLastPage"
      class="nav-bar"
      fixed
    />
    <div class="nav-page__content" style="overflow: hidden;">
      <van-tabs :background="'#409eff'" title-active-color="white" color="white" title-inactive-color="white" sticky offset-top="76px" v-model:active="activeTab" swipeable>
        <van-tab title="交付记录" name="3" v-if="currentDemandData.orderId">
          <activityList />
        </van-tab>
        <van-tab title="需求详情" name="1">
          <div style="height: calc(100vh - 120px - env(safe-area-inset-bottom) - env(safe-area-inset-top)); overflow: auto;">
            <div class="demand-detail">
              <van-divider>需求描述</van-divider>
              <van-text-ellipsis
                rows="3"
                :content="currentDemandData.description"
                expand-text="展开"
                collapse-text="收起"
              />
              <van-divider>相关附件</van-divider>
              <template v-for="(image, index) in currentDemandData.fileUrls" :key="index">
                <van-image
                  :src="image"
                  fit="cover"
                  width="65"
                  height="65"
                  @click="handleClickFile(image)"
                  style="margin-right: 5px;"
                  v-if="(isSafari && getFileType(image) === 'pdf') || getFileType(image) === 'image'"
                />
                <van-image
                  v-else
                  :src="mapFileTypeToDefaultIcon(mapFileNameToMimeType(image))"
                  fit="cover"
                  width="65"
                  height="65"
                  @click="newWindowTo(image)"
                />
                <p>{{ fileNameEllipsis(image, 3) }}</p>
              </template>
              <van-empty
                :image="getAssetsFile('static/empty-image.png')" 
                image-size="80" 
                description="没有其他附件" 
                v-if="currentDemandData.fileUrls.length === 0" style="padding: 0;"
              />
            </div>
            <div class="demand-detail" style="margin-top: 20px;">
              <van-cell-group>
                <van-cell title="业务类型" :value="currentDemandData.businessType" />
                <van-cell title="专业方向" :value="currentDemandData.ability.chineseName" />
                <van-cell title="预算" :value="badgetStrMap[currentDemandData.budget]" />
                <van-cell title="Deadline" :value="currentDemandData.deadline !== '0' ? tsToStr(currentDemandData.deadline) : '没有明确时间'" />
              </van-cell-group>
              <van-divider>需求进度</van-divider>
              <van-steps :active="demandSteps.indexOf(currentDemandData.status!)" active-icon="fire-o" finish-icon="checked">
                <van-step>发布需求</van-step>
                <van-step>Tutor 竞价中</van-step>
                <van-step>等待交付</van-step>
                <van-step>交付完成</van-step>
              </van-steps>
            </div>
          </div>
        </van-tab>
        <van-tab title="报价列表" name="2">
          <offerListView :demand-id="currentDemandData.id" />
        </van-tab>
      </van-tabs>
    </div>
    <transition name="right-to-left">
      <offerDetailView v-if="routerStore.pageHistory.includes('offer-detail')" />
    </transition>
    <van-submit-bar 
      :tip="currentDemandOrder.status === '交付待确认' ? `订单将于 ${tsToStr(autoConfirmTime)} 自动确认完成, 如有问题，请点击需要修改` : ''" 
      button-color="#f56c6c" 
      button-text="订单完成" 
      @submit="handleFinishOrder" 
      v-if="currentDemandOrder && ['进行中', '交付待确认', '待修改'].includes(currentDemandOrder.status) && routerStore.lastPage === 'demand-detail'"
    >
      <van-button 
        type="primary" 
        round 
        class="finish-btn" 
        v-if="demandManageStore.currentDemandOrder!.status === '交付待确认'"
        @click="handleNeedRevision"
      >
        需要修改
      </van-button>
      <van-button type="primary" round class="finish-btn" v-else @click="handleToChat">催进度</van-button>
    </van-submit-bar>
    <transition name="right-to-left">
      <chatroom v-if="routerStore.lastPage === 'activity-chatroom'" />
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouterStore } from '@/stores/routerStore';
import { useDemandManageStore } from '@/stores/demandStore';
import { storeToRefs } from 'pinia';
import { getAssetsFile, getFileType, mapFileNameToMimeType, mapFileTypeToDefaultIcon } from '@/utils/file';
import { activityCreateActivity, demandGetDemand, orderCloseOrder, orderGetAutoConfirmTime, orderGetOrderDetail, userGetUserBasicInfo } from '@/api';
import { fileNameEllipsis, newWindowTo, responseUnwrapper } from '@/utils/common';
import { badgetStrMap } from '@/constants/demand'
import { tsToStr } from '@/utils/timeUtils';
import offerListView from '@/views/components/offerList/offerList.vue';
import offerDetailView from '@/views/components/offerList/offerDetail.vue';
import activityList from '@/views/components/deliveryList/activityList.vue';
import { showConfirmDialog, showImagePreview, showSuccessToast } from 'vant';
import chatroom from '@/views/sharedViews/chatroom/chatroom.vue';
import { useIMStore } from '@/stores/imStore';
import { ActivityType } from '@/constants/activity';
import { useLoginStore } from '@/stores/loginStore';
import { computed } from 'vue';

const demandManageStore = useDemandManageStore()
const { currentDemandData, currentDemandOrder } = storeToRefs(demandManageStore)
const imStore = useIMStore()

const demandSteps = ['发布需求', 'Tutor 竞价中', '等待交付', '交付完成']
const activeTab = ref('1')

const autoConfirmTime = ref('')
const getOrderDetail = (orderId: string) => {
  orderGetOrderDetail(orderId).then(res => {
    const orderData = responseUnwrapper(res)
    if (orderData) {
      demandManageStore.currentDemandOrder = orderData
      if (orderData.status === '交付待确认') {
        orderGetAutoConfirmTime(orderData.id).then(res => {
          const autoConfirmTimeData = responseUnwrapper(res)
          if (autoConfirmTimeData) {
            autoConfirmTime.value = autoConfirmTimeData
          }
        })
      }
    }
  })
}

const routerStore = useRouterStore()
if (routerStore.params['demandId']) {
  demandGetDemand(routerStore.params['demandId']).then(res => {
    const data = responseUnwrapper(res)
    if (data) {
      currentDemandData.value = data
      if (data.orderId) {
        activeTab.value = '3'
        getOrderDetail(currentDemandData.value.orderId!)
      }
    }
  })
} else {
  if (currentDemandData.value.orderId) {
    activeTab.value = '3'
    getOrderDetail(currentDemandData.value.orderId)
  }
}

// const finsihOrderDialogVisible = ref(false)
const handleFinishOrder = () => {
// finsihOrderDialogVisible.value = true
showConfirmDialog({
title: '订单确认',
message:
  '你确定该订单已完成吗～',
})
  .then(() => {
    // on confirm
    orderCloseOrder(currentDemandOrder.value!.id).then(res => {
      const data = responseUnwrapper(res)
      if (data) {
        routerStore.backToLastPage()
      }
    })
  })
  .catch(() => { });
}

const handleToChat = () => {
  if (routerStore.pageHistory.includes('chatroom')) {
    routerStore.backToLastPage()
    return
  }
  userGetUserBasicInfo(demandManageStore.currentDemandOrder!.tutorInfo!.id).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      // currentSelectedUserId.value = conversation.targetId
      imStore.setCurrentUser(data)
      // emits('changeConversation')
      routerStore.pageHistory.push('activity-chatroom');
    }
  })
}

const handleClickFile = (file: string) => {
  if (getFileType(file) === 'image') {
    showImagePreview({
      images: currentDemandData.value.fileUrls.filter(e => {
        return getFileType(e) === 'image'
      }),
      startPosition: 0,
    });
  } else {
    newWindowTo(file)
  }
}

const loginStore = useLoginStore()
const handleNeedRevision = () => {
  showConfirmDialog({
    title: '订单需要修改',
    message:
      '此操作会让订单转化为「待交付」状态，修改意见请通过聊天室发送给Tutor～',
    confirmButtonText: '确认要修改',
  })
    .then(() => {
      // on confirm
      const payload = {
          orderId: demandManageStore.currentDemandOrder!.id,
          content: 'app 自动: 交付需要修改',
          attachments: [],
          type: ActivityType.REVISION,
          messageSenderId: loginStore.userInfo.id
        }
        activityCreateActivity(payload).then(() => {
          showSuccessToast('成功修改订单为「待交付」状态，修改意见请从聊天室发送给Tutor吧～')
        })
    })
    .catch(() => { });
}

const isSafari = computed(() => {
  return /Safari/.test(navigator.userAgent) && /Apple Computer/.test(navigator.vendor)
})

</script>

<style scoped lang="less">
.demand-detail {
  width: 90vw;
  margin: 0 auto;
  background-color: white;
  padding: 1vw 3vw 3vw;
  border-radius: 15px;
  margin-top: 10px;
  p {
    margin: 0;
  }
}
:deep(.van-text-ellipsis) {
  font-size: 14px;
  line-height: 20px;
  color: var(--el-text-color-primary);
}
.nav-page__content {
  :deep(.van-sticky--fixed ) {
    top: calc(36px + env(safe-area-inset-top)) !important;
  }
}
.finish-btn {
  width: 110px; height: 40px; margin-right: 10px; font-weight: bold;
}
.van-hairline--bottom:after {
  border-bottom-width: 0;
}
:deep(.van-submit-bar) {
  box-shadow: 1px 1px 2px 2px #ccc;;
}
</style>