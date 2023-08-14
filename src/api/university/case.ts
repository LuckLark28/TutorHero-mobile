import { HTTPRequest } from '../request'
import type { Case, CourseCategory, PageWrapper, ResponseWrapper } from '@/model'
import type { OrderCaseDTO, OrderCaseQueryDTO } from './dto'

const httpRequest = new HTTPRequest({})

export function caseCreateNew(orderCase: OrderCaseDTO): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/university/order-case',
    data: orderCase
  })
}

export function caseGetSelfPage(current: number, pageSize: number, query: OrderCaseQueryDTO): Promise<ResponseWrapper<PageWrapper<Case>>> {
  return httpRequest.get({
    url: '/university/order-case/self',
    params: {
      pageNum: current,
      pageSize,
      ...query
    }
  })
}

export function caseGetPageByTutorId(current: number, pageSize: number, query: OrderCaseQueryDTO): Promise<ResponseWrapper<PageWrapper<Case>>> {
  return httpRequest.get({
    url: '/university/order-case/ua/by-tutorId',
    params: {
      pageNum: current,
      pageSize,
      ...query
    }
  })
}

export function caseUpdate(orderCase: OrderCaseDTO): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: '/university/order-case',
    data: orderCase
  })
}

export function caseDelete(id: string): Promise<ResponseWrapper<string>> {
  return httpRequest.delete({
    url: '/university/order-case',
    params: {
      id
    }
  })
}
