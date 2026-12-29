<script setup lang="ts">
import ItineraryDialog from './ItineraryDialog.vue'
import ConfirmDialog from '~/components/ui/dialog/ConfirmDialog.vue'

const props = defineProps<{ date: string }>()

const toast = useToast()
const { itineraries, add, update, remove  } = useItinerary(() => props.date)

const dialogOpen = ref(false)
const editData = ref<Itinerary | null>(null)

const addItinerary = () => {
  editData.value = null
  dialogOpen.value = true
}
const editItinerary = (itinerary: Itinerary) => {
  editData.value = itinerary
  dialogOpen.value = true
}
const onSubmit = async (itinerary: ItineraryForm) => {
  if (editData.value) {
    await update(editData.value.id, itinerary)
    toast.success('編輯成功')
  } else {
    await add(itinerary)
    toast.success('新增成功')
  }
}

const removeId = ref<number | null>(null)
const confirmOpen = computed({
  get: () => removeId.value !== null,
  set: (v) => { if (!v) removeId.value = null },
})

const removeItinerary = async () => {
  if (removeId.value === null) return
  await remove(removeId.value)
  removeId.value = null
  toast.success('刪除成功')
}
</script>

<template>
  <section class="flex flex-col p-4 bg-section-bg border-2 border-section-border shadow-section rounded-xl">
    <div class="flex-1 flex items-center justify-center">
      <div class="flex-1">
        <span class="text-base font-semibold">🗓️ 行程</span>
        <span class="ml-1 text-xs text-neutral-400">{{ itineraries.length }}</span>
      </div>
      <button type="button" class="button" @click="addItinerary">新增</button>
    </div>
    <div class="mt-4 flex flex-col rounded-xl">
      <div v-for="(it, index) in itineraries" :key="it.id" class="flex items-start justify-center gap-2 p-2" :class="{ 'border-t border-section-border': index > 0 }">
        <div class="shrink-0 w-10 mt-2.5 mr-4 text-xs text-neutral-400">{{ it.time }}</div>
        <div class="shrink-0 w-0.75 h-full mr-1 bg-blue-300 rounded-sm" />
        <div class="grow space-y-1">
          <p class="text-sm font-semibold">{{ it.title }}</p>
          <p class="h-4 text-xs text-neutral-400">{{ it.location ?? '' }}</p>
        </div>
        <div class="shrink-0 flex items-center mt-1 px-2 py-1 text-xs rounded-full text-blue-800 bg-blue-100">
          {{ it.type }}
        </div>
        <a-dropdown :trigger="['click']">
          <button class="button button-plain">
            <Icon
              name="lucide:ellipsis"
              class="w-4 h-4"
            />
          </button>
          <template #overlay>
            <a-menu>
              <a-menu-item>
                <span @click="editItinerary(it)">編輯</span>
              </a-menu-item>
              <a-menu-item>
                <span @click="removeId = it.id">刪除</span>
              </a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
    </div>
    <div v-if="itineraries.length === 0" class="p-2 text-sm text-neutral-400 bg-section-bg-2 rounded-xl">暫無行程</div>

    <ItineraryDialog 
      v-model:open="dialogOpen" 
      :itinerary="editData ?? undefined" 
      :onSubmit="onSubmit" 
    />

    <ConfirmDialog
      v-model:open="confirmOpen"
      title="提示"
      description="確定要刪除此筆行程？"
      @confirm="removeItinerary"
    />
  </section>
</template>