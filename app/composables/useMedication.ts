/** 用藥提醒 根據日期取得當日要吃的藥 */
export function useMedication(date: MaybeRefOrGetter<string>) {
  const loading = ref(false)
  const dailyMedication = shallowRef<DailyMedication[]>([])

  /** 取得當日要吃的藥 */
  const getDailyMedication = async () => {
    const d = toValue(date)
    loading.value = true
    try {
      const [plans, logs] = await Promise.all([
        db.medicationPlans.where('startDate').belowOrEqual(d).toArray(),
        db.medicationLogs.where('date').equals(d).toArray(),
      ])

      // 快速切換日期時，舊請求不要蓋掉新資料
      if (d !== toValue(date)) return

      const logMap = new Map(logs.map((l) => [l.planId, l]))
      dailyMedication.value = plans
        .filter((it) => checkPlanActiveOn(it, d))
        .map((it) => {
          return {
            ...it,
            taken: logMap.get(it.id!)?.taken ?? false
          }})
        .sort((a, b) => a.medicationTime - b.medicationTime)
    } finally {
      loading.value = false
    }
  }

  /** 修改服用狀態 */
  const setTaken = async (planId: number, taken: boolean) => {
    await db.medicationLogs.put({ planId, date: toValue(date), taken })
    await getDailyMedication()
  }

  /** 修改為已服用/待服用 */
  const toggleTaken = (m: DailyMedication) => {
    return setTaken(m.id!, !m.taken)
  }

  /** 判斷該用藥計畫在該日期是否啟用 */
  const checkPlanActiveOn = (plan: MedicationPlan, date: string) => {
    return plan.startDate <= date && (plan.endDate === null || plan.endDate >= date)
  }

  // date 變了（例如前一天／後一天）自動重新載入
  watch(() => toValue(date), getDailyMedication, { immediate: true })

  return {
    dailyMedication,
    getDailyMedication,
    toggleTaken
  }
}