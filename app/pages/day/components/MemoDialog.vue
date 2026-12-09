<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from "zod"
import Dialog from '~/components/ui/dialog/Dialog.vue'

const props = defineProps<{
  memo?: Memo
  onSubmit: (values: MemoForm) => Promise<void>
}>()
const emit = defineEmits<{ 
  submit: [values: MemoForm] 
}>()

const open = defineModel<boolean>('open', { default: false })
const isEdit = computed(() => !!props.memo)

const initForm: MemoForm = {
  content: ''
}
const { defineField, handleSubmit, errors, resetForm, isSubmitting } = useForm({
  validationSchema: toTypedSchema(
    z.object({
      content: z
        .string()
        .trim()
        .min(1, '請輸入備忘內容')
        .max(1000, '最多輸入1000字')
    })
  ),
  initialValues: initForm,
})
const [content] = defineField('content')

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
        content: props.memo?.content ?? '' 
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
  <Dialog v-model:open="open" :title="`${ isEdit ? '編輯' : '新增' }備忘`">
    <form class="flex flex-col gap-3" @submit.prevent="submit()">
      <FormField label="備忘" :error="errors.content">
        <textarea
          v-model="content"
          class="form-field h-auto"
          rows="4"
          maxlength="1000"
        />
      </FormField>

      <div class="flex justify-end gap-2">
        <button type="button" class="button-plain button-md" :disabled="isSubmitting" @click="open = false">取消</button>
        <button type="submit" :disabled="isSubmitting" class="button button-md">儲存</button>
      </div>
    </form>
  </Dialog>
</template>