import * as RongIMLib from '@rongcloud/imlib-next';

export function sendSingleMessage(message: RongIMLib.BaseMessage, targetUserId: string): Promise<RongIMLib.IAsyncRes<RongIMLib.IAReceivedMessage>> {
  return RongIMLib.sendMessage(
    {
      conversationType: RongIMLib.ConversationType.PRIVATE,
      targetId: targetUserId
    },
    message,
    {
      canIncludeExpansion: true,
      expansion: {
        readStatus: '0'
      }
    }
  )
}