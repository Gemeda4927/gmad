"use client";

import { useEffect, useCallback, useRef, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authAPI } from "@/lib/api/auth";
import { authStore } from "@/store/auth.store";
import { LoginRequest, RegisterRequest, User, AuthResponse } from "@/types/auth";
import toast from "react-hot-toast";
import { AxiosError } from "axios";

interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

export function useAuth() {
  const queryClient = useQueryClient();
  const { user, token, setUser, setToken, logout: storeLogout } = authStore();
  const lastActivityRef = useRef<number>(Date.now());
  const [initialized, setInitialized] = useState(false);

  // Debug token - REMOVE IN PRODUCTION
  useEffect(() => {
    console.log("Current token:", token);
    console.log("Current user:", user);
  }, [token, user]);

  const updateActivity = useCallback(() => {
    lastActivityRef.current = Date.now();
  }, []);

  const handleApiError = (error: unknown, defaultMessage: string) => {
    if (error instanceof AxiosError) {
      const apiError = error.response?.data as ApiError;
      return apiError?.message || defaultMessage;
    }
    return defaultMessage;
  };

  // Initialize auth state on mount - RUNS ONLY ONCE
  useEffect(() => {
    if (token && !user && !initialized) {
      console.log("Initializing auth with token...");
      // Force a refetch after a short delay
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      }, 100);
    }
    setInitialized(true);
  }, [token, user, initialized, queryClient]);

  // Fetch current user - FIXED: Use a simpler approach
  const fetchCurrentUser = useCallback(async (): Promise<User | null> => {
    // Don't fetch if we already have user data
    if (user) {
      console.log("User already exists, skipping fetch");
      return user;
    }
    
    // Don't fetch if no token
    if (!token) {
      console.log("No token available, skipping fetch");
      return null;
    }

    try {
      console.log("Fetching current user...");
      const response = await authAPI.getMe();
      
      if (response.success && response.data.user) {
        console.log("User fetched successfully:", response.data.user);
        return response.data.user;
      }
      
      console.log("No user data in response");
      return null;
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.response?.status === 401) {
          console.log("Unauthorized: clearing auth");
          storeLogout();
          return null;
        }
        
        if (error.response?.status === 404) {
          console.log("User not found");
          return null;
        }
      }
      
      console.error("Error fetching user:", error);
      return null;
    }
  }, [token, user, storeLogout]);

  // Use query with dependency on token only
  const { data: userData, isLoading: isLoadingUser } = useQuery({
    queryKey: ["currentUser", token], // Include token in query key
    queryFn: fetchCurrentUser,
    enabled: !!token, // Only run if we have a token
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    retry: 1,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  // Update user in store when data changes - but prevent loops
  useEffect(() => {
    if (userData && userData !== user) {
      console.log("Setting user from query data");
      setUser(userData);
    }
  }, [userData, user, setUser]);

  // Login mutation - OPTIMIZED
  const loginMutation = useMutation<AuthResponse, unknown, LoginRequest>({
    mutationFn: async (credentials) => {
      const response = await authAPI.login(credentials);
      
      // Validate response
      if (!response.success || !response.data?.token) {
        throw new Error(response.message || "Login failed");
      }
      
      return response;
    },
    onSuccess: (data) => {
      console.log("Login success, setting user and token");
      
      // Set token first
      if (data.data.token) {
        setToken(data.data.token);
      }
      
      // Set user from response
      if (data.data.user) {
        setUser(data.data.user);
      }
      
      // Invalidate queries
      queryClient.setQueryData(["currentUser"], data.data.user);
      toast.success(data.message || "Login successful!");
    },
    onError: (error) => {
      console.error("Login error:", error);
      toast.error(handleApiError(error, "Login failed"));
      
      // Clear any invalid state
      storeLogout();
    },
  });

  // Register mutation - OPTIMIZED
  const registerMutation = useMutation<AuthResponse, unknown, RegisterRequest>({
    mutationFn: async (data) => {
      const response = await authAPI.register(data);
      
      if (!response.success || !response.data?.token) {
        throw new Error(response.message || "Registration failed");
      }
      
      return response;
    },
    onSuccess: (data) => {
      console.log("Registration success, setting user and token");
      
      // Set token first
      if (data.data.token) {
        setToken(data.data.token);
      }
      
      // Set user from response
      if (data.data.user) {
        setUser(data.data.user);
      }
      
      // Invalidate queries
      queryClient.setQueryData(["currentUser"], data.data.user);
      toast.success(data.message || "Registration successful!");
    },
    onError: (error) => {
      console.error("Registration error:", error);
      toast.error(handleApiError(error, "Registration failed"));
    },
  });

  // Logout function - OPTIMIZED
  const handleLogout = useCallback(async () => {
    try {
      // Call logout API if we have a token
      if (token) {
        await authAPI.logout();
      }
    } catch (error) {
      console.warn("Logout API call failed:", error);
      // Continue with local logout even if API fails
    } finally {
      // Clear local state
      storeLogout();
      
      // Clear React Query cache
      queryClient.removeQueries({ queryKey: ["currentUser"] });
      queryClient.clear();
      
      toast.success("Logged out successfully");
    }
  }, [token, storeLogout, queryClient]);

  const isAuthenticated = !!user && !!token;

  return {
    // State
    user,
    token,
    isAuthenticated,

    // Loading states
    isLoading: isLoadingUser && !user, // Only show loading if we don't have user yet
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,

    // Actions
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    logout: handleLogout,
    updateActivity,

    // Refresh user data
    refreshUser: () => queryClient.invalidateQueries({ queryKey: ["currentUser"] }),

    // Mutation objects (for advanced usage)
    loginMutation,
    registerMutation,
  };
}