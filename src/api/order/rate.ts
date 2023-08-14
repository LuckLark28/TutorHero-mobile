import type { OrderRate, PageWrapper, ResponseWrapper } from '@/model'
import { HTTPRequest } from '../request'
import type { OrderRateDTO } from './dto'

const httpRequest = new HTTPRequest({})

export function rateCreateNewRate(orderRateDTO: OrderRateDTO): Promise<ResponseWrapper<OrderRate>> {
  return httpRequest.post({
    url: `/order/rate`,
    data: orderRateDTO
  })
}

export function rateGetRateByOrderId(orderId: string): Promise<ResponseWrapper<OrderRate[]>> {
  return httpRequest.get({
    url: '/order/rate/by-order',
    params: { orderId }
  })
}

export function rateGetRatePage(
  serviceGoodsId: string,
  page: number,
  size: number
): Promise<ResponseWrapper<PageWrapper<OrderRate>>> {
  return httpRequest.get({
    url: '/order/rate/ua/page',
    params: { serviceGoodsId, page, size }
  })
}
