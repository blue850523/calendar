import dayjs from 'dayjs'

export interface MenuItem {
  id: number
  name: string
  to: string
  icon?: string
}

export const menus: MenuItem[] = [
  { 
    id: 0,
    name: '行事曆',
    to: '/',
    icon: 'radix-icons:calendar'
  },
  {
    id: 1,
    name: '今天',
    to: `/day/${dayjs().format('YYYY-MM-DD')}`,
    icon: 'lucide:house'
  },
  { 
    id: 2,
    name: '用藥管理',
    to: '/medication',
    icon: 'lucide:syringe'
  },
  { 
    id: 3,
    name: '設定',
    to: '/setting',
    icon: 'radix-icons:gear'
  },
]