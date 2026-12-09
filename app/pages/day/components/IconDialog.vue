<script setup lang="ts">
import Dialog from '~/components/ui/dialog/Dialog.vue'

const emit = defineEmits<{ 
  changeIcon: [string] 
}>()

const open = defineModel<boolean>('open', { default: false })

const CATEGORY_ICONS = [
  '☕️', '🍽️', '🍔', '🍱', '🍜', '🧋', '🥐', '🍰', '🍺', '🍎', '🍦',

  '🚇', '🚌', '🚕', '⛽️', '🚗', '🛵', '🅿️', '✈️', '🚃',

  '🛍️', '👕', '👟', '👜', '💄', '📱', '💻', '⌚️', '🛒',

  '🏠',

  '🎬', '🎮', '🎵', '🎟️', '🏖️', '🏨', '📷', '🎨',

  '💊', '🏥', '🦷', '🏋️', '💇',

  '📚', '🎓', '✏️', '💼', '🖨️',

  '🎁', '🧧', '🍼', '🐾',

  '💰', '💳'
]

const handleIconClick = (icon: string) => {
  emit('changeIcon', icon)
  open.value = false 
}
</script>

<template>
  <Dialog v-model:open="open" title="圖示">
    <div class="grid grid-cols-8 gap-2">
      <button 
        v-for="it in CATEGORY_ICONS"
        class="flex items-center justify-center h-10 w-10 text-2xl rounded-xl" 
        type="button"
        @click="handleIconClick(it)"
      >
        {{ it }}
      </button>
    </div>
  </Dialog>
</template>