"use client";

import AdminLayout from "@/components/admin/AdminLayout";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function AdminPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminLayout>
        <div className="p-6">
          <h1 className="text-2xl font-bold">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Welcome to the admin panel!
          </p>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
