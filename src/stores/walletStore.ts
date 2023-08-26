import { defineStore } from 'pinia'
import { walletGetBalance, couponGetSelfCoupons, walletGetPromotionAmount } from '@/api'
import { currencyFormat, responseUnwrapper } from '@/utils/common'
import type { WalletAccount, CouponUserMap } from '@/model'
import currency from 'currency.js'

export const useWalletStore = defineStore({
  id: 'wallet',
  state: () => ({
    walletAccount: <WalletAccount>{},
    couponList: <CouponUserMap[]>[],
    // billList: <Bill[]>[],
    // currentPage: 1,
    // pageSize: 100,
    // total: 0,
    // searchOptions: <PaymentQueryDTO>{}
  }),
  getters: {
    balanceCurrency(): currency {
      return currency(this.walletAccount.balance)
    },
    balanceStr(): string {
      return currencyFormat(currency(this.walletAccount.balance), '')
    },
    promoteAmountStr(): string {
      return currencyFormat(currency(this.walletAccount.promoteAmount), '')
    }
  },
  actions: {
    async loadBalance() {
      const res = await walletGetBalance()
      const data = responseUnwrapper(res)
      if (data) {
        this.walletAccount = data
      }
      const couponRes = await couponGetSelfCoupons('可使用')
      const couponData = responseUnwrapper(couponRes)
      if (couponData) {
        this.couponList = couponData
      }
      const promotionAmountRes = await walletGetPromotionAmount()
      const promotionAmountData = responseUnwrapper(promotionAmountRes)
      if (promotionAmountData) {
        this.walletAccount.promoteAmount = promotionAmountData
      }
    },
    async loadCouponList() {
      const res = await couponGetSelfCoupons('可使用')
      const data = responseUnwrapper(res)
      if (data) {
        this.couponList = data
      }
    }
  }
})
