<template>
  <div class="wrapper">
    <van-nav-bar
      @click-left="routerStore.backToLastPage"
      class="nav-bar"
      fixed
      title="我的消息"
    />
    <div class="top-section">
      <div class="section-card" @click="handleClickNewOffers">
        <van-badge :show-zero="false" :content="imStore.unreadOfferCount">
          <van-icon name="balance-list-o" size="30" color="#409eff" />
        </van-badge>
        <div class="section-title">新的报价</div>
      </div>
      <div class="section-card" @click="handleClickNewDeliveryList">
        <van-badge :show-zero="false" :content="imStore.unreadActivityCount">
          <van-icon name="gift-o" size="30" color="#409eff" />
        </van-badge>
        <div class="section-title">新的交付</div>
      </div>
      <!-- <div class="section-card">
        <van-icon name="orders-o" size="30" color="#409eff" />
        <div class="section-title">锁粉成交</div>
      </div> -->
    </div>
    <div class="conversation-list">
      <div :id="'conversation-' + index" class="converation-cell" v-for="(conversation, index) in conversationList" :key="index" @click="handleClickConversation(index, conversation)">
        <div style="width: 50px">
          <van-badge is-dot :type="userIdIsOnlineMap.get(conversation.targetId) ? 'primary' : 'info'">
            <div style="border-radius: 8px; overflow: hidden; width: 42px; height: 42px;">
              <van-image fit="contain" :size="32" :src="userIdUserMap.get(conversation.targetId)?.avatar" />
            </div>
          </van-badge>
        </div>
        <div style="margin-left: 0.5rem; width: 100%">
          <div class="conversation-title">
            <div class="conversation-name">
              {{ stringEllipsis(userIdUserMap.get(conversation.targetId)?.nickname!, 12) }}
            </div>
            <div v-if="chatTimeLoad" class="conversation-time">
              {{ tsToFamiliarStr(conversation.latestMessage?.sentTime!) }}
            </div>
          </div>
          <div class="conversation-content">
            <div style="width: calc(100% - 40px)">
              <template v-if="conversation.latestMessage?.messageType === 't:ChatMessage'">
                <span v-if="conversation.latestMessage?.content.text.length > 0">{{
                  stringEllipsis(conversation.latestMessage?.content.text, 15)
                }}</span>
                <span v-else-if="conversation.latestMessage?.content.attachments[0].type.includes('image')">[图片]</span>
                <span v-else>[文件]</span>
              </template>
              <span v-else-if="conversation.latestMessage?.messageType === 't:Quote'"
                >[定制化报价单]</span
              >
            </div>
            <div style="width: 20px">
              <van-badge
                style="margin-top: 10px"
                :content="conversation.unreadMessageCount"
                max="99"
                :show-zero="false"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <transition name="right-to-left">
      <chatroom v-if="routerStore.pageHistory.includes('chatroom')" />
    </transition>
    <transition name="right-to-left">
      <div class="nav-page" v-if="routerStore.pageHistory.includes('offer-list')">
        <van-nav-bar
          left-text="返回"
          left-arrow
          @click-left="routerStore.backToLastPage"
          class="nav-bar"
          title="新的报价"
          fixed
        />
        <div class="nav-page__content">
          <offerListView />
        </div>
      </div>
    </transition>
    <transition name="right-to-left">
      <div class="nav-page" v-if="routerStore.pageHistory.includes('delivery-list')">
        <van-nav-bar
          left-text="返回"
          left-arrow
          @click-left="routerStore.backToLastPage"
          class="nav-bar"
          title="新的交付"
          fixed
        />
        <div class="nav-page__content">
          <div class="delivery-card" v-for="(delivery,index) in deliveryList" :key="index">
            <van-row :gutter="20">
              <van-col :span="5">
                <div>
                  <van-image fit="cover" :src="userIdMap.get(delivery.messageSenderId)?.avatar" width="60" height="60" radius="10px" />
                </div>
              </van-col>
              <van-col :span="18" :offset="0">
                <h3 style="color: black; margin: 0;">
                  {{ userIdMap.get(delivery.messageSenderId)?.nickname }}
                </h3>
                <p style="color: var(--el-text-color-secondary); margin-top: 10px;">
                  {{ tsToFamiliarStr(delivery.timeCreated!, true) }}
                </p>
                <!-- <div class="education-info">
                  {{ offerData.tutorBasicInfo.highestEducation.universityBasicInfo.chineseName }}
                  -
                  {{ offerData.tutorBasicInfo.highestEducation.degree }}
                  <van-tag type="warning" plain>已认证</van-tag>
                </div> -->
              </van-col>
            </van-row>
            <van-divider>交付内容</van-divider>
            <p>{{ delivery.content }}</p>
            <van-divider>相关附件</van-divider>
            <template v-for="(attachment, index) in delivery.attachments" :key="index">
              <van-image
                v-if="getFileType(attachment) === 'image'"
                :src="attachment"
                fit="cover"
                width="65"
                height="65"
                @click="showImagePreview(delivery.attachments!)"
              />
              <van-image
                v-else
                :src="mapFileTypeToDefaultIcon(mapFileNameToMimeType(attachment))"
                fit="cover"
                width="65"
                height="65"
                @click="newWindowTo(attachment)"
              />
              <p>{{ fileNameEllipsis(attachment.split('/')[attachment.split('/').length - 1], 3) }}</p>
            </template>
            <van-empty
              :image="getAssetsFile('static/empty-image.png')" 
              image-size="80" 
              description="没有其他附件" 
              v-if="delivery.attachments === undefined || delivery.attachments.length === 0" style="padding: 0;"
            />
            <div style="text-align: right;">
              <van-tag type="primary">{{ deliveryList.length - index }}</van-tag>
            </div>
          </div>
        </div>
      </div>
    </transition>
    <transition name="right-to-left">
      <offerDetail v-if="routerStore.pageHistory.includes('offer-detail')" />
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouterStore } from '@/stores/routerStore';
import { useIMStore } from '@/stores/imStore'
import { storeToRefs } from 'pinia';
import { fileNameEllipsis, newWindowTo, responseUnwrapper, stringEllipsis } from '@/utils/common';
import { tsToFamiliarStr } from '@/utils/timeUtils';
import chatroom from './chatroom.vue';
import { userGetUserBasicInfo, userGetPublicInfos, imGetOnlineStatus, offerGetUnreadCount, activityGetUnreadCount } from '@/api';
import type { IAReceivedConversation } from '@rongcloud/imlib-next';
import offerListView from '@/views/components/offerList/offerList.vue';
import type { OrderActivity, UserBaseInfo } from '@/model';
import offerDetail from '@/views/components/offerList/offerDetail.vue';
import * as RongIMLib from '@rongcloud/imlib-next';
import { activityGetDeiveryListByLoggedInUser } from '@/api'
import { getAssetsFile, getFileType, mapFileNameToMimeType, mapFileTypeToDefaultIcon } from '@/utils/file';
import { showImagePreview } from 'vant';

