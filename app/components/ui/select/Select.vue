<script setup lang="ts">
defineOptions({
  inheritAttrs: false
})

const modelValue = defineModel<string | number>()
const isOpen = ref(false)

const handleMouseDown = () => {
  isOpen.value = !isOpen.value
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) {
    isOpen.value = true
  } else if (e.key === 'Escape') {
    isOpen.value = false
  }
}
</script>

<template>
  <!-- 外層僅負責定位，不接收任何外部 attrs -->
  <div class="relative inline-block w-full">
    <select
      v-model="modelValue"
      v-bind="$attrs"
      @mousedown="handleMouseDown"
      @keydown="handleKeyDown"
      @change="isOpen = false"
      @blur="isOpen = false"
      class="appearance-none"
    >
      <slot />
    </select>

    <!-- 右側箭頭 -->
    <div
      class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500 transition-transform duration-200"
      :class="{ 'rotate-180': isOpen }"
    >
      <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </div>
</template>
