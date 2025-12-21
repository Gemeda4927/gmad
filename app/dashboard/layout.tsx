"use client";

import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({
  children,
  openLoginModal,
}: DashboardLayoutProps) {
  const { isAuthenticated, isLoading } =
    useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      if (openLoginModal) {
        openLoginModal();
      }
    }
  }, [
    isAuthenticated,
    isLoading,
    openLoginModal,
  ]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // If not authenticated, render nothing (modal should open)
  if (!isAuthenticated) return null;

  return <>{children}</>;
}
