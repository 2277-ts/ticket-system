// ============ 工单类型接口 ============
// 对应后端 TicketTypeController 的标准 CRUD
// 注意：后端这个控制器的路径前缀是 /ticketType（驼峰），不是 /ticket-type

import request from './request'
import type { ApiResult, PageResult, TicketType } from '@/types'

export const getTicketTypePage = (params: { pageNum: number; pageSize: number }) =>
  request.get<ApiResult<PageResult<TicketType>>, PageResult<TicketType>>('/ticketType/page', { params })

export const getTicketTypeList = () =>
  request.get<ApiResult<TicketType[]>, TicketType[]>('/ticketType')

export const saveTicketType = (data: Partial<TicketType>) =>
  request.post<ApiResult<boolean>, boolean>('/ticketType', data)

export const updateTicketType = (data: Partial<TicketType>) =>
  request.put<ApiResult<boolean>, boolean>('/ticketType', data)

export const deleteTicketType = (id: number) =>
  request.delete<ApiResult<boolean>, boolean>(`/ticketType/${id}`)
