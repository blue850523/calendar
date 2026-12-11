<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from "zod"
import { today, getLocalTimeZone } from '@internationalized/date'
import { medicationTimeOptions } from '~/constants/medication'
import Dialog from '~/components/ui/dialog/Dialog.vue'
import Select from '~/components/ui/select/Select.vue'
import DatePicker from '~/components/ui/datePicker/DatePicker.vue'

const props = defineProps<{ 
  medicationPlan?: MedicationPlan 
  onSubmit: (values: MedicationPlanForm) => Promise<void>
}>()
const emit = defineEmits<{ 
  submit: [values: MedicationPlanForm] 
}>()

const open = defineModel<boolean>('open', { default: false })
const isEdit = computed(() => !!props.medicationPlan)

const todayStr = () => today(getLocalTimeZone()).toString()

const initForm: MedicationPlanForm = {
  name: '',
  medicationTime: 8,
  time: '',
  startDate: todayStr(),
  endDate: '',
  remark: '',
}
const { defineField, handleSubmit, errors, resetForm, isSubmitting, validateField } = useForm({
  validationSchema: toTypedSchema(
    z.object({
      name: z
        .string()
        .trim()
        .min(1, '請輸入藥品名稱')
        .max(30, '最多輸入30字'),

      medicationTime: z
        .number({ error: '請選擇服用時機' })
        .int(),

      // 選填: 格式錯誤會提醒, 沒填傳空字串
      time: z
        .string()
        .refine((s) => s === '' || TIME_REGEX.test(s), '時間格式需為 HH:mm'),

      startDate: z
        .string()
        .min(1, '請選擇開始日期')
        .regex(ISO_DATE_REGEX, '日期格式錯誤'),

      // 選填: ''/null/undefined 都視為每日藥, 統一轉成 null
      endDate: z
        .string()
        .nullish()
        .refine((s) => !s || ISO_DATE_REGEX.test(s), '日期格式錯誤')
        .transform((s) => s || null),

      remark: z
        .string()
        .trim()
        .max(300, '最多輸入300字'),
    })
    // 跨欄位: 這裡的 data 是欄位轉換「後」的資料, 錯誤用 path 掛到 endDate
    .refine((data) => !data.endDate || data.endDate >= data.startDate, {
      message: '結束日期不可早於開始日期',
      path: ['endDate'],
    })
  ),
  initialValues: initForm,
})
const [name] = defineField('name')
const [medicationTime] = defineField('medicationTime')
const [time] = defineField('time')
const [startDate] = defineField('startDate')
const [endDate] = defineField('endDate')
const [remark] = defineField('remark')

// 每日用藥
const isDailyMedication = ref(true)
watch(isDailyMedication, (newValue) => {
  if (newValue) endDate.value = ''
})

// 給日期選擇器用
const startDateValue = useDateValue(startDate)
const endDateValue = useDateValue(endDate)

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
        ...props.medicationPlan,
        time: props.medicationPlan?.time ?? '',
        remark: props.medicationPlan?.remark ?? '',
      }
    })
  } else {
    resetForm({ 
      values: { ...initForm }
    })
  }
  isDailyMedication.value = (isEdit.value && endDate.value) ? false : true
})
</script>

<template>
  <Dialog v-model:open="open" :title="`${ isEdit ? '編輯' : '新增' }用藥`">
    <form class="flex flex-col gap-3" novalidate @submit.prevent="submit()">
      <FormField label="藥名" :error="errors.name">
        <input 
          v-model="name" 
          class="form-field" 
          maxlength="30"
        />
      </FormField>
      <div class="grid grid-cols-2 gap-4">
        <FormField label="服用時機" :error="errors.medicationTime">
          <Select v-model="medicationTime" class="form-field">
            <option 
              v-for="it in medicationTimeOptions" 
              :key="`medicationTimeOption${it.value}`"
              :value="it.value"
            >{{ it.name }}</option>
          </Select>
        </FormField>
        <FormField label="服用時間" :error="errors.time">
          <input v-model="time" class="form-field" type="time" />
        </FormField>
      </div>
      <div>
        <input v-model="isDailyMedication" type="checkbox" id="isDailyMedication" name="isDailyMedication"  />
        <label class="ml-2 text-base font-medium" for="isDailyMedication">每日用藥</label>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <FormField label="開始時間" :error="errors.startDate">
          <DatePicker v-model="startDateValue" />
        </FormField>
        <FormField v-show="!isDailyMedication" label="結束時間" :error="errors.endDate">
          <DatePicker v-model="endDateValue" />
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
  </Dialog>
</template>