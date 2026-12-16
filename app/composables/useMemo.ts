/** 備忘 */
export function useMemo(date: MaybeRefOrGetter<string>) {
  const loading = ref(false)
  const memos = shallowRef<Memo[]>([])

  /** 取得當天備忘 */
  const getMemo = async () => {
    const d = toValue(date)
    loading.value = true
    try {
      const result = await db.memos.where('date').equals(d).toArray()
      // 避免舊請求蓋掉新資料
      if (d === toValue(date)) memos.value = result
    } finally {
      loading.value = false
    }
  }

  /** 新增備忘 */
  const add = async (memo: MemoForm) => {
    await db.memos.add({ 
      ...memo, 
      date: toValue(date), 
      createdAt: Date.now() 
    })
    await getMemo()
  }

  /** 更新備忘 */
  const update = async (id: number, newMemo: MemoForm) => {
    await db.memos.update(id, newMemo)
    await getMemo()
  }

  /** 刪除備忘 */
  const remove = async (id: number) => {
    await db.memos.delete(id)
    await getMemo()
  }

  // date 變了（例如前一天／後一天）自動重新載入
  watch(() => toValue(date), getMemo, { immediate: true })

  return {
    memos,
    getMemo,
    add,
    update,
    remove,
  }
}