import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UserState {
    profile: Record<string, unknown> | null
    setProfile: (profile: Record<string, unknown>) => void
    clearProfile: () => void
}

export const useUserStore = create<UserState>()(
    persist(
        (set) => ({
            profile: null,
            setProfile: (profile) => set({ profile }),
            clearProfile: () => set({ profile: null }),
        }),
        {
            name: 'user-storage',
            partialize: (state) => ({ profile: state.profile }),
        },
    ),
)