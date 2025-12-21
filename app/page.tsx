"use client";

import UserLayout from "@/components/layouts/UserLayout";
import { Calendar, CheckCircle, Activity } from "lucide-react";

export default function UserPage() {
  return (
    <UserLayout>
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-slate-900">
            User Dashboard
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">Hello, User</span>
            <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center font-semibold">
              U
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-700 text-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold">
            Welcome back 👋
          </h2>
          <p className="mt-2 text-slate-200 max-w-xl">
            Explore events, track your activity, and manage your profile
            all in one place.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* My Events */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition-all">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-100 text-blue-600">
                <Calendar size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-700">
                  My Events
                </h3>
                <p className="text-3xl font-bold text-slate-900">
                  8
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              Events you have joined
            </p>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition-all">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-purple-100 text-purple-600">
                <Activity size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-700">
                  Upcoming Events
                </h3>
                <p className="text-3xl font-bold text-slate-900">
                  3
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              Happening soon
            </p>
          </div>

          {/* Account Status */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition-all">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-green-100 text-green-600">
                <CheckCircle size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-700">
                  Account Status
                </h3>
                <p className="text-lg font-semibold text-green-600">
                  Active
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              No issues detected
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} GMAD Platform. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-slate-500">
            <span className="hover:text-slate-900 cursor-pointer">
              Privacy
            </span>
            <span className="hover:text-slate-900 cursor-pointer">
              Terms
            </span>
            <span className="hover:text-slate-900 cursor-pointer">
              Support
            </span>
          </div>
        </div>
      </footer>
    </UserLayout>
  );
}
