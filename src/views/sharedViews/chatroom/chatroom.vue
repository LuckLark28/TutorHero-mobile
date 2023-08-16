<template>
  <div class="nav-page" ref="navPage">
    <van-nav-bar
      left-text="返回"
      left-arrow
      @click-left="routerStore.backToLastPage"
      class="nav-bar"
      fixed
    >
      <template #title>
        <div class="justify-center" ref="navBarRef">
          <div style="width: 25px; width: 25px; margin-top: 8px; margin-right: 5px;">
            <van-image style="border: 1px solid white" width="25px" height="25px" :src="currentUser.avatar" radius="20" />
          </div>
          <h2 style="font-size: 14px; color: white">{{ currentUser.nickname }}</h2>
        </div>
      </template>
    </van-nav-bar>
    <!-- <div class="nav-page__content" style="overflow: hidden;"> -->
    <ul class="chat-thread" ref="chatThreadRef" id="chat-thread" @touchmove.stop>
      <div v-if="!hasMore && messages.length > 0" style="text-align: center">
        -- 聊天记录到头啦～ --
      </div>
      <li
        :class="_isOther(item) ? 'other' : 'self'"
        v-for="(item, index) in messages"
        :key="index"
        @click="handleUserClick(currentUser.id, $event)"
      >
        <div class="message-inside">
          <div v-if="item.messageType === 't:ChatMessage'">
            <normalMessage :message="item" />
          </div>
          <!-- <div v-else-if="item.messageType === 't:Quote'">
            <quoteMessage :message="item" :is-other="_isOther(item)" />
          </div> -->
          <div class="chat-status" :class="_isOther(item) ? 'other' : 'self'">
            <span v-if="chatTimeLoad">{{ tsToFamiliarStr(item.sentTime) }}</span>
            <span
              v-if="!_isOther(item)"
              style="margin-left: 0.5rem"
              :style="{
                color: item.expansion?.readStatus === '1' ? 'var(--el-color-success)' : ''
              }"
              >{{ item.expansion?.readStatus === '1' ? '已读' : '未读' }}</span
            >
          </div>
        </div>
      </li>
    </ul>
    <van-sticky fixed :offset-bottom="inputSticky" position="bottom">
      <div ref="inputAreaRef">
        <van-field 
          size="large" 
          ref="inputRef" 
          @keydown.enter="sendTextMessage" 
          @focus="handleInputFocus" 
          @blur="handleInputBlur" 
          enterkeyhint="send" 
          v-model="inputValue" 
          placeholder="输入消息"
        >
          <template #button>
            <van-button style="padding: 0 ;width: 30px; height: 30px;" round @click="handleSelectFile"><van-icon name="plus" /></van-button>
          </template>
        </van-field>
        <div class="send-file-section" v-if="sendFileVisible">
          <van-row>
            <van-col :span="6" v-for="(btn) in sendFileSectionButtons" :key="btn.key">
              <div class="send-file-button">
                <van-uploader accept="*" v-if="btn.key === 'file'" :after-read="uploadFile" v-model="fileList" multiple :preview-image="false">
                  <div class="send-file-button__icon">
                    <van-icon :name="btn.icon" v-if="btn.icon" size="28" />
                    <van-image :src="getAssetsFile(btn.image!)" v-else style="height: 28px; width: 28px;" />
                  </div>
                  <p>{{ btn.name }}</p>
                </van-uploader>
                <div v-else @click="handleClickSendFileButton(btn.key)">
                  <div class="send-file-button__icon">
                    <van-icon :name="btn.icon" v-if="btn.icon" size="28" />
                    <van-image :src="getAssetsFile(btn.image!)" v-else style="height: 28px; width: 28px;" />
                  </div>
                  <p>{{ btn.name }}</p>
                </div>
              </div>
            </van-col>
          </van-row>
        </div>
      </div>
    </van-sticky>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useIMStore } from '@/stores/imStore';
import { useLoginStore } from '@/stores/loginStore';
import { storeToRefs } from 'pinia';
import type { IAReceivedMessage } from '@rongcloud/imlib-next';
import * as RongIMLib from '@rongcloud/imlib-next';
import { getCustomOffer } from '@/api';
import { responseUnwrapper } from '@/utils/common';
import { tsToFamiliarStr } from '@/utils/timeUtils';
import { nextTick } from 'vue';
import { CustomOfferStatus } from '@/constants/order'
import { useRouterStore } from '@/stores/routerStore';
import normalMessage from './components/normalMessage.vue';
import { onMounted, onUnmounted } from 'vue';
import type { IExpansionListenerData } from '@rongcloud/engine';
import { ChatMessageType } from '@/config/im';
import { useClickAway, useRect } from '@vant/use';
import { getAssetsFile } from '@/utils/file';
import type { UploaderFileListItem } from 'vant';
import { ossGetToken } from '@/api/qiniu';
import * as qiniu from 'qiniu-js'
import { sendSingleMessage } from '@/utils/im';

