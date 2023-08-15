import type { ChatMessage, CustomOffer, UserBaseInfo } from '@/model'
import { responseUnwrapper, stringEllipsis } from '@/utils/common'
import { getAssetsFile } from '@/utils/file'
import { registerMessageType } from '@rongcloud/imlib-next'

import * as RongIMLib from '@rongcloud/imlib-next'
import { showNotify } from 'vant'


// 应用初始化以获取 RongIMLib 实例对象，请务必保证此过程只被执行一次
RongIMLib.init({ appkey: import.meta.env.VITE_APP_IM_APP_KEY })

export const ChatMessageType = registerMessageType<ChatMessage>(
  't:ChatMessage',
  true,
  true,
  [],
  false
)

// export const QuoteMessageType = registerMessageType<CustomOffer>('t:Quote', true, true, [], false)

// 全局消息事件监听
RongIMLib.addEventListener(RongIMLib.Events.MESSAGES, (evt) => {
  const message = evt.messages[0]
  new Audio(getAssetsFile('globalStatic/notification.mp3')).play()
  if (!window.location.href.includes('/chatroom')) {
    showNotify({
      type: 'primary',
      message: `${stringEllipsis(message.content.text, 30)}`,
      duration: 2000,
    })
  }
})
