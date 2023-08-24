import type { ActivityType } from '@/constants/activity'

export interface OrderActivity {
  id: string
  timeCreated: string
  title?: string
  content: string
  type: ActivityType

  messageSenderId: string
  attachments?: string[]
  meetingRecord?: {
    duration: string
    playbackUrl: string
  }
}
