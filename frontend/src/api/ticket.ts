// ============ 工单接口 ============
// 对应后端 TicketController 的标准 CRUD + 分页

import request from './request'
import type { ApiResult, PageResult, Ticket } from '@/types'

// 分页查询
// 后端只支持 pageNum / pageSize 两个参数，没有按状态/关键词筛选，
// 所以筛选在前端做（先全查出来，内存里过滤），后端保持不动
export const getTicketPage = (params: { pageNum: number; pageSize: number }) =>
  request.get<ApiResult<PageResult<Ticket>>, PageResult<Ticket>>('/ticket/page', { params })

// 按 id 查单个（详情页用）
export const getTicketById = (id: number) =>
  request.get<ApiResult<Ticket>, Ticket>(`/ticket/${id}`)

// 新增工单
export const saveTicket = (data: Partial<Ticket>) =>
  request.post<ApiResult<boolean>, boolean>('/ticket', data)

// 修改工单
export const updateTicket = (data: Partial<Ticket>) =>
  request.put<ApiResult<boolean>, boolean>('/ticket', data)

// 删除工单
export const deleteTicket = (id: number) =>
  request.delete<ApiResult<boolean>, boolean>(`/ticket/${id}`)
