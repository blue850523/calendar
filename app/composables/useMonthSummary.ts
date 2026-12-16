/** 月曆統計 */
export function useMonthSummary(
  year: MaybeRefOrGetter<number>,
  month: MaybeRefOrGetter<number>,
) {
  const loading = ref(false)
  const summaries = shallowRef(new Map<string, DaySummary>())

  const getMonthSummary = async () => {
    const y = toValue(year)
    const m = toValue(month)
    const start = toDateString(new Date(y, m, 1))
    const end = toDateString(new Date(y, m + 1, 0))
    loading.value = true
    try {
      const [itineraries, bookkeepingRecords] = await Promise.all([
        db.itineraries.where('date').between(start, end, true, true).sortBy('time'),
        db.bookkeepingRecords.where('date').between(start, end, true, true).sortBy('time')
      ])
      // 避免舊請求蓋掉新資料
      if (y !== toValue(year) || m !== toValue(month)) return
      summaries.value = buildSummaries(itineraries, bookkeepingRecords)
    } finally {
      loading.value = false
    }
  }

  const buildSummaries = (
    itineraries: Itinerary[],
    bookkeepingRecords: BookkeepingRecord[],
  ): Map<string, DaySummary> => {
    const map = new Map<string, DaySummary>()

    const setDate = (date: string) => {
      let dateData = map.get(date)
      if (!dateData) {
        dateData = { itineraries: [], bookkeepingRecords: [] }
        map.set(date, dateData)
      }
      return dateData
    }

    for (const it of itineraries) {
      setDate(it.date)?.itineraries.push(it)
    }
    for (const it of bookkeepingRecords) {
      setDate(it.date)?.bookkeepingRecords.push(it)
    }

    return map
  }

  watch([() => toValue(year), () => toValue(month)], getMonthSummary, { immediate: true })

  return { summaries }
}