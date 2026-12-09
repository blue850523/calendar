import { type datItem } from '~/components/calendar/types'

const today = new Date()

export function useCalendar(year: Ref<number>, month: Ref<number>) {
  const calendarDays = computed(() => {
    // 當月1號是禮拜幾 0~6
    const firstDayOfWeek = new Date(year.value, month.value, 1).getDay()
    // 當月總共幾天, 日期設為0會自動往前推一天, 所以month要+1
    const totalDays = new Date(year.value, month.value + 1, 0).getDate()
    const days = <datItem[]>[]

    // 1. 補齊月初空白格
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push({ day: '', date: null, isToday: false })
    }

    // 2. 填入當月所有日期
    for (let d = 1; d <= totalDays; d++) {
      const isToday =
        year.value === today.getFullYear() &&
        month.value === today.getMonth() &&
        d === today.getDate()

      days.push({
        day: d,
        date: new Date(year.value, month.value, d),
        isToday
      })
    }

    // 3. 補齊月末空白格, 讓總格數達到35或42格
    if (days.length < 42) {
      const remainingDays = 42 - days.length >= 7 
        ? 35 - days.length 
        : 42 - days.length
      for (let i = 0; i < remainingDays; i++) {
        days.push({ day: '', date: null, isToday: false })
      }
    }

    return days
  })

  return { calendarDays }
}