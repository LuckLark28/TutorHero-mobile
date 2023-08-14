import { HTTPRequest } from '../request'
import type { CourseCategory, ResponseWrapper } from '@/model'

const httpRequest = new HTTPRequest({})

export function universityGetAllCourseCategories(): Promise<ResponseWrapper<CourseCategory[]>> {
  return httpRequest.get({
    url: '/university/ua/course-category/tree'
  })
}

export function courseGetCourseCategoriesByLevel(
  level: number
): Promise<ResponseWrapper<CourseCategory[]>> {
  return httpRequest.get({
    url: '/university/ua/course-category/by-level',
    params: {
      level
    }
  })
}

export function courseGetCourseCategoryById(
  courseCategoryId: string
): Promise<ResponseWrapper<CourseCategory>> {
  return httpRequest.get({
    url: '/university/ua/course-category/by-id',
    params: {
      id: courseCategoryId
    }
  })
}
