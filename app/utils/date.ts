import dayjs from 'dayjs'

// Date 轉成 'YYYY-MM-DD' 格式
export function toDateString(d: Date): string {
  return dayjs(d).format('YYYY-MM-DD')
}

// 解析 'YYYY-MM-DD', 用本地時間, 避免被當成 UTC
export function parseDateString(s: string): Date {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y!, m! - 1, d!)
}

// 解析 Date或'YYYY-MM-DD', 轉換成星期幾
export function parseDateStringToWeekday(day: Date | string): string {
  const days = ['日', '一', '二', '三', '四', '五', '六']
  return days[new Date(day).getDay()]!
}

// 判斷是不是今天
export function isToday(date: Date): boolean {
  const today = new Date()
  return toDateString(date) === toDateString(today)
}

// 24小時制驗證 HH:mm
export const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/
// 日期驗證 YYYY-MM-DD
export const ISO_DATE_REGEX = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/