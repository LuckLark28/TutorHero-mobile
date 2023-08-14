export declare interface CustomOfferDTO {
  id?: string
  serviceGoodsId: string
  targetUserId: string

  demandId?: string // 如果是竞标需求，需要这个字段

  timeToDeliver: number
  price: string
  businessType: string
  description: string

  extraFields?: CustomOfferExtraFieldsDTO[]
}

export declare interface CustomOfferExtraFieldsDTO {
  fieldKey: string
  fieldValue: string
}

export interface DemandDTO {
  businessType: string
  courseCategoryId: string | string[]
  description: string
  fileUrl: string[]
  universityId?: string
  courseCode?: string
  deadline?: number
  budget?: number
}

export interface DemandQueryDTO {
  businessType?: string
  courseCategoryId?: string[]
  deadlineFrom?: number
  deadlineTo?: number
  budgetFrom?: number
  budgetTo?: number
}

export declare interface OrderDTO {
  demandId?: string
  offerId?: string
  customerId: string
  tutorId: string
  timeToDeliver: number
  price: string
}

export declare interface BidDTO {
  id?: string
  biddingPrice: string
  demandId: string
  serviceGoodsId: string
  biddingNote: string
  deliveryDate: string
}

export declare interface OrderQueryDTO {
  status: number[]
  customerId?: string
  tutorId?: string
  timeToDeliverFrom?: string
  timeToDeliverTo?: string
  timeCreatedFrom?: string
  timeCreatedTo?: string
}

export declare interface OrderRateDTO {
  id?: string

  orderId: string
  serviceGoodsId: string
  customerId: string
  tutorId: string
  score: number
  breakdownScore: number[]
  content: string
  images: string[]
}
