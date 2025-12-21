"use client";

import {
  Bell,
  Search,
  Menu,
  X,
  User,
  Home,
  Calendar,
  Info,
  Rocket,
  HelpCircle,
  Settings,
} from "lucide-react";
import { useState, useEffect } from "react";
import LoginModal from "../model/LoginModal";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("Alex");
  const [activeTab, setActiveTab] = useState("");

  const navLinks = [
    { label: "Home", href: "/", icon: Home },
    { label: "Events", href: "#events", icon: Calendar },
    { label: "About", href: "#about", icon: Info },
    { label: "Features", href: "#features", icon: Rocket },
  ];

  const utilityLinks = [
    { label: "Help", href: "#help", icon: HelpCircle },
    { label: "Settings", href: "#settings", icon: Settings },
  ];

  const handleScroll = () => {
    setIsScrolled(window.scrollY > 10);
  };

  const handleLogin = (email: string, name?: string) => {
    setIsLoggedIn(true);
    if (name) setUserName(name);
    setIsLoginModalOpen(false);
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("Guest");
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (label: string) => {
    setActiveTab(label);
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/98 backdrop-blur-xl border-b border-slate-200 shadow-lg"
            : "bg-white/95 backdrop-blur-lg border-b border-slate-100"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center gap-3 flex-1 lg:flex-none">
              <div
                className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 rounded-xl flex items-center justify-center text-white font-extrabold shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer hover:shadow-xl"
                onClick={() => {
                  window.location.href = "/";
                  setActiveTab("Home");
                }}
              >
                G
              </div>
              <div>
                <span className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
                  GMAD
                </span>
                <p className="text-xs text-slate-500 hidden lg:block">Global Events Platform</p>
              </div>
            </div>

            {/* Desktop Navigation - Center */}
            <nav className="hidden lg:flex items-center gap-1 mx-8 flex-1 justify-center">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => handleNavClick(link.label)}
                    className={`relative px-5 py-3 rounded-xl text-slate-700 font-medium transition-all duration-300 group flex items-center gap-2 ${
                      activeTab === link.label
                        ? "text-blue-600 font-semibold"
                        : "hover:text-blue-600"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="relative z-10">{link.label}</span>
                    <span
                      className={`absolute inset-0 rounded-xl transition-all duration-300 -z-10 ${
                        activeTab === link.label
                          ? "bg-blue-50 border border-blue-100"
                          : "bg-transparent group-hover:bg-slate-50"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Right Section - Utility & Auth */}
            <div className="flex items-center gap-1 sm:gap-2 lg:gap-4">
              {/* Utility Buttons */}
              <div className="hidden lg:flex items-center gap-2">
                {utilityLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={link.label}
                      className="p-2.5 rounded-lg hover:bg-slate-100 transition-all duration-300 text-slate-600 hover:text-blue-600"
                      title={link.label}
                    >
                      <Icon className="h-5 w-5" />
                    </button>
                  );
                })}
              </div>

              {/* Search */}
              <button className="p-2.5 rounded-xl hover:bg-slate-100 transition-all duration-300 group">
                <Search className="h-5 w-5 text-slate-600 group-hover:text-blue-600" />
              </button>

              {/* Notifications */}
              <button className="p-2.5 rounded-xl hover:bg-slate-100 transition-all duration-300 relative group">
                <Bell className="h-5 w-5 text-slate-600 group-hover:text-blue-600" />
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
              </button>

              {/* User/Auth Section */}
              <div className="hidden lg:flex items-center gap-3 ml-2 pl-3 border-l border-slate-200">
                {isLoggedIn ? (
                  <>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center font-bold text-white shadow-md">
                        {userName.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-800">Welcome back</span>
                        <span className="text-xs text-slate-600">{userName}</span>
                      </div>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-300 border border-red-200 hover:border-red-300"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsLoginModalOpen(true)}
                      className="px-5 py-2.5 text-slate-700 font-medium hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300"
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => setIsLoginModalOpen(true)}
                      className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                    >
                      Sign Up
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile User/Auth */}
              <div className="lg:hidden flex items-center gap-2">
                {isLoggedIn ? (
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center font-bold text-white">
                      {userName.charAt(0).toUpperCase()}
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsLoginModalOpen(true)}
                    className="p-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md"
                  >
                    <User className="h-5 w-5" />
                  </button>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2.5 rounded-xl hover:bg-slate-100 transition-colors duration-300 ml-1"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6 text-slate-700" />
                ) : (
                  <Menu className="h-6 w-6 text-slate-700" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen
              ? "max-h-[600px] opacity-100"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-slate-200 bg-white/98 py-4 px-4">
            {/* Navigation Links */}
            <nav className="flex flex-col space-y-1 mb-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => handleNavClick(link.label)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors duration-300 ${
                      activeTab === link.label
                        ? "bg-blue-50 text-blue-600 border border-blue-100"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Utility Links */}
            <div className="border-t border-slate-200 pt-4 mb-4">
              <div className="grid grid-cols-2 gap-2">
                {utilityLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={link.label}
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-slate-700 font-medium hover:bg-slate-50 transition-colors duration-300"
                    >
                      <Icon className="h-5 w-5" />
                      {link.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Auth Section */}
            <div className="border-t border-slate-200 pt-4">
              {isLoggedIn ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center font-bold text-white">
                      {userName.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-800">{userName}</span>
                      <span className="text-sm text-slate-600">Premium Member</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        // Navigate to profile
                        setIsMobileMenuOpen(false);
                      }}
                      className="px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors duration-300 border border-slate-200"
                    >
                      Profile
                    </button>
                    <button
                      onClick={handleLogout}
                      className="px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-300 border border-red-200"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-slate-600 px-4">Join our community today</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => {
                        setIsLoginModalOpen(true);
                        setIsMobileMenuOpen(false);
                      }}
                      className="px-4 py-3 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-300 border border-blue-200"
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => {
                        setIsLoginModalOpen(true);
                        setIsMobileMenuOpen(false);
                      }}
                      className="px-4 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      Sign Up Free
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLogin={handleLogin}
      />
    </>
  );
}