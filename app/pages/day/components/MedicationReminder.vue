<script setup lang="ts">
import { getMedicationTimeName } from '~/constants/medication'

const props = defineProps<{ date: string }>()

const { dailyMedication, toggleTaken } = useMedication(() => props.date)

const alreadyTakenMedicationLength = computed(() => dailyMedication.value.filter(it => it.taken).length)
</script>

<template>
  <section class="flex flex-col p-4 bg-section-bg border-2 border-section-border shadow-section rounded-xl">
    <div class="flex-1 flex items-center justify-center">
      <div class="flex-1">
        <span class="text-base font-semibold">💊 用藥提醒</span>
        <span class="ml-1 text-xs text-neutral-400">{{ alreadyTakenMedicationLength }}/{{ dailyMedication.length }}</span>
      </div>
    </div>
    <div class="flex flex-col mt-4 rounded-xl">
      <div v-for="it in dailyMedication" :key="it.id" class="flex items-center justify-between gap-2 p-2">
        <div class="flex flex-col">
          <div class="flex items-center gap-1">
            <span class="text-sm font-semibold">{{ it.name }}</span>
            <span v-if="!it.endDate" class="p-0.5 text-xs text-white bg-orange-300 rounded-sm">每日</span>
          </div>
          <div class="space-x-2 text-xs text-neutral-400">
            <span>{{ getMedicationTimeName(it.medicationTime) }}</span>
            <span>{{ it.time ?? it.time }}</span>
          </div>
        </div>
        <button 
          type="button" 
          class="shrink-0 flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full" 
          :class="it.taken 
            ? 'bg-emerald-100/50 text-emerald-800 border-2 border-emerald-950 shadow-[2px_2px_var(--color-emerald-950)]' 
            : 'bg-amber-100/50 text-amber-800 border-2 border-amber-950 shadow-[2px_2px_var(--color-amber-950)]'"
          @click="toggleTaken(it)"
        >
          <Icon v-if="it.taken" name="lucide:check" />
          {{ it.taken ? '已服用' : '待服用' }}
        </button>
      </div>
    </div>
    <div v-if="dailyMedication.length === 0" class="p-2 text-sm text-neutral-400 bg-section-bg-2 rounded-xl">暫無用藥, 請至用藥管理新增</div>
  </section>
</template>