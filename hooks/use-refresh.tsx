import { create } from 'zustand'

interface IRefreshStore {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
}

const useRefresh = create<IRefreshStore>(set => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
}))

export default useRefresh
