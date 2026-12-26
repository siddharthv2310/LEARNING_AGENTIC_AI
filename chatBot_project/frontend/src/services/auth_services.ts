import api from "../lib/axios";

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  user: User;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export const authService = {
  register: async (payload: RegisterPayload): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>(
      "/auth/register",
      payload
    );

    return data;
  },

  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>(
      "/auth/login",
      payload
    );

    return data;
  },

  getMe: async (): Promise<AuthResponse> => {
    const { data } = await api.get<AuthResponse>("/auth/me");

    return data;
  },

  logout: async (): Promise<void> => {
    await api.post("/auth/logout");
  },
};