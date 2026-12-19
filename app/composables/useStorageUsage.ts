// 容量
export function useStorageUsage() {
  /** 已使用(包含IndexedDB, Cache Storage(PWA 預快取檔), Service Worker 登記與腳本, localStorage、sessionStorage), 是此網域下的所有使用量 */
  const usage = ref(0)
  /** 剩餘容量 */
  const quota = ref(0)
  /** 持久化儲存狀態, 不一定能申請成功, 各家瀏覽器規則不同, 當未啟用時, 代表空間吃緊時，瀏覽器可能把這個網站的資料整個清掉（Chrome 是 LRU，最久沒用的網站先被清）。quota 再大，也不保證資料會一直留著。啟用後，瀏覽器在空間吃緊時不會自動清除你的資料，只有使用者手動清除網站資料才會消失。 */
  const persisted = ref(false)
  const supported = ref(true)

  const load = async () => {
    if (!navigator.storage?.estimate) {
      supported.value = false
      return
    }
    const est = await navigator.storage.estimate()
    usage.value = est.usage ?? 0
    quota.value = est.quota ?? 0
    persisted.value = (await navigator.storage.persisted?.()) ?? false
  }

  const percent = computed(() =>
    quota.value ? Math.min(100, (usage.value / quota.value) * 100) : 0,
  )

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    const units = ['KB', 'MB', 'GB', 'TB']
    let i = -1
    let n = bytes
    do { n /= 1024; i++ } while (n >= 1024 && i < units.length - 1)
    return `${n.toFixed(n >= 100 ? 0 : 1)} ${units[i]}`
  }

  /** 申請持久化 */
  const requestPersist = async () => {
    if (!navigator.storage?.persist) return false
    // 已經是持久化就不用再申請
    if (await navigator.storage.persisted()) {
      persisted.value = true
      return true
    }
    const granted = await navigator.storage.persist()
    persisted.value = granted
    return granted
  }

  onMounted(async() => {
    await load()
    await requestPersist()
  })

  return { usage, quota, percent, persisted, supported, reload: load, formatBytes }
}