"use client";

import { useState } from "react";

import {
  Users,
  Calendar,
  TrendingUp,
  DollarSign,
  Eye,
  Download,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import AdminDashboardLayout from "@/components/layouts/AdminDashboardLayout";

const salesData = [
  { month: "Jan", sales: 4000, users: 2400 },
  { month: "Feb", sales: 3000, users: 1398 },
  { month: "Mar", sales: 2000, users: 9800 },
  { month: "Apr", sales: 2780, users: 3908 },
  { month: "May", sales: 1890, users: 4800 },
  { month: "Jun", sales: 2390, users: 3800 },
];

const recentActivities = [
  {
    id: 1,
    user: "John Doe",
    action: "Purchased ticket",
    event: "Tech Conference",
    time: "2 min ago",
  },
  {
    id: 2,
    user: "Jane Smith",
    action: "Registered",
    event: "Music Festival",
    time: "15 min ago",
  },
  {
    id: 3,
    user: "Bob Johnson",
    action: "Created event",
    event: "Workshop",
    time: "1 hour ago",
  },
  {
    id: 4,
    user: "Alice Brown",
    action: "Updated profile",
    event: "-",
    time: "2 hours ago",
  },
];

export default function AdminDashboardPage() {
  const [timeRange, setTimeRange] =
    useState("monthly");

  return (
    <ProtectedRoute
      allowedRoles={["admin", "superadmin"]}
    >
      <AdminDashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Admin Dashboard
              </h1>
              <p className="text-gray-600">
                System overview and statistics
              </p>
            </div>
            <div className="flex space-x-2">
              <select
                className="border rounded-lg px-3 py-2 text-sm"
                value={timeRange}
                onChange={(e) =>
                  setTimeRange(e.target.value)
                }
              >
                <option value="daily">
                  Daily
                </option>
                <option value="weekly">
                  Weekly
                </option>
                <option value="monthly">
                  Monthly
                </option>
                <option value="yearly">
                  Yearly
                </option>
              </select>
              <button className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                <Download className="w-4 h-4 mr-2" />
                Export
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">
                    Total Users
                  </p>
                  <p className="text-2xl font-bold">
                    2,845
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    ↑ 12.5% from last month
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">
                    Active Events
                  </p>
                  <p className="text-2xl font-bold">
                    156
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    ↑ 8.2% from last month
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">
                    Total Revenue
                  </p>
                  <p className="text-2xl font-bold">
                    $24,580
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    ↑ 18.3% from last month
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">
                    Conversion Rate
                  </p>
                  <p className="text-2xl font-bold">
                    3.24%
                  </p>
                  <p className="text-xs text-red-600 mt-1">
                    ↓ 1.2% from last month
                  </p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Sales Chart */}
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold">
                  Revenue Overview
                </h2>
                <div className="flex items-center space-x-2 text-sm">
                  <span className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                    Sales
                  </span>
                  <span className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    Users
                  </span>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="sales"
                      stroke="#3B82F6"
                      strokeWidth={2}
                    />
                    <Line
                      type="monotone"
                      dataKey="users"
                      stroke="#10B981"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold">
                  Recent Activities
                </h2>
                <button className="text-sm text-blue-600 hover:text-blue-800">
                  View All
                </button>
              </div>
              <div className="space-y-4">
                {recentActivities.map(
                  (activity) => (
                    <div
                      key={activity.id}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                    >
                      <div>
                        <p className="font-medium text-gray-900">
                          {activity.user}
                        </p>
                        <p className="text-sm text-gray-600">
                          {activity.action} •{" "}
                          {activity.event}
                        </p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-xs text-gray-500">
                          {activity.time}
                        </span>
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <Eye className="w-4 h-4 text-gray-500" />
                        </button>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl">
            <h2 className="text-lg font-semibold mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow text-center">
                <Users className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <span className="text-sm font-medium">
                  Add User
                </span>
              </button>
              <button className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow text-center">
                <Calendar className="w-6 h-6 mx-auto mb-2 text-green-600" />
                <span className="text-sm font-medium">
                  Create Event
                </span>
              </button>
              <button className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow text-center">
                <DollarSign className="w-6 h-6 mx-auto mb-2 text-purple-600" />
                <span className="text-sm font-medium">
                  View Reports
                </span>
              </button>
              <button className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow text-center">
                <TrendingUp className="w-6 h-6 mx-auto mb-2 text-orange-600" />
                <span className="text-sm font-medium">
                  Analytics
                </span>
              </button>
            </div>
          </div>
        </div>
      </AdminDashboardLayout>
    </ProtectedRoute>
  );
}
