import Dexie, { type EntityTable } from 'dexie'

export const db = new Dexie('calendarDB') as Dexie & {
  itineraries: EntityTable<Itinerary, 'id'>
  itineraryTypes: EntityTable<ItineraryType, 'id'>
  bookkeepingRecords: EntityTable<BookkeepingRecord, 'id'>
  memos: EntityTable<Memo, 'id'>
  medicationPlans: EntityTable<MedicationPlan, 'id'>
  medicationLogs: EntityTable<MedicationLog, 'id'>
}

/** 
 * 這邊定義表結構, 
 * 不需要把所有資料表的欄位寫進去, 
 * 而是放主鍵和未來需要用來做搜尋/過濾條件的索引欄位（Indexes） 
 * 符號 a.意義 b.說明與範例
 * 無符號
 *    a. 一般主鍵或普通索引
 *    b. 若在第一個位置（如 books 的 id），代表你需要手動傳入不重複的 id；若在後面（如 name），代表允許重複的一般索引。
 * ++
 *    a. 自動遞增主鍵
 *    b. 類似 SQL 的 AUTO_INCREMENT。新增資料時不需傳入 id，系統會自動產生 1, 2, 3...。
 * &
 *    a. 唯一索引（Unique）
 *    b. 該欄位的值在整張表中不能重複（例如 students 的 &username），若存入重複值會報錯。
 * *
 *    a. 多值索引（Multi-entry）
 *    b. 專門用來索引陣列（Array）。例如一本書的 categories: ['科幻', '小說']，加上 * 後就能用 .where('categories').equals('科幻') 搜到這本書。"
 * [a+b]
 *    a. 複合索引
 *    b. 實際語法中是用中括號包起來（例如 [firstName+lastName]），用來同時對兩個欄位進行聯合查詢。
 * 
 * 不要把所有欄位都寫進 stores()。每多一個索引，寫入資料時瀏覽器就要多花時間建立索引樹，也會佔用更多儲存空間
 * 
 * 如果上線後許有表更新的話要再寫一份version(2), 有多的預設值要寫在upgrade內
 **/
db.version(1)
  .stores({
    // 行程
    itineraries: '++id, date',
    // 行程類型
    itineraryTypes: '++id',

    // 記帳
    bookkeepingRecords: '++id, date',

    // 備忘
    memos: '++id, date',

    // 用藥計畫
    medicationPlans: '++id, startDate, endDate',
    // 服藥紀錄
    medicationLogs: '[planId+date], date, planId',
  })