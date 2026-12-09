<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { menus } from '~/utils/menus'
</script>

<template>
  <div class="flex items-center justify-center fixed bottom-0 w-full h-16 bg-section-bg shadow-[0px_-2px_3px_-1px_rgba(0,0,0,0.2)]">
    <nav class="flex-1 flex h-full p-1 gap-4">
      <NuxtLink 
        v-for="it in menus" 
        :key="it.id"
        :to="it.to"
        class="flex-1 flex flex-col items-center justify-center px-1 rounded-xl"
        exact-active-class="!text-blue-800 font-semibold"
      >
        <Icon v-if="it.icon" :icon="it.icon" class="text-base" />
        <span class="text-xs">{{ it.name }}</span>
      </NuxtLink>
    </nav>
  </div>
</template>