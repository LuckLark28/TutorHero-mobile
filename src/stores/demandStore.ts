import { defineStore } from 'pinia'
import type { Demand, Order, PageDTO } from '@/model'
import { demandGetDemandPage, demandGetDemandCount, demandGetOfferCount } from '@/api'
import { responseUnwrapper } from '@/utils/common'

export const useDemandManageStore = defineStore({
  id: 'demandStore',
  state: () => ({
    demandList: <Demand[]>[],
    total: 0,
    demandCount: <string[]>['0', '0', '0', '0', '0'],
    pageDTO: <PageDTO> {
      pageNum: 0,
      pageSize: 20
    },
    demandStatus: '',
    currentDemandData: <Demand>{},
    currentDemandOrder: <Order | undefined>{},
  }),
  getters: {
    totalDemandCount(): number {
      return this.demandCount.reduce((a, b) => a + parseInt(b), 0)
    }
  },
  actions: {
    async loadTableData() {
      if ((this.pageDTO.pageNum - 1) * this.pageDTO.pageSize < this.total) {
        this.pageDTO.pageNum ++
      }
      const res = await demandGetDemandPage(this.pageDTO, this.demandStatus)
      const data = responseUnwrapper(res!)
      if (data) {
        data.list.forEach(e => {
          this.demandList.push(e) 
        })
        this.total = parseInt(data.total)
        if (data.list.length > 0) {
          const offerCountRes = await demandGetOfferCount(data.list.map(e => e.id))
          const offerCountData = responseUnwrapper(offerCountRes)
          if (offerCountData) {
            this.demandList.forEach(e => {
              e.offerCount = offerCountData[e.id] || '0'
            })
          }
        }
      }
    },
    async loadDemandCount() {
      const res = await demandGetDemandCount()
      const data = responseUnwrapper(res)
      if (data) {
        this.demandCount = data
      }
    },
    async refreshData() {
      this.demandList = []
      this.pageDTO.pageNum = 0
      await this.loadTableData()
    },
    setDemandData(demand: Demand) {
      this.currentDemandData = demand
      this.currentDemandOrder = undefined
    }
  }
})
