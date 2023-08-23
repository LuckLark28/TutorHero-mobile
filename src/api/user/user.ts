import type {
  ResponseWrapper,
  UserBaseInfo,
  UserDetail,
  PageWrapper
} from '@/model'
import { HTTPRequest } from '../request'
import type { AuthDTO, UserActionDTO } from './dto'

export * from './auth'

const httpRequest = new HTTPRequest({})

/**
 * 获取用户的基础（公开）信息
 */
export function userGetUserBasicInfo(userId: string): Promise<ResponseWrapper<UserBaseInfo>> {
  return httpRequest.get({
    url: '/user/ua',
    params: {
      userId
    }
  })
}

export function userGetSelfUserBasicInfo(): Promise<ResponseWrapper<UserBaseInfo>> {
  return httpRequest.get({
    url: '/user/'
  })
}

export function userUpdateSelfBasicInfo(nicknameAndAvatarAndGender: {
  nickname: string
  avatar: string
  gender: string
}): Promise<ResponseWrapper<String>> {
  return httpRequest.put({
    url: '/user/basic-info',
    data: nicknameAndAvatarAndGender
  })
}

/**
 * 获取用户的详细信息
 * @returns
 */
export function userGetUserDetail(): Promise<ResponseWrapper<UserDetail>> {
  return httpRequest.get({
    url: '/user/detail'
  })
}

/**
 * 获取自己的邮箱
 */
export function userGetSelfEmail(): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/user/email'
  })
}

/**
 * 用户修改邮箱
 * @param auth
 * @returns
 */
export function userUpdateUserEmail(auth: AuthDTO): Promise<ResponseWrapper<String>> {
  return httpRequest.put({
    url: '/user/email',
    data: auth
  })
}

/**
 * 用户修改绑定手机号
 * @param auth
 * @returns
 */
export function userUpdateUserPhone(auth: AuthDTO): Promise<ResponseWrapper<String>> {
  return httpRequest.put({
    url: '/user/phone',
    data: auth
  })
}

/**
 * 用户注销账号
 * @param leaveReasonSelect 离开的原因（选项）
 * @param leaveReason 离开的原因（文本）
 * @returns
 */
export function userWriteOff(
  leaveReasonSelect: string,
  leaveReason: string
): Promise<ResponseWrapper<String>> {
  return httpRequest.delete({
    url: '/user/',
    params: {
      leaveReasonSelect,
      leaveReason
    }
  })
}

/**
 * 获取多个用户的公开信息
 * @param userIds userId 的 list
 * @returns
 */
export function userGetPublicInfos(userIds: string[]): Promise<ResponseWrapper<UserBaseInfo[]>> {
  return httpRequest.get({
    url: '/user/ua/public-infos',
    params: {
      userIds
    }
  })
}

/**
 * 获得用户的邀请码
 * @param userId
 * @returns 邀请码
 */
export function userGetInviteCode(): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/user/invitation-code'
  })
}

export function userGetInvited(invitationCode: string): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: '/user/invite',
    params: {
      invitationCode
    }
  })
}

/**
 * 用户邀请/锁粉的人数
 */
export function userGetInviteCount(): Promise<ResponseWrapper<number>> {
  return httpRequest.get({
    url: '/user/invite-count'
  })
}

export function userAddUserAction(userActionDTO: UserActionDTO): Promise<ResponseWrapper<PageWrapper<String>>> {
  return httpRequest.post({
    url: '/user/ua/action',
    data: userActionDTO
  })
}

/**
 * 获取当前用户的注册数量
 */
export function userGetUserCount(): Promise<ResponseWrapper<number>> {
  return httpRequest.get({
    url: '/user/ua/action/user-count'
  })
}

/**
 * 获得用户是第几个注册用户
 */
export function userGetUserNumber(): Promise<ResponseWrapper<number>> {
  return httpRequest.get({
    url: '/user/user-number'
  })
}
