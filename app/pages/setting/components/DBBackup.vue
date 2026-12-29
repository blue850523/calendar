<script setup lang="ts">
import ConfirmDialog from '~/components/ui/dialog/ConfirmDialog.vue'

const toast = useToast()
const { exporting, exportAll, importing, validateBackup, importAll } = useDBBackup()

const fileInput = ref<HTMLInputElement>()
const preview = ref<BackupPreview | null>(null)
const errorMsg = ref('')
const confirmOpen = ref(false)

const exportAllDB = async() => {
  await exportAll()
  toast.success('匯出成功')
}

const onFileChange = async (e: Event) => {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''            // 允許重複選同一個檔案
  if (!file) return

  errorMsg.value = ''
  try {
    preview.value = await validateBackup(file)
    confirmOpen.value = true
  } catch (err) {
    preview.value = null
    errorMsg.value = err instanceof Error ? err.message : '匯入失敗'
    toast.error('匯入失敗')
  }
}

const confirmImport = async () => {
  if (!preview.value) return
  try {
    await importAll(preview.value.file)
    setFlash('匯入成功')
    window.location.reload()
  } catch (err) {
    confirmOpen.value = false
    errorMsg.value = err instanceof Error ? `匯入失敗：${err.message}` : '匯入失敗'
    toast.error('匯入失敗')
  }
}

const tableNameMap: Record<string, string> = {
  itineraries: '行程',
  itineraryTypes: '行程類型',
  bookkeepingRecords: '記帳',
  memos: '備忘',
  medicationPlans: '用藥計畫',
  medicationLogs : '服藥紀錄',
}
</script>

<template>
  <section class="p-4 bg-section-bg border-2 border-section-border shadow-section rounded-xl">
    <div class="space-y-2">
      <div class="text-base font-semibold">資料匯出</div>
      <div class="text-sm text-neutral-400">匯入時, 備份中沒有的資料表不會被更動, 其餘資料表將全部清除原有資料並覆蓋</div>
      <div class="flex gap-2">
        <button 
          class="button" 
          type="button" 
          :disabled="exporting" 
          @click="exportAllDB"
        >
          {{ exporting ? '匯出中…' : '匯出全部資料' }}
        </button>

        <input 
          ref="fileInput" 
          type="file" 
          accept="application/json,.json" 
          class="hidden" 
          @change="onFileChange" 
        />
        <button 
          type="button" 
          class="button" 
          :disabled="importing" 
          @click="fileInput?.click()"
        >
          匯入資料
        </button>
      </div>
      <p v-if="errorMsg" class="mt-2 text-xs text-red-500">{{ errorMsg }}</p>
    </div>

    <ConfirmDialog
      v-model:open="confirmOpen"
      title="提示"
      description="確定要覆蓋現有資料？"
      :loading="importing"
      @confirm="confirmImport"
    >
      <template #content>
        <div v-if="preview" class="flex flex-col">
          <div class="text-base font-semibold">預計覆蓋</div>
          <div 
            v-for="it in preview.tables" 
            :key="it.name"
            class="text-sm text-neutral-400"
          >
            {{ tableNameMap[it.name] || it.name }}：{{ it.rowCount }}筆
          </div>
          <div class="text-sm text-neutral-400">備份中沒有的資料不會被更動</div>
        </div>
      </template>
    </ConfirmDialog>
  </section>
</template>
