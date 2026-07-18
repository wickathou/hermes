import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface AuthSession {
    sub: string
    email?: string
    name?: string
    picture?: string
    roles: string[]
    permissions: string[]
}

interface AuthState {
    session: AuthSession | null
    isAuthenticated: boolean
    isSessionExpired: boolean
    nextRoute: string
    setSession: (session: AuthSession) => void
    clearSession: () => void
    setNextRoute: (route: string) => void
    resetNextRoute: () => void
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            session: null,
            isAuthenticated: false,
            isSessionExpired: false,
            nextRoute: '/',

            setSession: (session) =>
                set({ session, isAuthenticated: true, isSessionExpired: false }),

            clearSession: () =>
                set({
                    session: null,
                    isAuthenticated: false,
                    isSessionExpired: false,
                }),

            setNextRoute: (nextRoute) => set({ nextRoute }),
            resetNextRoute: () => set({ nextRoute: '/' }),
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({
                session: state.session,
                isAuthenticated: state.isAuthenticated,
            }),
        },
    ),
)