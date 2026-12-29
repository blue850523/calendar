<script setup lang="ts">
import Dialog from '~/components/ui/dialog/Dialog.vue'

const { usage, quota, percent, persisted, formatBytes } = useStorageUsage()

const open = ref(false)
</script>

<template>
  <section class="p-4 bg-section-bg border-2 border-section-border shadow-section rounded-xl">
    <div class="space-y-2">
      <div class="text-base font-semibold">此網站使用量</div>
      <div class="flex justify-between text-sm">
        <span>已使用 {{ formatBytes(usage) }}</span>
        <span>上限約 {{ formatBytes(quota) }}</span>
      </div>
      <div class="mt-2 h-2 overflow-hidden rounded-full bg-neutral-200">
        <div class="h-full bg-blue-500" :style="{ width: Math.max(percent, 0.5) + '%' }" />
      </div>
      <p class="mt-1 text-xs text-neutral-400">
        此上限指的是這個網站(同源)最多可以用這麼多, 並非保證上限
      </p>
      <div v-if="persisted" class="mt-1 text-xs text-neutral-400">
        <p>已啟用持久化儲存</p>
      </div>
      <div v-else class="mt-1 text-xs text-neutral-400">
        <p>
          未啟用持久化儲存, 空間不足時瀏覽器可能清除資料, 手機版用戶請將此網站
          <span class="text-blue-500/80 underline cursor-pointer" @click="open = true">加入主畫面</span>
        </p>
      </div>
    </div>

    <Dialog v-model:open="open" title="說明">
      <div class="text-sm text-neutral-400">
        <p>iPhone:</p>
        <p>1. 用 Safari 打開你想加入的網頁。</p>
        <p>2. 點一下畫面下方的「分享」圖示（或先點「⋯」再選「分享」）。</p>
        <p>3. 往下滑找到並點選「加入主畫面」。</p>
        <p>4. 確認或修改名稱後, 點右上角的「加入」即可。 </p>
        <br />
        <p>Android:</p>
        <p>1. 用 Chrome 打開你想加入的網頁。</p>
        <p>2. 點右上角的「⋮」（三個點）圖示。</p>
        <p>3. 點選「加到主畫面」或「安裝並建立捷徑」（依機型與網頁支援度顯示）。</p>
        <p>4. 可自訂名稱, 最後點「新增」即可。</p>
      </div>
    </Dialog>
  </section>
</template>
