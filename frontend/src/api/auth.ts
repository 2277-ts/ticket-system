// ============ 认证相关接口（登录/注册/改密码）============
// 对应后端 UserController 里的 /login、/register、/password、/forget

import request from './request'
import type { ApiResult, User } from '@/types'

// 登录
// 后端：POST /user/login，参数放请求体，返回 User 对象
// 注意：这里返回的是 User（没有 token，你的后端没有 token 机制，登录态直接存这个 User）
export const login = (data: { username: string; password: string }) =>
  request.post<ApiResult<User>, User>('/user/login', data)

// 注册
export const register = (data: { username: string; password: string; realName: string; phone?: string; email?: string }) =>
  request.post<ApiResult<null>, null>('/user/register', data)

// 修改密码
// 后端：PUT /user/password，请求体是一个 User 形状的对象
// 注意：oldPassword / newPassword 是实体里 @TableField(exist=false) 的临时字段
export const updatePassword = (data: { username: string; oldPassword: string; newPassword: string }) =>
  request.put<ApiResult<null>, null>('/user/password', data)

// 忘记密码（重置）
// 后端：POST /user/forget，只需要用户名和新密码（不需要旧密码）
export const forgetPassword = (data: { username: string; newPassword: string }) =>
  request.post<ApiResult<null>, null>('/user/forget', data)
