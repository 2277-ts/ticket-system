// ============ 类型定义文件 ============
// 这里定义"数据的形状"。后端返回什么结构，我们就用 TS 类型描述什么结构。
// 好处：写代码时编辑器会自动提示字段名，拼错字段立刻报错。

// ---- 后端统一返回格式 Result { code, message, data } ----
// code: 1 成功，0 失败
export interface ApiResult<T = any> {
  code: number
  message: string
  data: T
}

// ---- 分页结果（后端 MyBatis-Plus 的 Page 对象序列化后的形状）----
export interface PageResult<T = any> {
  records: T[] // 当前页的数据列表
  total: number // 总条数
  size: number // 每页条数
  current: number // 当前页码
  pages: number // 总页数
}

// ---- 用户 ----
export interface User {
  id: number
  username: string
  password?: string // 一般不返回
  realName: string
  phone: string
  email: string
  avatar?: string
  departmentId: number
  role: number // 1 管理员，0 普通用户（见 constants）
  status: number // 1 启用，0 禁用
  createTime?: string
  updateTime?: string
  // 下面两个是实体里 @TableField(exist = false) 的字段，只用于改密码，不走数据库
  oldPassword?: string
  newPassword?: string
}

// ---- 工单 ----
export interface Ticket {
  id: number
  title: string
  description: string
  ticketTypeId: number // 工单类型 id
  priorityId: number // 优先级 id
  departmentId: number // 所属部门 id
  submitterId: number // 提交人 id
  assigneeId: number | null // 处理人 id（领导指派后才有）
  status: number // 状态：0待处理 1处理中 2已解决 3已驳回 4已挂起 5已关闭
  resolveNote?: string // 解决备注
  rejectReason?: string // 驳回原因
  suspendReason?: string // 挂起原因
  assignedTime?: string
  resolveTime?: string
  closedTime?: string
  createTime?: string
  updateTime?: string
}

// ---- 评论 ----
export interface Comment {
  id: number
  ticketId: number
  userId: number
  content: string
  createTime?: string
  updateTime?: string
}

// ---- 评价 ----
export interface Evaluation {
  id: number
  ticketId: number
  evaluationId: number // 评价人 id
  targetUserId: number | null // 被评价人 id（工单没指派处理人时为 null）
  score: number // 评分 1~5
  content?: string
  createTime?: string
}

// ---- 部门 ----
export interface Department {
  id: number
  name: string
  parentId: number
  leaderId: number
  sortId?: number
  status: number
  createTime?: string
}

// ---- 优先级 ----
export interface Priority {
  id: number
  name: string
  level: number // 数值越小越紧急
  color?: string
  sortOrder?: number
  status: number
  createTime?: string
}

// ---- 工单类型 ----
export interface TicketType {
  id: number
  name: string
  description?: string
  sortOrder?: number
  status: number
  createTime?: string
}
