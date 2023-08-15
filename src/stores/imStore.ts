import type { UserBaseInfo } from '@/model'
import { defineStore } from 'pinia'
import type { IAReceivedMessage, IAReceivedConversation } from '@rongcloud/imlib-next'

export const useIMStore = defineStore({
  id: 'im',
  state: () => ({
    currentUser: <UserBaseInfo>{
      id: '',
      nickname: '',
      avatar: ''
    },
    lastestChatMessage: <IAReceivedMessage | null>{},
    // isOnline: false,
    conversationList: <IAReceivedConversation[]>[],
    userIdUserMap: new Map<string, UserBaseInfo>(),
    userIdIsOnlineMap: new Map<string, boolean>(),
    conversationListLoaded: false
  }),
  getters: {
    isOnline() {
      const bool: Boolean = this.userIdIsOnlineMap.get(this.currentUser.id) || false
      return bool
    },
    unreadMessageCount() {
      let chatMessageUnread = 0
      this.conversationList.forEach((e) => {
        chatMessageUnread += e.unreadMessageCount || 0
      })
      return chatMessageUnread
    }
  },
  actions: {
    setCurrentUser(user: UserBaseInfo) {
      this.currentUser = user
    },
    setLastestChatMessage(message: IAReceivedMessage | null) {
      this.lastestChatMessage = message
    },
    // setIsOnline(isOnline: boolean) {
    //   this.isOnline = isOnline
    // },
    setConversationList(conversationList: IAReceivedConversation[]) {
      this.conversationList = conversationList
      conversationList.forEach(e => {
        this.conversationList.push(e)
      })
      conversationList.forEach(e => {
        this.conversationList.push(e)
      })
      conversationList.forEach(e => {
        this.conversationList.push(e)
      })
      conversationList.forEach(e => {
        this.conversationList.push(e)
      })
    },
    setUserIdUserMap(map: Map<string, UserBaseInfo>) {
      map.forEach((value, key) => {
        this.userIdUserMap.set(key, value)
      })
    },
    setUserIdIsOnlineMap(map: Map<string, boolean>) {
      this.userIdIsOnlineMap = map
    }
  }
})
