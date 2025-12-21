import { apiClient } from './client'
import { User, PaginatedResponse } from '@/types/users'

export const usersAPI = {
  getAllUsers: async (params?: {
    page?: number
    limit?: number
    search?: string
    role?: string
  }): Promise<PaginatedResponse<User>> => {
    return await apiClient.get('/auth/users', { params })
  },

  getUser: async (id: string): Promise<{ success: boolean; data: { user: User } }> => {
    return await apiClient.get(\`/auth/users/\${id}\`)
  },

  updateUser: async (id: string, data: Partial<User>): Promise<{ success: boolean; data: { user: User } }> => {
    return await apiClient.patch(\`/auth/users/\${id}\`, data)
  },

  deleteUser: async (id: string): Promise<{ success: boolean; message: string }> => {
    return await apiClient.delete(\`/auth/users/\${id}\`)
  },

  assignPermissions: async (id: string, permissions: string[]): Promise<{ success: boolean; data: { user: User } }> => {
    return await apiClient.patch(\`/auth/users/\${id}/permissions/assign\`, { permissions })
  },

  getUserPermissions: async (id: string): Promise<{ success: boolean; data: { permissions: string[] } }> => {
    return await apiClient.get(\`/auth/users/\${id}/permissions\`)
  },
}
