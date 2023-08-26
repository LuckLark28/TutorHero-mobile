import type { OrderActivity, ResponseWrapper } from '@/model'
import type { ActivityDTO } from './dto'
import { HTTPRequest } from '../request'

const httpRequest = new HTTPRequest({})

export function activityCreateActivity(data: ActivityDTO): Promise<ResponseWrapper<OrderActivity>> {
  return httpRequest.post({
    url: '/activity/',
    data
  })
}

export function activityGetActivities(orderId: string): Promise<ResponseWrapper<OrderActivity[]>> {
  return httpRequest.get({
    url: `/activity/list`,
    params: {
      orderId
    }
  })
}

export function activityGetUnreadCount(): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: `/activity/unread-delivery-count`
  })
}

export function activityGetDeiveryListByLoggedInUser(): Promise<ResponseWrapper<OrderActivity[]>> {
  return httpRequest.get({
    url: `/activity/delivery-list`
  })
}
