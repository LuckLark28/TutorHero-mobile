export interface UniversityBasicInfo {
  id: string
  chineseName: string
  englishName: string
  abbreviation: string
}

export interface University {
  id: string
  chinese_name: string
  english_name: string

  weisite?: string
  address?: string
  logo?: string
  introduction?: string
  qsRank?: number
  city?: string
  province?: string
  country?: string
  emailDomain?: string
}

export interface CourseCategory {
  id: string
  chineseName: string
  englishName: string
  description: string
  level: number
  parentId: string
  children: CourseCategory[]
  parent?: CourseCategory
}

export interface Case {
  id?: string

  orderId: string
  description: string
  tutorId: string
  businessType: number

  universityBasicInfo: UniversityBasicInfo
  courseCategory: CourseCategory

  lot: string
  status: string

  files: string[]
}
