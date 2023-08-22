import type { CustomOffer, PageWrapper, ResponseWrapper } from '@/model'
import { HTTPRequest } from '../request'
import type { CustomOfferDTO } from './dto'

const httpRequest = new HTTPRequest({})

/**
 * 新建自定义 offer
 * @param data 自定义 offer 的信息
 * @returns
 */
export function createCustomOffer(data: CustomOfferDTO): Promise<ResponseWrapper<CustomOffer>> {
  return httpRequest.post({
    url: '/order/custom-offer',
    data
  })
}

export function customOfferUpdate(data: CustomOfferDTO): Promise<ResponseWrapper<CustomOffer>> {
  return httpRequest.put({
    url: '/order/custom-offer',
    data
  })
}

export function getCustomOffer(customOfferId: string): Promise<ResponseWrapper<CustomOffer>> {
  return httpRequest.get({
    url: `/order/custom-offer`,
    params: {
      customOfferId
    }
  })
}

export function customOfferGetByDemandId(
  demandId: string
): Promise<ResponseWrapper<CustomOffer[]>> {
  return httpRequest.get({
    url: `/order/custom-offer/by-demand`,
    params: {
      demandId
    }
  })
}

export function customOffergetAccpetedByDemandId(
  demandId: string
): Promise<ResponseWrapper<CustomOffer>> {
  return httpRequest.get({
    url: `/order/custom-offer/accepted-by-demand`,
    params: {
      demandId
    }
  })
}

export function customOfferGetSelfByDemand(
  demandId: string
): Promise<ResponseWrapper<CustomOffer>> {
  return httpRequest.get({
    url: `/order/custom-offer/self-by-demand`,
    params: {
      demandId
    }
  })
}

export function customOfferGetSelf(
  pageNum: number,
  pageSize: number,
  status: number
): Promise<ResponseWrapper<PageWrapper<CustomOffer>>> {
  return httpRequest.get({
    url: 'order/custom-offer/self',
    params: {
      pageNum,
      pageSize,
      status
    }
  })
}

/**
 * 拿到用户收到的所有的offer信息
 * 在聊天室的页面会用到
 */
export function offerGetUserReceived(
  pageNum: number,
  pageSize: number
): Promise<ResponseWrapper<PageWrapper<CustomOffer>>> {
  return httpRequest.get({
    url: '/order/custom-offer/user-received',
    params: {
      pageNum,
      pageSize
    }
  })
}

export function offerGetUnreadCount(): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/order/custom-offer/unread-offer-count'
  })
}
