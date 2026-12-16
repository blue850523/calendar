// 放在函式外：所有呼叫共用同一份
const loading = ref(false)
const customItineraryType = shallowRef<ItineraryType[]>([])

const DEFAULT_ITINERARY_TYPES = [
  { id: 'personal', name: '個人' },
  { id: 'work', name: '工作' },
]

export function useItineraryType() {
  const allItineraryType = computed<ItineraryTypeOption[]>(() => {
    return [
      ...DEFAULT_ITINERARY_TYPES.map(it => ({ ...it, isDefault: true })),
      ...customItineraryType.value.map(it => ({ ...it, isDefault: false }))
    ]
  })

  const getItineraryType = async () => {
    customItineraryType.value = await db.itineraryTypes.toArray()
    loading.value = true
  }

  const add = async (itineraryType: ItineraryTypeForm) => {
    await db.itineraryTypes.add({
      ...itineraryType,
      createdAt: Date.now()
    })
    await getItineraryType()
  }

  const remove = async (id: number) => {
    await db.itineraryTypes.delete(id)
    await getItineraryType()
  }

  onMounted(() => {
    getItineraryType()
  })

  return {
    allItineraryType,
    getItineraryType,
    add,
    remove,
  }
}