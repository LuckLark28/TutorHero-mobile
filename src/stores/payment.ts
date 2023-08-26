import { defineStore } from 'pinia'
import type { CouponUserMap, CustomOffer, Order } from '@/model'
import currency from 'currency.js'
import { alipayTradeWapPay, orderCreateOrderByOffer } from '@/api'
import { responseUnwrapper } from '@/utils/common'

export const usePaymentStore = defineStore({
  id: 'payment',
  state: () => ({
    offerData: <CustomOffer>{},
    couponToUse: <CouponUserMap>{},
    orderInfo: <Order>{},
    balanceFirst: 'true',
    selectedCoupon: <CouponUserMap>{},
    paymentMethod: <'alipay' | 'wechatPay' | 'balance'>'alipay'
  }),
  getters: {
    serviceFee(): currency {
      return currency(this.offerData.price).multiply(currency(0.05))
    },
    couponDiscount(): currency {
      if (this.selectedCoupon.id) {
        return currency(this.offerData.price)
          .multiply(currency(this.selectedCoupon.coupon.rate! - 100))
          .divide(currency(100))
      } else {
        return currency(0)
      }
    },
    customerViewPrice(): currency {
      return currency(this.offerData.price).add(this.serviceFee).add(this.couponDiscount)
    },
    tutorViewPrice(): currency {
      return currency(this.offerData.price)
    },
  },
  actions: {
    async createOrder() {
      const res = await orderCreateOrderByOffer(this.offerData.id!, this.selectedCoupon.id)
      const data = responseUnwrapper(res)
      if (data) {
        this.orderInfo = data
      }
    },
    setCustomOffer(offer: CustomOffer) {
      this.$reset()
      this.offerData = offer
    }
  }
})
