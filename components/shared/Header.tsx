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
  Plus,
  Image,
  FolderKanban,
  LogOut,
  TrendingUp,
  Users,
  Target,
  BookOpen,
  Upload,
  Grid3x3,
  ChevronDown,
  Star,
  Heart,
  Globe,
  Sparkles,
  Palette,
} from "lucide-react";
import {
  useState,
  useEffect,
  useRef,
} from "react";
import {
  motion,
  AnimatePresence,
} from "framer-motion";
import LoginModal from "../model/LoginModal";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState(false);
  const [isScrolled, setIsScrolled] =
    useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] =
    useState(false);
  const [activeTab, setActiveTab] =
    useState("Home");
  const [userMenuOpen, setUserMenuOpen] =
    useState(false);
  const [searchOpen, setSearchOpen] =
    useState(false);
  const [searchQuery, setSearchQuery] =
    useState("");
  const userMenuRef =
    useRef<HTMLDivElement>(null);
  const { user, logout, isAuthenticated } =
    useAuth();
  const router = useRouter();

  const navLinks = [
    { label: "Home", href: "/", icon: Home },
    {
      label: "Events",
      href: "/events",
      icon: Calendar,
    },
    {
      label: "Projects",
      href: "/projects",
      icon: Target,
    },
    {
      label: "Gallery",
      href: "/gallery",
      icon: Image,
    },
    {
      label: "About",
      href: "/about",
      icon: Info,
    },
    {
      label: "Features",
      href: "#features",
      icon: Rocket,
    },
  ];

  // Enhanced authenticated user features
  const userFeatures = [
    {
      label: "Start Project",
      href: "/projects/create",
      icon: FolderKanban,
      color: "from-purple-500 to-pink-500",
      description: "Launch a new initiative",
    },
    {
      label: "Upload Gallery",
      href: "/gallery/upload",
      icon: Upload,
      color: "from-green-500 to-emerald-500",
      description: "Share impact photos",
    },
    {
      label: "Analytics",
      href: "/dashboard/analytics",
      icon: TrendingUp,
      color: "from-orange-500 to-red-500",
      description: "Track your impact",
    },
  ];

  const utilityLinks = [
    {
      label: "Help",
      href: "/help",
      icon: HelpCircle,
    },
    {
      label: "Settings",
      href: "/settings",
      icon: Settings,
    },
    {
      label: "Blog",
      href: "/blog",
      icon: BookOpen,
    },
  ];

  const handleScroll = () =>
    setIsScrolled(window.scrollY > 10);

  const handleNavClick = (
    label: string,
    href: string
  ) => {
    setActiveTab(label);
    setIsMobileMenuOpen(false);
    router.push(href);
  };

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    router.push("/");
  };

  const handleSearchSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(
        `/search?q=${encodeURIComponent(searchQuery)}`
      );
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (
      event: MouseEvent
    ) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(
          event.target as Node
        )
      ) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener(
      "mousedown",
      handleClickOutside
    );
    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  useEffect(() => {
    window.addEventListener(
      "scroll",
      handleScroll
    );
    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  const handleLoginSuccess = (
    email: string,
    name?: string
  ) => {
    setIsLoginModalOpen(false);
    setIsMobileMenuOpen(false);
    router.push("/dashboard");
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/98 backdrop-blur-xl border-b border-slate-200 shadow-xl"
            : "bg-white/95 backdrop-blur-lg border-b border-slate-100"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo with Animation */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 flex-1 lg:flex-none cursor-pointer"
              onClick={() =>
                handleNavClick("Home", "/")
              }
            >
              <motion.div
                whileHover={{
                  rotate: 360,
                  scale: 1.1,
                }}
                transition={{ duration: 0.6 }}
                className="relative w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 rounded-xl flex items-center justify-center text-white font-extrabold shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <Sparkles className="w-4 h-4 absolute -top-1 -right-1 text-yellow-300" />
                G
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-600/0 to-pink-500/0 group-hover:from-blue-500/20 group-hover:via-purple-600/20 group-hover:to-pink-500/20 rounded-xl transition-all duration-300" />
              </motion.div>
              <div>
                <span className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
                  COMPASSION
                  <span className="text-pink-500">
                    FIRST
                  </span>
                </span>
                <p className="text-xs text-slate-500 hidden lg:block">
                  Global Charity Platform
                </p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 mx-8 flex-1 justify-center">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(
                        link.label,
                        link.href
                      );
                    }}
                    whileHover={{ y: -2 }}
                    className={`relative px-5 py-3 rounded-xl text-slate-700 font-medium transition-all duration-300 group flex items-center gap-2 ${
                      activeTab === link.label
                        ? "text-blue-600 font-semibold"
                        : "hover:text-blue-600"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="relative z-10">
                      {link.label}
                    </span>
                    <span
                      className={`absolute inset-0 rounded-xl transition-all duration-300 -z-10 ${
                        activeTab === link.label
                          ? "bg-blue-50 border border-blue-100 shadow-sm"
                          : "bg-transparent group-hover:bg-slate-50"
                      }`}
                    />
                    {activeTab === link.label && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-t-full"
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30,
                        }}
                      />
                    )}
                  </motion.a>
                );
              })}
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-2 lg:gap-4">
              {/* Search Bar with Animation */}
              <AnimatePresence>
                {searchOpen && (
                  <motion.form
                    initial={{
                      width: 0,
                      opacity: 0,
                    }}
                    animate={{
                      width: 300,
                      opacity: 1,
                    }}
                    exit={{
                      width: 0,
                      opacity: 0,
                    }}
                    onSubmit={handleSearchSubmit}
                    className="hidden lg:flex items-center"
                  >
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) =>
                        setSearchQuery(
                          e.target.value
                        )
                      }
                      placeholder="Search events, projects, volunteers..."
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-l-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                      autoFocus
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-r-lg hover:shadow-lg transition-all duration-300"
                    >
                      <Search className="h-5 w-5" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Search Toggle Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() =>
                  setSearchOpen(!searchOpen)
                }
                className={`p-2.5 rounded-xl transition-all duration-300 group ${
                  searchOpen
                    ? "bg-blue-50 text-blue-600"
                    : "hover:bg-slate-100"
                }`}
              >
                <Search className="h-5 w-5 group-hover:text-blue-600" />
              </motion.button>

              {/* User Menu */}
              {isAuthenticated && user ? (
                <div
                  ref={userMenuRef}
                  className="relative"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      setUserMenuOpen(
                        !userMenuOpen
                      )
                    }
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-all duration-300 group"
                  >
                    <div className="relative">
                      <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center font-bold text-white shadow-lg">
                        {user.name
                          .charAt(0)
                          .toUpperCase()}
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full border-2 border-white flex items-center justify-center">
                        <Star className="w-2 h-2 text-white" />
                      </div>
                    </div>
                    <div className="hidden lg:flex flex-col items-start">
                      <span className="text-sm font-semibold text-slate-800 max-w-[120px] truncate">
                        {user.name}
                      </span>
                      <span className="text-xs text-slate-500">
                        {user.role || "Member"}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${userMenuOpen ? "rotate-180" : ""}`}
                    />
                  </motion.button>

                  {/* User Dropdown Menu */}
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 10,
                          scale: 0.95,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: 1,
                        }}
                        exit={{
                          opacity: 0,
                          y: 10,
                          scale: 0.95,
                        }}
                        transition={{
                          duration: 0.2,
                        }}
                        className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50"
                      >
                        {/* User Info */}
                        <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-slate-100">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-gradient-to-r from-green-400 to-teal-500 rounded-xl flex items-center justify-center font-bold text-white text-xl shadow-lg">
                              {user.name
                                .charAt(0)
                                .toUpperCase()}
                            </div>
                            <div className="flex-1">
                              <h3 className="font-bold text-slate-900 text-lg">
                                {user.name}
                              </h3>
                              <p className="text-slate-600 text-sm flex items-center gap-1">
                                <Globe className="w-3 h-3" />
                                {user.role ||
                                  "Charity Member"}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <span className="px-2 py-1 bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-600 text-xs font-semibold rounded-full">
                                  Top 5%
                                  Contributor
                                </span>
                                <span className="px-2 py-1 bg-gradient-to-r from-green-500/10 to-emerald-500/10 text-green-600 text-xs font-semibold rounded-full">
                                  Volunteer
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Logout */}
                        <div className="p-3 border-t border-slate-100 bg-slate-50/50">
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-3 py-2.5 text-red-600 hover:bg-red-50 w-full rounded-lg transition-colors duration-300 group"
                          >
                            <LogOut className="h-4 w-4" />
                            <span>Logout</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="hidden lg:flex items-center gap-3 ml-2 pl-3 border-l border-slate-200">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      setIsLoginModalOpen(true)
                    }
                    className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
                  >
                    Get Started
                  </motion.button>
                </div>
              )}

              {/* Mobile Menu Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="lg:hidden p-2.5 rounded-xl hover:bg-slate-100 transition-colors duration-300 ml-1"
                onClick={() =>
                  setIsMobileMenuOpen(
                    !isMobileMenuOpen
                  )
                }
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6 text-slate-700" />
                ) : (
                  <Menu className="h-6 w-6 text-slate-700" />
                )}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: "auto",
                opacity: 1,
              }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden border-t border-slate-200 bg-white/98"
            >
              <div className="p-4">
                {/* Mobile Search */}
                <form
                  onSubmit={handleSearchSubmit}
                  className="mb-4"
                >
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) =>
                        setSearchQuery(
                          e.target.value
                        )
                      }
                      placeholder="Search events, projects..."
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </form>

                {/* Mobile Navigation */}
                <nav className="flex flex-col space-y-1 mb-6">
                  {navLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        variants={fadeInUp}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(
                            link.label,
                            link.href
                          );
                        }}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors duration-300 ${
                          activeTab === link.label
                            ? "bg-blue-50 text-blue-600 border border-blue-100"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        {link.label}
                      </motion.a>
                    );
                  })}
                </nav>

                {/* Authenticated User Features (Mobile) */}
                {isAuthenticated && (
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3 px-4">
                      Quick Actions
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {userFeatures
                        .slice(0, 4)
                        .map((feature) => {
                          const Icon =
                            feature.icon;
                          return (
                            <motion.button
                              key={feature.label}
                              whileTap={{
                                scale: 0.95,
                              }}
                              onClick={() => {
                                router.push(
                                  feature.href
                                );
                                setIsMobileMenuOpen(
                                  false
                                );
                              }}
                              className={`p-3 bg-gradient-to-br ${feature.color} text-white rounded-xl text-center group transition-all duration-300`}
                            >
                              <Icon className="h-5 w-5 mx-auto mb-2" />
                              <div className="font-semibold text-sm">
                                {feature.label}
                              </div>
                            </motion.button>
                          );
                        })}
                    </div>
                  </div>
                )}

                {/* Auth Buttons Mobile */}
                {!isAuthenticated ? (
                  <div className="grid grid-cols-2 gap-3">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        setIsLoginModalOpen(true)
                      }
                      className="px-4 py-3 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-300 border border-blue-200"
                    >
                      Sign In
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        setIsLoginModalOpen(true)
                      }
                      className="px-4 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      Get Started
                    </motion.button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl">
                      <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center font-bold text-white">
                        {user?.name
                          ?.charAt(0)
                          .toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-slate-900">
                          {user?.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {user?.email}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-300 border border-red-200 flex items-center justify-center gap-2"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLogin={handleLoginSuccess}
      />
    </>
  );
}

// Add this component for the ChevronRight icon
const ChevronRight = ({
  className,
}: {
  className?: string;
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);
