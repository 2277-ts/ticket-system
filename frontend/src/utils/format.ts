// ============ 工具函数 ============
// 专门处理"后端给的原始数据 → 页面上要展示的格式"

// 后端返回的时间是 "2026-08-29T10:00:00" 这种带 T 的格式，
// 页面展示要 "2026-08-29 10:00" 这种人类可读的格式。
export function formatDateTime(value?: string | null): string {
  if (!value) return '-'
  // 把 T 替换成空格，去掉多余的秒，就是想要的格式
  return value.replace('T', ' ').slice(0, 16)
}

// 只显示日期
export function formatDate(value?: string | null): string {
  if (!value) return '-'
  return value.slice(0, 10)
}
