"use client";

import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { Heart, Users, Globe, Target, ArrowRight, Sparkles, Star, TrendingUp, Gift, Calendar } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const stats = [
    { value: "1.2M+", label: "Lives Impacted", icon: <Users />, color: "from-blue-500 to-cyan-500" },
    { value: "$1.4M", label: "Funds Raised", icon: <TrendingUp />, color: "from-green-500 to-emerald-500" },
    { value: "2,800+", label: "Volunteers", icon: <Heart />, color: "from-purple-500 to-pink-500" },
    { value: "47", label: "Projects", icon: <Target />, color: "from-orange-500 to-red-500" },
  ];

  const initiatives = [
    {
      title: "Education for All",
      description: "Building schools in remote areas",
      icon: "🎓",
      progress: 85
    },
    {
      title: "Clean Water",
      description: "Water wells in rural communities",
      icon: "💧",
      progress: 72
    },
    {
      title: "Healthcare",
      description: "Medical camps & supplies",
      icon: "🏥",
      progress: 90
    },
    {
      title: "Food Security",
      description: "Community kitchens & farms",
      icon: "🌾",
      progress: 68
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10" />
        <div className="container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-blue-50 rounded-full"
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-600">Join Our Mission</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="text-5xl md:text-7xl font-bold text-slate-900 mb-6"
            >
              Creating Hope,
              <span className="block mt-2">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Changing Lives
                </span>
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto"
            >
              We bridge the gap between compassion and action. Every donation, every volunteer hour, every share makes a difference.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group">
                <Heart className="w-5 h-5" />
                Donate Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 border-2 border-slate-300 text-slate-700 font-semibold rounded-xl hover:border-blue-500 hover:text-blue-600 transition-all duration-300">
                Become Volunteer
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center text-white mx-auto mb-4`}>
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</div>
                <div className="text-slate-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Our <span className="text-blue-600">Initiatives</span>
            </h2>
            <p className="text-lg text-slate-600">
              Focused efforts creating sustainable impact across communities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {initiatives.map((initiative, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="text-4xl mb-4">{initiative.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{initiative.title}</h3>
                <p className="text-slate-600 mb-6">{initiative.description}</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-semibold">{initiative.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${initiative.progress}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Authenticated User Content */}
      {isAuthenticated && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/20 rounded-full">
                <Star className="w-4 h-4 text-yellow-300" />
                <span className="text-sm font-medium">Welcome back, {user?.name}!</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Continue Making <span className="text-yellow-300">Impact</span>
              </h2>

              <p className="text-lg mb-10 text-blue-100 max-w-2xl mx-auto">
                Your contributions have helped 1,250+ people. Keep the momentum going!
              </p>

              <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <Gift className="w-8 h-8 mb-4 text-yellow-300 mx-auto" />
                  <h3 className="font-bold mb-2">Your Donations</h3>
                  <p className="text-sm text-blue-200">$2,450 raised so far</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <Calendar className="w-8 h-8 mb-4 text-yellow-300 mx-auto" />
                  <h3 className="font-bold mb-2">Upcoming Events</h3>
                  <p className="text-sm text-blue-200">3 events you're attending</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <Users className="w-8 h-8 mb-4 text-yellow-300 mx-auto" />
                  <h3 className="font-bold mb-2">Volunteer Hours</h3>
                  <p className="text-sm text-blue-200">48 hours contributed</p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
              />
              <div className="relative">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                  Ready to Make a
                  <span className="block text-blue-600">Real Difference?</span>
                </h2>
                <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
                  Join thousands of compassionate individuals creating lasting change.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300">
                    Start Donating
                  </button>
                  <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all duration-300">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center font-bold">
                C
              </div>
              <span className="text-xl font-bold">CompassionFirst</span>
            </div>
            <p className="text-slate-400 mb-8">
              Creating sustainable impact through community-driven initiatives.
            </p>
            <div className="text-sm text-slate-500">
              © {new Date().getFullYear()} CompassionFirst. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}