import { defineStore } from 'pinia'
import { getGlobalStaticConfig } from '@/api'
import { responseUnwrapper } from '@/utils/common'

export const useGlobalStaticStore = defineStore('globalStatic', {
  state: () => ({
    application: {
      offerCount: 0,
      offerInProgress: 0,
    },
    jobCount: 0
  }),
  getters: {
  },
  actions: {
    async loadGlobalStatic() {
      const res = await getGlobalStaticConfig()
      if (res) {
        const data = responseUnwrapper(res)
        if (data) {
          this.application.offerCount = data['offerCount']
          this.application.offerInProgress = data['offerInProgress']
          this.jobCount = data['jobCount']
        }
      }
    }
  },
})
