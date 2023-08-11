import type { ResponseWrapper, TokenInfo } from '@/model'
import { HTTPRequest } from '../request'
import type { AuthDTO } from '@/api/user/dto'

const httpRequest = new HTTPRequest({})

/**
 * 发送验证码
 * @param data
 * @returns
 */
export function sendVerificationCode(data: AuthDTO): Promise<ResponseWrapper<String>> {
  return httpRequest.post({
    url: '/user/ua/auth/sendCode',
    data
  })
}

/**
 * 根据验证码完成登录
 * @param data
 * @returns
 */
export function login(data: AuthDTO): Promise<ResponseWrapper<TokenInfo>> {
  return httpRequest.post({
    url: '/user/ua/auth/login',
    data
  })
}
