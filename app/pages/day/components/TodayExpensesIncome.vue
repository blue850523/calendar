<script setup lang="ts">
import Big from 'big.js'

const props = defineProps<{ date: string }>()

const { bookkeepingRecords } = useBookkeeping(() => props.date)

const todaySummary = computed(() => {
  const result = bookkeepingRecords.value.reduce<{ expense: Big; income: Big }>(
    (acc, cur) => {
      const amount = new Big(cur.amount || 0)
      if (cur.type === 'expense') {
        acc.expense = acc.expense.plus(amount)
      } else if (cur.type === 'income') {
        acc.income = acc.income.plus(amount)
      }
      return acc
    },
    { expense: new Big(0), income: new Big(0) }
  )
  return {
    expense: result.expense.toNumber(),
    income: result.income.toNumber(),
  }
})
</script>

<template>
  <section class="flex items-center justify-center p-4 bg-section-bg border-2 border-section-border shadow-section rounded-xl">
    <div class="grow text-center">
      <div class="text-xs text-neutral-400">今日支出</div>
      <div class="text-base font-semibold">＄ {{ todaySummary.expense }}</div>
    </div>
    <div class="w-px h-full border border-section-border" />
    <div class="grow text-center">
      <div class="text-xs text-neutral-400">今日收入</div>
      <div class="text-base font-semibold text-green-600">+＄ {{ todaySummary.income }}</div>
    </div>
    <div class="grow-0 hidden md:flex text-xs text-neutral-400">
      {{ bookkeepingRecords.length }}筆記帳
    </div>
  </section>
</template>