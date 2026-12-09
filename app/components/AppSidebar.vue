<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { menus } from '~/utils/menus'
</script>

<template>
  <aside class="w-52 h-dvh bg-section-bg border-r border-section-border z-1">
    <nav class="flex-1 flex flex-col p-4 gap-4">
      <NuxtLink 
        v-for="it in menus" 
        :key="it.id"
        :to="it.to"
        class="flex items-center gap-2 h-12 px-3 rounded-xl"
        exact-active-class="!text-blue-800 font-semibold bg-blue-200"
      >
        <Icon v-if="it.icon" :icon="it.icon" class="text-base" />
        <span class="text-sm">{{ it.name }}</span>
      </NuxtLink>
    </nav>
  </aside>
</template>