"use client";

import {
  ReactNode,
  useState,
  useEffect,
} from "react";
import { useAuth } from "@/hooks/useAuth";
import LoginModal from "@/components/model/LoginModal"; 
import { Loader2 } from "lucide-react";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: string[];
}

export default function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const { user, isAuthenticated, isLoading } =
    useAuth();
  const [showLogin, setShowLogin] =
    useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setShowLogin(true); 
    }

    if (
      !isLoading &&
      isAuthenticated &&
      allowedRoles &&
      user?.role
    ) {
      if (!allowedRoles.includes(user.role)) {
        
        switch (user.role) {
          case "admin":
          case "superadmin":
            window.location.href =
              "/dashboard/admin";
            break;
          default:
            window.location.href = "/dashboard";
        }
      }
    }
  }, [
    isAuthenticated,
    isLoading,
    user,
    allowedRoles,
  ]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!isAuthenticated && showLogin) {
    return (
      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
      />
    );
  }

  return <>{children}</>;
}
