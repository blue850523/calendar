<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from "zod"
import ConfirmDialog from '~/components/ui/dialog/ConfirmDialog.vue'

const emit = defineEmits<{ 
  selectType: [string] 
}>()

const toast = useToast()
const { allItineraryType, add, remove } = useItineraryType()

const isRemoveMode = ref(false)
const itineraryTypeClick = (it: ItineraryTypeOption) => {
  if (!it.isDefault && isRemoveMode.value) {
    removeId.value = it.id as number
  } else {
    emit('selectType', it.name)
  }
}
const removeId = ref<number | null>(null)
const confirmOpen = computed({
  get: () => removeId.value !== null,
  set: (v) => { if (!v) removeId.value = null },
})
const removeItineraryType = async () => {
  if (removeId.value === null) return 
  await remove(removeId.value)
  removeId.value = null
  toast.success('刪除成功')
}

const isShowInput = ref(false)
const initForm: ItineraryTypeForm = {
  name: ''
}
const { defineField, handleSubmit, errors, resetForm, isSubmitting } = useForm({
  validationSchema: toTypedSchema(
    z.object({
      name: z
        .string()
        .trim()
        .min(1, '請輸入類型')
        .max(10, '最多輸入10字')
    })
  ),
  initialValues: initForm,
})
const [name] = defineField('name')

const addType = async () => {
  return handleSubmit(async (values) => {
    await add(values)
    isShowInput.value = false
    resetForm()
    toast.success('新增成功')
  }, (err) => { console.log(err) })()
}
</script>

<template>
  <div class="flex items-center flex-wrap gap-1.5">
    <button 
      v-for="it in allItineraryType" 
      :key="it.id" 
      class="px-2 py-1 text-xs text-blue-900 bg-blue-100 hover:bg-blue-50 cursor-pointer rounded-full" 
      :class="[
        !it.isDefault && isRemoveMode ? 'text-red-900 bg-red-100 hover:bg-red-50' : ''
      ]"
      type="button" 
      @click="itineraryTypeClick(it)"
    >
      {{ it.name }}
    </button>
    
    <div v-show="!isShowInput && !isRemoveMode" class="flex gap-1.5">
      <button 
        class="w-6 h-6 flex items-center justify-center text-sm text-blue-900 bg-white hover:bg-blue-100 outline outline-blue-100 cursor-pointer rounded-full" 
        type="button" 
        @click="isShowInput = true"
      >
        <Icon name="lucide:plus" />
      </button>
      <button 
        class="w-6 h-6 flex items-center justify-center text-sm text-blue-900 bg-white hover:bg-blue-100 outline outline-blue-100 cursor-pointer rounded-full" 
        type="button" 
        @click="isRemoveMode = true"
      >
        <Icon name="lucide:minus" />
      </button>
    </div>

    <button 
      v-show="isRemoveMode"
      class="w-6 h-6 flex items-center justify-center text-sm text-blue-900 bg-white hover:bg-blue-100 outline outline-blue-100 cursor-pointer rounded-full" 
      type="button" 
      @click="isRemoveMode = false"
    >
      <Icon name="lucide:check" />
    </button>

    <div v-show="isShowInput" class="flex gap-1.5">
      <input 
        v-model="name" 
        class="w-36 h-6 rounded-xl border border-section-border px-2 text-xs focus:outline-sky-600" 
        :class="[
          errors.name ? 'border-red-500!' : ''
        ]"
        maxlength="10"
      />
      <button 
        class="w-6 h-6 flex items-center justify-center text-sm text-blue-900 bg-white hover:bg-blue-100 outline outline-blue-100 cursor-pointer rounded-full" 
        type="button" 
        @click="addType"
      >
        <Icon name="lucide:check" />
      </button>
      <button 
        class="w-6 h-6 flex items-center justify-center text-sm text-blue-900 bg-white hover:bg-blue-100 outline outline-blue-100 cursor-pointer rounded-full" 
        type="button" 
        @click="isShowInput = false; resetForm()"
      >
        <Icon name="lucide:x" />
      </button>
    </div>

    <ConfirmDialog
      v-model:open="confirmOpen"
      title="提示"
      description="確定要刪除此類型？"
      @confirm="removeItineraryType"
    />
  </div>
</template>