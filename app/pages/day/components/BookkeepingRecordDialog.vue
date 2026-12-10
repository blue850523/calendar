<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from "zod"
import Dialog from '~/components/ui/dialog/Dialog.vue'
import IconDialog from './IconDialog.vue'

const props = defineProps<{
  bookkeepingRecord?: BookkeepingRecord
  onSubmit: (values: BookkeepingRecordForm) => Promise<void>
}>()
const emit = defineEmits<{ 
  submit: [values: BookkeepingRecordForm] 
}>()

const open = defineModel<boolean>('open', { default: false })
const isEdit = computed(() => !!props.bookkeepingRecord)

const initForm: BookkeepingRecordForm = {
  name: '',
  time: '', 
  type: 'expense', 
  icon: '☕️',
  amount: 0,
  remark: '',
}
const { defineField, handleSubmit, errors, resetForm, isSubmitting } = useForm({
  validationSchema: toTypedSchema(
    z.object({
      name: z
        .string()
        .trim()
        .min(1, '請輸入項目名稱')
        .max(30, '最多輸入30字'),

      time: z
        .string()
        .min(1, '請輸入時間')
        .regex(TIME_REGEX, '時間格式需為 HH:mm'),

      type: z.enum(['expense', 'income']),

      icon: z
        .string()
        .trim()
        .min(1, '請選擇類型'),

      amount: z.preprocess(
        (val) => (val === '' || val === null ? undefined : val),
        z
          .number('請輸入有效的金額')
          .positive('金額必須大於 0')
      ),

      remark: z
        .string()
        .trim()
        .max(300, '最多輸入300字'),
    })
  ),
  initialValues: initForm,
})
const [name] = defineField('name')
const [time] = defineField('time')
const [type] = defineField('type')
const [icon] = defineField('icon')
const [amount] = defineField('amount')
const [remark] = defineField('remark')

const iconDialogOpen = ref(false)
const changeIcon = (newIcon: string) => {
  icon.value = newIcon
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
        ...props.bookkeepingRecord,
        remark: props.bookkeepingRecord?.remark ?? '',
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
  <Dialog v-model:open="open" :title="`${ isEdit ? '編輯' : '新增' }記帳`">
    <form class="flex flex-col gap-3" @submit.prevent="submit()">
      <FormField label="品項" :error="errors.name">
        <input 
          v-model="name" 
          class="form-field" 
          maxlength="30" 
        />
      </FormField>
      <FormField label="時間" :error="errors.time">
        <input 
          v-model="time" 
          class="form-field" 
          type="time" 
        />
      </FormField>
      <FormField label="" :error="errors.type">
        <div class="flex items-center gap-10">
          <label class="text-base font-medium cursor-pointer">
            <input v-model="type" type="radio" name="type" value="expense">
            支出
          </label>
          <label class="text-base font-medium cursor-pointer">
            <input v-model="type" type="radio" name="type" value="income">
            收入
          </label>
        </div>
      </FormField>
      <div class="flex items-center gap-4">
        <FormField class="w-12 mt-auto" label="" :error="errors.icon">
          <button 
            class="flex items-center justify-center h-10 w-10 text-2xl rounded-xl border border-blue-600" 
            type="button" 
            @click="iconDialogOpen = true"
          >
            {{ icon }}
          </button>
        </FormField>
        <FormField class="flex-1" label="金額" :error="errors.amount">
          <input 
            v-model.number="amount" 
            class="form-field" 
            inputmode="decimal"
            maxlength="20"
          />
        </FormField>
      </div>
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

    <IconDialog 
      v-model:open="iconDialogOpen" 
      @changeIcon="changeIcon"
    />
  </Dialog>
</template>