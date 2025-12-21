import { apiClient } from "./client"
import type { LoginRequest, RegisterRequest, User, AuthResponse } from "@/types/auth"

export const authAPI = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>("/auth/login", data)

    if (response.success && response.data.token) {
      apiClient.setToken(response.data.token)
    }

    return response
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>("/auth/signup", data)

    if (response.success && response.data.token) {
      apiClient.setToken(response.data.token)
    }

    return response
  },

  getMe: async (): Promise<{
    success: boolean
    data: { user: User }
  }> => {
    return await apiClient.get("/auth/me")
  },

  updateProfile: async (
    data: Partial<User>,
  ): Promise<{
    success: boolean
    data: { user: User }
  }> => {
    return await apiClient.patch("/auth/update-profile", data)
  },

  changePassword: async (data: {
    currentPassword: string
    newPassword: string
  }): Promise<AuthResponse> => {
    return await apiClient.patch("/auth/change-password", data)
  },

  logout: () => {
    apiClient.clearToken()
  },
}
