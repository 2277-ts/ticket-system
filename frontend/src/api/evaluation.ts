// ============ 评价接口 ============
// 对应后端 EvaluationController 的 CRUD

import request from './request'
import type { ApiResult, Evaluation } from '@/types'

// 查询全部评价（详情页按 ticketId 过滤，原因同评论）
export const getAllEvaluations = () =>
  request.get<ApiResult<Evaluation[]>, Evaluation[]>('/evaluation')

// 新增评价
export const saveEvaluation = (data: Partial<Evaluation>) =>
  request.post<ApiResult<boolean>, boolean>('/evaluation', data)
