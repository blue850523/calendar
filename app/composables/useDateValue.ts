import { parseDate, type DateValue } from '@internationalized/date'

/** 把 'YYYY-MM-DD' 字串 ref 轉成 reka-ui 日期選擇器要的 DateValue | null */
export function useDateValue(field: Ref<string | null | undefined>) {
  return computed<DateValue | null>({
    get: () => (field.value ? parseDate(field.value) : null),
    set: (val) => {
      field.value = val ? val.toString() : ''
    },
  })
}