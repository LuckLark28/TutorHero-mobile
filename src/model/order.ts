// import type { PricePackageExtraFields, ServiceBasicInfo } from './service'
import type { TutorBasicInfo, UserBaseInfo } from './user'
import type { CourseCategory, UniversityBasicInfo } from './university'
import type { OrderStatusNameEnum } from '@/constants/order'

export interface Order {
  timeCreated: number
  id: string

  // 需求相关
  demandId: string
  demandTitle?: string
  // 自定义报价相关
  offerId: string
  customOffer: CustomOffer

  // serviceGoods?: ServiceBasicInfo

  customerInfo?: UserBaseInfo
  tutorInfo?: UserBaseInfo

  timeToDeliver: number

  status: OrderStatusNameEnum

  timeClosed?: number

  price: string
  serviceFee?: string
  discountAmount?: string
}

export interface OrderRate {
  id: string
  timeCreated: number
  timeUpdated: number
  customerId: string
  customerInfo: UserBaseInfo
  score: number
  breakdownScore: number[]
  content: string
  images: string[]
  rateType: number
}

export interface ServiceRateStatistics {
  rateCountList: number[]
  totalRateCount: number
  breakdownRateList: number[]
  averageRate: number
}

export interface CustomOffer {
  timeCreated?: number

  id?: string
  tutorId: string
  tutorBasicInfo: TutorBasicInfo
  targetUserId: string

  demandId?: string

  timeToDeliver: number
  price: string
  description: string
  businessType: string

  extraFields?: PricePackageExtraFields[]

  status: string
}

export interface PricePackageExtraFields {
  // 课程辅导相关的字段
  lessonCount?: number | string
  includingPlayback?: boolean | string
  isFreeAnswer?: boolean | string
  isCustomize?: boolean | string
  isExplainQuestion?: boolean | string
  // 文书申请相关的字段
  personalStatementCount?: number |string  // ps
  resumeCount?: number |string // cv
  recommendLetterCount?: number |string // rl
  researchProposalCount?: number |string // RP
  includingDraft?: boolean |string // 是否提供初稿
  revisionTimes?: number |string // 提供修改次数
  country?: string[]
  degree?: string | string[]
  // 作业辅导相关的字段
  homeworkCount?: number |string
  includingOriginal?: boolean |string // 是否提供原稿
  includingTutorial?: boolean |string // 是否提供讲解
  // revisionTimes?: number // 提供修改次数, 这个 作业辅导也有
}

export interface DemandBasicInfo {
  userId: string
  timeCreated: string
  businessType: string
  ability: CourseCategory
  description: string
  deadline: number
  budget: string
  status: string
}

export interface Demand {
  timeCreated: string
  id: string
  userId: string
  userBasicInfo: UserBaseInfo

  // 服务类别
  businessType: string
  ability: CourseCategory

  university: UniversityBasicInfo
  courseCode?: string

  description: string
  fileUrls: string[]
  deadline: string
  budget: string
  status?: string

  orderId?: string

  offerCount?: string
}
