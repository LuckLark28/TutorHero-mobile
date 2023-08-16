import { defineStore } from 'pinia'
import type { Demand, PageDTO } from '@/model'
import { demandGetDemandPage, demandGetDemandCount } from '@/api'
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
  }),
  getters: {
    totalDemandCount(): number {
      return this.demandCount.reduce((a, b) => a + parseInt(b), 0)
    }
  },
  actions: {
    async loadTableData() {
      let res = undefined
      if ((this.pageDTO.pageNum - 1) * this.pageDTO.pageSize < this.total) {
        this.pageDTO.pageNum ++
      }

      // this.pageDTO.pageNum += 1
      switch (this.demandStatus) {
        case ('竞价中'):
          res = await demandGetDemandPage(this.pageDTO, 'demand', 0)
        
      }
      const data = responseUnwrapper(res!)
      if (data) {
        data.list.forEach(e => {
          this.demandList.push(e) 
        })
        this.total = parseInt(data.total)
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
    }
  }
})
