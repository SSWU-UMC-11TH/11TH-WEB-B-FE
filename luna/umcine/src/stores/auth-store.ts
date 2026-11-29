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

export const useAuthStore = typeof window === 'undefined'
  ? create<AuthState>()(createAuthState)
  : create<AuthState>()(
      persist(createAuthState, {
        name: 'umcine-auth',
        partialize: ({ accessToken }) => ({ accessToken }),
      }),
    )
