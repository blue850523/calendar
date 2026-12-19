export type ToastType = 'success' | 'error' | 'info'

export interface ToastItem {
  id: number
  message: string
  type: ToastType
}

const toasts = ref<ToastItem[]>([])
let seed = 0

export function useToast() {
  const remove = (id: number) => {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  const show = (message: string, type: ToastType = 'info', duration = 3000) => {
    const id = ++seed
    // 最多同時顯示三筆, 超過就移除最舊的
    toasts.value = [
      { id, message, type },
      ...toasts.value
    ].slice(0, 3)

    if (duration > 0) {
      setTimeout(() => {
        remove(id)
      }, duration)
    }
  }

  return {
    toasts,
    remove,
    show,
    success: (msg: string, duration?: number) => show(msg, 'success', duration),
    error: (msg: string, duration?: number) => show(msg, 'error', duration),
    info: (msg: string, duration?: number) => show(msg, 'info', duration),
  }
}