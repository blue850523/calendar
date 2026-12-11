<script setup lang="ts">
import { type datItem } from '~/components/calendar/types'

// const current = ref(new Date(2026, 10, 1))
const current = ref(new Date())
const year = computed(() => current.value.getFullYear())
const month = computed(() => current.value.getMonth())
const mode = ref<showMode>('itinerary')

const { summaries } = useMonthSummary(year, month)

const changeCalendar = ({ year, month }: { year: number; month: number }) => {
  current.value = new Date(year, month, 1)
}

const changeMonth = (offsetMonths: number) => {
  current.value = new Date(year.value, month.value + offsetMonths, 1)
}

const dateDetail = (datItem: datItem) => {
  if (!datItem.date) return
  navigateTo(`/day/${toDateString(datItem.date)}`)
}

const changeMode = (m: showMode) => {
  mode.value = m
}
</script>

<template>
  <div class="flex-1 flex flex-col px-2 pt-2 pb-18 md:p-4 overflow-y-auto">
    <CalendarHeader
      :year="year"
      :month="month"
      :mode="mode"
      @change-calendar="changeCalendar"
      @change-month="changeMonth"
      @change-mode="changeMode"
    />
    <CalendarGrid 
      :year="year"
      :month="month"
      :mode="mode"
      :summaries="summaries"
      @select-date="dateDetail"
    />
  </div>
</template>