import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GlassSurface, GlassButton } from '@/components/glass';
import { useStore } from '@/store';
import {
  CreditCard, Shield, Zap, Globe, ArrowRight, Sparkles,
  Bot, TrendingUp, Lock, Smartphone, BarChart3, Layers
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

export default function LandingPage() {
  const navigate = useNavigate();
  const { login } = useStore();
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', pin: '' });
  const [signupForm, setSignupForm] = useState({ fullName: '', email: '', phone: '' });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [aiTypingText, setAiTypingText] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const aiInsights = [
    "Your spending pattern suggests a 15% potential savings opportunity",
    "Based on your transactions, you could reach your savings goal 2 months earlier",
    "We've detected an anomaly in your recent transaction - tap to review"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const randomInsight = aiInsights[Math.floor(Math.random() * aiInsights.length)];
      setAiTypingText('');
      let charIndex = 0;
      const typeInterval = setInterval(() => {
        if (charIndex <= randomInsight.length) {
          setAiTypingText(randomInsight.slice(0, charIndex));
          charIndex++;
        } else {
          clearInterval(typeInterval);
        }
      }, 30);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleDemoLogin = () => {
    const demoUser = {
      id: 'u1',
      email: 'sarah.chen@email.com',
      phone: '+1-555-0101',
      fullName: 'Sarah Chen',
      avatar: 'https://i.pravatar.cc/150?u=sarah',
      kycStatus: 'verified' as const,
      accountStatus: 'active' as const,
      tier: 'premium' as const,
      dailyLimit: 50000,
      weeklyLimit: 200000,
      monthlyLimit: 500000,
      balanceUsd: 26887.09,
      balanceEur: 22150.50,
      balanceGbp: 18920.75,
      balanceBtc: 0.45,
      btcPrice: 67540.20,
      address: '123 Market St, San Francisco, CA 94105',
      dateOfBirth: '1990-03-15',
      createdAt: '2024-01-10T08:00:00Z',
      updatedAt: '2024-12-15T14:30:00Z',
      lastActive: '2024-12-20T10:15:00Z',
      isOnline: true,
    };
    login(demoUser);
    navigate('/app');
  };

  const handleAdminAccess = () => {
    navigate('/admin/login');
  };

  const features = [
    {
      icon: <Bot className="w-6 h-6" />,
      title: 'AI-Powered Insights',
      desc: 'Get personalized financial advice and smart spending analysis powered by advanced AI',
      color: 'from-cyan-400 to-blue-500'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Instant Transfers',
      desc: 'Send money globally in seconds with zero hidden fees and real-time tracking',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Bank-Grade Security',
      desc: 'Biometric auth, encryption, and real-time fraud detection protecting your assets',
      color: 'from-green-400 to-emerald-500'
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Crypto & Fiat',
      desc: 'Manage both traditional currencies and crypto in one unified dashboard',
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Smart Analytics',
      desc: 'Visualize your financial health with beautiful charts and predictive insights',
      color: 'from-indigo-400 to-purple-500'
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: 'Modular Widgets',
      desc: 'Customize your dashboard with drag-and-drop widgets for your needs',
      color: 'from-rose-400 to-red-500'
    },
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-[#F7F9F4] overflow-hidden relative">
      {/* Premium Dynamic Background */}
      <div
        className="absolute inset-0 gradient-cosmic pointer-events-none transition-all duration-1000"
        style={{
          background: `
            radial-gradient(ellipse at ${mousePosition.x}% ${mousePosition.y}%, rgba(168, 230, 207, 0.4) 0%, transparent 50%),
            radial-gradient(ellipse at ${100 - mousePosition.x}% ${100 - mousePosition.y}%, rgba(221, 160, 221, 0.3) 0%, transparent 50%),
            radial-gradient(ellipse at 30% 40%, rgba(168, 230, 207, 0.5) 0%, transparent 60%),
            radial-gradient(ellipse at 70% 60%, rgba(200, 217, 196, 0.4) 0%, transparent 55%),
            radial-gradient(ellipse at 50% 80%, rgba(168, 230, 207, 0.3) 0%, transparent 50%)
          `
        }}
      />

      {/* Animated Mesh Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(168, 230, 207, 0.3)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Floating Orbit Rings with Glow */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-20 left-10 w-80 h-80 orbit-ring-glow opacity-40"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute top-40 right-20 w-64 h-64 orbit-ring opacity-30"
      />
      <motion.div
        style={{ y: y1 }}
        className="absolute bottom-32 left-1/4 w-72 h-72 orbit-ring-glow opacity-35"
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-40 h-40 orbit-ring opacity-20"
      />

      {/* Sparkle Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{
            y: [null, Math.random() * -100 - 50],
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0.5]
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 2
          }}
        >
          <Sparkles className={`w-${Math.random() > 0.5 ? '4' : '5'} h-${Math.random() > 0.5 ? '4' : '5'} text-[#A8E6CF]/60`} />
        </motion.div>
      ))}

      {/* Header */}
      <header className="relative z-10 px-6 py-5 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <motion.div
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#A8E6CF] via-[#DDA0DD] to-[#F4F7C0] flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.05, rotate: 5 }}
          >
            <span className="text-white font-bold text-sm">OP</span>
          </motion.div>
          <span className="font-bold text-[#0A0A0A] text-xl tracking-tight">OrbitPay</span>
        </motion.div>

        <nav className="hidden md:flex items-center gap-8">
          {['Personal', 'Business', 'AI Features', 'Support', 'About'].map((item, i) => (
            <motion.a
              key={item}
              href="#"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm text-[#0A0A0A]/70 hover:text-[#0A0A0A] transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#A8E6CF] to-[#DDA0DD] group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <button
            onClick={() => setShowLogin(true)}
            className="text-sm text-[#0A0A0A]/70 hover:text-[#0A0A0A] transition-colors px-4 py-2"
          >
            Sign in
          </button>
          <GlassButton
            variant="gradient"
            size="sm"
            onClick={() => setShowSignup(true)}
            className="rounded-full px-5 hover:shadow-lg"
          >
            Open account
          </GlassButton>
          <GlassButton
            variant="primary"
            size="sm"
            onClick={handleAdminAccess}
            className="rounded-full px-4"
          >
            Admin
          </GlassButton>
        </motion.div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 px-6 pt-12 pb-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            style={{ opacity }}
          >
            {/* AI Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200/50 mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="w-4 h-4 text-cyan-500" />
              </motion.div>
              <span className="text-sm font-medium text-cyan-700">Powered by Advanced AI</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-light text-[#0A0A0A] leading-tight mb-6">
              <span className="block">Banking without</span>
              <span className="bg-gradient-to-r from-[#A8E6CF] via-[#DDA0DD] to-[#F4F7C0] bg-clip-text text-transparent font-medium">
                boundaries
              </span>
            </h1>

            <p className="text-lg text-[#0A0A0A]/60 mb-8 max-w-lg leading-relaxed">
              Your trusted partner for modern banking. Seamless transfers, real-time crypto,
              and intelligent investments powered by AI at your fingertips.
            </p>

            {/* AI Insight Widget Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="ai-widget p-4 rounded-2xl mb-8 max-w-md"
            >
              <div className="flex items-start gap-3">
                <motion.div
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center flex-shrink-0"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Bot className="w-4 h-4 text-white" />
                </motion.div>
                <div>
                  <p className="text-xs font-medium text-cyan-600 mb-1">AI Financial Advisor</p>
                  <p className="text-sm text-[#0A0A0A]/80 h-5">
                    {aiTypingText}
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="inline-block ml-1"
                    >|</motion.span>
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="flex flex-wrap gap-4">
              <GlassButton
                variant="gradient"
                size="lg"
                onClick={handleDemoLogin}
                icon={<ArrowRight className="w-5 h-5" />}
                iconPosition="right"
                className="rounded-full text-base px-8"
              >
                Get started
              </GlassButton>
              <GlassButton
                variant="default"
                size="lg"
                onClick={() => setShowLogin(true)}
                className="rounded-full text-base px-8"
              >
                Sign in
              </GlassButton>
            </div>

            {/* Stats */}
            <motion.div
              className="flex gap-12 mt-14"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {[
                { value: '$2.4B', label: 'Transactions' },
                { value: '150K+', label: 'Users' },
                { value: '99.9%', label: 'Uptime' },
                { value: '4.9★', label: 'Rating' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                >
                  <p className="text-3xl font-light text-[#0A0A0A]">{stat.value}</p>
                  <p className="text-sm text-[#0A0A0A]/50">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Premium Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[550px] hidden lg:block"
          >
            {/* AI Assistant Floating Widget */}
            <motion.div
              animate={{ y: [-10, 10, -10], rotate: [2, -2, 2] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-0 right-8 w-64 z-30"
            >
              <GlassSurface className="p-5 rounded-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center"
                    animate={{ boxShadow: ['0 0 20px rgba(0, 245, 255, 0.3)', '0 0 40px rgba(0, 245, 255, 0.5)', '0 0 20px rgba(0, 245, 255, 0.3)'] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Bot className="w-5 h-5 text-white" />
                  </motion.div>
                  <div>
                    <p className="text-sm font-medium text-[#0A0A0A]">AI Assistant</p>
                    <p className="text-xs text-[#0A0A0A]/50">Always here to help</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="glass-card p-3 rounded-xl">
                    <p className="text-xs text-[#0A0A0A]/70">Your savings rate increased by 12% this month!</p>
                  </div>
                </div>
              </GlassSurface>
            </motion.div>

            {/* Main Card */}
            <motion.div
              animate={{ y: [-8, 8, -8], rotate: [-2, 2, -2] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 z-20"
            >
              <GlassSurface className="p-7 rounded-3xl">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-9 rounded-lg bg-gradient-to-r from-[#A8E6CF] via-[#DDA0DD] to-[#F4F7C0]" />
                  <div className="flex gap-2">
                    <CreditCard className="w-6 h-6 text-[#0A0A0A]/40" />
                    <Smartphone className="w-6 h-6 text-[#0A0A0A]/40" />
                  </div>
                </div>
                <p className="text-xs text-[#0A0A0A]/50 mb-1">Total Balance</p>
                <p className="text-4xl font-light text-[#0A0A0A] mb-4 tracking-tight">$26,887.09</p>
                <div className="flex items-center gap-2 mb-5">
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-green-100 to-emerald-100 text-sm font-medium text-emerald-700">
                    +$421.03
                  </span>
                  <span className="text-xs text-[#0A0A0A]/40">this week</span>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="ml-auto"
                  >
                    <TrendingUp className="w-5 h-5 text-emerald-500" />
                  </motion.div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {['Pay', 'Transfer', 'Top Up'].map((action) => (
                    <div key={action} className="h-11 rounded-xl bg-white/30 flex items-center justify-center text-xs font-medium text-[#0A0A0A]/70">
                      {action}
                    </div>
                  ))}
                </div>
              </GlassSurface>
            </motion.div>

            {/* Security Card */}
            <motion.div
              animate={{ y: [6, -6, 6], rotate: [8, 12, 8] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-16 right-0 w-60 z-10"
            >
              <GlassSurface className="p-4 rounded-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0A0A0A]">Security</p>
                    <p className="text-xs text-[#0A0A0A]/40">Biometric enabled</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 h-1.5 rounded-full bg-gradient-to-r from-green-400 to-emerald-500"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: i * 0.1, duration: 0.3 }}
                    />
                  ))}
                </div>
              </GlassSurface>
            </motion.div>

            {/* Multi-Currency Card */}
            <motion.div
              animate={{ y: [-6, 6, -6], rotate: [-10, -6, -10] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-24 left-0 w-60 z-10"
            >
              <GlassSurface className="p-4 rounded-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-lg">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0A0A0A]">Multi-Currency</p>
                    <p className="text-xs text-[#0A0A0A]/40">USD, EUR, GBP, BTC</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {['$', '€', '£', '₿'].map((symbol, i) => (
                    <div key={i} className="w-8 h-8 rounded-lg bg-white/30 flex items-center justify-center text-xs font-medium text-[#0A0A0A]/70">
                      {symbol}
                    </div>
                  ))}
                </div>
              </GlassSurface>
            </motion.div>

            {/* Lock Icon Card */}
            <motion.div
              animate={{ y: [-4, 4, -4], rotate: [5, -5, 5] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-8 right-12 w-48 z-10"
            >
              <GlassSurface className="p-3 rounded-2xl">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-400 to-red-500 flex items-center justify-center">
                    <Lock className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-xs font-medium text-[#0A0A0A]">256-bit Encryption</p>
                </div>
              </GlassSurface>
            </motion.div>
          </motion.div>
        </div>

        {/* Premium Features Grid */}
        <motion.div
          className="max-w-7xl mx-auto mt-32"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light text-[#0A0A0A] mb-4">
              Premium <span className="bg-gradient-to-r from-[#A8E6CF] to-[#DDA0DD] bg-clip-text text-transparent">Features</span>
            </h2>
            <p className="text-[#0A0A0A]/60 max-w-2xl mx-auto">
              Experience the future of banking with our comprehensive suite of intelligent features
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group"
              >
                <GlassSurface className="p-6 rounded-3xl h-full hover:shadow-xl transition-shadow duration-300">
                  <motion.div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-5 shadow-lg group-hover:shadow-xl transition-shadow`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {feature.icon}
                  </motion.div>
                  <h3 className="font-semibold text-[#0A0A0A] text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-[#0A0A0A]/50 leading-relaxed">{feature.desc}</p>
                </GlassSurface>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Premium CTA Section */}
        <motion.div
          className="max-w-4xl mx-auto mt-32"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <div className="relative overflow-hidden rounded-3xl">
            <div className="absolute inset-0 gradient-cosmic opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

            <div className="relative p-12 text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-10 -right-10 w-40 h-40 opacity-20"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="5 5" />
                </svg>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
                Ready to experience the future?
              </h2>
              <p className="text-white/80 mb-8 max-w-xl mx-auto">
                Join thousands of users who've already transformed their banking experience with OrbitPay
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <GlassButton
                  variant="gradient"
                  size="lg"
                  onClick={handleDemoLogin}
                  className="rounded-full bg-white text-[#0A0A0A] hover:bg-white/90 px-10"
                >
                  Get Started Free
                </GlassButton>
                <GlassButton
                  variant="default"
                  size="lg"
                  className="rounded-full bg-white/20 text-white border-white/30 hover:bg-white/30 px-10"
                >
                  Contact Sales
                </GlassButton>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Login Dialog */}
      <Dialog open={showLogin} onOpenChange={setShowLogin}>
        <DialogContent className="glass-surface-strong border-white/40 rounded-3xl max-w-md p-1">
          <div className="p-6">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center mb-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#A8E6CF] to-[#DDA0DD] flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-white font-bold text-xl">OP</span>
              </div>
              <h2 className="text-2xl font-semibold text-[#0A0A0A] mb-1">Welcome back</h2>
              <p className="text-sm text-[#0A0A0A]/50">Sign in to your OrbitPay account</p>
            </motion.div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0A0A0A]/70 mb-1.5">Email</label>
                <input
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  placeholder="you@email.com"
                  className="w-full glass-input px-5 py-4 rounded-2xl text-[#0A0A0A] placeholder:text-[#0A0A0A]/30 text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0A0A0A]/70 mb-1.5">PIN</label>
                <input
                  type="password"
                  value={loginForm.pin}
                  onChange={(e) => setLoginForm({ ...loginForm, pin: e.target.value })}
                  placeholder="••••"
                  maxLength={4}
                  className="w-full glass-input px-5 py-4 rounded-2xl text-[#0A0A0A] placeholder:text-[#0A0A0A]/30 text-base tracking-widest"
                />
              </div>
              <GlassButton variant="gradient" fullWidth onClick={handleDemoLogin} className="mt-6 py-4 text-base rounded-2xl">
                Sign In
              </GlassButton>
              <button
                onClick={handleDemoLogin}
                className="w-full text-center text-sm text-[#0A0A0A]/50 hover:text-[#0A0A0A] transition-colors mt-2"
              >
                Use demo account
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Signup Dialog */}
      <Dialog open={showSignup} onOpenChange={setShowSignup}>
        <DialogContent className="glass-surface-strong border-white/40 rounded-3xl max-w-md p-1">
          <div className="p-6">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center mb-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#A8E6CF] to-[#DDA0DD] flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-white font-bold text-xl">OP</span>
              </div>
              <h2 className="text-2xl font-semibold text-[#0A0A0A] mb-1">Create account</h2>
              <p className="text-sm text-[#0A0A0A]/50">Join OrbitPay Credit Union today</p>
            </motion.div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0A0A0A]/70 mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={signupForm.fullName}
                  onChange={(e) => setSignupForm({ ...signupForm, fullName: e.target.value })}
                  placeholder="John Doe"
                  className="w-full glass-input px-5 py-4 rounded-2xl text-[#0A0A0A] placeholder:text-[#0A0A0A]/30 text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0A0A0A]/70 mb-1.5">Email</label>
                <input
                  type="email"
                  value={signupForm.email}
                  onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                  placeholder="you@email.com"
                  className="w-full glass-input px-5 py-4 rounded-2xl text-[#0A0A0A] placeholder:text-[#0A0A0A]/30 text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0A0A0A]/70 mb-1.5">Phone</label>
                <input
                  type="tel"
                  value={signupForm.phone}
                  onChange={(e) => setSignupForm({ ...signupForm, phone: e.target.value })}
                  placeholder="+1 555 0000"
                  className="w-full glass-input px-5 py-4 rounded-2xl text-[#0A0A0A] placeholder:text-[#0A0A0A]/30 text-base"
                />
              </div>
              <GlassButton variant="gradient" fullWidth onClick={handleDemoLogin} className="mt-6 py-4 text-base rounded-2xl">
                Create Account
              </GlassButton>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
