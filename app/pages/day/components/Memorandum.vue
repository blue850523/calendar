<script setup lang="ts">
import MemoDialog from './MemoDialog.vue'
import ConfirmDialog from '~/components/ui/dialog/ConfirmDialog.vue'

const props = defineProps<{ date: string }>()

const toast = useToast()
const { memos, add, update, remove } = useMemo(() => props.date)

const dialogOpen = ref(false)
const editData = ref<Memo | null>(null)

const addMemo = () => {
  editData.value = null
  dialogOpen.value = true
}
const editMemo = (memo: Memo) => {
  editData.value = memo
  dialogOpen.value = true
}
const onSubmit = async (memo: MemoForm) => {
  if (editData.value) {
    await update(editData.value.id, memo)
    toast.success('編輯成功')
  } else {
    await add(memo)
    toast.success('新增成功')
  }
}

const removeId = ref<number | null>(null)
const confirmOpen = computed({
  get: () => removeId.value !== null,
  set: (v) => { if (!v) removeId.value = null },
})

const removeMemo = async () => {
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
        <span class="text-base font-semibold">📝 備忘</span>
        <span class="ml-1 text-xs text-neutral-400">{{ memos.length }}</span>
      </div>
      <button type="button" class="button" @click="addMemo">新增</button>
    </div>
    <div class="mt-4 flex flex-col bg-section-bg-2 rounded-xl">
      <div v-for="(it, index) in memos" :key="it.id" class="flex items-start justify-between gap-2 p-2" :class="{ 'border-t border-dashed border-section-border': index > 0 }">
        <div class="grow my-1 text-sm text-neutral-500">{{ it.content }}</div>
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
                <span @click="editMemo(it)">編輯</span>
              </a-menu-item>
              <a-menu-item>
                <span @click="removeId = it.id">刪除</span>
              </a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
    </div>
    <div v-if="memos.length === 0" class="p-2 text-sm text-neutral-400 bg-section-bg-2 rounded-xl">暫無備注</div>

    <MemoDialog 
      v-model:open="dialogOpen" 
      :memo="editData ?? undefined" 
      :onSubmit="onSubmit" 
    />

    <ConfirmDialog
      v-model:open="confirmOpen"
      title="提示"
      description="確定要刪除此筆備忘？"
      @confirm="removeMemo"
    />
  </section>
</template>