const imStore = useIMStore()
const { currentUser } = storeToRefs(imStore)

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

const routerStore = useRouterStore()

const loading = ref(true)
const messages = ref<IAReceivedMessage[]>([])
const hasMore = ref(false)
const chatThreadRef = ref()

const inputValue = ref('')
const inputRef = ref()
const navBarRef = ref()
const navPage = ref()
useClickAway(inputRef, () => {
  inputRef.value.blur()
});

const inputSticky = ref(0)
const handleInputFocus = () => {
  closeSendFileSection()
  if (navigator.userAgent.includes('iPhone')) {
    setTimeout(() => {
      if (navPage.value && useRect(navBarRef).bottom > 0) {
        inputSticky.value = 330
        navPage.value.style!.bottom = '330px'
        nextTick(() => {
          chatThreadRef.value.scrollTop = chatThreadRef.value.scrollHeight
        })
      }
    }, 200)
  }
}
const handleInputBlur = () => {
  if (navigator.userAgent.includes('iPhone')) {
    inputSticky.value = 0
    navPage.value.style!.bottom = '0'
  }
}

const sendTextMessage = () => {
  if (inputValue.value.trim().length == 0) {
    return
  }
  const message = new ChatMessageType({
    text: inputValue.value,
    attachments: []
  })
  _sendSingleMessage(message)
}

// 点击发送文件的 + 号
const sendFileVisible = ref(false)
const inputAreaRef = ref()
const sendFileSectionButtons = [{
//   key: 'image',
//   name: '图片/文件',
//   icon: 'photo',
// }, {
  key: 'file',
  name: '图片/文件',
  image: 'static/folder.svg',
}, {
  key: 'phone',
  name: '语音电话',
  icon: 'phone',
}, {
  key: 'demand',
  name: '需求',
  icon: 'todo-list',
}]
const handleSelectFile = () => {
  sendFileVisible.value = true
  inputSticky.value = 100
}
const closeSendFileSection = () => {
  sendFileVisible.value = false
  inputSticky.value = 0
}
const handleClickSendFileButton = (key: string) => {
  console.log(key);
}
const uploadFile = (items: UploaderFileListItem | UploaderFileListItem[]) => {
  if (items instanceof Array) {
    items.forEach(e => {
      uploadSingleFile(e)
    })
  } else {
    uploadSingleFile(items)
  }
}
const fileSubscriptionList = []
const fileList = ref<UploaderFileListItem[]>([])
const uploadSingleFile = (e: UploaderFileListItem) => {
  e.status = 'uploading'
  fileSubscriptionList.push(undefined)
  ossGetToken(e.file!.name).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      const observable = qiniu.upload(e.file!, data.key, data.token)
      const fileIndex = fileList.value.indexOf(e)
      
      fileSubscriptionList[fileIndex] = observable.subscribe({
        next: () => { },
        error: () => {
          e.status = 'failed'
        },
        complete: (res) => {
          e.status = 'done'
          e.url = import.meta.env.VITE_APP_OSS_URL + res.key
          _sendSingleMessage(new ChatMessageType({
            text: '',
            attachments: [{
              type: e.file!.type,
              url: e.url!,
              name: e.file!.name,
            }]
          }))
        }
      })
    }
  })
}
useClickAway(inputAreaRef, () => {
  closeSendFileSection()
})

const _resetInputValue = () => {
  inputValue.value = ''
}

const getCurrentConversation = () => {
  return {
    conversationType: RongIMLib.ConversationType.PRIVATE,
    targetId: currentUser.value.id
  }
}

