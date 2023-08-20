import type { PricePackageExtraFields } from '@/model'

export function renderPriceExtraFields(businessType: string) {
  switch (businessType) {
    case '留学申请':
      return (item: PricePackageExtraFields, ignoreFields?: string[]) => {
        const res: string[] = []
        if (ignoreFields?.indexOf('country') === -1) {
          if (item.country && item.country instanceof Array && item.country.length > 0) {
            res.push('可申请国家: ' + item.country!.join(', '))
          } else {
            res.push('可申请国家: ' + item.country)
          }
        }
        if (ignoreFields?.indexOf('degree') === -1) {
          if (item.degree && item.degree instanceof Array && item.degree.length > 0) {
            res.push('可申请学位: ' + item.degree!.join(', '))
          } else {
            res.push('可申请学位: ' + item.degree)
          }
        }
        if (item.includingDraft === 'true') {
          res.push('提供初稿')
        }
        if (Number(item.personalStatementCount ?? 0) > 0) {
          res.push(`${item.personalStatementCount!} 篇 Personal Statement`)
        }
        if (Number(item.recommendLetterCount ?? 0) > 0) {
          res.push(`${item.recommendLetterCount!} 封推荐信`)
        }
        if (Number(item.researchProposalCount ?? 0) > 0) {
          res.push(`${item.researchProposalCount!} 篇 Research Proposal`)
        }
        if (Number(item.resumeCount ?? 0 > 0)) {
          res.push(`${item.resumeCount!} 份 CV/Resume`)
        }
        return res
      }
    case '课程辅导':
      return (item: PricePackageExtraFields, ignoreFields?: string[]) => {
        const res: string[] = []
        if (ignoreFields?.indexOf('lessonCount') === -1) {
          res.push(`${item.lessonCount!} 小时课程辅导`)
        }
        if (item.includingPlayback === 'true' || item.includingPlayback === true) {
          res.push('提供课程回放')
        }
        if (item.isFreeAnswer === 'true' || item.isFreeAnswer === true) {
          res.push(`免费答疑`)
        }
        if (item.isCustomize === 'true' || item.isCustomize === true) {
          res.push('定制化备课')
        }
        if (item.isExplainQuestion === 'true' || item.isExplainQuestion === true) {
          res.push('可以讲解习题')
        }
        return res
      }
    case '作业辅导':
    default:
      return (item: PricePackageExtraFields, ignoreFields?: string[]) => {
        const res: string[] = []
        if (ignoreFields?.indexOf('homeworkCount') === -1) {
          res.push(`${item.homeworkCount!} 份作业辅导`)
        }
        if (item.includingOriginal === 'true' || item.includingOriginal === true) {
          res.push('提供原稿')
        }
        if (item.includingTutorial === 'true' || item.includingTutorial === true) {
          res.push('提供讲解')
        }
        return res
      }
  }
}
