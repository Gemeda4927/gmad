"use client";

import {
  Bell,
  Search,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import {
  useState,
  useEffect,
  useCallback,
} from "react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState(false);
  const [isScrolled, setIsScrolled] =
    useState(false);
  const [
    notificationCount,
    setNotificationCount,
  ] = useState(3);
  const [activeLink, setActiveLink] =
    useState("");

  const navLinks = [
    { label: "Events", href: "#events" },
    { label: "About", href: "#about" },
    {
      label: "Get Started",
      href: "#get-started",
    },
    { label: "Sign In", href: "#signin" },
  ];

  const dropdownItems = [
    { label: "Careers", href: "#careers" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
    { label: "Help Center", href: "#help" },
  ];

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 10);
  }, []);

  const handleLinkClick = (href: string) => {
    setActiveLink(href);
    setIsMobileMenuOpen(false);
  };

  const clearNotifications = () => {
    setNotificationCount(0);
  };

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
  }, [handleScroll]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-lg"
          : "bg-white/90 backdrop-blur-lg border-b border-slate-100/50"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 rounded-full flex items-center justify-center text-white font-extrabold shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer select-none"
              role="button"
              aria-label="GMAD Logo"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === "Enter" &&
                window.location.reload()
              }
              onClick={() =>
                window.location.reload()
              }
            >
              G
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
              GMAD
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() =>
                  handleLinkClick(link.href)
                }
                className={`relative px-5 py-2.5 rounded-lg text-slate-700 font-medium transition-all duration-300 hover:text-white group ${
                  activeLink === link.href
                    ? "bg-gradient-to-r from-blue-500/10 to-purple-500/10"
                    : ""
                }`}
              >
                <span className="relative z-10">
                  {link.label}
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              </a>
            ))}

            {/* More Dropdown */}
            <div className="relative group">
              <button
                className="flex items-center gap-1 px-5 py-2.5 rounded-lg text-slate-700 font-medium hover:text-white transition-all duration-300 group"
                aria-haspopup="true"
                aria-expanded="false"
              >
                More{" "}
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180 duration-300" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 origin-top-left scale-95 group-hover:scale-100 z-50">
                {dropdownItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block px-4 py-3 hover:bg-gradient-to-r from-blue-50 to-purple-50 text-sm text-slate-700 hover:text-blue-600 transition-colors first:rounded-t-xl last:rounded-b-xl"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </nav>

          {/* Right Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              className="p-2.5 rounded-full hover:bg-slate-100 active:bg-slate-200 transition-all duration-300 shadow-sm hover:shadow-md active:scale-95"
              aria-label="Search"
            >
              <Search className="h-5 w-5 text-slate-600" />
            </button>

            <button
              className="p-2.5 rounded-full hover:bg-slate-100 active:bg-slate-200 transition-all duration-300 shadow-sm hover:shadow-md active:scale-95 relative"
              aria-label={`Notifications (${notificationCount} unread)`}
              onClick={clearNotifications}
            >
              <Bell className="h-5 w-5 text-slate-600" />
              {notificationCount > 0 && (
                <>
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs text-white font-bold animate-ping opacity-75">
                    {notificationCount}
                  </span>
                </>
              )}
            </button>

            <button
              className="flex items-center gap-2 px-3 py-2.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group"
              aria-label="User profile"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center font-bold text-white shadow-md group-hover:animate-pulse">
                A
              </div>
              <span className="hidden sm:block text-sm font-bold">
                Alex
              </span>
              <ChevronDown className="w-4 h-4 hidden sm:block transition-transform group-hover:rotate-180 duration-300" />
            </button>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2.5 rounded-lg hover:bg-slate-100 transition-colors duration-300"
              onClick={() =>
                setIsMobileMenuOpen(
                  !isMobileMenuOpen
                )
              }
              aria-label={
                isMobileMenuOpen
                  ? "Close menu"
                  : "Open menu"
              }
              aria-expanded={isMobileMenuOpen}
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
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-slate-200 bg-white/95 backdrop-blur-lg py-4 px-4">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() =>
                  handleLinkClick(link.href)
                }
                className={`px-4 py-3 rounded-lg text-slate-700 font-medium transition-colors duration-300 hover:bg-slate-50 ${
                  activeLink === link.href
                    ? "bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 border-l-4 border-blue-500"
                    : ""
                }`}
              >
                {link.label}
              </a>
            ))}
            {dropdownItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() =>
                  setIsMobileMenuOpen(false)
                }
                className="px-4 py-3 rounded-lg text-slate-600 text-sm hover:bg-slate-50 transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Loading bar for page transitions */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 animate-pulse" />
    </header>
  );
}
