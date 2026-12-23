// ============ 优先级接口 ============
// 对应后端 PriorityController 的标准 CRUD

import request from './request'
import type { ApiResult, PageResult, Priority } from '@/types'

export const getPriorityPage = (params: { pageNum: number; pageSize: number }) =>
  request.get<ApiResult<PageResult<Priority>>, PageResult<Priority>>('/priority/page', { params })

export const getPriorityList = () =>
  request.get<ApiResult<Priority[]>, Priority[]>('/priority')

export const savePriority = (data: Partial<Priority>) =>
  request.post<ApiResult<boolean>, boolean>('/priority', data)

export const updatePriority = (data: Partial<Priority>) =>
  request.put<ApiResult<boolean>, boolean>('/priority', data)

export const deletePriority = (id: number) =>
  request.delete<ApiResult<boolean>, boolean>(`/priority/${id}`)
