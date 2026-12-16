import { create } from 'zustand'

// 全站交互状态：当前展开的领域 / 悬停的领域 / 是否已进入
interface StoreState {
  active: string | null // 当前展开的 domain id（null = 总览）
  hovered: string | null // 悬停的 domain id
  entered: boolean // 是否已通过入场
  ready: boolean // 3D scene has drawn its first real frames (poster can fade out)
  setActive: (id: string | null) => void
  setHovered: (id: string | null) => void
  enter: () => void
  setReady: () => void
}

export const useStore = create<StoreState>((set) => ({
  active: null,
  hovered: null,
  entered: false,
  setActive: (id) => set({ active: id }),
  setHovered: (id) => set({ hovered: id }),
  enter: () => set({ entered: true }),
  ready: false,
  setReady: () => set({ ready: true }),
}))

// 开发期调试钩子：可在 console 用 __store.getState().setActive('ads')
declare global {
  interface Window {
    __store?: typeof useStore
  }
}
if (process.env.NODE_ENV !== 'production' && typeof window !== 'undefined') window.__store = useStore
