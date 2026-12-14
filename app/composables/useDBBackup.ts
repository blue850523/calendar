// indexDB導出 匯入
import { exportDB, importInto, peakImportFile } from 'dexie-export-import'

export interface BackupPreview {
  file: File
  databaseVersion: number
  tables: { name: string; rowCount: number }[]
}

const download = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function useDBBackup() {
  const exporting = ref(false)

  /** 全部資料導出 */
  const exportAll = async () => {
    exporting.value = true
    try {
      const blob = await exportDB(db)
      const filename = `calendar-backup-${toDateString(new Date())}.json`
      const file = new File([blob], filename, { type: 'application/json' })

      // 手機：支援就叫出系統分享選單
      if (navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: '行事曆備份' })
          return
        } catch (e) {
          // 使用者自己取消分享，不要再跳下載
          if (e instanceof DOMException && e.name === 'AbortError') return
          // 其他錯誤退回下載
        }
      }

      download(blob, filename)
    } finally {
      exporting.value = false
    }
  }

  const importing = ref(false)

  /** 驗證備份檔，通過回傳預覽資訊，不通過丟出帶有說明的錯誤 */
  const validateBackup = async (file: File): Promise<BackupPreview> => {
    if (file.size === 0) throw new Error('檔案是空的')

    let meta
    try {
      meta = await peakImportFile(file)
    } catch {
      throw new Error('無法讀取檔案，請確認是從本 App 匯出的備份')
    }

    if (meta.formatName !== 'dexie') {
      throw new Error('不是有效的備份檔案格式')
    }
    if (meta.data.databaseName !== db.name) {
      throw new Error('這份備份不是屬於本 App')
    }
    // db.verno 是目前程式碼的版本；備份版本比它新，代表 App 太舊
    if (meta.data.databaseVersion > db.verno) {
      throw new Error('備份來自較新版本的 App，請先重整更新後再匯入')
    }

    const known = new Set(db.tables.map((t) => t.name))
    const unknown = meta.data.tables.filter((t) => !known.has(t.name))
    if (unknown.length) {
      throw new Error(`備份包含不認識的資料表：${unknown.map((t) => t.name).join('、')}`)
    }

    return {
      file,
      databaseVersion: meta.data.databaseVersion,
      tables: meta.data.tables.map((t) => ({ 
        name: t.name, 
        rowCount: t.rowCount 
      })),
    }
  }

  /** 覆蓋匯入：先清空再寫入，在單一交易內，失敗會整個還原 */
  const importAll = async (file: File) => {
    importing.value = true
    try {
      await importInto(db, file, {
        clearTablesBeforeImport: true,
        acceptVersionDiff: true,     // 舊版本備份也允許匯入
        acceptMissingTables: true,   // 舊備份缺少新表時不報錯
      })
    } finally {
      importing.value = false
    }
  }

  return { exporting, exportAll, importing, validateBackup, importAll }
}
