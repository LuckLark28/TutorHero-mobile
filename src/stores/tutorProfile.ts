import { defineStore } from 'pinia'
import type { Tutor, TutorEducation, TutorStatisticsInfo } from '@/model/user'
import type { Case } from '@/model/university'
import { caseGetPageByTutorId, rateGetRatePage, rateGetRateStatisticsByTutorId, tutorGetTutorEducation, tutorGetTutorHighestEducation, tutorGetTutorStatistics } from '@/api'
import { responseUnwrapper } from '@/utils/common'

export const useTutorProfileStore = defineStore('tutorProfile', {
  state: () => ({
    tutor: <Tutor>{},
    highestEducation: <TutorEducation>{},
    statistics: <TutorStatisticsInfo>{},
    cases: <Case[]>[],
    rates: <any[]>[],
    isCollected: false,
    ratePageNum: 0,
    ratePageSize: 20,
    rateTotalCount: 0,
  }),
  getters: {
  },
  actions: {
    setTutorProfile(tutor: Tutor) {
      this.tutor = tutor
      tutorGetTutorHighestEducation(tutor.id).then(res => {
        const data = responseUnwrapper(res)
        if (data) {
          this.highestEducation = data
        }
      })
      rateGetRateStatisticsByTutorId(tutor.id).then(res => {
        const data = responseUnwrapper(res)
        if (data) {
          this.statistics.averageRate = Number(data.average).toFixed(2)
          this.statistics.rateCount = Number(data.count)
        }
      })
      tutorGetTutorStatistics(tutor.id).then(res => {
        const data = responseUnwrapper(res)
        if (data) {
          this.statistics.wants = data.wants
        }
      })
    },
    loadTutorCases() {
      caseGetPageByTutorId(1, 20, {
        tutorId: this.tutor.id
      }).then(res => {
        const data = responseUnwrapper(res)
        if (data) {
          this.cases = data.list
        }
      })
    },
    async loadTutorRates() {
      if ((this.ratePageNum - 1) * this.ratePageSize < this.rateTotalCount) {
        this.ratePageNum ++
      }
      const res = await rateGetRatePage(this.tutor.id, this.ratePageNum, this.ratePageSize)
      const data = responseUnwrapper(res)
      if (data) {
        data.list.forEach(e => {
          this.rates.push(e)
        })
        this.rateTotalCount = Number(data.total)
      }
    }
  },
})
