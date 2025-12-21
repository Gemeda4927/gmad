"use client";

import { useEffect, useCallback, useRef } from "react";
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

  // Debug token
  useEffect(() => {
    console.log("Current token:", token);
  }, [token]);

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

  // Fetch current user (modal-friendly)
  const { data: userData, isLoading: isLoadingUser } = useQuery<User | null>({
    queryKey: ["currentUser"],
    queryFn: async (): Promise<User | null> => {
      try {
        const response = await authAPI.getMe();
        if (response.success) return response.data.user;
        return null;
      } catch (error) {
        if (error instanceof AxiosError && error.response?.status === 401) {
          console.log("Unauthorized: clearing token and user");
          storeLogout();
          return null;
        }
        throw error;
      }
    },
    enabled: !!token && !user,
  });

  useEffect(() => {
    if (userData) setUser(userData);
  }, [userData, setUser]);

  // Login mutation
  const loginMutation = useMutation<AuthResponse, unknown, LoginRequest>({
    mutationFn: (credentials) => authAPI.login(credentials),
    onSuccess: (data) => {
      setUser(data.data.user);
      setToken(data.data.token);
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      toast.success("Login successful!");
    },
    onError: (error) => {
      toast.error(handleApiError(error, "Login failed"));
    },
  });

  // Register mutation
  const registerMutation = useMutation<AuthResponse, unknown, RegisterRequest>({
    mutationFn: (data) => authAPI.register(data),
    onSuccess: (data) => {
      setUser(data.data.user);
      setToken(data.data.token);
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      toast.success("Registration successful!");
    },
    onError: (error) => {
      toast.error(handleApiError(error, "Registration failed"));
    },
  });

  // Logout function
  const handleLogout = useCallback(() => {
    authAPI.logout();
    storeLogout();
    queryClient.clear();
    toast.success("Logged out");
  }, [storeLogout, queryClient]);

  const isAuthenticated = !!user && !!token;

  return {
    // State
    user,
    token,
    isAuthenticated,

    // Loading states
    isLoading: isLoadingUser,
    isLoggingIn: loginMutation.isLoading,
    isRegistering: registerMutation.isLoading,

    // Actions
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    logout: handleLogout,
    updateActivity,

    // Mutation objects (advanced usage)
    loginMutation,
    registerMutation,
  };
}
