"use client";

import { useState } from "react";

import {
  Calendar,
  Ticket,
  Star,
  MapPin,
  Clock,
  Users,
  TrendingUp,
} from "lucide-react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import UserDashboardLayout from "@/components/layouts/UserDashboardLayout";

export default function UserDashboardPage() {
  const [activeTab, setActiveTab] =
    useState("overview");

  const upcomingEvents = [
    {
      id: 1,
      title: "Tech Conference 2024",
      date: "Dec 25, 2024",
      time: "9:00 AM",
      location: "San Francisco",
      status: "confirmed",
    },
    {
      id: 2,
      title: "Music Festival",
      date: "Jan 15, 2025",
      time: "6:00 PM",
      location: "New York",
      status: "confirmed",
    },
    {
      id: 3,
      title: "Workshop: AI & ML",
      date: "Jan 20, 2025",
      time: "10:00 AM",
      location: "Online",
      status: "pending",
    },
  ];

  const recommendedEvents = [
    {
      id: 1,
      title: "Startup Pitch Night",
      category: "Business",
      price: "$25",
      attendees: 120,
    },
    {
      id: 2,
      title: "Jazz Night Live",
      category: "Music",
      price: "$40",
      attendees: 85,
    },
    {
      id: 3,
      title: "Yoga & Meditation",
      category: "Health",
      price: "Free",
      attendees: 45,
    },
  ];

  return (
    <ProtectedRoute allowedRoles={["user"]}>
      <UserDashboardLayout>
        <div className="space-y-6">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold mb-2">
                  Welcome back!
                </h1>
                <p className="opacity-90">
                  Check out upcoming events and
                  activities
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-90">
                  Reward Points
                </p>
                <p className="text-3xl font-bold">
                  1,250
                </p>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl shadow">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <Ticket className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">
                    Active Tickets
                  </p>
                  <p className="text-xl font-bold">
                    8
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                  <Calendar className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">
                    Upcoming Events
                  </p>
                  <p className="text-xl font-bold">
                    3
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                  <Star className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">
                    Events Attended
                  </p>
                  <p className="text-xl font-bold">
                    12
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Upcoming Events */}
            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">
                  Upcoming Events
                </h2>
                <button className="text-sm text-blue-600 hover:text-blue-800">
                  View All
                </button>
              </div>
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div
                    key={event.id}
                    className="border rounded-lg p-4 hover:bg-gray-50"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {event.title}
                        </h3>
                        <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-600">
                          <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {event.date}
                          </span>
                          <span className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {event.time}
                          </span>
                          <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {event.location}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${event.status === "confirmed" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}
                      >
                        {event.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Events */}
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-lg font-semibold mb-4">
                Recommended For You
              </h2>
              <div className="space-y-4">
                {recommendedEvents.map(
                  (event) => (
                    <div
                      key={event.id}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                    >
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {event.title}
                        </h3>
                        <div className="flex items-center mt-1 space-x-3 text-sm text-gray-600">
                          <span className="bg-gray-100 px-2 py-1 rounded">
                            {event.category}
                          </span>
                          <span className="flex items-center">
                            <Users className="w-3 h-3 mr-1" />
                            {event.attendees}
                          </span>
                          <span className="text-green-600 font-medium">
                            {event.price}
                          </span>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm rounded-lg hover:opacity-90">
                        Book Now
                      </button>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Activity Stats */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-4">
              Your Activity
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  12
                </div>
                <div className="text-sm text-gray-600">
                  Events Attended
                </div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  8
                </div>
                <div className="text-sm text-gray-600">
                  Tickets Booked
                </div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  4
                </div>
                <div className="text-sm text-gray-600">
                  Friends Invited
                </div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-orange-600">
                  1250
                </div>
                <div className="text-sm text-gray-600">
                  Reward Points
                </div>
              </div>
            </div>
          </div>
        </div>
      </UserDashboardLayout>
    </ProtectedRoute>
  );
}
