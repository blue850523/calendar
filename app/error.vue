<script setup lang="ts">
const props = defineProps<{
  error: { statusCode: number; message?: string }
}>()

const goHome = () => clearError({ redirect: '/' })

if (props.error.statusCode === 404) {
  onMounted(goHome)
}
</script>

<template>
  <div
    v-if="error.statusCode !== 404"
    class="p-6"
  >
    <h1 class="text-xl font-bold">{{ error.statusCode }}</h1>
    <p>{{ error.message }}</p>
    <button
      class="mt-4 underline"
      @click="goHome"
    >
      回首頁
    </button>
  </div>
</template>