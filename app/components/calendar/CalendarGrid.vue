<script setup lang="ts">
import { useCalendar } from '~/composables/useCalendar'
import { type datItem } from './types'
import Big from 'big.js'

const props = defineProps<{
  year: number
  month: number // 0-11
  summaries?: Map<string, DaySummary>
  mode?: showMode
}>()

const emit = defineEmits<{
  selectDate: [datItem]
}>()

const { calendarDays } = useCalendar(
  toRef(props, 'year'),
  toRef(props, 'month')
)

const weekDays = ['日', '一', '二', '三', '四', '五', '六']

const dayData = computed(() => {
  const map = new Map<string, { 
    summary: DaySummary
    totalIncomeExpenditure: number 
  }>()

  for (const [date, summary] of props.summaries ?? []) {
    /** 總收入支出 */
    const totalIncomeExpenditure = summary.bookkeepingRecords.reduce((acc, cur) => {
      const amount = new Big(cur.amount || 0)
      return cur.type === 'expense' ? acc.minus(amount) : acc.plus(amount)
    }, new Big(0))

    map.set(date, { summary, totalIncomeExpenditure: totalIncomeExpenditure.toNumber() })
  }
  return map
})
</script>

<template>
  <div class="flex-1 flex flex-col min-h-0">
    <!-- 星期列 -->
    <div class="grid grid-cols-7 border-neutral-900 border-b text-center text-sm">
      <div
        v-for="(it, index) in weekDays"
        :key="it"
        class="py-2"
        :class="{
          'text-red-500': index === 0, 
          'text-blue-500': index === 6, 
          'text-gray-500': index !== 0 && index !== 6
        }"
      >
        {{ it }}
      </div>
    </div>

    <!-- 日期格 -->
    <div class="grid grid-cols-7 grid-rows-6 flex-1 min-h-0">
      <div 
        v-for="(it, index) in calendarDays" 
        :key="index"
        class="flex flex-col gap-0.5 border-neutral-200 border-b overflow-hidden"
        :class="{
          'border-r': index % 7 !== 6,
          'hover:bg-gray-100 hover:shadow-lg cursor-pointer': it.date !== null
        }"
        @click="emit('selectDate', it)"
      >
        <div 
          class="mx-0.5 mt-0.5 px-2 text-sm leading-5"
          :class="{
          'text-red-500': index % 7 === 0, 
          'text-blue-500': index % 7 === 6, 
          'bg-blue-200': it.isToday,
        }">{{ it.day }}</div>

        <template v-if="it.date && dayData.get(toDateString(it.date))">
          <!-- 行程 -->
          <template v-if="mode === 'itinerary'">
            <div 
              v-for="it2 in dayData.get(toDateString(it.date))?.summary.itineraries" 
              :key="`itinerary_${it2.id}`"
              class="shrink-0 px-0.5 py-px text-tiny text-blue-900 bg-blue-500/10 rounded-full truncate"
            >
              {{ it2.title }}
            </div>
          </template>
          <!-- 總收入支出 -->
          <template v-if="mode === 'bookkeeping' && dayData.get(toDateString(it.date))?.summary.bookkeepingRecords.length">
            <div 
              class="shrink-0 mx-0.5 px-0.5 py-px text-tiny text-center rounded-full"
              :class="[
                dayData.get(toDateString(it.date))?.totalIncomeExpenditure! >= 0 
                  ? 'text-emerald-800 bg-emerald-300' 
                  : 'text-red-800 bg-red-300'
              ]"
            >
              {{ dayData.get(toDateString(it.date))?.totalIncomeExpenditure }}
            </div>
          </template>
        </template>
      </div>
    </div>
  </div>
</template>