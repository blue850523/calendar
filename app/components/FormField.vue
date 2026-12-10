<script setup lang="ts">
defineProps<{ label?: string; error?: string }>()
</script>

<template>
  <div class="flex flex-col gap-1">
    <label class="text-base font-medium">{{ label ?? '' }}</label>
    <slot />
    <p v-if="error" class="text-xs text-red-500">{{ error }}</p>
  </div>
</template>