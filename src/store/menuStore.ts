import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface MenuStore {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export const useMenuStore = create<MenuStore>()(
  devtools(
    (set) => ({
      activeTab: 'Goals',
      setActiveTab: (tab) =>
        set(
          { activeTab: tab },
          false,
          'setActiveTab'
        ),
    }),
    { name: 'MenuStore' }
  )
)