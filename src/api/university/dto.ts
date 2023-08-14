export interface OrderCaseQueryDTO {
  tutorId?: string
  universityId?: string
  businessType?: number
  status?: number
}

export interface OrderCaseDTO {
  id?: string
  description: string
  businessType: number
  universityId: string
  courseCategoryId: string
  lot: string
  files: string[]
}
