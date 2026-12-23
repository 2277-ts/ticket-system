// ============ 用户管理接口 ============
// 对应后端 UserController 的标准 CRUD + 分页

import request from './request'
import type { ApiResult, PageResult, User } from '@/types'

// 分页查询（页面表格用）
export const getUserPage = (params: { pageNum: number; pageSize: number }) =>
  request.get<ApiResult<PageResult<User>>, PageResult<User>>('/user/page', { params })

// 查询全部（字典缓存用）
export const getUserList = () =>
  request.get<ApiResult<User[]>, User[]>('/user')

// 新增
export const saveUser = (data: Partial<User>) =>
  request.post<ApiResult<boolean>, boolean>('/user', data)

// 修改
export const updateUser = (data: Partial<User>) =>
  request.put<ApiResult<boolean>, boolean>('/user', data)

// 删除
export const deleteUser = (id: number) =>
  request.delete<ApiResult<boolean>, boolean>(`/user/${id}`)
