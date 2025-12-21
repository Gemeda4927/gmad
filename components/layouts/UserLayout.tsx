"use client";

import { ReactNode } from "react";
import Header from "../shared/Header";

interface UserLayoutProps {
  children: ReactNode;
}

export default function UserLayout({
  children,
}: UserLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-100">
   

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
