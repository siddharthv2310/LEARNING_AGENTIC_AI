import { create } from "zustand";
import { authService, type User } from "../services/auth_services";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isCheckingAuth: boolean;

  setUser: (user: User) => void;
  checkAuth: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isCheckingAuth: true,

  setUser: (user) =>
    set({
      user,
      isAuthenticated: true,
    }),

  checkAuth: async () => {
    set({ isCheckingAuth: true });

    try {
      const response = await authService.getMe();

      set({
        user: response.user,
        isAuthenticated: true,
      });
    } catch {
      set({
        user: null,
        isAuthenticated: false,
      });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  login: async (email, password) => {
    const response = await authService.login({
      email,
      password,
    });

    set({
      user: response.user,
      isAuthenticated: true,
    });
  },

  register: async (name, email, password) => {
    const response = await authService.register({
      name,
      email,
      password,
    });

    set({
      user: response.user,
      isAuthenticated: true,
    });
  },

  logout: async () => {
    try {
      await authService.logout();
    } finally {
      set({
        user: null,
        isAuthenticated: false,
      });
    }
  },
}));