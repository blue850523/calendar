const KEY = 'flash:message'

/** 重載前留一則訊息，重載後顯示一次 */
export function setFlash(message: string) {
  try {
    sessionStorage.setItem(KEY, message)
  } catch {}
}

export function consumeFlash(): string | null {
  try {
    const msg = sessionStorage.getItem(KEY)
    if (msg) sessionStorage.removeItem(KEY)
    return msg
  } catch {
    return null
  }
}