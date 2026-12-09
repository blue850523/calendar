<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from "zod"
import Dialog from '~/components/ui/dialog/Dialog.vue'
import ItineraryTypeSelect from './ItineraryTypeSelect.vue'

const props = defineProps<{ 
  itinerary?: Itinerary 
  onSubmit: (values: ItineraryForm) => Promise<void>
}>()
const emit = defineEmits<{ 
  submit: [values: ItineraryForm] 
}>()

const open = defineModel<boolean>('open', { default: false })
const isEdit = computed(() => !!props.itinerary)

const initForm: ItineraryForm = {
  title: '',
  location: '',
  time: '',
  type: '個人',
  remark: '',
}
const { defineField, handleSubmit, errors, resetForm, isSubmitting, validateField } = useForm({
  validationSchema: toTypedSchema(
    z.object({
      title: z
        .string()
        .trim()
        .min(1, '請輸入標題')
        .max(30, '最多輸入30字'),

      location: z
        .string()
        .trim()
        .max(100, '最多輸入100字'),

      time: z
        .string()
        .min(1, '請輸入時間')
        .regex(TIME_REGEX, '時間格式需為 HH:mm'),

      type: z
        .string()
        .trim()
        .min(1, '請輸入或選擇類型')
        .max(10, '最多輸入10字'),

      remark: z
        .string()
        .trim()
        .max(300, '最多輸入300字'),
    })
  ),
  initialValues: initForm,
})
const [title] = defineField('title')
const [location] = defineField('location')
const [time] = defineField('time')
const [type] = defineField('type')
const [remark] = defineField('remark')

const selectType = (t: string) => {
  type.value = t
}

const submit = async () => {
  return handleSubmit(async (values) => {
    await props.onSubmit(values)
    open.value = false
  }, (err) => { console.log(err) })()
}

// 每次打開都重設:編輯帶入原內容、新增則為空,同時清掉上次的錯誤訊息
watch(open, (isOpen) => {
  if (!isOpen) return
  if (isEdit.value) {
    resetForm({
      values: { 
        ...props.itinerary,
        location: props.itinerary?.location ?? '',
        remark: props.itinerary?.remark ?? '',
      }
    })
  } else {
    resetForm({ 
      values: { ...initForm }
    })
  }
})
</script>

<template>
  <Dialog v-model:open="open" :title="`${ isEdit ? '編輯' : '新增' }行程`">
    <form class="flex flex-col gap-3" novalidate @submit.prevent="submit()">
      <FormField label="標題" :error="errors.title">
        <input 
          v-model="title" 
          class="form-field" 
          maxlength="30" 
        />
      </FormField>
      <FormField label="地點" :error="errors.location">
        <input 
          v-model="location" 
          class="form-field" 
          maxlength="100"
        />
      </FormField>
      <FormField label="時間" :error="errors.time">
        <input 
          v-model="time" 
          class="form-field" 
          type="time" 
        />
      </FormField>
      <FormField label="類型" :error="errors.type">
        <input 
          v-model="type" 
          class="form-field" 
          maxlength="10"
        />
      </FormField>
      <ItineraryTypeSelect @selectType="selectType" />
      <FormField label="備註" :error="errors.remark">
        <textarea
          v-model="remark"
          class="form-field h-auto"
          rows="2"
          maxlength="300"
        />
      </FormField>

      <div class="flex justify-end gap-2">
        <button type="button" class="button-plain button-md" :disabled="isSubmitting" @click="open = false">取消</button>
        <button type="submit" :disabled="isSubmitting" class="button button-md">儲存</button>
      </div>
    </form>
  </Dialog>
</template>