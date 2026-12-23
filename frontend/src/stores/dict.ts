// ============ 字典缓存 Store ============
// 页面上经常要把"id"翻译成"名字"，比如：
//   ticket.departmentId=3  →  显示"技术部"
//   ticket.submitterId=5   →  显示"张三"
//
// 如果每个页面都自己去请求，会重复发很多请求。
// 所以在这里一次性把 部门/优先级/类型/用户 都拉下来缓存好，
// 所有页面共用，还提供按 id 查名字的方法。

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getDepartmentList } from '@/api/department'
import { getPriorityList } from '@/api/priority'
import { getTicketTypeList } from '@/api/ticketType'
import { getUserList } from '@/api/user'
import type { Department, Priority, TicketType, User } from '@/types'

export const useDictStore = defineStore('dict', () => {
  const departments = ref<Department[]>([])
  const priorities = ref<Priority[]>([])
  const ticketTypes = ref<TicketType[]>([])
  const users = ref<User[]>([])

  let loaded = false // 标记是否加载过，避免重复请求

  // force = true 时强制重新拉取（管理页增删改之后调用）
  async function loadAll(force = false) {
    if (loaded && !force) return
    const [d, p, t, u] = await Promise.all([
      getDepartmentList(),
      getPriorityList(),
      getTicketTypeList(),
      getUserList(),
    ])
    departments.value = d
    priorities.value = p
    ticketTypes.value = t
    users.value = u
    loaded = true
  }

  // ---- 按 id 找名字，找不到显示 "-" ----
  function departmentName(id?: number | null) {
    return departments.value.find((x) => x.id === id)?.name ?? '-'
  }
  function priorityName(id?: number | null) {
    return priorities.value.find((x) => x.id === id)?.name ?? '-'
  }
  function ticketTypeName(id?: number | null) {
    return ticketTypes.value.find((x) => x.id === id)?.name ?? '-'
  }
  function userName(id?: number | null) {
    const u = users.value.find((x) => x.id === id)
    return u ? u.realName || u.username : '-'
  }

  return {
    departments,
    priorities,
    ticketTypes,
    users,
    loadAll,
    departmentName,
    priorityName,
    ticketTypeName,
    userName,
  }
})
