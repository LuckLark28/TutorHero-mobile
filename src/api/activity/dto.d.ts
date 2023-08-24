export interface ActivityDTO {
  id?: string

  orderId: string
  title?: string
  content: string
  attachments: string[]
  type: number

  messageSenderId: string
}
