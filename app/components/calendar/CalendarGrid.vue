<script setup lang="ts">
import { useCalendar } from '~/composables/useCalendar'
import { type datItem } from './types'

const props = defineProps<{
  year: number
  month: number // 0-11
}>()

const emit = defineEmits<{
  selectDate: [datItem]
}>()

const { calendarDays } = useCalendar(
  toRef(props, 'year'),
  toRef(props, 'month')
)

const weekDays = ['日', '一', '二', '三', '四', '五', '六']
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
          'text-gray-500': index !== (0 || 6)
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
        class="p-0.5 flex flex-col border-neutral-200 border-b"
        :class="{
          'border-r': index % 7 !== 6,
          'hover:bg-gray-100 hover:shadow-lg cursor-pointer': it.date !== null
        }"
        @click="emit('selectDate', it)"
      >
        <div 
          class="px-2 text-sm md:text-lg"
          :class="{
          'text-red-500': index % 7 === 0, 
          'text-blue-500': index % 7 === 6, 
          'bg-blue-200': it.isToday,
        }">{{ it.day }}</div>
      </div>
    </div>
  </div>
</template>