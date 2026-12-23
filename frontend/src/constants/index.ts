// ============ 常量字典 ============
// 后端存的都是数字（status: 0/1/2...），页面上要显示中文文字和颜色。
// 字典就是把"数字 → 文字/颜色"的映射统一放在这里，所有页面共用一份，改一处全生效。
//
// ⚠️ 重要：下面工单状态是我根据你实体里的字段推断的默认约定。
// 如果你的后端实际语义不同，只需要改这一个文件，页面会自动跟着变。
//   0 待处理 → 1 处理中 → 2 已解决 / 3 已驳回 / 4 已挂起 → 5 已关闭

import type { User } from '@/types'

// ---- 工单状态字典 ----
// color 是 Ant Design Vue a-tag 组件支持的预设色：
// default / processing（紫）/ success（绿）/ error（红）/ warning（橙）
export const TICKET_STATUS: Record<number, { text: string; type: 'default' | 'processing' | 'success' | 'error' | 'warning' }> = {
  0: { text: '待处理', type: 'warning' }, // 刚提交，还没人接单
  1: { text: '处理中', type: 'processing' }, // 已指派，正在处理
  2: { text: '已解决', type: 'success' }, // 处理完成
  3: { text: '已驳回', type: 'error' }, // 被领导驳回
  4: { text: '已挂起', type: 'default' }, // 暂时挂起
  5: { text: '已关闭', type: 'default' }, // 关闭
}

// 根据状态码取文字（返回默认值避免 undefined）
export function ticketStatusText(status?: number): string {
  if (status === undefined || status === null) return '未知'
  return TICKET_STATUS[status]?.text ?? `未知(${status})`
}

// 根据状态码取颜色
export function ticketStatusType(status?: number): 'default' | 'processing' | 'success' | 'error' | 'warning' {
  return TICKET_STATUS[status ?? -1]?.type ?? 'default'
}

// ---- 用户角色字典 ----
export const USER_ROLE: Record<number, string> = {
  1: '管理员',
  0: '普通用户',
}

// ---- 启用 / 禁用字典（用户、部门、类型、优先级通用）----
export const ENABLE_STATUS: Record<number, { text: string; type: 'success' | 'error' }> = {
  1: { text: '启用', type: 'success' },
  0: { text: '禁用', type: 'error' },
}

// ---- 判断当前登录用户是不是管理员 ----
export function isAdmin(user?: User): boolean {
  return user?.role === 1
}