const getHistoryMessages = () => {
  loading.value = true
  RongIMLib.getHistoryMessages(getCurrentConversation(), {
    count: 40
  }).then((res) => {
    if (res.data) {
      // 更新消息的已读状态
      res.data.list.forEach((ele) => {
        console.log(ele);
        
        if (ele.expansion?.readStatus === '0' && ele.senderUserId !== userInfo.id) {
          RongIMLib.updateMessageExpansion(
            {
              ...ele.expansion,
              readStatus: '1'
            },
            ele
          )
        }
        // 如果是报价信息，
        if (ele.messageType === 't:Quote') {
          // 如果过期
          if (Date.now() - ele.sentTime > 864000000 && ele.expansion?.orderStatus !== '2') {
            RongIMLib.updateMessageExpansion(
              {
                ...ele.expansion,
                orderStatus: CustomOfferStatus.TIME_OUT
              },
              ele
            )
          } else if (ele.expansion?.orderStatus === CustomOfferStatus.WAITING_ACCEPT) {
            const customOfferId = ele.content.id

            getCustomOffer(customOfferId).then((res) => {
              const data = responseUnwrapper(res)
              console.log(data);
              if (data && data.status === '已接受') {
                RongIMLib.updateMessageExpansion(
                  {
                    ...ele.expansion,
                    orderStatus: CustomOfferStatus.ACCEPTED
                  },
                  ele
                )
              }
            })
          }
        }
      })
      messages.value = res.data.list
      hasMore.value = res.data.hasMore
      loading.value = false

      const toUpdateConversation = imStore.conversationList.find(
        (item) => item.targetId === currentUser.value.id
      )
      if (toUpdateConversation) {
        if (toUpdateConversation.unreadMessageCount) {
          RongIMLib.clearMessagesUnreadStatus(toUpdateConversation)
        }
        toUpdateConversation.unreadMessageCount = 0
      }

      nextTick(() => {
        setTimeout(() => {
          chatThreadRef.value.scrollTo({
            top: chatThreadRef.value.scrollHeight,
            behavior: 'smooth'
          })
        }, 100)
      })
    }
  })
}
getHistoryMessages()

const messageListener = (event: RongIMLib.IMessagesEvent) => {
  // 1. 如果是当前会话的消息，就添加到消息列表
  if (event.messages[0].senderUserId === currentUser.value.id) {
    messages.value.push(event.messages[0])
    // 更新消息的已读状态
    if (
      event.messages[0].expansion?.readStatus === '0' &&
      event.messages[0].senderUserId !== userInfo.id
    ) {
      RongIMLib.updateMessageExpansion(
        {
          ...event.messages[0].expansion,
          readStatus: '1'
        },
        event.messages[0]
      )
    }
    // 清除 conversation 的未读消息数
    const toUpdateConversation = imStore.conversationList.find(
      (item) => item.targetId === currentUser.value.id
    )!

    nextTick(() => {
      toUpdateConversation.unreadMessageCount = 0
      RongIMLib.clearMessagesUnreadStatus(toUpdateConversation)
      chatThreadRef.value.scrollTo({ top: chatThreadRef.value.scrollHeight, behavior: 'smooth' })
    })
  }
}

const expansionUpdatedListener = ({ updatedExpansion }: IExpansionListenerData) => {
  messages.value
    .filter((item) => item.messageUId === updatedExpansion?.messageUId)
    .forEach((item) => {
      item.expansion = updatedExpansion?.expansion
    })
}

const onScroll = () => {
  const scrollTop = chatThreadRef.value.scrollTop
  const scrollHeight = chatThreadRef.value.scrollHeight
  if (scrollTop === 0 && hasMore.value) {
    RongIMLib.getHistoryMessages(getCurrentConversation(), {
      count: 40,
      timestamp: messages.value[0].sentTime
    }).then((res) => {
      if (res.data) {
        messages.value = res.data.list.concat(messages.value)
        hasMore.value = res.data.hasMore
        nextTick(() => {
          chatThreadRef.value.scrollTop =
            chatThreadRef.value.scrollHeight - scrollHeight + scrollTop
        })
      }
    })
  }
}

onMounted(() => {
  // 监听滚动事件
  chatThreadRef.value.addEventListener('scroll', onScroll)
  // 设置聊天的头像
  const style = document.getElementById('chat-thread')?.style
  if (style) {
    style.setProperty('--self-background-image', `url('${userInfo.avatar}')`)
    if (currentUser.value.avatar && currentUser.value.avatar !== '') {
      style.setProperty('--other-background-image', `url('${currentUser.value.avatar}')`)
    }
  }

  // 监听拓展信息更新
  RongIMLib.addEventListener(RongIMLib.Events.EXPANSION, expansionUpdatedListener)
  // 监听新消息的到来
  RongIMLib.addEventListener(RongIMLib.Events.MESSAGES, messageListener)
})

