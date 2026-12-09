<script setup lang="ts">
import { type datItem } from '~/components/calendar/types'

// const current = ref(new Date(2026, 10, 1))
const current = ref(new Date())
const year = computed(() => current.value.getFullYear())
const month = computed(() => current.value.getMonth())

const changeMonth = (offsetMonths: number) => {
  current.value = new Date(year.value, month.value + offsetMonths, 1)
}

const dateDetail = (datItem: datItem) => {
  if (!datItem.date) return
  navigateTo(`/day/${toDateString(datItem.date)}`)
}
</script>

<template>
  <div class="flex-1 flex flex-col px-2 pt-2 pb-18 md:p-4 overflow-y-auto">
    <CalendarHeader
      :year="year"
      :month="month"
      @change-month="changeMonth"
    />
    <CalendarGrid 
      :year="year"
      :month="month"
      @select-date="dateDetail"
    />
  </div>
</template>