<script setup lang="ts">
const toast = useToast()

onMounted(() => {
  const msg = consumeFlash()
  if (msg) toast.success(msg)
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <ToastHost />
</template>
