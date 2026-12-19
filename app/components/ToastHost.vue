<script setup lang="ts">
const { toasts, remove } = useToast()
</script>

<template>
  <Teleport to="#teleports">
    <div
      class="pointer-events-none fixed inset-x-4 flex flex-col items-center gap-2 cursor-pointer z-100"
      style="top: calc(env(safe-area-inset-top, 0px) + 1rem)"
      aria-live="polite"
    >
      <TransitionGroup name="toast">
        <div
          v-for="t in toasts"
          :key="t.id"
          role="status"
          class="pointer-events-auto min-w-40 max-w-sm rounded-xl border px-4 py-2.5 text-center text-sm shadow-lg"
          :class="{
            'border-blue-200 bg-blue-50 text-blue-700': t.type === 'info',
            'border-green-200 bg-green-50 text-green-700': t.type === 'success',
            'border-red-200 bg-red-50 text-red-700': t.type === 'error',
          }"
          @click="remove(t.id)"
        >
          {{ t.message }}
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>