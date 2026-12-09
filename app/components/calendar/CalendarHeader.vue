<script setup lang="ts">
import { Icon } from '@iconify/vue'
const props = defineProps<{
  year: number
  month: number // 0-11
}>()

const emit = defineEmits<{ 
  changeMonth : [number] 
}>()
</script>

<template>
  <div class="flex justify-center relative h-10">
    <div class="absolute left-2 text-md">{{ props.year }}</div>
    <div class="text-4xl">{{ props.month + 1 }}</div>
    <div class="absolute right-2 flex gap-2">
      <button 
        type="button"
        class="flex items-center justify-center h-8 w-8 bg-section-bg border border-section-border rounded-md" 
        aria-label="上個月"
        @click="emit('changeMonth', -1)"
      >
        <Icon
          icon="radix-icons:chevron-left"
          class="w-4 h-4"
        />
      </button>
      <button
        type="button"
        class="flex items-center justify-center h-8 w-8 bg-section-bg border border-section-border rounded-md" 
        aria-label="下個月"
        @click="emit('changeMonth', 1)"
      >
        <Icon
          icon="radix-icons:chevron-right"
          class="w-4 h-4"
        />
      </button>
    </div>
  </div>
</template>