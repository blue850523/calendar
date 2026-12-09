<script setup lang="ts">
import { Icon } from '@iconify/vue'
import dayjs from 'dayjs'
import TodayExpensesIncome from './components/TodayExpensesIncome.vue'
import Itinerary from './components/Itinerary.vue'
import Bookkeeping from './components/Bookkeeping.vue'
import Memorandum from './components/Memorandum.vue'
import MedicationReminder from './components/MedicationReminder.vue'

definePageMeta({
  validate: (route) => /^\d{4}-\d{2}-\d{2}$/.test(route.params.date as string),
  key: 'day',   // 固定key, 讓日期切換時不要有切換動畫
})

const route = useRoute()
const date = computed(() => {
  const raw = route.params.date
  return Array.isArray(raw) ? raw[0] ?? '' : raw ?? ''
})
const dateObj = computed(() => parseDateString(date.value))

// 加減天數
function goToOffset(days: number) {
  const next = dayjs(date.value).add(days, 'day').format('YYYY-MM-DD')
  return navigateTo(`/day/${next}`)
}

const sentinelRef = ref<HTMLElement | null>(null)
const isSticky = ref<boolean>(false)
let observer: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries: IntersectionObserverEntry[]) => {
      const entry = entries[0]
      if (entry) {
        isSticky.value = !entry.isIntersecting
      }
    },
    { threshold: [0] }
  )

  if (sentinelRef.value) {
    observer.observe(sentinelRef.value)
  }
})

onUnmounted(() => {
  observer?.disconnect()
  observer = null
})
</script>

<template>
  <div class="flex-1 flex flex-col pb-18 md:pb-4 overflow-y-auto scrollbar-gutter-stable">
    <!-- 偵測滾動狀態用 -->
    <div ref="sentinelRef" class="h-px w-full -mb-px pointer-events-none" aria-hidden="true" />

    <div class="sticky top-0 flex justify-between w-full px-1.5 md:px-4 py-2 bg-slate-100" :class="isSticky ? 'shadow-[0px_4px_12px_-2px_rgba(0,0,0,0.2)]' : ''">
      <div>
        <div class="text-2xl font-semibold">{{ date }}</div>
        <div class="flex items-center mt-1 text-sm text-neutral-400">
          <div>星期{{ parseDateStringToWeekday(dateObj) }}</div>
          <div v-if="isToday(dateObj)">・今天</div>
        </div>
      </div>
      <div class="flex gap-2">
        <button 
          type="button"
          class="flex items-center justify-center h-8 w-8 bg-section-bg border border-section-border rounded-md" 
          aria-label="前一天"
          @click="goToOffset(-1)"
        >
          <Icon
            icon="radix-icons:chevron-left"
            class="w-4 h-4"
          />
        </button>
        <button
          type="button"
          class="flex items-center justify-center h-8 w-8 bg-section-bg border border-section-border rounded-md" 
          aria-label="後一天"
          @click="goToOffset(1)"
        >
          <Icon
            icon="radix-icons:chevron-right"
            class="w-4 h-4"
          />
        </button>
      </div>
    </div>

    <div class="flex flex-col gap-2 md:gap-4 px-2 md:px-4 md:pt-2">
      <!-- 今日支出/今日收入 -->
      <TodayExpensesIncome :date="date" />

      <!-- 行程 -->
      <Itinerary :date="date" />

      <!-- 記帳 -->
      <Bookkeeping :date="date" />

      <!-- 備忘 -->
      <Memorandum :date="date" />

      <!-- 用藥提醒 -->
      <MedicationReminder :date="date" />
    </div>
  </div>
</template>