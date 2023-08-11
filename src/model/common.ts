export interface ResponseWrapper<T = any> {
  data: T
  code: string
  msg: string
  success: boolean
}

export interface PageWrapper<T = any> {
  current: string
  total: string
  list: T[]
}

export enum MessageType {
  TEXT,
  BID,
  ORDER,
  DELIVERY
}

export interface ChatMessage {
  time?: number
  senderId?: string

  text: string
  attachments: Attachment[]

  user?: {
    id: string
    avatar: string
    nickname: string
  }

  messageType?: MessageType
}

export interface Delivery {
  timeCreated: string
  id: string
  orderId: string
  content: string
  attachments: string[]
  messageSenderId: string
}

export interface Attachment {
  name: string
  type: string
  url: string
}

export interface PageDTO {
  pageNum: number
  pageSize: number
  // 排列字段
  columns?: string[]
  // 排列方式
  orders?: string[]
}