onUnmounted(() => {
  RongIMLib.removeEventListener(RongIMLib.Events.EXPANSION, expansionUpdatedListener)
  RongIMLib.removeEventListener(RongIMLib.Events.MESSAGES, messageListener)
})

const _isOther = (item: IAReceivedMessage) => {
  return item.senderUserId === imStore.currentUser.id
}

const handleUserClick = (userId: string, event: MouseEvent) => {
  const eventTarget = event.target as Element
  if (
    eventTarget.className.indexOf('self') !== -1 ||
    eventTarget.className.indexOf('other') !== -1
  ) {
    // window.open(`/account/profile/${userId}`, '_blank')
  }
}

// 发送消息
const _sendSingleMessage = (message: RongIMLib.BaseMessage) => {
  sendSingleMessage(message, imStore.currentUser.id).then((message) => {
    imStore.conversationList.find(
      (conversation) => conversation.targetId == imStore.currentUser.id
    )!.latestMessage = message.data!
    imStore.conversationList = imStore.conversationList.sort(
      (a, b) => (b.latestMessage?.sentTime || 0) - (a.latestMessage?.sentTime || 0)
    )
    _resetInputValue()

    // 在 messageList 渲染数据
    messages.value.push(message.data!)
    nextTick(() => {
      chatThreadRef.value.scrollTo({ top: chatThreadRef.value.scrollHeight, behavior: 'smooth' })
    })
  })
}

// 60 秒重新渲染发送时间
const chatTimeLoad = ref(true)
setInterval(() => {
  chatTimeLoad.value = false
  chatTimeLoad.value = true
}, 60000)

</script>

<style scoped lang="less">
@scrollbar-width: 10px;
@chat-thread-msg-arrow-size: 15px;
@chat-thread-avatar-size: 40px;
@chat-thread-offset: calc(@chat-thread-avatar-size + 20px);
// @self-background-image:
// @other-msg-bg-image: url(/src/assets/globalStatic/default-avatar.png);

.chat-thread {
  padding-top: calc(env(safe-area-inset-top) + 46px);
  height: calc(100% - 96px - env(safe-area-inset-bottom));
  list-style: none;
  overflow-y: scroll;
  overflow-x: hidden;
  --self-background-image: url(/src/assets/static/default-avatar.png);
  --other-background-image: url(/src/assets/static/default-avatar.png);

  li {
    position: relative;
    clear: both;
    display: inline-block;
    font-size: 1rem;
    border-radius: 10px;
    margin: 0 @chat-thread-offset 20px;
    animation: show-chat-even 0.15s 1 ease-in;
    -moz-animation: show-chat-even 0.15s 1 ease-in;
    -webkit-animation: show-chat-even 0.15s 1 ease-in;
    .message-inside {
      padding: 16px 20px 10px 20px;
    }
  }
  li:last-child {
    margin-bottom: 50px;
  }
  .chat-status {
    margin-top: 0.3rem;
    font-size: 12px;
    display: flex;
  }
  .chat-status.self {
    justify-content: left;
    color: gray;
  }
  .chat-status.other {
    color: var(--el-color-info-light-9);
  }
}

.chat-thread li:before {
  position: absolute;
  top: 0;
  width: @chat-thread-avatar-size;
  height: @chat-thread-avatar-size;
  border-radius: @chat-thread-avatar-size;
  content: '';
  background-size: @chat-thread-avatar-size;
  pointer-events: all;
}

.chat-thread li.other:before {
  left: -50px;
  background-image: var(--other-background-image);
}

.chat-thread li.self:before {
  right: -50px;
  background-image: var(--self-background-image);
}

.chat-thread li.self {
  float: right;
  color: black;
  background-color: var(--el-color-info-light-8);
  :deep(.file-count) {
    font-size: 0.8rem;
    color: gray;
  }
}

.chat-thread li.other {
  float: left;
  color: white;
  background-color: var(--el-color-primary);
  :deep(.file-count) {
    font-size: 0.8rem;
    color: white;
  }
}

.send-file-section {
  background-color: white;
  .send-file-button {
    margin: 10px;
    text-align: center;
    .send-file-button__icon {
      background-color: var(--el-color-info-light-9);
      border-radius: 10px;
      padding: 10px 5px;
      width: 40px;
      height: 28px;
      margin: 0 auto;
    }
    p {
      margin: 10px 0 0;
      font-size: 14px;
    }
  }
}
</style>