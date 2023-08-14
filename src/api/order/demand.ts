import { HTTPRequest } from '../request'
import type { ResponseWrapper, Demand, PageWrapper } from '@/model'
import type { DemandDTO, DemandQueryDTO } from './dto'

const httpRequest = new HTTPRequest({})

/**
 * 用户发布需求
 * @param demandDTO 需求对象
 * @returns 需求的 id
 */
export function demandPostDemand(demandDTO: DemandDTO): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/order/demand',
    data: demandDTO
  })
}

/**
 * 用户查看自己发布的需求
 * @param pageNum
 * @param pageSize
 * @param status
 * @returns
 */
export function demandGetDemandPage(
  pageNum: number,
  pageSize: number,
  status: number
): Promise<ResponseWrapper<PageWrapper<Demand>>> {
  return httpRequest.get({
    url: '/order/demand/user-page',
    params: {
      pageNum,
      pageSize,
      status
    }
  })
}

export function demandGetDemand(demandId: string): Promise<ResponseWrapper<Demand>> {
  return httpRequest.get({
    url: '/order/demand',
    params: {
      demandId
    }
  })
}

/**
 * 公域订单池
 * @param pageNum
 * @param pageSize
 * @param query
 * @returns
 */
export function demandGetTutorGlobalDemands(
  pageNum: number,
  pageSize: number,
  query: DemandQueryDTO
): Promise<ResponseWrapper<PageWrapper<Demand>>> {
  return httpRequest.get({
    url: '/order/demand/tutor-page',
    params: {
      pageNum,
      pageSize,
      ...query
    }
  })
}

/**
 * 用户每天只能发布两次需求，以后需要 20 元/次，如果用户不支付，可以次日再发布
 * @param demandId
 * @returns
 */
export function demandPublishDemand(demandId: string): Promise<ResponseWrapper<boolean>> {
  return httpRequest.put({
    url: '/order/demand/publish',
    params: {
      demandId
    }
  })
}
