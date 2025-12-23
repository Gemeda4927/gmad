"use client"

import { useEffect, useState, useRef } from "react"
import { useAuth } from "@/hooks/useAuth"
import { useRouter } from "next/navigation"
import Header from "@/components/shared/Header"
import Image from "next/image"
import { motion, useInView, useAnimation, AnimatePresence } from "framer-motion"
import {
  Heart, Users, Target, DollarSign, Globe, Shield, Award,
  Calendar, TrendingUp, Gift, Mail, Phone, MapPin, Clock,
  CheckCircle, Sparkles, Star, Zap, Target as TargetIcon,
  ArrowRight, ChevronRight, Share2, BadgeCheck, Trophy
} from "lucide-react"

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 }
  }
}

const scaleIn = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.6 } }
}

const pulseAnimation = {
  scale: [1, 1.05, 1],
  transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
}

export default function Home() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState({
    totalDonations: 0,
    projectsCompleted: 0,
    volunteers: 0,
    livesImpacted: 0,
  })
  const [upcomingEvents, setUpcomingEvents] = useState([])
  const [pastEvents, setPastEvents] = useState([])
  const [isVisible, setIsVisible] = useState(false)

  // Refs for scroll animations
  const heroRef = useRef(null)
  const statsRef = useRef(null)
  const featuresRef = useRef(null)
  const impactRef = useRef(null)
  const eventsRef = useRef(null)

  // External image URLs for authenticated users
  const premiumImages = {
    hero: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    community: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    impact: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    volunteer: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  }

  // Configure Next.js for external images in next.config.js
  // Add this to your next.config.js:
  // images: {
  //   remotePatterns: [
  //     {
  //       protocol: 'https',
  //       hostname: 'images.unsplash.com',
  //     },
  //     {
  //       protocol: 'https',
  //       hostname: 'media.istockphoto.com',
  //     },
  //   ],
  // }

  // Check if elements are in view
  const heroInView = useInView(heroRef, { once: true })
  const statsInView = useInView(statsRef, { once: true })
  const featuresInView = useInView(featuresRef, { once: true })
  const controls = useAnimation()

  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      switch (user.role) {
        case "admin":
        case "superadmin":
          router.push("/dashboard/admin")
          break
        default:
          // User dashboard redirect
          // router.push("/dashboard")
      }
    }

    // Animate stats counter
    if (statsInView) {
      controls.start({
        totalDonations: 1250000,
        projectsCompleted: 47,
        volunteers: 2850,
        livesImpacted: 12500,
      })
    }

    // Simulate fetching data
    setUpcomingEvents([
      {
        id: 1,
        title: "Charity Marathon 2025",
        date: "2025-01-15",
        time: "6:00 AM",
        location: "Central Park, New York",
        description: "Join us for a 5K marathon to raise funds for education projects.",
        image: "/marathon-event.png",
        attendees: 342,
        externalImage: "https://images.unsplash.com/photo-1552674605-db6ffd8facb5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
      },
      {
        id: 2,
        title: "Water Wells Installation",
        date: "2025-02-20",
        time: "8:00 AM",
        location: "Rural Kenya",
        description: "Volunteer to help install water wells in underserved communities.",
        image: "/water-wells-installation.jpg",
        attendees: 128,
        externalImage: "https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
      },
      {
        id: 3,
        title: "Fundraising Gala Dinner",
        date: "2025-03-10",
        time: "7:00 PM",
        location: "Grand Hotel Ballroom",
        description: "An elegant evening to celebrate our achievements and support future projects.",
        image: "/gala-dinner-fundraising.jpg",
        attendees: 256,
        externalImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80"
      },
    ])

    setPastEvents([
      {
        id: 1,
        title: "School Supply Drive",
        date: "2024-12-20",
        location: "Multiple Cities",
        description: "Successfully distributed 5000+ school supplies to underprivileged children.",
        impact: "5,000+ children supported",
      },
      {
        id: 2,
        title: "Healthcare Camp",
        date: "2024-11-15",
        location: "Bangladesh",
        description: "Free medical checkups and medicines provided to 2000+ villagers.",
        impact: "2,000+ lives touched",
      },
      {
        id: 3,
        title: "Monsoon Relief Drive",
        date: "2024-10-25",
        location: "India",
        description: "Emergency supplies and shelter provided during monsoon season.",
        impact: "1,500+ families helped",
      },
    ])

    // Trigger animations
    setTimeout(() => setIsVisible(true), 300)
  }, [isAuthenticated, isLoading, user, router, statsInView, controls])

  const features = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Transparent Giving",
      description: "100% of donations go directly to causes. We maintain complete transparency.",
      color: "from-red-500 to-pink-500",
      delay: 0
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Verified Impact",
      description: "Every project is verified with regular updates and impact reports.",
      color: "from-blue-500 to-cyan-500",
      delay: 0.1
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Reach",
      description: "Working across 20+ countries to make a difference where it's needed most.",
      color: "from-green-500 to-emerald-500",
      delay: 0.2
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Driven",
      description: "Join thousands of volunteers making real change in communities.",
      color: "from-purple-500 to-violet-500",
      delay: 0.3
    },
  ]

  const impactAreas = [
    {
      title: "Education for All",
      description: "Building schools and providing learning materials",
      progress: 85,
      color: "bg-blue-500",
      icon: <Sparkles />
    },
    {
      title: "Clean Water Access",
      description: "Installing wells and water purification systems",
      progress: 72,
      color: "bg-cyan-500",
      icon: <TargetIcon />
    },
    {
      title: "Healthcare Support",
      description: "Medical camps and essential medicine distribution",
      progress: 90,
      color: "bg-green-500",
      icon: <Heart />
    },
    {
      title: "Food Security",
      description: "Community kitchens and sustainable farming",
      progress: 68,
      color: "bg-amber-500",
      icon: <Star />
    },
  ]

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-slate-600 font-medium"
          >
            Loading compassion...
          </motion.p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-x-hidden">
      <Header />

      {/* Animated Hero Section */}
      <motion.section
        ref={heroRef}
        initial="hidden"
        animate={heroInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white min-h-[90vh] flex items-center"
      >
        {/* Animated Background Elements */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-yellow-300/20 to-pink-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-r from-blue-300/20 to-purple-300/20 rounded-full blur-3xl"
        />

        <div className="container relative mx-auto px-4 py-24 text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="mb-8"
          >
            <Sparkles className="w-16 h-16 mx-auto text-yellow-300" />
          </motion.div>

          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
          >
            <span className="block">Together, We</span>
            <motion.span
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="bg-gradient-to-r from-yellow-300 via-pink-300 to-yellow-300 bg-clip-text text-transparent bg-[length:200%_auto]"
            >
              Create Change
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-90"
          >
            Join our mission to transform lives and build sustainable communities through compassion and action.
          </motion.p>

          {/* Animated CTA Buttons */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-6 mb-16"
          >
            {!isAuthenticated ? (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push("/login")}
                  className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 text-lg flex items-center justify-center gap-3 group"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Heart className="w-5 h-5" />
                  </motion.div>
                  Join Our Mission
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push("/register")}
                  className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-blue-600 transition-all duration-300 text-lg"
                >
                  Become a Volunteer
                </motion.button>
              </>
            ) : (
              <div className="space-y-6">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-2xl mx-auto border border-white/20"
                >
                  <motion.div
                    animate={pulseAnimation}
                    className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full"
                  >
                    <BadgeCheck className="w-5 h-5 text-yellow-300" />
                    <span className="text-sm font-semibold">Welcome back, {user?.name}!</span>
                  </motion.div>
                  <h2 className="text-3xl font-bold mb-4">Your Impact Awaits 💙</h2>
                  <p className="mb-6 text-lg">Continue your journey of making a difference with exclusive content.</p>
                  <div className="flex flex-wrap justify-center gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => router.push("/dashboard")}
                      className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-full hover:shadow-xl transition-all"
                    >
                      Go to Dashboard
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => router.push("/donate")}
                      className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold rounded-full hover:shadow-xl transition-all"
                    >
                      Make a Donation
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => router.push("/projects")}
                      className="px-6 py-3 bg-gradient-to-r from-green-400 to-emerald-500 text-white font-semibold rounded-full hover:shadow-xl transition-all"
                    >
                      Explore Projects
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            )}
          </motion.div>

          {/* Animated Stats Counter */}
          <motion.div
            ref={statsRef}
            initial="hidden"
            animate={statsInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto"
          >
            {[
              { label: "Lives Impacted", value: stats.livesImpacted, icon: <Users />, color: "from-blue-400 to-cyan-400" },
              { label: "Total Donations", value: stats.totalDonations, icon: <DollarSign />, color: "from-green-400 to-emerald-400" },
              { label: "Projects Completed", value: stats.projectsCompleted, icon: <Target />, color: "from-purple-400 to-pink-400" },
              { label: "Volunteers", value: stats.volunteers, icon: <Heart />, color: "from-red-400 to-orange-400" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:scale-105 transition-transform border border-white/20"
              >
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className={`bg-gradient-to-r ${stat.color} rounded-xl p-3`}>
                    <div className="text-white">{stat.icon}</div>
                  </div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    className="text-4xl font-bold"
                  >
                    {stat.value.toLocaleString()}
                    {index === 1 && "$"}
                  </motion.div>
                </div>
                <div className="text-blue-100 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Enhanced Features with Parallax Effect */}
      <motion.section
        ref={featuresRef}
        initial="hidden"
        animate={featuresInView ? "visible" : "hidden"}
        variants={staggerContainer}
        className="py-20 bg-white relative"
      >
        {/* Floating elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-20 left-10 w-24 h-24 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full blur-xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-r from-pink-100 to-red-100 rounded-full blur-xl"
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-6"
            >
              <Shield className="w-10 h-10" />
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
              Why Choose <span className="text-blue-600">CompassionFirst</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We combine innovation with compassion to create sustainable solutions for global challenges.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                custom={index}
                initial="hidden"
                animate="visible"
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="group relative bg-gradient-to-br from-slate-50 to-white p-8 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 border border-slate-100"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`w-20 h-20 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center text-white mb-6 mx-auto shadow-lg`}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 text-center">{feature.title}</h3>
                <p className="text-slate-600 text-center">{feature.description}</p>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mt-6 rounded-full"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Impact Areas with Progress Animations */}
      <motion.section
        ref={impactRef}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-20 bg-gradient-to-br from-blue-50 to-purple-50 relative overflow-hidden"
      >
        <div className="container mx-auto px-4">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
              Our <span className="text-blue-600">Impact Areas</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Focusing on sustainable development goals to create lasting change.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {impactAreas.map((area, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 group"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`${area.color} rounded-xl p-3 text-white`}>
                    {area.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <h3 className="text-2xl font-bold text-slate-900">{area.title}</h3>
                      <motion.span
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="font-bold text-slate-700 text-xl"
                      >
                        {area.progress}%
                      </motion.span>
                    </div>
                    <p className="text-slate-600 mt-2">{area.description}</p>
                  </div>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${area.progress}%` }}
                    transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
                    className={`${area.color} h-4 rounded-full relative`}
                  >
                    <motion.div
                      animate={{ x: ["0%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Premium Content for Authenticated Users */}
      <AnimatePresence>
        {isAuthenticated && (
          <motion.section
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-blue-900 text-white"
          >
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="flex items-center justify-center gap-4 mb-12"
              >
                <Trophy className="w-12 h-12 text-yellow-300" />
                <h2 className="text-4xl md:text-5xl font-bold text-center">
                  Premium <span className="text-yellow-300">Member</span> Content
                </h2>
              </motion.div>

              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-6"
                >
                  <div className="inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full">
                    <BadgeCheck className="w-5 h-5 text-yellow-300" />
                    <span className="font-semibold">Exclusive Access</span>
                  </div>
                  <h3 className="text-3xl font-bold">Behind the Scenes: Real Impact</h3>
                  <p className="text-lg text-blue-100">
                    As a valued member, you get exclusive access to our global projects, real-time updates,
                    and direct insights from the communities we serve.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "Live Project Updates", value: "24/7" },
                      { label: "Direct Impact Reports", value: "Weekly" },
                      { label: "Community Q&A", value: "Monthly" },
                      { label: "Exclusive Events", value: "Quarterly" },
                    ].map((item, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ scale: 1.05 }}
                        className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20"
                      >
                        <div className="text-2xl font-bold text-yellow-300">{item.value}</div>
                        <div className="text-sm opacity-90">{item.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="relative"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-yellow-300/20 via-pink-300/20 to-blue-300/20 rounded-3xl blur-xl"
                  />
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                    <Image
                      src={premiumImages.community}
                      alt="Premium Community Content"
                      width={600}
                      height={400}
                      className="w-full h-96 object-cover"
                      unoptimized
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
                      <div>
                        <h4 className="text-2xl font-bold mb-2">Community in Action</h4>
                        <p className="text-blue-100">Real stories from Kenya water project</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Quick Actions for Authenticated Users */}
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-16 grid md:grid-cols-3 gap-6"
              >
                {[
                  {
                    title: "Your Impact Portfolio",
                    description: "Track all your contributions in one place",
                    icon: <TrendingUp />,
                    action: () => router.push("/dashboard/portfolio"),
                    color: "from-green-500 to-emerald-500"
                  },
                  {
                    title: "Exclusive Events",
                    description: "VIP access to premium charity events",
                    icon: <Calendar />,
                    action: () => router.push("/events/premium"),
                    color: "from-purple-500 to-pink-500"
                  },
                  {
                    title: "Share Your Impact",
                    description: "Spread awareness and invite friends",
                    icon: <Share2 />,
                    action: () => router.push("/invite"),
                    color: "from-blue-500 to-cyan-500"
                  },
                ].map((action, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={action.action}
                    className={`bg-gradient-to-r ${action.color} rounded-2xl p-6 text-left group shadow-lg hover:shadow-xl transition-all`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <div className="text-white">{action.icon}</div>
                      </div>
                      <ChevronRight className="w-6 h-6 text-white/50 group-hover:text-white group-hover:translate-x-2 transition-all" />
                    </div>
                    <h4 className="text-xl font-bold mb-2">{action.title}</h4>
                    <p className="text-white/80">{action.description}</p>
                  </motion.button>
                ))}
              </motion.div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Interactive Events Section */}
      <motion.section
        ref={eventsRef}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
              Upcoming <span className="text-blue-600">Events</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Join us and be part of meaningful change in action.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                variants={fadeInUp}
                custom={index}
                whileHover={{ y: -10 }}
                className="group bg-gradient-to-br from-slate-50 to-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border border-slate-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={isAuthenticated ? event.externalImage : event.image}
                    alt={event.title}
                    width={400}
                    height={256}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    unoptimized
                  />
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    {event.attendees}+ attending
                  </div>
                  {isAuthenticated && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-lg text-xs font-bold">
                      VIP ACCESS
                    </div>
                  )}
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{event.title}</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-slate-600">
                      <Calendar className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      <span>{new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                      <Clock className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                      <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <p className="text-slate-600 mb-6">{event.description}</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => (isAuthenticated ? router.push("/events") : router.push("/register"))}
                    className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group"
                  >
                    {isAuthenticated ? "Secure Your Spot" : "Sign Up to Join"}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Animated CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white relative overflow-hidden"
      >
        {/* Animated particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -100, 0],
              x: Math.sin(i) * 50,
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.1,
            }}
            className="absolute w-2 h-2 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}

        <div className="container relative mx-auto px-4 text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 bg-gradient-to-r from-yellow-300/20 to-pink-300/20 rounded-full mx-auto mb-8 blur-xl"
          />
          <Award className="w-20 h-20 mx-auto mb-8 text-yellow-300" />
          <motion.h2
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Ready to Make a <span className="text-yellow-300">Difference</span>?
          </motion.h2>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl mb-10 max-w-2xl mx-auto opacity-90"
          >
            Every contribution, big or small, helps us create a better world. Join our community of changemakers today.
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push(isAuthenticated ? "/donate" : "/register")}
              className="px-10 py-4 bg-white text-blue-600 font-bold rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 text-lg flex items-center justify-center gap-3 group"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Gift className="w-5 h-5" />
              </motion.div>
              {isAuthenticated ? "Donate Now" : "Start Giving"}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push("/volunteer")}
              className="px-10 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-blue-600 transition-all duration-300 text-lg"
            >
              Volunteer Today
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* Dynamic Footer CTA */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-slate-900 text-white py-12 relative overflow-hidden"
      >
        <motion.div
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10 bg-[length:200%_100%]"
        />
        <div className="container relative mx-auto px-4 text-center">
          <p className="text-xl mb-6">
            Join <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="font-bold text-blue-300 inline-block"
            >
              5,000+
            </motion.span> compassionate individuals making a difference
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push(isAuthenticated ? "/invite" : "/register")}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-full hover:shadow-2xl transition-all duration-300 group"
          >
            <span className="flex items-center justify-center gap-2">
              {isAuthenticated ? "Invite Friends" : "Join Our Community"}
              <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            </span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}