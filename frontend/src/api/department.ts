// ============ 部门接口 ============
// 对应后端 DepartmentController 的标准 CRUD

import request from './request'
import type { ApiResult, Department, PageResult } from '@/types'

export const getDepartmentPage = (params: { pageNum: number; pageSize: number }) =>
  request.get<ApiResult<PageResult<Department>>, PageResult<Department>>('/department/page', { params })

export const getDepartmentList = () =>
  request.get<ApiResult<Department[]>, Department[]>('/department')

export const saveDepartment = (data: Partial<Department>) =>
  request.post<ApiResult<boolean>, boolean>('/department', data)

export const updateDepartment = (data: Partial<Department>) =>
  request.put<ApiResult<boolean>, boolean>('/department', data)

export const deleteDepartment = (id: number) =>
  request.delete<ApiResult<boolean>, boolean>(`/department/${id}`)
