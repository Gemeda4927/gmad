"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import {
  X,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  CheckCircle,
  XCircle,
  Sparkles,
  PartyPopper,
  AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({
  isOpen,
  onClose,
}: LoginModalProps) {
  const { login, isLoggingIn, loginError } =
    useAuth();
  const [showPassword, setShowPassword] =
    useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<
    Record<string, string>
  >({});

  if (!isOpen) return null;

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    setErrors({});
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name])
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email)
      newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";

    if (!formData.password)
      newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password =
        "Password must be at least 6 characters";

    if (!isLogin) {
      if (!formData.name)
        newErrors.name = "Name is required";
      if (!formData.confirmPassword)
        newErrors.confirmPassword =
          "Please confirm your password";
      else if (
        formData.password !==
        formData.confirmPassword
      )
        newErrors.confirmPassword =
          "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const showSuccessToast = (message: string) => {
    toast.custom(
      (t) => (
        <div
          className={`${
            t.visible
              ? "animate-enter"
              : "animate-leave"
          } max-w-md w-full bg-gradient-to-br from-emerald-50 to-green-100 backdrop-blur-xl shadow-2xl rounded-2xl pointer-events-auto flex ring-1 ring-emerald-200 ring-opacity-50 overflow-hidden`}
        >
          <div className="flex-1 w-0 p-6">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-0.5">
                <div className="relative">
                  <div className="absolute inset-0 bg-emerald-400 rounded-full blur-lg opacity-50 animate-pulse"></div>
                  <CheckCircle className="relative h-10 w-10 text-emerald-600" />
                </div>
              </div>
              <div className="ml-4 flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <Sparkles className="h-5 w-5 text-yellow-500 animate-spin-slow" />
                  <p className="text-lg font-bold text-emerald-800">
                    Success! ✨
                  </p>
                </div>
                <p className="text-sm text-emerald-700">
                  {message}
                </p>
              </div>
            </div>
          </div>
          <div className="flex border-l border-emerald-200">
            <button
              onClick={() => toast.dismiss(t.id)}
              className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm font-medium text-emerald-600 hover:text-emerald-500 hover:bg-emerald-50 focus:outline-none"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      ),
      {
        duration: 5000,
        position: "top-right",
      }
    );
  };

  const showErrorToast = (message: string) => {
    toast.custom(
      (t) => (
        <div
          className={`${
            t.visible
              ? "animate-enter"
              : "animate-leave"
          } max-w-md w-full bg-gradient-to-br from-rose-50 to-red-100 backdrop-blur-xl shadow-2xl rounded-2xl pointer-events-auto flex ring-1 ring-rose-200 ring-opacity-50 overflow-hidden`}
        >
          <div className="flex-1 w-0 p-6">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-0.5">
                <div className="relative">
                  <div className="absolute inset-0 bg-rose-400 rounded-full blur-lg opacity-50 animate-pulse"></div>
                  <XCircle className="relative h-10 w-10 text-rose-600" />
                </div>
              </div>
              <div className="ml-4 flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <AlertCircle className="h-5 w-5 text-amber-500 animate-bounce" />
                  <p className="text-lg font-bold text-rose-800">
                    Oops! 🚨
                  </p>
                </div>
                <p className="text-sm text-rose-700">
                  {message}
                </p>
              </div>
            </div>
          </div>
          <div className="flex border-l border-rose-200">
            <button
              onClick={() => toast.dismiss(t.id)}
              className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm font-medium text-rose-600 hover:text-rose-500 hover:bg-rose-50 focus:outline-none"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      ),
      {
        duration: 5000,
        position: "top-right",
      }
    );
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();
    if (!validateForm()) {
      showErrorToast("Please fix the errors in the form");
      return;
    }

    if (isLogin) {
      login(
        {
          email: formData.email,
          password: formData.password,
        },
        {
          onSuccess: () => {
            showSuccessToast(
              "🎉 Welcome back! Login successful! You're now ready to explore amazing features!"
            );
            
            // Add a confetti effect after successful login
            setTimeout(() => {
              toast.custom(
                (t) => (
                  <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white p-4 rounded-xl shadow-2xl animate-bounce-in">
                    <div className="flex items-center space-x-3">
                      <PartyPopper className="h-8 w-8 animate-bounce" />
                      <div>
                        <p className="font-bold text-lg">Welcome aboard! 🚀</p>
                        <p className="text-sm opacity-90">
                          Enjoy your experience!
                        </p>
                      </div>
                    </div>
                  </div>
                ),
                { duration: 3000 }
              );
            }, 500);

            onClose();
            resetForm();
          },
          onError: (error) => {
            const errorMessage = 
              typeof error === "string"
                ? error
                : (error as any)?.message ||
                  "Login failed. Please check your credentials and try again.";
            
            showErrorToast(errorMessage);
          },
        }
      );
    } else {
      showErrorToast("Please use the Sign Up button to register");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-gradient-to-b from-white/90 to-white/70 backdrop-blur-xl rounded-3xl shadow-2xl animate-scale-in overflow-hidden border border-white/40">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 rounded-full hover:bg-white/50 transition-all duration-200 z-10 group"
        >
          <X className="h-5 w-5 text-slate-700 group-hover:rotate-90 transition-transform" />
        </button>

        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 opacity-30"></div>
        
        <div className="relative flex border-b border-white/40">
          <button
            onClick={() => {
              setIsLogin(true);
              resetForm();
            }}
            className={`flex-1 py-5 text-center font-semibold transition-all duration-300 relative overflow-hidden group ${
              isLogin
                ? "text-blue-700"
                : "text-slate-600 hover:text-slate-800"
            }`}
          >
            <span className="relative z-10">Login</span>
            {isLogin && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-gradient-x"></div>
            )}
          </button>
          <button
            onClick={() => {
              setIsLogin(false);
              resetForm();
            }}
            className={`flex-1 py-5 text-center font-semibold transition-all duration-300 relative overflow-hidden group ${
              !isLogin
                ? "text-blue-700"
                : "text-slate-600 hover:text-slate-800"
            }`}
          >
            <span className="relative z-10">Sign Up</span>
            {!isLogin && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-gradient-x"></div>
            )}
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative p-7 space-y-6"
        >
          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your full name"
                  className={`w-full pl-12 pr-4 py-3.5 border-2 rounded-xl focus:ring-4 focus:ring-blue-300/50 focus:border-blue-500 transition-all duration-300 outline-none bg-white/60 backdrop-blur-sm group ${
                    errors.name
                      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-300/50"
                      : "border-white/60 focus:border-blue-500"
                  }`}
                />
              </div>
              {errors.name && (
                <p className="mt-2 text-sm text-rose-600 font-medium flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.name}
                </p>
              )}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-2">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your email address"
                className={`w-full pl-12 pr-4 py-3.5 border-2 rounded-xl focus:ring-4 focus:ring-blue-300/50 focus:border-blue-500 transition-all duration-300 outline-none bg-white/60 backdrop-blur-sm group ${
                  errors.email
                    ? "border-rose-400 focus:border-rose-500 focus:ring-rose-300/50"
                    : "border-white/60 focus:border-blue-500"
                }`}
              />
            </div>
            {errors.email && (
              <p className="mt-2 text-sm text-rose-600 font-medium flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Your password"
                className={`w-full pl-12 pr-12 py-3.5 border-2 rounded-xl focus:ring-4 focus:ring-blue-300/50 focus:border-blue-500 transition-all duration-300 outline-none bg-white/60 backdrop-blur-sm group ${
                  errors.password
                    ? "border-rose-400 focus:border-rose-500 focus:ring-rose-300/50"
                    : "border-white/60 focus:border-blue-500"
                }`}
              />
              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-blue-600 transition-colors p-1 rounded-full hover:bg-blue-50"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="mt-2 text-sm text-rose-600 font-medium flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.password}
              </p>
            )}
          </div>

          {loginError && (
            <div className="p-4 bg-rose-50 border-2 border-rose-200 rounded-xl animate-pulse">
              <p className="text-rose-700 font-medium flex items-center">
                <XCircle className="h-5 w-5 mr-2" />
                {typeof loginError === "string"
                  ? loginError
                  : (loginError as any)?.message ||
                    "Login failed"}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoggingIn}
            className="w-full py-4 px-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-pink-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative flex items-center justify-center">
              {isLoggingIn ? (
                <>
                  <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                  Logging in...
                </>
              ) : isLogin ? (
                "Login to Your Account"
              ) : (
                "Create Your Account"
              )}
            </span>
          </button>
        </form>
      </div>

      <style jsx global>{`
        @keyframes scale-in {
          0% {
            opacity: 0;
            transform: scale(0.95);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes gradient-x {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes bounce-in {
          0% {
            opacity: 0;
            transform: translateY(-100%) scale(0.3);
          }
          50% {
            opacity: 1;
            transform: translateY(0) scale(1.05);
          }
          70% {
            transform: translateY(0) scale(0.95);
          }
          100% {
            transform: translateY(0) scale(1);
          }
        }
        
        .animate-scale-in {
          animation: scale-in 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .animate-gradient-x {
          background-size: 200% 100%;
          animation: gradient-x 3s ease infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
        
        .animate-bounce-in {
          animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
      `}</style>
    </div>
  );
}