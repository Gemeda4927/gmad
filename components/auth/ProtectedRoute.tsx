// components/auth/ProtectedRoute.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authStore } from "@/store";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?:
    | "user"
    | "admin"
    | "superadmin"
    | "organizer";
}

export default function ProtectedRoute({
  children,
  requiredRole,
}: ProtectedRouteProps) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] =
    useState(false);
  const [isLoading, setIsLoading] =
    useState(true);

  useEffect(() => {
    const checkAuth = () => {
      const user = authStore.getState().user;
      const token = authStore.getState().token;

      // If no token or user, redirect to login
      if (!token || !user) {
        router.push("/login");
        return;
      }

      // Check role if required
      if (
        requiredRole &&
        user.role !== requiredRole
      ) {
        // Redirect based on role
        switch (user.role) {
          case "admin":
          case "superadmin":
            router.push("/admin");
            break;
          default:
            router.push("/dashboard");
        }
        return;
      }

      // All checks passed
      setIsAuthenticated(true);
      setIsLoading(false);
    };

    // Check auth immediately
    checkAuth();

    // Also subscribe to store changes
    const unsubscribe = authStore.subscribe(
      (state) => {
        checkAuth();
      }
    );

    return () => unsubscribe();
  }, [router, requiredRole]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
