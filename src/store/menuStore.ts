import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
 
 
type menu = {
    active:string;
}
 
type MenuState = {
  activeTab: 'Tasks' | 'Goals' | string;
  setActiveTab: (tab: string) => void;
  menu: menu;
  setActive: (active: string) => void;
}
 
 
export const useMenuStore = create<MenuState>()(
  devtools(
    (set) => ({
      activeTab: 'Goals',
      setActiveTab: (tab) => set(() => ({ activeTab: tab }), false, 'setActiveTab'),
      menu: { active: 'tasks' },
      setActive: (active) => set(() => ({menu:{ active }}), false, 'setActive'),
    }),
    { name: 'menu-store' }
  )
)