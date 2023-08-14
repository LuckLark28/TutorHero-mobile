import { HTTPRequest } from '../request'
import type { ResponseWrapper, UniversityBasicInfo } from '@/model'

export * from './courseCategory'
export * from './case'

const httpRequest = new HTTPRequest({})

export function universityGetAllUniversityList(
  query: string
): Promise<ResponseWrapper<UniversityBasicInfo[]>> {
  return httpRequest.get({
    url: '/university/ua/list-basic-info-by-name',
    params: {
      name: query
    }
  })
}

export function universityGetBasicInfo(
  universityId: string
): Promise<ResponseWrapper<UniversityBasicInfo>> {
  return httpRequest.get({
    url: `/university/ua/basic-info`,
    params: {
      universityId
    }
  })
}
