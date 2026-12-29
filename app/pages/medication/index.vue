<script setup lang="ts">
import { getMedicationTimeName } from '~/constants/medication.ts'
import MedicationDialog from './components/MedicationDialog.vue'
import ConfirmDialog from '~/components/ui/dialog/ConfirmDialog.vue'

const toast = useToast()
const { medicationPlan, add, update, remove } = useMedicationPlan()

const dialogOpen = ref(false)
const editData = ref<MedicationPlan | null>(null)

const addMedicationPlan = () => {
  editData.value = null
  dialogOpen.value = true
}
const editMedicationPlan = (medicationPlan: MedicationPlan) => {
  editData.value = medicationPlan
  dialogOpen.value = true
}
const onSubmit = async (medicationPlan: MedicationPlanForm) => {
  if (editData.value) {
    await update(editData.value.id, medicationPlan)
    toast.success('編輯成功')
  } else {
    await add(medicationPlan)
    toast.success('新增成功')
  }
}

const removeId = ref<number | null>(null)
const confirmOpen = computed({
  get: () => removeId.value !== null,
  set: (v) => { if (!v) removeId.value = null },
})

const removeMedicationPlan = async () => {
  if (removeId.value === null) return
  await remove(removeId.value)
  removeId.value = null
  toast.success('刪除成功')
}
</script>

<template>
  <div class="flex-1 flex flex-col px-2 pt-2 pb-18 md:p-4 overflow-y-auto scrollbar-gutter-stable">
    <div class="flex flex-col p-4 bg-section-bg border-2 border-section-border shadow-section rounded-xl">
      <div class="flex justify-between">
        <span class="text-lg font-semibold">💉 用藥管理</span>
        <button type="button" class="ml-auto button" @click="addMedicationPlan">新增用藥</button>
      </div>
      <div class="mt-4 flex flex-col bg-section-bg-2 rounded-xl">
        <div v-for="(it, index) in medicationPlan" :key="it.id" class="md:flex items-center justify-between p-2 space-y-2" :class="{ 'border-t border-dashed border-neutral-300': index > 0 }">
          <div class="flex flex-col">
            <div class="text-base font-semibold">{{ it.name }}</div>
            <div class="space-x-2 text-xs text-neutral-400">
              <span>{{ it.endDate ? `${it.startDate} 到 ${it.endDate}` : '每日' }}</span>
              <span>{{ getMedicationTimeName(it.medicationTime) }}</span>
              <span>{{ it.time ?? it.time }}</span>
            </div>
          </div>
          <div class="flex justify-end gap-2">
            <button type="button" class="button" @click="editMedicationPlan(it)">編輯</button>
            <button type="button" class="button button-danger" @click="removeId = it.id">刪除</button>
          </div>
        </div>
      </div>
      <div v-if="medicationPlan.length === 0" class="p-2 text-sm text-neutral-400 bg-section-bg-2 rounded-xl">暫無用藥計劃</div>
    </div>

    <MedicationDialog
      v-model:open="dialogOpen" 
      :medicationPlan="editData ?? undefined" 
      :onSubmit="onSubmit" 
    />

    <ConfirmDialog 
      v-model:open="confirmOpen"
      title="提示" 
      description="確定要刪除此筆用藥計畫？" 
      @confirm="removeMedicationPlan" 
    />
  </div>
</template>