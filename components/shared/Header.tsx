"use client";

import { Bell, Search, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-200 px-4 py-3 shadow-md">
      <div className="flex items-center justify-between w-full">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 rounded-full flex items-center justify-center text-white font-extrabold shadow-lg hover:scale-110 transition-transform duration-300">
            G
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-wide">
            GMAD
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6 font-medium">
          <a href="#" className="nav-link">Events</a>
          <a href="#" className="nav-link">About</a>
          <a href="#" className="nav-link">Get Started</a>
          <a href="#" className="nav-link">Sign In</a>
          <div className="relative group">
            <button className="flex items-center gap-1 nav-link">
              More <ChevronDown className="w-3 h-3" />
            </button>
            <div className="absolute top-full left-0 mt-2 w-40 bg-white border border-slate-200 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300">
              <a href="#" className="block px-4 py-2 hover:bg-slate-100 text-sm text-slate-700">Careers</a>
              <a href="#" className="block px-4 py-2 hover:bg-slate-100 text-sm text-slate-700">Blog</a>
              <a href="#" className="block px-4 py-2 hover:bg-slate-100 text-sm text-slate-700">Contact</a>
            </div>
          </div>
        </nav>

        {/* Right Buttons */}
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full hover:bg-slate-100 transition-transform hover:scale-110 duration-300 shadow-md">
            <Search className="h-5 w-5 text-slate-600" />
          </button>

          <button className="p-2 rounded-full hover:bg-slate-100 transition-transform hover:scale-110 duration-300 shadow-md relative">
            <Bell className="h-5 w-5 text-slate-600" />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border border-white animate-ping" />
          </button>

          <button className="flex items-center gap-1 p-2 rounded-full hover:bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md transition-transform hover:scale-105 duration-300">
            <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center font-bold text-white shadow-lg animate-bounce">
              A
            </div>
            <span className="hidden sm:block text-sm font-bold">Alex</span>
          </button>
        </div>
      </div>

      {/* Navigation Link Styles */}
      <style jsx>{`
        .nav-link {
          position: relative;
          color: #475569;
          padding: 4px 10px;
          border-radius: 6px;
          transition: all 0.3s ease;
        }
        .nav-link:hover {
          color: white;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          box-shadow: 0 4px 10px rgba(59, 130, 246, 0.4);
        }
      `}</style>
    </header>
  );
}
