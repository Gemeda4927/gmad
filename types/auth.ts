// types/auth.ts

export interface User {
  id: string | number
  _id: string
  name: string
  email: string
  role: "user" | "admin" | "superadmin" | "organizer"
  permissions?: string[]
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
}

export interface AuthResponse {
  success: boolean
  message: string
  timestamp: string
  data: {
    user: User
    token: string
    expiresIn: number
    tokenType: string
  }
}

export interface UpdateProfileRequest {
  name?: string
  email?: string
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}
