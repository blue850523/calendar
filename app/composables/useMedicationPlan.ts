/** 用藥管理 */
export function useMedicationPlan() {
  const loading = ref(false)
  const medicationPlan = shallowRef<MedicationPlan[]>([])

  /** 取得用藥計劃 */
  const getMedicationPlan = async () => {
    loading.value = true
    try {
      medicationPlan.value = await db.medicationPlans.toArray()
    } finally {
      loading.value = false
    }
  }

  /** 新增用藥計劃 */
  const add = async (plan: MedicationPlanForm) => {
    await db.medicationPlans.add({ 
      ...plan, 
      createdAt: Date.now() 
    })
    await getMedicationPlan()
  }

  /** 更新用藥計劃 */
  const update = async (id: number, newPlan: MedicationPlanForm) => {
    await db.medicationPlans.update(id, newPlan)
    await getMedicationPlan()
  }

  /** 停藥, 不刪除, 設結束日, 保留歷史紀錄 */
  // const stop = async (id: number, endDate: string) => {
  //   await update(id, { endDate })
  // }

  /** 刪除用藥計劃＆該用藥的服用紀錄 */
  const remove = async (id: number) => {
    // 'rw' 是交易（transaction）的模式，意思是 read-write（可讀可寫）, 'r'代表唯讀
    // 交易的作用: 交易內的操作是原子性的：要嘛全部成功, 要嘛全部失敗並還原
    await db.transaction('rw', db.medicationPlans, db.medicationLogs, async () => {
      await db.medicationLogs.where('planId').equals(id).delete()
      await db.medicationPlans.delete(id)
    })
    await getMedicationPlan()
  }

  onMounted(() => {
    getMedicationPlan()
  })

  return {
    medicationPlan,
    getMedicationPlan,
    add,
    update,
    remove
  }
}