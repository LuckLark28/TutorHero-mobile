import type { Order, ResponseWrapper, PageWrapper, PageDTO, Demand } from '@/model'
import { HTTPRequest } from '../request'
import type { OrderQueryDTO } from '@/api/order/dto'

const httpRequest = new HTTPRequest({})

/**
 * 根据自定义 offer 生成订单
 * @param offerId 自定义 offer 的 id
 * @returns
 */
export function orderCreateOrderByOffer(
  offerId: string,
  couponUserMapId?: string
): Promise<ResponseWrapper<Order>> {
  return httpRequest.post({
    url: `/order/by-offer`,
    data: {
      offerId,
      couponUserMapId
    }
  })
}

export function orderGetOrderByOffer(offerId: string): Promise<ResponseWrapper<Order>> {
  return httpRequest.get({
    url: `/order/by-offer`,
    params: { offerId }
  })
}

/**
 * 获取订单的支付状态
 * @param orderId 订单id
 * @returns true 表示已支付, false 表示未支付
 */
export function orderGetOrderPaidStatus(orderId: string): Promise<ResponseWrapper<boolean>> {
  return httpRequest.get({
    url: `/order/order-paid-status`,
    params: { orderId }
  })
}

/**
 * 获取订单详情
 * @param orderId 订单id
 * @returns
 */
export function orderGetOrderDetail(orderId: string): Promise<ResponseWrapper<Order>> {
  return httpRequest.get({
    url: `/order/`,
    params: { orderId }
  })
}

/**
 * 获取订单管理页面
 * @param currentPage
 * @param pageSize
 * @param query
 * @param isTutor
 * @returns
 */
export function orderGetOrderPage(
  pageDTO: PageDTO,
  query: OrderQueryDTO,
  isTutor: boolean
): Promise<ResponseWrapper<PageWrapper<Order>>> {
  return httpRequest.get({
    url: `/order/page-by-user`,
    params: {
      ...pageDTO,
      ...query,
      isTutor
    }
  })
}

export function orderCloseOrder(orderId: string): Promise<ResponseWrapper<boolean>> {
  return httpRequest.put({
    url: `/order/close-order`,
    params: { orderId }
  })
}

// export function orderGetOrderCount(
//   isTutor: boolean
// ): Promise<ResponseWrapper<{ [key: number]: string }>> {
//   return httpRequest.get({
//     url: `/order/order-count`,
//     params: { isTutor }
//   })
// }

export function orderGetOrderWithAsTutor(customerId: string): Promise<ResponseWrapper<Order[]>> {
  return httpRequest.get({
    url: '/order/orders-with',
    params: {
      customerId
    }
  })
}

export function orderGetProgressPossibleImcome(): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/order/progress-order-income'
  })
}

export function orderExtendConfirmDelivery(orderId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: `/order/extend-auto-confirm`,
    params: {
      orderId
    }
  })
}

export function orderGetAutoConfirmTime(orderId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: `/order/auto-confirm-time`,
    params: {
      orderId
    }
  })
}

export function orderCancelOrder(orderId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: `/order/cancel-order`,
    params: {
      orderId
    }
  })
}

export function demandGetDemandCount(): Promise<ResponseWrapper<string[]>> {
  return httpRequest.get({
    url: `/order/app/demand/count`
  })
}

export function demandGetDemandPage(
  pageDTO: PageDTO,
  key: string,
): Promise<ResponseWrapper<PageWrapper<Demand>>> {
  return httpRequest.get({
    url: `/order/app/demand/page`,
    params: {
      ...pageDTO,
      key
    }
  })
}

export function demandGetOfferCount(demandIds: string[]): Promise<ResponseWrapper<{[index: string]: string}>> {
  return httpRequest.get({
    url: `/order/custom-offer/offer-count-by-demand`,
    params: {
      demandIds
    }
  })
}
