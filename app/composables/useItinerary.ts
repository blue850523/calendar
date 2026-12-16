/** 行程 */
export function useItinerary(date: MaybeRefOrGetter<string>) {
  const loading = ref(false)
  const itineraries = shallowRef<Itinerary[]>([])

  /** 取得當天行程 */ 
  const getItinerary = async () => {
    const d = toValue(date)
    loading.value = true
    try {
      // sortBy 會由小到大排序並直接轉成陣列, 不用再 toArray()
      const result = await db.itineraries.where('date').equals(d).sortBy('time')
      // 避免舊請求蓋掉新資料
      if (d === toValue(date)) itineraries.value = result
    } finally {
      loading.value = false
    }
  }

  /** 新增行程 */
  const add = async (itinerary: ItineraryForm) => {
    await db.itineraries.add({ 
      ...itinerary, 
      date: toValue(date), 
      createdAt: Date.now() 
    })
    await getItinerary()
  }
  
  /** 更新行程 */
  const update = async (id: number, newItinerary: ItineraryForm) => {
    await db.itineraries.update(id, newItinerary)
    await getItinerary()
  }

  /** 刪除行程 */
  const remove = async (id: number) => {
    await db.itineraries.delete(id)
    await getItinerary()
  }

  // date 變了（例如前一天／後一天）自動重新載入
  watch(() => toValue(date), getItinerary, { immediate: true })

  return {
    itineraries,
    getItinerary,
    add,
    update,
    remove,
  }
}