import { create, type StateCreator } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
  accessToken: string | null
  setAccessToken: (accessToken: string | null) => void
}

const createAuthState: StateCreator<AuthState> = (set) => ({
  accessToken: null,
  setAccessToken: (accessToken) => set({ accessToken }),
})

const browserStore = typeof window === 'undefined'
  ? undefined
  : create<AuthState>()(
      persist(createAuthState, {
        name: 'umcine-auth',
        partialize: ({ accessToken }) => ({ accessToken }),
      }),
    )

export const authPersistence = browserStore?.persist
export const useAuthStore = browserStore ?? create<AuthState>()(createAuthState)
