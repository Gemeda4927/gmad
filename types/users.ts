import { User } from './auth'

export interface PaginatedResponse<T> {
  success: boolean
  data: {
    users: T[]
    total: number
    page: number
    totalPages: number
  }
}

export interface UserFilters {
  search?: string
  role?: string
  isActive?: boolean
  page?: number
  limit?: number
}
