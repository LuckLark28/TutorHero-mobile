import { defineStore } from 'pinia'
import type { Order, PageDTO } from '@/model'
import type { OrderQueryDTO } from '@/api/order/dto'
import { orderGetOrderPage, demandGetDemandCount } from '@/api'
import { responseUnwrapper } from '@/utils/common'

export const useDemandManageStore = defineStore({
  id: 'demandStore',
  state: () => ({
    demandList: <Order[]>[],
    total: 0,
    demandCount: <string[]>['0', '0', '0', '0', '0']
  }),
  getters: {
    totalDemandCount(): number {
      return this.demandCount.reduce((a, b) => a + parseInt(b), 0)
    }
  },
  actions: {
    async loadTableData(pageDTO: PageDTO, query: OrderQueryDTO, isTutorView: boolean) {
      const res = await orderGetOrderPage(pageDTO, query, isTutorView)
      const data = responseUnwrapper(res)
      if (data) {
        this.demandList = data.list
        this.total = parseInt(data.total)
      }
    },
    async loadDemandCount() {
      const res = await demandGetDemandCount()
      const data = responseUnwrapper(res)
      if (data) {
        this.demandCount = data
      }
    }
  }
})