const routerStore = useRouterStore()
const imStore = useIMStore()

const { conversationList, userIdUserMap, userIdIsOnlineMap } = storeToRefs(imStore)

const handleClickNewOffers = () => {
  routerStore.pageHistory.push('offer-list')
}

const deliveryList = ref<OrderActivity[]>([])
const userIdMap = ref(new Map<string, UserBaseInfo>())
const handleClickNewDeliveryList = () => {
  activityGetDeiveryListByLoggedInUser().then(res => {
    const data = responseUnwrapper(res)
    if (data) {
      deliveryList.value = data
      userGetPublicInfos(data.map(item => item.messageSenderId)).then(res => {
        const userData = responseUnwrapper(res)
        if (userData) {
          userData.forEach((e) => {
            userIdMap.value.set(e.id, e)
          })
          console.log(userIdMap);
          routerStore.pageHistory.push('delivery-list')
          imStore.unreadActivityCount = 0
        }
      })
    }
  })
  
}

const handleClickConversation = (index: number, conversation: IAReceivedConversation) => {
  const elements = document.getElementsByClassName('converation-cell')
  for (let i = 0; i < elements.length; i++) {
    const element = elements[i] as HTMLElement;
    if (i !== index) {
      element.style.backgroundColor = 'initial'
    } else {
      element.style.backgroundColor = 'lightgray'
    }
  }

  userGetUserBasicInfo(conversation.targetId).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      // currentSelectedUserId.value = conversation.targetId
      imStore.setCurrentUser(data)
      // emits('changeConversation')
    }
  })

  setTimeout(() => {
    routerStore.pageHistory.push('chatroom');
    (elements[index] as HTMLElement).style.backgroundColor = 'initial'
  }, 500)
  
}

// 监听新消息的到来
RongIMLib.addEventListener(RongIMLib.Events.MESSAGES, () => {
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
})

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
      }
    })
  }
}

// 60 秒重新渲染发送时间
const chatTimeLoad = ref(true)
setInterval(() => {
  chatTimeLoad.value = false
  chatTimeLoad.value = true
}, 60000)

// 未读报价的 badge 数量
offerGetUnreadCount().then(res => {
  const data = responseUnwrapper(res)
  if (data) {
    imStore.unreadOfferCount = Number(data)
  }
})

// 未读交付的 badge 数量
activityGetUnreadCount().then(res => {
  const data = responseUnwrapper(res)
  if (data) {
    imStore.unreadActivityCount = Number(data)
  }
})

</script>

<style scoped lang="less">
.wrapper {
  height: calc(100vh - 50px - env(safe-area-inset-bottom));
  width: 100vw;
  overflow: hidden;
  z-index: 10;
  background-color: var(--global-background-color);
}
.top-section {
  padding-top: calc(env(safe-area-inset-top) + 50px);
  display: flex;
  justify-content: space-around;
  border-bottom: 1px solid var(--el-color-info-light-7);
  .section-card {
    text-align: center;
    padding: 10px;
    .section-title {
      font-size: 16px;
      margin-top: 5px;
    }
  }
}
.conversation-list {
  height: calc(100% - 157.5px - env(safe-area-inset-bottom));
  overflow: scroll;
  .converation-cell {
    // -webkit-tap-highlight-color: rgba(0,0,0,0);
    padding: 14px;
    // border-bottom: 1px solid #ccc;
    display: flex;
  }
  .conversation-title {
    display: flex;
    justify-content: space-between;
    .conversation-name {
      font-size: 16px;
      font-weight: 600;
      line-height: 16px;
    }
    .conversation-time {
      font-size: 14px;
      color: gray;
      line-height: 18px;
    }
  }
  .conversation-content {
    margin-top: 5px;
    display: flex;
    font-size: 16px;
    color: gray;
  }
}
.delivery-card {
  background-color: white;
  padding: 20px;
  border-radius: 20px;
  box-shadow: 1px 1px 2px 1px #ccc;
  margin: 0 10px 10px;
  p {
    margin: 0;
  }
}
</style>