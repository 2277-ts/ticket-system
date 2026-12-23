// ============ 评论接口 ============
// 对应后端 CommentController 的标准 CRUD

import request from './request'
import type { ApiResult, Comment } from '@/types'

// 查询全部评论
// 注意：后端没有"按工单 id 查评论"的接口，只有查全部。
// 所以这里全量拉取，由详情页自己按 ticketId 过滤（数据量小，够用）
export const getAllComments = () =>
  request.get<ApiResult<Comment[]>, Comment[]>('/comment')

// 新增评论
export const saveComment = (data: Partial<Comment>) =>
  request.post<ApiResult<boolean>, boolean>('/comment', data)

// 删除评论
export const deleteComment = (id: number) =>
  request.delete<ApiResult<boolean>, boolean>(`/comment/${id}`)
