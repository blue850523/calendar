<script setup lang="ts">
import DBBackup from './components/DBBackup.vue'
import Usage from './components/Usage.vue'

</script>

<template>
  <div class="flex-1 flex flex-col px-2 pt-2 pb-18 md:p-4 overflow-y-auto scrollbar-gutter-stable">
    <div class="text-lg font-semibold">⚙️ 設定頁</div>

    <div class="flex flex-col gap-2 mt-2">
      <DBBackup />

      <Usage />
    </div>
  </div>
</template>