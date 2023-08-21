import type { CouponTypeNameEnum } from "@/constants/wallet"

export interface WalletAccount {
  id: string
  balance: string
  promoteAmount: string
}

export interface Card {
  cardNumber: string
  cardHolder: string
  expires: string
}

// 这是 券 的原型，即券的类型，而不是券的实例
export interface CouponUserMap {
  id: string
  coupon: {
    id: string
    name: string
    description: string
    rate?: number
    maximumAmount?: string
    exemptType: string
  }
  timeExpired: string
  timeUsed?: string
  orderId?: string
  couponType: CouponTypeNameEnum
  timeCreated: string
}
