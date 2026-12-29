<script setup lang="ts">
const props = defineProps<{
  year: number
  month: number // 0-11
  mode: showMode
}>()

const emit = defineEmits<{ 
  changeCalendar: [payload: { year: number; month: number }]
  changeMonth : [number] 
  changeMode: [showMode]
}>()

const selectedYear = computed({
  get: () => props.year,
  set: (newYear: number) => {
    emit('changeCalendar', { year: newYear, month: props.month })
  }
})
const selectedMonth = computed({
  get: () => props.month,
  set: (newMonth: number) => {
    emit('changeCalendar', { year: props.year, month: newMonth })
  }
})

const startYear = 2026
const endYear = 2036
const yearOptions = Array.from(
  { length: endYear - startYear + 1 },
  (_, index) => startYear + index
)

const showIcon = (): string => {
  return {
    itinerary: '🗓️',
    bookkeeping: '💳',
  }[props.mode]
}
</script>

<template>
  <div class="grid grid-cols-3 items-center h-10">
    <div class="relative h-full flex items-center">
      <span class="text-base">{{ year }}</span>
      <select
        v-model="selectedYear"
        class="absolute inset-0 w-16 h-full opacity-0 cursor-pointer"
      >
        <option v-for="y in yearOptions" :key="y" :value="y">
          {{ y }}
        </option>
      </select>
    </div>
    <div class="relative h-full flex items-center justify-center leading-none">
      <span class="text-4xl">{{ month + 1 }}</span>
      <select
        v-model="selectedMonth"
        class="absolute left-1/2 -translate-x-1/2 inset-0 w-20 h-full opacity-0 cursor-pointer"
      >
        <option v-for="m in 12" :key="m" :value="m - 1">
          {{ m }}月
        </option>
      </select>
    </div>
    <div class="flex justify-end gap-2">
      <button 
        type="button"
        class="flex items-center justify-center h-10 w-10 bg-section-bg border-2 border-section-border shadow-section rounded-md" 
        aria-label="切換顯示"
        @click="emit('changeMode', mode === 'itinerary' ? 'bookkeeping' : 'itinerary')"
      >
        {{ showIcon() }}
      </button>
      <button 
        type="button"
        class="flex items-center justify-center h-10 w-10 bg-section-bg border-2 border-section-border shadow-section rounded-md" 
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
        class="flex items-center justify-center h-10 w-10 bg-section-bg border-2 border-section-border shadow-section rounded-md" 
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