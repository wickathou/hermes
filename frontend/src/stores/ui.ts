import { create } from 'zustand'

interface SnackbarItem {
    id: string
    message: string
    variant: 'success' | 'error' | 'info' | 'warning'
}

interface UIState {
    snackbar: SnackbarItem[]
    pushSnackbar: (item: Omit<SnackbarItem, 'id'>) => void
    dismissSnackbar: (id: string) => void
}

export const useUIStore = create<UIState>((set) => ({
    snackbar: [],

    pushSnackbar: (item) =>
        set((state) => ({
            snackbar: [
                ...state.snackbar,
                { ...item, id: crypto.randomUUID() },
            ],
        })),

    dismissSnackbar: (id) =>
        set((state) => ({
            snackbar: state.snackbar.filter((s) => s.id !== id),
        })),
}))