import { create } from "zustand"

type AuthState = {
  user: string | null
  login: (email: string) => void
  logout: () => void
}

export const useAuth = create<AuthState>((set) => ({
  user: localStorage.getItem("user"),
  login: (email) => {
    localStorage.setItem("user", email)
    set({ user: email })
  },
  logout: () => {
    localStorage.removeItem("user")
    set({ user: null })
  },
}))
