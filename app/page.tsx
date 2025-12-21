// app/page.tsx
"use client";

import Header from "@/components/shared/Header";
import { useState, useEffect } from "react";

export default function DashboardPage() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18)
      setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* Welcome Section */}
      <main className="p-6 max-w-4xl mx-auto">
        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">
            {greeting}, Alex!
          </h2>
          <p className="text-slate-600 text-sm">
            Here's what's happening with your
            events today
          </p>
        </div>
      </main>
    </div>
  );
}
