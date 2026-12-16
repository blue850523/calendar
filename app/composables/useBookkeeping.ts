/** 記帳 */
const loading = ref(false)
const bookkeepingRecords = shallowRef<BookkeepingRecord[]>([])

export function useBookkeeping(date: MaybeRefOrGetter<string>) {

  /** 取得當天記帳紀錄 */
  const getBookkeepingRecord = async () => {
    const d = toValue(date)
    loading.value = true
    try {
      const result = await db.bookkeepingRecords.where('date').equals(d).sortBy('time')
      // 避免舊請求蓋掉新資料
      if (d === toValue(date)) bookkeepingRecords.value = result
    } finally {
      loading.value = false
    }
  }

  /** 新增記帳紀錄 */
  const add = async (bookkeepingRecord: BookkeepingRecordForm) => {
    await db.bookkeepingRecords.add({ 
      ...bookkeepingRecord, 
      date: toValue(date), 
      createdAt: Date.now() 
    })
    await getBookkeepingRecord()
  }

  /** 更新記帳紀錄 */
  const update = async (id: number, newBookkeepingRecord: BookkeepingRecordForm) => {
    await db.bookkeepingRecords.update(id, newBookkeepingRecord)
    await getBookkeepingRecord()
  }

  /** 刪除記帳紀錄 */
  const remove = async (id: number) => {
    await db.bookkeepingRecords.delete(id)
    await getBookkeepingRecord()
  }

  // date 變了（例如前一天／後一天）自動重新載入
  watch(() => toValue(date), getBookkeepingRecord, { immediate: true })

  return {
    bookkeepingRecords,
    getBookkeepingRecord,
    add,
    update,
    remove,
  }
}