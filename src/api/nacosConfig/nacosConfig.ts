import type { ResponseWrapper } from '@/model'
import { HTTPRequest } from '../request'

const httpRequest = new HTTPRequest({})

export function getGlobalStaticConfig(): Promise<ResponseWrapper<{[index: string]: number}>> {
  return httpRequest.get({
    url: '/business/config/ua'
  })
}
