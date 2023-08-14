export const OrderStatusEnum = {
  ALL: -1,
  WAIT_PAY: 0,
  PAID: 1,
  DELIVERED: 2,
  REVISION: 3,
  WAIT_RATE: 4,
  REFUND_START: 5,
  REFUND_SUCCESS: 6,
  TIME_OUT: 7,
  FINISHED: 8
}
export enum RateTypeEnum {
  AUTO = 0,
  FIRST = 1,
  SECOND = 2
}

export const enum CustomOfferStatus {
  WAITING_ACCEPT = '0',
  ACCEPTED = '1',
  TIME_OUT = '2',
  DECLINED = '3'
}

export enum OrderStatusNameEnum {
  PENDING_PAYMENT = '待支付',
  IN_PROGRESS = '进行中',
  DELIVERED = '交付待确认',
  REVISION = '待修改',
  WAIT_RATE = '待评价',
  PENDING_REFUND = '订单发起退款',
  REFUNDED = '订单退款成功',
  TIMEOUT = '超时失败',
  FINISHED = '已完成'
}

export const enum DemandStatusNameEnum {
  WAIT_BIDDING = 'TutorHero 竞价中',
  BID_ACCEPTED = '已成交',
  TIME_OUT = '已超时失效',
  WAIT_PAY = '等待支付'
}
