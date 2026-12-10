/** 行程 */
export interface Itinerary {
  id: number
  /** 'YYYY-MM-DD' */
  date: string
  /** 標題 */
  title: string
  /** 地點 */
  location?: string
  /** 24小時制 HH:mm */
  time: string
  /** 類型 ex: 工作、個人 */
  type: string
  /** 備註 */
  remark?: string
  /** 建立時間 */
  createdAt: number
}
export type ItineraryForm = Omit<Itinerary, 'id' | 'date' | 'createdAt'>

/** 行程類型 */
export interface ItineraryType {
  id: number
  /** 類型名稱 */
  name: string
  /** 建立時間 */
  createdAt?: number
}
/** 行程類型選項 */
export interface ItineraryTypeOption {
  id: number | string
  /** 類型名稱 */
  name: string
  /** 是否為預設值 */
  isDefault: boolean
}
export type ItineraryTypeForm = Omit<ItineraryType, 'id' | 'createdAt'>

/** 記帳 */
export interface BookkeepingRecord {
  id: number
  /** 'YYYY-MM-DD' */
  date: string
  /** 品項 */
  name: string
  /** 24小時制 HH:mm */
  time: string
  /** 交易方向, expense支出 | income收入 */
  type: 'expense' | 'income'
  /** 金額 */
  amount: number
  /** emoji 圖示 */
  icon: string
  /** 備註 */
  remark?: string
  /** 建立時間 */
  createdAt?: number
}
export type BookkeepingRecordForm = Omit<BookkeepingRecord, 'id' | 'date' | 'createdAt'>

/** 備忘 */
export interface Memo {
  id: number
  /** 'YYYY-MM-DD' */
  date: string
  /** 備忘內容 */
  content: string
  /** 建立時間 */
  createdAt: number
}
export type MemoForm = Omit<Memo, 'id' | 'date' | 'createdAt'>

/** 用藥計畫 (藥單) */
export interface MedicationPlan {
  id: number
  /** 藥名 */
  name: string
  /** 1早餐前 2早餐後 3午餐前 4午餐後 5晚餐前 6晚餐後 7睡前 8飯後 9無限制 */
  medicationTime: number
  /** 預計服用時間, 24小時制 HH:mm */
  time?: string | undefined
  /** 從什麼時候開始吃 'YYYY-MM-DD' */
  startDate: string
  /** 吃到什麼時候, null = 每日藥 'YYYY-MM-DD' */
  endDate: string | null
  /** 備註 */
  remark?: string
  /** 建立時間 */
  createdAt: number
}
export type MedicationPlanForm = Omit<MedicationPlan, 'id' | 'createdAt'>

/** 服用紀錄 (某天某藥吃了沒) */
export interface MedicationLog {
  id: number
  planId: number
  /** 'YYYY-MM-DD' */
  date: string
  taken: boolean
}

/** 每日用藥 */
export interface DailyMedication extends MedicationPlan { 
  taken: boolean 
}

/** 當日統計 */
export interface DaySummary {
  itineraries: Itinerary[]
  bookkeepingRecords: BookkeepingRecord[]
}

/** 顯示模式 */
export type showMode = 'itinerary' | 'bookkeeping'