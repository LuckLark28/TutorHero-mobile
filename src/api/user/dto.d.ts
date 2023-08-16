import type { SystemTypeEnum } from '@/model'
import type { PaymentTypeEnum } from '@/constants/wallet'

export interface AuthDTO {
  email?: string
  phone?: string
  verificationCode?: string
  sysType: SystemTypeEnum
}

export interface TutorEducationDTO {
  id?: string
  universityId: string
  degree: number
  major: string
  startTime: number
  endTime: number
  certificate: string[]
}

export interface TutorDTO {
  name?: string
  nickname?: string
  avatar?: string
  biography?: string
  abilities?: string[]
  languages?: string[]
}

export interface UserActionDTO {
  userId?: string
  path: string
}

export interface PaymentQueryDTO {
  timeCreatedFrom?: number
  timeCreatedTo?: number
  paymentType?: PaymentTypeEnum
}
