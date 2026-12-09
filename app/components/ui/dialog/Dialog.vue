<script setup lang="ts">
import { Icon } from '@iconify/vue'
import {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from 'reka-ui'

const open = defineModel<boolean>('open', { default: false })

defineProps<{ title: string; description?: string }>()
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger v-if="$slots.trigger" as-child>
      <slot name="trigger" />
    </DialogTrigger>

    <DialogPortal>
      <DialogOverlay class="fixed inset-0 z-50 bg-black/40" />
      <DialogContent class="data-[state=open]:animate-contentShow fixed top-[50%] left-[50%] max-h-[85vh] w-[90vw] max-w-120 p-6.25 translate-x-[-50%] translate-y-[-50%] rounded-md bg-white overflow-auto focus:outline-none z-50">
        <DialogTitle class="text-lg font-semibold">
          {{ title }}
        </DialogTitle>
        <DialogDescription :class="description ? 'mt-1 text-sm text-neutral-400' : 'sr-only'">
          {{ description || title }}
        </DialogDescription>
        <div class="mt-4">
          <slot :close="() => (open = false)" />
        </div>
        <DialogClose
          class="text-grass11 hover:bg-sky-100 absolute top-2.5 right-2.5 inline-flex h-6.25 w-6.25 appearance-none items-center justify-center rounded-full focus:shadow-[0_0_0_2px] focus:outline-none"
          aria-label="Close"
        >
          <Icon icon="lucide:x" />
        </DialogClose>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>