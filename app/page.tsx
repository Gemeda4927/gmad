"use client";

import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import Header from "@/components/shared/Header";

export default function Home() {
  const { user, isAuthenticated, isLoading } =
    useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      // Redirect based on role
      switch (user.role) {
        case "admin":
        case "superadmin":
          router.push("/dashboard/admin");
          break;
        default:
          // router.push("/dashboard");
      }
    }
  }, [isAuthenticated, isLoading, user, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />

      <main className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            Welcome to{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              GMAD
            </span>
          </h1>
          <p className="text-xl text-slate-600 mb-10">
            Your platform for amazing events and
            experiences.{" "}
            {isAuthenticated
              ? `Hello, ${user?.name}! Explore your dashboard below.`
              : "Sign in to access exclusive features."}
          </p>

          {!isAuthenticated && (
            <div className="flex justify-center gap-6 mb-12">
              <button
                onClick={() =>
                  router.push("/login")
                }
                className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Login
              </button>
              <button
                onClick={() =>
                  router.push("/register")
                }
                className="px-6 py-3 bg-purple-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Sign Up
              </button>
            </div>
          )}

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-xl mb-4">
                1
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Browse Events
              </h3>
              <p className="text-slate-600">
                Discover exciting events happening
                near you or online.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-xl mb-4">
                2
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Get Started
              </h3>
              <p className="text-slate-600">
                Join our community and start
                exploring amazing opportunities.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-xl mb-4">
                3
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Connect
              </h3>
              <p className="text-slate-600">
                Meet like-minded people and build
                meaningful connections.
              </p>
            </div>
          </div>

          {isAuthenticated && (
            <div className="mt-16 text-center">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Your Dashboard Preview
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
                  <h3 className="text-xl font-bold mb-2">
                    Upcoming Events
                  </h3>
                  <p>
                    Check out events you've saved
                    or are attending soon.
                  </p>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
                  <h3 className="text-xl font-bold mb-2">
                    Profile Stats
                  </h3>
                  <p>
                    View your participation,
                    achievements, and badges
                    earned.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
