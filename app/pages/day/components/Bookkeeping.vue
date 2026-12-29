<script setup lang="ts">
import BookkeepingRecordDialog from './BookkeepingRecordDialog.vue'
import ConfirmDialog from '~/components/ui/dialog/ConfirmDialog.vue'

const props = defineProps<{ date: string }>()

const toast = useToast()
const { bookkeepingRecords, add, update, remove } = useBookkeeping(() => props.date)

const dialogOpen = ref(false)
const editData = ref<BookkeepingRecord | null>(null)

const addBookkeepingRecord = () => {
  editData.value = null
  dialogOpen.value = true
}
const editBookkeepingRecord = (bookkeepingRecord: BookkeepingRecord) => {
  editData.value = bookkeepingRecord
  dialogOpen.value = true
}
const onSubmit = async (bookkeepingRecord: BookkeepingRecordForm) => {
  if (editData.value) {
    await update(editData.value.id, bookkeepingRecord)
    toast.success('編輯成功')
  } else {
    await add(bookkeepingRecord)
    toast.success('新增成功')
  }
}

const removeId = ref<number | null>(null)
const confirmOpen = computed({
  get: () => removeId.value !== null,
  set: (v) => { if (!v) removeId.value = null },
})

const removeBookkeepingRecord = async () => {
  if (removeId.value === null) return
  await remove(removeId.value)
  removeId.value = null
  toast.success('刪除成功')
}
</script>

<template>
  <section class="flex flex-col p-4 bg-section-bg border-2 border-section-border shadow-section rounded-xl">
    <div class="flex-1 flex items-center justify-center">
      <div class="flex-1">
        <span class="text-base font-semibold">💳 記帳</span>
        <span class="ml-1 text-xs text-neutral-400">{{ bookkeepingRecords.length }}</span>
      </div>
      <button type="button" class="button" @click="addBookkeepingRecord">新增</button>
    </div>
    <div class="mt-4 flex flex-col rounded-xl">
      <div v-for="(it, index) in bookkeepingRecords" :key="it.id" class="flex items-center justify-between gap-2 p-2">
        <div class="shrink-0 flex items-center justify-center h-10 w-10 mr-4 text-2xl rounded-xl bg-section-bg-2">
          {{ it.icon }}
        </div>
        <div class="grow min-w-0 space-y-1">
          <p class="text-sm font-semibold">{{ it.name }}</p>
          <p class="text-xs text-neutral-400">{{ it.time }}</p>
        </div>
        <div class="shrink-0 text-sm font-semibold">
          {{ it.type === 'expense' ? '-' : ''}}$ 
          {{ it.amount }}
        </div>
        <a-dropdown :trigger="['click']">
          <button class="button button-plain">
            <Icon
              name="lucide:ellipsis"
              class="w-4 h-4"
            />
          </button>
          <template #overlay>
            <a-menu>
              <a-menu-item>
                <span @click="editBookkeepingRecord(it)">編輯</span>
              </a-menu-item>
              <a-menu-item>
                <span @click="removeId = it.id">刪除</span>
              </a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
    </div>
    <div v-if="bookkeepingRecords.length === 0" class="p-2 text-sm text-neutral-400 bg-section-bg-2 rounded-xl">暫無記帳</div>

    <BookkeepingRecordDialog 
      v-model:open="dialogOpen" 
      :bookkeepingRecord="editData ?? undefined" 
      :onSubmit="onSubmit" 
    />

    <ConfirmDialog
      v-model:open="confirmOpen"
      title="提示"
      description="確定要刪除此筆記帳紀錄？"
      @confirm="removeBookkeepingRecord"
    />
  </section>
</template>