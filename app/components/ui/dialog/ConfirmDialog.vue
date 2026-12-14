<script setup lang="ts">
import Dialog from './Dialog.vue'

const props = defineProps<{ 
  title: string, 
  description?: string, 
  loading?: boolean
}>()
const emit = defineEmits<{ 
  confirm: [], 
  close: [] 
}>()

const open = defineModel<boolean>('open', { default: false })

watch(open, (v) => {
  if (!v) emit('close')
})
</script>

<template>
  <Dialog v-model:open="open" :title="props.title" :description="props.description">
    <template v-if="$slots.trigger" #trigger>
      <slot name="trigger" />
    </template>

    <slot name="content" />

    <div class="flex justify-end gap-2 mt-2">
      <button 
        type="button" 
        class="button-plain button-md"
        :disabled="props.loading"
        @click="open = false"
      >取消</button>
      <button 
        type="button" 
        class="button button-md"
        :disabled="props.loading" 
        @click="emit('confirm'); open = false"
      >確定</button>
    </div>
  </Dialog>
</template>