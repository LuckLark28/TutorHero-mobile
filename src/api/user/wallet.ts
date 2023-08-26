import type { CouponUserMap, PageWrapper, ResponseWrapper, WalletAccount } from '@/model'
import { HTTPRequest } from '../request'
import type { PaymentQueryDTO } from './dto'

const httpRequest = new HTTPRequest({})

export function walletGetBalance(): Promise<ResponseWrapper<WalletAccount>> {
  return httpRequest.get({
    url: '/payment/wallet/'
  })
}

export function walletBalancePay(orderId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/payment/wallet/pay',
    params: {
      orderId
    }
  })
}

export function walletMoreDemandPay(demandId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/payment/wallet/demand-pay',
    params: {
      demandId
    }
  })
}

export function walletWithdraw(amount: string): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/payment/wallet/withdraw',
    params: { amount }
  })
}

export function walletGetTopUpStatus(topUpOrderId: string): Promise<ResponseWrapper<boolean>> {
  return httpRequest.get({
    url: '/payment/wallet/top-up-status',
    params: { topUpOrderId }
  })
}

// export function walletGetBillList(
//   pageNum: number,
//   pageSize: number,
//   pageQueryDTO: PaymentQueryDTO
// ): Promise<ResponseWrapper<PageWrapper<Bill>>> {
//   return httpRequest.get({
//     url: '/payment/wallet/bill-list',
//     params: {
//       pageNum,
//       pageSize,
//       ...pageQueryDTO
//     }
//   })
// }

export function walletTopUp(amount: string): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/payment/wallet/top-up',
    params: {
      amount
    }
  })
}

export function walletCancelTopUp(topUpOrderId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: '/payment/wallet/cancel-pop-up',
    params: {
      topUpOrderId
    }
  })
}

export function couponGetSelfCoupons(
  status: string,
  couponType?: number[]
): Promise<ResponseWrapper<CouponUserMap[]>> {
  return httpRequest.get({
    url: '/payment/coupon/self',
    params: {
      status,
      couponType
    }
  })
}

export function couponExchangeCouponByCode(couponCode: string): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/payment/coupon/coupon-code',
    params: {
      couponCode
    }
  })
}

export function couponTutorUseCoupon(couponUserMapId: string, paymentId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/payment/coupon/tutor-use-coupon',
    params: {
      couponUserMapId,
      paymentId
    }
  })
}

export function walletGetPromotionAmount(): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/payment/wallet/promotion-amount'
  })
}
