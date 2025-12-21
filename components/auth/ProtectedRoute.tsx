"use client";

import { ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Loader2 } from "lucide-react";
import LoginModal from "@/components/model/LoginModal";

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

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  // If user is not authenticated, show the login modal
  if (!isAuthenticated) {
    return (
      <LoginModal
        isOpen={true}
        onClose={() => {}}
      />
    );
  }

  // If roles are restricted, check user's role
  if (
    allowedRoles &&
    user?.role &&
    !allowedRoles.includes(user.role)
  ) {
    // Optionally, you can redirect based on role or show a message
    switch (user.role) {
      case "admin":
      case "superadmin":
        window.location.href = "/dashboard/admin";
        break;
      default:
        window.location.href = "/dashboard";
    }
    return null;
  }

  return <>{children}</>;
}
