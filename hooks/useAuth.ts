'use client'

import { useEffect, useCallback, useRef } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { authAPI } from '@/lib/api/auth'
import { authStore } from '@/store/auth.store'
import { LoginRequest, RegisterRequest, User, UpdateProfileRequest, ChangePasswordRequest } from '@/types/auth'
import toast from 'react-hot-toast'
import { useRouter, usePathname } from 'next/navigation'
import { AxiosError } from 'axios'

// Types for better error handling
interface ApiError {
  message: string
  errors?: Record<string, string[]>
  statusCode?: number
}

interface AuthResponse {
  user: User
  token: string
  expiresIn?: number
  refreshToken?: string
}

// Session timeout configuration (in milliseconds)
const SESSION_TIMEOUT = 24 * 60 * 60 * 1000 // 24 hours
const TOKEN_REFRESH_THRESHOLD = 15 * 60 * 1000 // 15 minutes

export function useAuth() {
  const queryClient = useQueryClient()
  const router = useRouter()
  const pathname = usePathname()
  const { user, token, setUser, setToken, logout: storeLogout } = authStore()
  
  // Refs for tracking
  const logoutTimerRef = useRef<NodeJS.Timeout | null>(null)
  const tokenRefreshTimerRef = useRef<NodeJS.Timeout | null>(null)
  const lastActivityRef = useRef<number>(Date.now())

  // Helper function for error handling
  const handleApiError = (error: unknown, defaultMessage: string): string => {
    if (error instanceof AxiosError) {
      const apiError = error.response?.data as ApiError
      
      // Handle validation errors
      if (apiError?.errors) {
        const firstError = Object.values(apiError.errors)[0]?.[0]
        return firstError || apiError.message || defaultMessage
      }
      
      // Handle specific status codes
      switch (error.response?.status) {
        case 401:
          return 'Your session has expired. Please login again.'
        case 403:
          return 'You do not have permission to perform this action.'
        case 404:
          return 'Resource not found.'
        case 429:
          return 'Too many attempts. Please try again later.'
        case 500:
          return 'Server error. Please try again later.'
        default:
          return apiError?.message || defaultMessage
      }
    }
    
    return defaultMessage
  }

  // Activity tracker for session timeout
  const updateActivity = useCallback(() => {
    lastActivityRef.current = Date.now()
  }, [])

  // Setup activity listeners
  useEffect(() => {
    if (!token) return

    const handleActivity = () => updateActivity()
    
    // Add event listeners for user activity
    const events = ['mousedown', 'keydown', 'touchstart', 'scroll', 'click']
    events.forEach(event => {
      window.addEventListener(event, handleActivity, { passive: true })
    })

    return () => {
      events.forEach(event => {
        window.removeEventListener(event, handleActivity)
      })
    }
  }, [token, updateActivity])

  // Session timeout management
  useEffect(() => {
    if (!token) {
      if (logoutTimerRef.current) {
        clearTimeout(logoutTimerRef.current)
        logoutTimerRef.current = null
      }
      return
    }

    const checkSession = () => {
      const now = Date.now()
      const inactiveTime = now - lastActivityRef.current
      
      if (inactiveTime >= SESSION_TIMEOUT) {
        toast('Your session has expired due to inactivity', {
          icon: '⏰',
          duration: 5000,
          style: {
            background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
            color: '#FFFFFF',
          }
        })
        handleLogout()
      } else if (inactiveTime >= SESSION_TIMEOUT - TOKEN_REFRESH_THRESHOLD) {
        // Warn user before session expires
        toast(`Your session will expire in ${Math.round((SESSION_TIMEOUT - inactiveTime) / 60000)} minutes`, {
          icon: '⚠️',
          duration: 3000,
        })
      }
    }

    logoutTimerRef.current = setInterval(checkSession, 60000) // Check every minute

    return () => {
      if (logoutTimerRef.current) {
        clearInterval(logoutTimerRef.current)
      }
    }
  }, [token])

  // Token refresh mechanism
  const refreshToken = useCallback(async () => {
    if (!token) return null

    try {
      // Call your refresh token endpoint if available
      // const response = await authAPI.refreshToken()
      // return response.data.token
      
      // For now, we'll just return the current token
      // In production, implement actual token refresh logic
      return token
    } catch (error) {
      console.error('Token refresh failed:', error)
      return null
    }
  }, [token])

  // Setup token refresh timer
  useEffect(() => {
    if (!token) {
      if (tokenRefreshTimerRef.current) {
        clearInterval(tokenRefreshTimerRef.current)
        tokenRefreshTimerRef.current = null
      }
      return
    }

    tokenRefreshTimerRef.current = setInterval(async () => {
      const newToken = await refreshToken()
      if (newToken && newToken !== token) {
        setToken(newToken)
      }
    }, TOKEN_REFRESH_THRESHOLD)

    return () => {
      if (tokenRefreshTimerRef.current) {
        clearInterval(tokenRefreshTimerRef.current)
      }
    }
  }, [token, refreshToken, setToken])

  // Enhanced user fetch with retry logic
  const { 
    data: userData, 
    isLoading: isLoadingUser,
    isError: isUserError,
    error: userError,
    refetch: refetchUser 
  } = useQuery({
    queryKey: ['currentUser'],
    queryFn: async () => {
      try {
        return await authAPI.getMe()
      } catch (error) {
        // If unauthorized, clear auth and redirect
        if (error instanceof AxiosError && error.response?.status === 401) {
          storeLogout()
          if (pathname !== '/login' && pathname !== '/register') {
            router.push('/login')
          }
        }
        throw error
      }
    },
    enabled: !!token && !user,
    retry: (failureCount, error) => {
      if (error instanceof AxiosError && error.response?.status === 401) {
        return false // Don't retry on 401
      }
      return failureCount < 3 // Retry up to 3 times for other errors
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  })

  // Update user in store when data is fetched
  useEffect(() => {
    if (userData?.data?.user && !user) {
      setUser(userData.data.user)
    }
  }, [userData, user, setUser])

  // Handle user fetch errors
  useEffect(() => {
    if (isUserError && userError) {
      const errorMessage = handleApiError(userError, 'Failed to load user data')
      if (!errorMessage.includes('session has expired')) {
        toast.error(errorMessage)
      }
    }
  }, [isUserError, userError])

  // Enhanced login mutation
  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginRequest) => {
      const response = await authAPI.login(credentials)
      return response.data
    },
    onSuccess: (data: AuthResponse) => {
      setUser(data.user)
      setToken(data.token)
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      queryClient.removeQueries() // Clear all queries on new login
      
      toast.success('🎉 Welcome back! Login successful!', {
        duration: 4000,
        icon: '👋',
        style: {
          background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
          color: '#FFFFFF',
          padding: '16px',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3)',
        },
      })
      
      // Reset activity timer
      lastActivityRef.current = Date.now()
      
      // Redirect to dashboard or intended page
      const redirectPath = localStorage.getItem('redirectAfterLogin') || '/dashboard'
      localStorage.removeItem('redirectAfterLogin')
      router.push(redirectPath)
    },
    onError: (error: unknown) => {
      const errorMessage = handleApiError(error, 'Login failed. Please check your credentials.')
      
      // Check if it's a rate limit error
      if (errorMessage.includes('Too many attempts')) {
        toast.error(errorMessage, {
          duration: 8000,
          icon: '⏰',
        })
      } else {
        toast.error(errorMessage, {
          duration: 5000,
          icon: '❌',
        })
      }
    },
  })

  // Enhanced register mutation
  const registerMutation = useMutation({
    mutationFn: async (data: RegisterRequest) => {
      const response = await authAPI.register(data)
      return response.data
    },
    onSuccess: (data: AuthResponse) => {
      setUser(data.user)
      setToken(data.token)
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      queryClient.removeQueries()
      
      toast.success('🎉 Registration successful! Welcome aboard!', {
        duration: 5000,
        icon: '🚀',
        style: {
          background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
          color: '#FFFFFF',
          padding: '16px',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(139, 92, 246, 0.3)',
        },
      })
      
      lastActivityRef.current = Date.now()
      router.push('/dashboard')
    },
    onError: (error: unknown) => {
      const errorMessage = handleApiError(error, 'Registration failed. Please try again.')
      
      // Special handling for email already exists
      if (errorMessage.toLowerCase().includes('email') && errorMessage.toLowerCase().includes('exist')) {
        toast.error('Email already registered. Please login instead.', {
          duration: 5000,
          icon: '📧',
        })
      } else {
        toast.error(errorMessage, {
          duration: 5000,
          icon: '❌',
        })
      }
    },
  })

  // Enhanced update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: async (data: UpdateProfileRequest) => {
      const response = await authAPI.updateProfile(data)
      return response.data
    },
    onSuccess: (data: { user: User }) => {
      setUser(data.user)
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      queryClient.invalidateQueries({ queryKey: ['user', data.user.id] })
      
      toast.success('✅ Profile updated successfully!', {
        duration: 3000,
        icon: '👍',
        style: {
          background: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
          color: '#FFFFFF',
        },
      })
    },
    onError: (error: unknown) => {
      const errorMessage = handleApiError(error, 'Failed to update profile')
      toast.error(errorMessage, {
        duration: 5000,
        icon: '❌',
      })
    },
  })

  // Enhanced change password mutation
  const changePasswordMutation = useMutation({
    mutationFn: async (data: ChangePasswordRequest) => {
      const response = await authAPI.changePassword(data)
      return response.data
    },
    onSuccess: (data: AuthResponse) => {
      setToken(data.token)
      
      toast.success('✅ Password changed successfully!', {
        duration: 3000,
        icon: '🔐',
        style: {
          background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
          color: '#FFFFFF',
        },
      })
      
      // Invalidate user queries to reflect any changes
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
    },
    onError: (error: unknown) => {
      const errorMessage = handleApiError(error, 'Failed to change password')
      
      // Handle incorrect current password
      if (errorMessage.toLowerCase().includes('current password') || 
          errorMessage.toLowerCase().includes('incorrect')) {
        toast.error('Current password is incorrect', {
          duration: 5000,
          icon: '🔒',
        })
      } else {
        toast.error(errorMessage, {
          duration: 5000,
          icon: '❌',
        })
      }
    },
  })

  // Enhanced logout function
  const handleLogout = useCallback(() => {
    // Clear timers
    if (logoutTimerRef.current) {
      clearTimeout(logoutTimerRef.current)
      logoutTimerRef.current = null
    }
    if (tokenRefreshTimerRef.current) {
      clearInterval(tokenRefreshTimerRef.current)
      tokenRefreshTimerRef.current = null
    }
    
    // Clear auth store
    storeLogout()
    
    // Clear all queries
    queryClient.clear()
    
    // Show logout toast
    toast.success('👋 Logged out successfully. See you soon!', {
      duration: 3000,
      icon: '👋',
      style: {
        background: 'linear-gradient(135deg, #6B7280 0%, #4B5563 100%)',
        color: '#FFFFFF',
      },
    })
    
    // Redirect to login page
    if (pathname !== '/login' && pathname !== '/register') {
      localStorage.setItem('redirectAfterLogin', pathname)
    }
    router.push('/login')
  }, [storeLogout, queryClient, router, pathname])

  // Check if user is authenticated
  const isAuthenticated = !!user && !!token

  // Check if user has specific role/permission
  const hasRole = useCallback((role: string) => {
    return user?.role === role
  }, [user])

  // Check if user has specific permission
  const hasPermission = useCallback((permission: string) => {
    return user?.permissions?.includes(permission) || false
  }, [user])

  // Clear all user data (for account deletion)
  const clearUserData = useCallback(() => {
    handleLogout()
    localStorage.clear()
    sessionStorage.clear()
  }, [handleLogout])

  return {
    // State
    user,
    token,
    isAuthenticated,
    
    // Loading states
    isLoading: isLoadingUser,
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
    isUpdatingProfile: updateProfileMutation.isPending,
    isChangingPassword: changePasswordMutation.isPending,
    
    // Error states
    loginError: loginMutation.error,
    registerError: registerMutation.error,
    updateProfileError: updateProfileMutation.error,
    changePasswordError: changePasswordMutation.error,
    
    // Actions
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    updateProfile: updateProfileMutation.mutate,
    changePassword: changePasswordMutation.mutate,
    logout: handleLogout,
    clearUserData,
    
    // Utilities
    refetchUser,
    hasRole,
    hasPermission,
    updateActivity, // For manual activity updates if needed
    
    // Mutation objects for advanced usage
    loginMutation,
    registerMutation,
    updateProfileMutation,
    changePasswordMutation,
  }
}
