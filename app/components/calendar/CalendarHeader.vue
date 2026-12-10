<script setup lang="ts">
const props = defineProps<{
  year: number
  month: number // 0-11
  mode: showMode
}>()

const emit = defineEmits<{ 
  changeMonth : [number] 
  changeMode: [showMode]
}>()

const showIcon = (): string => {
  return {
    itinerary: '🗓️',
    bookkeeping: '💳',
  }[props.mode]
}
</script>

<template>
  <div class="grid grid-cols-3 items-center h-10">
    <div class="text-base">{{ props.year }}</div>
    <div class="text-4xl text-center leading-none">{{ props.month + 1 }}</div>
    <div class="flex justify-end gap-2">
      <button 
        type="button"
        class="flex items-center justify-center h-10 w-10 bg-section-bg border border-section-border rounded-md" 
        aria-label="切換顯示"
        @click="emit('changeMode', mode === 'itinerary' ? 'bookkeeping' : 'itinerary')"
      >
        {{ showIcon() }}
      </button>
      <button 
        type="button"
        class="flex items-center justify-center h-10 w-10 bg-section-bg border border-section-border rounded-md" 
        aria-label="上個月"
        @click="emit('changeMonth', -1)"
      >
        <Icon
          name="lucide:chevron-left"
          class="w-4 h-4"
        />
      </button>
      <button
        type="button"
        class="flex items-center justify-center h-10 w-10 bg-section-bg border border-section-border rounded-md" 
        aria-label="下個月"
        @click="emit('changeMonth', 1)"
      >
        <Icon
          name="lucide:chevron-right"
          class="w-4 h-4"
        />
      </button>
    </div>
  </div>
</template>