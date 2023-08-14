import type { DemandDTO } from '@/api/order/dto'
import { defineStore } from 'pinia'
import moment from 'moment'
import { demandPostDemand } from '@/api'
import { responseUnwrapper } from '@/utils/common'
import { showSuccessToast, type UploaderFileListItem } from 'vant'

export const usePublishDemandStore = defineStore('publishDemand', {
  state: () => ({
    form: {
      businessType: '',
      courseCategoryId: '',
      description: '',
      fileList: <UploaderFileListItem[]>[],
      universityId: '',
      budget: undefined,
      deadlineDate: [],
      deadlineTime: [],
      courseCode: '',
    },
    hasDeadline: [0]
  }),
  getters: {
  },
  actions: {
    publishDemand() {
      const date = this.form.deadlineDate.map(e => parseInt(e))
      const time = this.form.deadlineTime.map(e => parseInt(e))
      const payload: DemandDTO = {
        businessType: this.form.businessType,
        courseCategoryId: this.form.courseCategoryId,
        description: this.form.description,
        fileUrl: this.form.fileList.map(e => e.url!),
        universityId: this.form.universityId,
        courseCode: this.form.courseCode,
        deadline: this.hasDeadline ? Math.floor(moment().year(date[0]).month(date[1]-1).date(date[2]).hour(time[0]).minute(time[1]).valueOf() / 1000) : 0,
        budget: this.form.budget
      }
    
      demandPostDemand(payload).then(res => {
        const data = responseUnwrapper(res)
        if (data) {
          showSuccessToast('发布成功，等待 Tutor 的消息吧～')
        }
      })
    }
  },
})
