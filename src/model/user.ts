import type { CourseCategory, UniversityBasicInfo } from "./university"

export interface UserBaseInfo {
  id: string
  nickname: string
  avatar: string
  gender: string
  // country: string
  isTutor?: boolean
  timeCreated: string
}

export interface UserDetail {
  id: string
  email?: string
  phone?: string

  openId?: string

  nickname: string
  avatar: string
  country: string

  inviteCode?: string
  isTutor: boolean

  timeCreated?: number // 时间戳
}

export interface Tutor {
  id: string
  // name?: string
  nickname: string
  avatar: string
  gender: string
  // country?: string

  biography?: string
  languages?: string[]
  level: string
  abilities?: CourseCategory[]

  rateCount?: number
  averageRate?: number
  timeCreated: string
}

export interface TutorBasicInfo {
  id: string

  nickname: string
  avatar: string
  gender: string
  biography: string

  level: string

  highestEducation: TutorEducation

  timeCreated: string
}

export interface TutorEducation {
  id: string
  tutorId?: string
  universityId: string
  universityBasicInfo: UniversityBasicInfo
  degree: 0 | 1 | 2
  major: string
  startTime: number
  endTime: number
  verified: number
  certificate?: string[]
}

export interface TutorStatisticsInfo {
  id: string
  rateCount: number // 评价数
  averageRate: string // 评分
  
  wants: number // 意向数
  collect: number // 收藏数
  // deliverOnTimeRate: number // 整数 0-100

  // averageRespondTime?: number // 单位是 h，四舍五入

  // currentLevel: string
  // orderCompletedRate: number // 整数 0-100
}

export interface TokenInfo {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export interface UserLastLoginStatus {
  lastLoginTime: string
  country: string
  timezoneOffset: number
}
