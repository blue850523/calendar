export const MEDICATION_TIME = {
  BEFORE_BREAKFAST: 1,
  AFTER_BREAKFAST: 2,
  BEFORE_LUNCH: 3,
  AFTER_LUNCH: 4,
  BEFORE_DINNER: 5,
  AFTER_DINNER: 6,
  BEFORE_SLEEP: 7,
  AFTER_MEAL: 8,
  ANYTIME: 9,
}

export const medicationTimeOptions = [
  { value: MEDICATION_TIME.BEFORE_BREAKFAST, name: '早餐前' },
  { value: MEDICATION_TIME.AFTER_BREAKFAST, name: '早餐後' },
  { value: MEDICATION_TIME.BEFORE_LUNCH, name: '午餐前' },
  { value: MEDICATION_TIME.AFTER_LUNCH, name: '午餐後' },
  { value: MEDICATION_TIME.BEFORE_DINNER, name: '晚餐前' },
  { value: MEDICATION_TIME.AFTER_DINNER, name: '晚餐後' },
  { value: MEDICATION_TIME.BEFORE_SLEEP, name: '睡前' },
  { value: MEDICATION_TIME.AFTER_MEAL, name: '飯後' },
  { value: MEDICATION_TIME.ANYTIME, name: '無限制' },
]

export const medicationTimeMap = new Map(
  medicationTimeOptions.map((it) => [it.value, it.name])
)

export const getMedicationTimeName = (value: number | string):string => {
  return medicationTimeMap.get(Number(value)) ?? ''
}