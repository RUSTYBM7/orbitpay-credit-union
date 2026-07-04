import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GlassSurface, GlassButton } from '@/components/glass';
import { useStore } from '@/store';
import {
  CreditCard, Shield, Zap, Globe, ArrowRight, Sparkles,
  Bot, TrendingUp, Lock, Smartphone, BarChart3, Layers, Users, Building2,
  Phone, Mail, MapPin, ChevronDown, Check, Eye, EyeOff, AlertCircle,
  Wallet, PiggyBank, TrendingDown, Star, Award, Clock, DollarSign,
  HeadphonesIcon, Accessibility, FileCheck, Fingerprint, Video, CheckCircle2,
  ArrowUpRight, ArrowDownRight, PieChart, Target, Calculator, Handshake,
  Building, Landmark, User, Send, Scan, Gift, FileText
} from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';

export default function LandingPage() {
  const navigate = useNavigate();
  const { login } = useStore();

  // Modal states - using inline modals for better responsiveness
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [showAccountTypeModal, setShowAccountTypeModal] = useState(false);
  const [showPersonalInfoModal, setShowPersonalInfoModal] = useState(false);
  const [showIdentityModal, setShowIdentityModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Login form state
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Signup form state - Multi-step
  const [signupStep, setSignupStep] = useState(1);
  const [signupForm, setSignupForm] = useState({
    // Step 1: Account Type
    accountType: '' as 'checking' | 'savings' | 'joint' | '',
    // Step 2: Personal Info
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    ssn: '',
    phone: '',
    email: '',
    confirmEmail: '',
    // Step 3: Address
    streetAddress: '',
    apt: '',
    city: '',
    state: '',
    zipCode: '',
    // Step 4: Identity Verification
    idType: '' as 'drivers_license' | 'passport' | 'state_id' | '',
    idNumber: '',
    issueDate: '',
    expiryDate: '',
    // Step 5: Review
    agreedToTerms: false,
    agreedToPrivacy: false,
    agreedToCreditCheck: false
  });

  // Mouse tracking for parallax
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -200]);

  // Mouse move handler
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

  // Close modals on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowLoginModal(false);
        setShowSignupModal(false);
        setShowAccountTypeModal(false);
        setShowPersonalInfoModal(false);
        setShowIdentityModal(false);
        setShowReviewModal(false);
        setShowSuccessModal(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    const anyModalOpen = showLoginModal || showSignupModal || showAccountTypeModal ||
                         showPersonalInfoModal || showIdentityModal || showReviewModal || showSuccessModal;
    if (anyModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showLoginModal, showSignupModal, showAccountTypeModal, showPersonalInfoModal,
      showIdentityModal, showReviewModal, showSuccessModal]);

  // Login handler with validation
  const handleLogin = async () => {
    setLoginError('');

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(loginForm.email)) {
      setLoginError('Please enter a valid email address');
      return;
    }

    // Validate password
    if (loginForm.password.length < 8) {
      setLoginError('Password must be at least 8 characters');
      return;
    }

    setIsLoggingIn(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Demo login
    const demoUser = {
      id: 'u1',
      email: loginForm.email,
      phone: '+1-555-0101',
      fullName: 'Demo User',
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
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      isOnline: true,
    };

    login(demoUser);
    setIsLoggingIn(false);
    setShowLoginModal(false);
    navigate('/app');
  };

  // Demo login handler
  const handleDemoLogin = () => {
    const demoUser = {
      id: 'u1',
      email: 'demo@orbitpay.com',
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

  // Account type selection handler
  const handleSelectAccountType = (type: 'checking' | 'savings' | 'joint') => {
    setSignupForm(prev => ({ ...prev, accountType: type }));
    setShowAccountTypeModal(false);
    setShowPersonalInfoModal(true);
  };

  // Personal info submission
  const handlePersonalInfoSubmit = () => {
    // Basic validation
    if (!signupForm.firstName || !signupForm.lastName || !signupForm.dateOfBirth ||
        !signupForm.ssn || !signupForm.phone || !signupForm.email || !signupForm.confirmEmail) {
      return;
    }
    if (signupForm.email !== signupForm.confirmEmail) {
      return;
    }
    setShowPersonalInfoModal(false);
    setShowIdentityModal(true);
  };

  // Identity verification submission
  const handleIdentitySubmit = () => {
    if (!signupForm.idType || !signupForm.idNumber || !signupForm.issueDate || !signupForm.expiryDate) {
      return;
    }
    setShowIdentityModal(false);
    setShowReviewModal(true);
  };

  // Final submission
  const handleFinalSubmit = () => {
    if (!signupForm.agreedToTerms || !signupForm.agreedToPrivacy || !signupForm.agreedToCreditCheck) {
      return;
    }
    setShowReviewModal(false);
    setShowSuccessModal(true);
  };

  // Accessibility: Handle modal click outside
  const handleModalBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setShowLoginModal(false);
      setShowSignupModal(false);
      setShowAccountTypeModal(false);
      setShowPersonalInfoModal(false);
      setShowIdentityModal(false);
      setShowReviewModal(false);
      setShowSuccessModal(false);
    }
  };

  // Stats for the landing page
  const stats = [
    { value: '2.4M+', label: 'Happy Members', icon: Users },
    { value: '$12B+', label: 'Assets Managed', icon: DollarSign },
    { value: '99.99%', label: 'Uptime Guaranteed', icon: Shield },
    { value: '4.9★', label: 'Customer Rating', icon: Star },
  ];

  // Features sections
  const coreFeatures = [
    { icon: Zap, title: 'Instant Transfers', desc: 'Send money anywhere in seconds with zero hidden fees', color: 'from-emerald-400 to-teal-500' },
    { icon: Shield, title: 'Bank-Grade Security', desc: '256-bit encryption, biometric auth, and 24/7 fraud monitoring', color: 'from-teal-400 to-cyan-500' },
    { icon: Wallet, title: 'Smart Savings', desc: 'Automatic savings rules and competitive APY up to 5.25%', color: 'from-green-400 to-emerald-500' },
    { icon: BarChart3, title: 'Financial Insights', desc: 'AI-powered spending analysis and personalized recommendations', color: 'from-emerald-500 to-green-600' },
    { icon: Globe, title: 'Global Banking', desc: 'Multi-currency support with live exchange rates in 50+ countries', color: 'from-teal-500 to-emerald-600' },
    { icon: Smartphone, title: 'Mobile First', desc: 'Full-featured mobile app with Face ID and Apple Pay support', color: 'from-cyan-400 to-teal-500' },
  ];

  // Account types
  const accountTypes = [
    {
      type: 'checking',
      name: 'Primary Checking',
      icon: Building2,
      desc: 'Everyday banking with no monthly fees',
      features: ['Free transfers', 'Debit card', 'Overdraft protection', 'Mobile deposits']
    },
    {
      type: 'savings',
      name: 'High-Yield Savings',
      icon: PiggyBank,
      desc: 'Grow your money with competitive rates',
      features: ['Up to 5.25% APY', 'Automatic savings', 'No minimum balance', 'FDIC insured']
    },
    {
      type: 'joint',
      name: 'Joint Account',
      icon: Users,
      desc: 'Share finances with a partner or family member',
      features: ['Equal access', 'Shared goals', 'Transaction visibility', 'Easy management']
    },
  ];

  // Testimonials
  const testimonials = [
    { name: 'Maria Santos', role: 'Small Business Owner', text: 'OrbitPay transformed how I manage my business finances. The instant transfers save me hours every week.', avatar: 'https://i.pravatar.cc/150?u=maria' },
    { name: 'James Wilson', role: 'Software Engineer', text: 'The AI insights helped me save $3,000 last year. Best banking experience I\'ve ever had.', avatar: 'https://i.pravatar.cc/150?u=james' },
    { name: 'Emily Chen', role: 'Freelance Designer', text: 'Multi-currency support is a game-changer for my international clients. Highly recommend!', avatar: 'https://i.pravatar.cc/150?u=emily' },
  ];

  // Security features
  const securityFeatures = [
    { icon: Fingerprint, title: 'Biometric Authentication', desc: 'Face ID, Touch ID, and fingerprint scanning for secure access' },
    { icon: Lock, title: '256-bit Encryption', desc: 'Military-grade encryption for all transactions and data' },
    { icon: Shield, title: 'FDIC Insured', desc: 'Your deposits are protected up to $250,000' },
    { icon: AlertCircle, title: 'Real-time Alerts', desc: 'Instant notifications for every transaction' },
    { icon: Eye, title: 'Privacy Controls', desc: 'Granular permissions for account access' },
    { icon: Phone, title: '24/7 Support', desc: 'Dedicated support team available around the clock' },
  ];

  // FAQ items
  const faqs = [
    { q: 'How long does account opening take?', a: 'Most accounts are approved within minutes. Identity verification may take up to 24 hours for additional review.' },
    { q: 'Is there a minimum deposit required?', a: 'No! You can open an account with $0 and start saving immediately. No minimum balance requirements.' },
    { q: 'Are my deposits FDIC insured?', a: 'Yes, all deposits are FDIC insured up to $250,000 through our partner banks.' },
    { q: 'Can I access my account internationally?', a: 'Yes! Use your card in 190+ countries and manage 50+ currencies through our mobile app.' },
    { q: 'What fees should I expect?', a: 'We believe in transparent banking. No monthly fees, no overdraft fees, and no minimum balance fees.' },
  ];

  // Real banking and financial images from Unsplash
  const heroImage = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80';
  const bankBuildingImage = 'https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?w=800&q=80';
  const familyImage = 'https://images.unsplash.com/photo-1556751144-21d2d46e4a1f?w=800&q=80';
  const mobileBankingImage = 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80';
  const securityVaultImage = 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80';
  const financialAdvisoryImage = 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80';

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 overflow-x-hidden">
      {/* Dynamic Background with Green Theme */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute inset-0 transition-all duration-1000"
          style={{
            background: `
              radial-gradient(ellipse at 20% 20%, rgba(16, 185, 129, 0.15) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 80%, rgba(20, 184, 166, 0.12) 0%, transparent 50%),
              radial-gradient(ellipse at 40% 60%, rgba(6, 182, 212, 0.08) 0%, transparent 40%),
              radial-gradient(ellipse at 60% 30%, rgba(34, 197, 94, 0.1) 0%, transparent 45%)
            `
          }}
        />
        {/* Animated floating orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-br from-emerald-200/30 to-teal-200/20 blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, -60, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-to-br from-teal-200/25 to-cyan-200/20 blur-3xl"
        />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-emerald-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/25">
                <Landmark className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-slate-900 text-lg tracking-tight">OrbitPay</span>
                <span className="hidden sm:block text-xs text-emerald-600 font-medium">Credit Union</span>
              </div>
            </motion.div>

            {/* Navigation - Desktop */}
            <nav className="hidden lg:flex items-center gap-8">
              {['Personal', 'Business', 'Invest', 'Insurance', 'About', 'Support'].map((item, i) => (
                <motion.a
                  key={item}
                  href="#"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-sm font-medium text-slate-600 hover:text-emerald-700 transition-colors relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 group-hover:w-full transition-all duration-300" />
                </motion.a>
              ))}
            </nav>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <button
                onClick={() => setShowLoginModal(true)}
                className="hidden sm:block text-sm font-medium text-slate-600 hover:text-emerald-700 px-4 py-2 transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  setShowSignupModal(true);
                  setShowAccountTypeModal(true);
                }}
                className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300"
              >
                Get Started
              </button>
            </motion.div>

            {/* Mobile Menu Button */}
            <button className="lg:hidden p-2 text-slate-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-medium text-emerald-700">Now serving 2.4 million members</span>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                Banking built for your{' '}
                <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                  future
                </span>
              </h1>

              <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Join the modern credit union that puts you first. Earn up to 5.25% APY, enjoy fee-free banking,
                and get AI-powered financial insights that help you build wealth.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                <button
                  onClick={() => {
                    setShowSignupModal(true);
                    setShowAccountTypeModal(true);
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white font-semibold px-8 py-4 rounded-full hover:shadow-xl hover:shadow-emerald-500/25 transition-all duration-300"
                >
                  Open Free Account
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="inline-flex items-center justify-center gap-2 bg-white text-slate-700 font-semibold px-8 py-4 rounded-full border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 hover:shadow-lg transition-all duration-300"
                >
                  Sign In
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span>FDIC Insured</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span>No Monthly Fees</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span>256-bit Encryption</span>
                </div>
              </div>
            </motion.div>

            {/* Right - Dashboard Preview with Glassmorphism */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Main Card with Green Glass Effect */}
              <div className="relative z-10 glass-card p-6 lg:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">OrbitPay Checking</p>
                      <p className="text-sm text-slate-500">**** 4829</p>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-emerald-600" />
                  </div>
                </div>

                <p className="text-sm text-slate-500 mb-1">Available Balance</p>
                <p className="text-4xl font-bold text-slate-900 mb-6">$24,891.50</p>

                {/* Quick Actions */}
                <div className="grid grid-cols-4 gap-3 mb-6">
                  {[
                    { icon: Send, label: 'Send' },
                    { icon: ArrowDownRight, label: 'Request' },
                    { icon: ArrowUpRight, label: 'Deposit' },
                    { icon: ChevronDown, label: 'More' },
                  ].map((action, i) => (
                    <button key={action.label} className="flex flex-col items-center gap-1 p-3 rounded-xl bg-white/50 hover:bg-emerald-50 transition-colors">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                        <action.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-xs font-medium text-slate-600">{action.label}</span>
                    </button>
                  ))}
                </div>

                {/* Recent Transaction */}
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-slate-700">Recent Activity</p>
                  {[
                    { name: 'Whole Foods Market', amount: '-$87.32', type: 'expense', time: '2h ago' },
                    { name: 'Salary Deposit', amount: '+$4,250.00', type: 'income', time: '1d ago' },
                  ].map((txn, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/50">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${txn.type === 'income' ? 'bg-emerald-100' : 'bg-slate-100'}`}>
                          {txn.type === 'income' ? (
                            <ArrowDownRight className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <ArrowUpRight className="w-5 h-5 text-slate-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 text-sm">{txn.name}</p>
                          <p className="text-xs text-slate-500">{txn.time}</p>
                        </div>
                      </div>
                      <p className={`font-semibold ${txn.type === 'income' ? 'text-emerald-600' : 'text-slate-900'}`}>
                        {txn.amount}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Cards with Green Theme */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -right-6 z-20"
              >
                <div className="glass-card p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">+12.5%</p>
                      <p className="text-xs text-slate-500">Savings this month</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -left-4 z-20"
              >
                <div className="glass-card p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">AI Insight</p>
                      <p className="text-xs text-slate-500">Save $320 this month</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/80 backdrop-blur-sm border-y border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-50 mb-4">
                  <stat.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <p className="text-3xl lg:text-4xl font-bold text-slate-900 mb-1">{stat.value}</p>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section with Real Image */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={bankBuildingImage}
                  alt="OrbitPay Headquarters"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 to-transparent" />
              </div>
              <div className="absolute mt-4 -ml-8 glass-card p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Building className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Est. 1952</p>
                    <p className="text-sm text-slate-500">Serving communities for 70+ years</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium mb-4">
                <Landmark className="w-4 h-4" />
                About OrbitPay
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
                A Credit Union Built on Trust & Community
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                For over seven decades, OrbitPay Credit Union has been the financial partner of choice for millions of families and businesses. As a not-for-profit cooperative, we return value to our members through better rates, lower fees, and personalized service.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Our mission is simple: to help you achieve financial success. Whether you're buying your first home, saving for retirement, or growing your business, we're here to support your journey every step of the way.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Award, label: '70+ Years of Service' },
                  { icon: Users, label: '2.4M+ Members' },
                  { icon: Building, label: '250+ Branches' },
                  { icon: Globe, label: '19 Countries' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50/50">
                    <item.icon className="w-5 h-5 text-emerald-600" />
                    <span className="text-sm font-medium text-slate-700">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Account Types Section */}
      <section className="py-20 lg:py-28 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium mb-4">
              <Wallet className="w-4 h-4" />
              Account Options
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Choose Your Account
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Whether you're saving for a rainy day or managing daily finances,
              we have the perfect account for your needs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {accountTypes.map((account, i) => (
              <motion.div
                key={account.type}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="glass-card p-8"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-6">
                  <account.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{account.name}</h3>
                <p className="text-slate-600 mb-6">{account.desc}</p>
                <ul className="space-y-3 mb-8">
                  {account.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handleSelectAccountType(account.type as 'checking' | 'savings' | 'joint')}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300"
                >
                  Open {account.name}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Premium Features
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Everything You Need in One App
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Powerful features designed to make your financial life easier,
              safer, and more rewarding.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreFeatures.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.3 } }}
                className="group glass-card p-6 lg:p-8"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section with Real Image */}
      <section className="py-20 lg:py-28 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
                Your Money, Our Priority
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We use industry-leading security measures to protect your money and personal information.
                Rest easy knowing your deposits are FDIC insured and your data is encrypted.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {securityFeatures.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-1">{feature.title}</h4>
                      <p className="text-sm text-slate-600">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl p-8 lg:p-12 text-white">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Shield className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">FDIC Insured</p>
                    <p className="text-emerald-100">Up to $250,000</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                    <span className="text-emerald-100">Encryption Level</span>
                    <span className="font-bold">256-bit AES</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                    <span className="text-emerald-100">Security Score</span>
                    <span className="font-bold">98/100</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                    <span className="text-emerald-100">24/7 Monitoring</span>
                    <span className="font-bold">Active</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-6 -right-6 glass-card p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Verified Safe</p>
                    <p className="text-xs text-slate-500">Last scan: 2 min ago</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI Features Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6">
              <Bot className="w-5 h-5 text-emerald-400" />
              <span className="text-sm font-medium text-emerald-400">Powered by Advanced AI</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Smarter Banking with AI
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Get personalized insights, automated savings, and intelligent recommendations
              that adapt to your financial habits.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: TrendingUp, title: 'Spending Analysis', desc: 'Understand where your money goes with AI-powered categorization' },
              { icon: Target, title: 'Savings Goals', desc: 'Set goals and let AI automatically save for you' },
              { icon: Calculator, title: 'Budget Planning', desc: 'Get personalized budgets based on your income and habits' },
              { icon: Handshake, title: 'Investment Tips', desc: 'Receive tailored investment suggestions aligned with your goals' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile App Section with Real Image */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <img
                src={mobileBankingImage}
                alt="Mobile Banking App"
                className="rounded-3xl shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium mb-4">
                <Smartphone className="w-4 h-4" />
                Mobile Banking
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
                Banking on the Go
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Manage your finances from anywhere with our award-winning mobile app. Deposit checks,
                pay bills, transfer money, and track your spending - all from the palm of your hand.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  { icon: Scan, label: 'Mobile Check Deposit' },
                  { icon: Send, label: 'Instant Transfers' },
                  { icon: Shield, label: 'Face ID & Touch ID' },
                  { icon: CreditScore, label: 'Apple Pay & Google Pay' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-emerald-600" />
                    </div>
                    <span className="text-slate-700 font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <button className="px-6 py-3 rounded-xl bg-slate-900 text-white font-medium flex items-center gap-2 hover:bg-slate-800 transition-colors">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  App Store
                </button>
                <button className="px-6 py-3 rounded-xl bg-slate-900 text-white font-medium flex items-center gap-2 hover:bg-slate-800 transition-colors">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                  </svg>
                  Google Play
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-28 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium mb-4">
              <Star className="w-4 h-4" />
              Member Stories
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Loved by Members
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Join thousands of happy members who trust OrbitPay with their financial future.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <p className="font-semibold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium mb-4">
              <FileText className="w-4 h-4" />
              Help Center
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-slate-600">
              Everything you need to know about our banking services.
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card overflow-hidden"
              >
                <details className="group">
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                    <span className="font-semibold text-slate-900">{faq.q}</span>
                    <ChevronDown className="w-5 h-5 text-slate-500 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                  </div>
                </details>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-white/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl p-8 lg:p-16 text-center text-white relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Ready to Start Banking Better?
              </h2>
              <p className="text-lg text-emerald-100 mb-8 max-w-2xl mx-auto">
                Open your free account in minutes. No credit check required,
                no monthly fees, and start earning up to 5.25% APY today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => {
                    setShowSignupModal(true);
                    setShowAccountTypeModal(true);
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-white text-emerald-600 font-bold px-8 py-4 rounded-full hover:bg-emerald-50 transition-colors"
                >
                  Open Free Account
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-semibold px-8 py-4 rounded-full border border-white/30 hover:bg-white/20 transition-colors">
                  Schedule a Call
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Accessibility Section */}
      <section className="py-16 bg-emerald-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center">
                <Accessibility className="w-7 h-7 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Accessibility First</h3>
                <p className="text-slate-600">Built with inclusive design principles for everyone</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              {['WCAG 2.1 AAA Compliant', 'Screen Reader Support', 'High Contrast Mode', 'Keyboard Navigation'].map((tag, i) => (
                <span key={i} className="px-4 py-2 glass-card rounded-full text-sm font-medium text-slate-700">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <Landmark className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-lg">OrbitPay</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Modern banking for everyone. Join 2.4 million members who trust OrbitPay
                with their financial future.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
              </div>
            </div>

            {[
              { title: 'Products', links: ['Checking', 'Savings', 'Investments', 'Insurance', 'Credit Cards'] },
              { title: 'Company', links: ['About Us', 'Careers', 'Press', 'Blog', 'Partners'] },
              { title: 'Support', links: ['Help Center', 'Contact Us', 'FAQs', 'Security', 'Community'] },
              { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Disclosures'] },
            ].map((column, i) => (
              <div key={i}>
                <h4 className="font-semibold mb-4">{column.title}</h4>
                <ul className="space-y-2">
                  {column.links.map((link, j) => (
                    <li key={j}>
                      <a href="#" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-400">
              © 2025 OrbitPay Credit Union. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <span>FDIC Member</span>
              <span>Equal Housing Lender</span>
              <span>NCUA Insured</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      {showLoginModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={handleModalBackdropClick}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="glass-card w-full max-w-md max-h-[90vh] overflow-y-auto"
          >
            <div className="p-8">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                    <Landmark className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Welcome Back</h2>
                    <p className="text-sm text-slate-500">Sign in to your account</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowLoginModal(false)}
                  className="p-2 hover:bg-emerald-50 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Error Message */}
              {loginError && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <p className="text-sm text-red-700">{loginError}</p>
                </div>
              )}

              {/* Form */}
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="email"
                      value={loginForm.email}
                      onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      placeholder="Enter your password"
                      className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={loginForm.rememberMe}
                      onChange={(e) => setLoginForm({ ...loginForm, rememberMe: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-sm text-slate-600">Remember me</span>
                  </label>
                  <a href="#" className="text-sm font-medium text-emerald-600 hover:text-emerald-700">
                    Forgot password?
                  </a>
                </div>

                <button
                  onClick={handleLogin}
                  disabled={isLoggingIn}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoggingIn ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Signing in...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-4 glass-card text-sm text-slate-500">or</span>
                  </div>
                </div>

                <button
                  onClick={handleDemoLogin}
                  className="w-full py-4 rounded-xl bg-slate-100 text-slate-700 font-semibold hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                >
                  Try Demo Account
                </button>

                <p className="text-center text-sm text-slate-600 mt-6">
                  Don't have an account?{' '}
                  <button
                    onClick={() => {
                      setShowLoginModal(false);
                      setShowSignupModal(true);
                      setShowAccountTypeModal(true);
                    }}
                    className="font-semibold text-emerald-600 hover:text-emerald-700"
                  >
                    Open Account
                  </button>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Signup Flow Modals */}
      {showSignupModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={handleModalBackdropClick}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="glass-card w-full max-w-lg max-h-[90vh] overflow-y-auto"
          >
            {/* Step Indicator */}
            <div className="p-6 border-b border-emerald-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-900">Open Your Account</h2>
                <button
                  onClick={() => {
                    setShowSignupModal(false);
                    setShowAccountTypeModal(false);
                    setShowPersonalInfoModal(false);
                    setShowIdentityModal(false);
                    setShowReviewModal(false);
                  }}
                  className="p-2 hover:bg-emerald-50 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex-1 h-1 rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        step <= (showIdentityModal ? 3 : showPersonalInfoModal ? 2 : showReviewModal ? 4 : 1)
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                          : ''
                      }`}
                      style={{ width: step <= (showReviewModal ? 4 : showIdentityModal ? 3 : showPersonalInfoModal ? 2 : 1) ? '100%' : '0%' }}
                    />
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500 mt-2">
                Step {showReviewModal ? 4 : showIdentityModal ? 3 : showPersonalInfoModal ? 2 : 1} of 4
              </p>
            </div>

            {/* Account Type Selection */}
            {showAccountTypeModal && (
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Select Account Type</h3>
                <div className="space-y-3">
                  {accountTypes.map((account) => (
                    <button
                      key={account.type}
                      onClick={() => handleSelectAccountType(account.type as 'checking' | 'savings' | 'joint')}
                      className="w-full p-4 rounded-xl border-2 border-slate-200 hover:border-emerald-500 transition-colors text-left"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center">
                          <account.icon className="w-6 h-6 text-emerald-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900">{account.name}</p>
                          <p className="text-sm text-slate-500">{account.desc}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Personal Information */}
            {showPersonalInfoModal && (
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Personal Information</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">First Name *</label>
                      <input
                        type="text"
                        value={signupForm.firstName}
                        onChange={(e) => setSignupForm({ ...signupForm, firstName: e.target.value })}
                        placeholder="John"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Last Name *</label>
                      <input
                        type="text"
                        value={signupForm.lastName}
                        onChange={(e) => setSignupForm({ ...signupForm, lastName: e.target.value })}
                        placeholder="Doe"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth *</label>
                    <input
                      type="date"
                      value={signupForm.dateOfBirth}
                      onChange={(e) => setSignupForm({ ...signupForm, dateOfBirth: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">SSN (Last 4 digits) *</label>
                    <input
                      type="text"
                      value={signupForm.ssn}
                      onChange={(e) => setSignupForm({ ...signupForm, ssn: e.target.value })}
                      placeholder="1234"
                      maxLength={4}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    />
                    <p className="text-xs text-slate-500 mt-1">We use this to verify your identity and protect your account</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      value={signupForm.phone}
                      onChange={(e) => setSignupForm({ ...signupForm, phone: e.target.value })}
                      placeholder="+1 (555) 123-4567"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      value={signupForm.email}
                      onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Confirm Email *</label>
                    <input
                      type="email"
                      value={signupForm.confirmEmail}
                      onChange={(e) => setSignupForm({ ...signupForm, confirmEmail: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => {
                      setShowPersonalInfoModal(false);
                      setShowAccountTypeModal(true);
                    }}
                    className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-emerald-50 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePersonalInfoSubmit}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Identity Verification */}
            {showIdentityModal && (
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Identity Verification</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">ID Type *</label>
                    <select
                      value={signupForm.idType}
                      onChange={(e) => setSignupForm({ ...signupForm, idType: e.target.value as any })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    >
                      <option value="">Select ID type</option>
                      <option value="drivers_license">Driver's License</option>
                      <option value="passport">Passport</option>
                      <option value="state_id">State ID</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">ID Number *</label>
                    <input
                      type="text"
                      value={signupForm.idNumber}
                      onChange={(e) => setSignupForm({ ...signupForm, idNumber: e.target.value })}
                      placeholder="Enter ID number"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Issue Date *</label>
                      <input
                        type="date"
                        value={signupForm.issueDate}
                        onChange={(e) => setSignupForm({ ...signupForm, issueDate: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Expiry Date *</label>
                      <input
                        type="date"
                        value={signupForm.expiryDate}
                        onChange={(e) => setSignupForm({ ...signupForm, expiryDate: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-50 rounded-xl flex items-start gap-3">
                    <FileCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-emerald-700">
                      Your information is encrypted and secure. We use bank-level security
                      to protect your personal data.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => {
                      setShowIdentityModal(false);
                      setShowPersonalInfoModal(true);
                    }}
                    className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-emerald-50 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleIdentitySubmit}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Review & Terms */}
            {showReviewModal && (
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Review & Agree</h3>
                <div className="space-y-4 max-h-60 overflow-y-auto">
                  <div className="p-4 bg-emerald-50/50 rounded-xl">
                    <h4 className="font-medium text-slate-900 mb-2">Account Summary</h4>
                    <div className="space-y-2 text-sm text-slate-600">
                      <p><span className="font-medium">Account Type:</span> {signupForm.accountType === 'checking' ? 'Primary Checking' : signupForm.accountType === 'savings' ? 'High-Yield Savings' : 'Joint Account'}</p>
                      <p><span className="font-medium">Name:</span> {signupForm.firstName} {signupForm.lastName}</p>
                      <p><span className="font-medium">Email:</span> {signupForm.email}</p>
                      <p><span className="font-medium">Phone:</span> {signupForm.phone}</p>
                    </div>
                  </div>

                  <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 cursor-pointer hover:bg-emerald-50/30">
                    <input
                      type="checkbox"
                      checked={signupForm.agreedToTerms}
                      onChange={(e) => setSignupForm({ ...signupForm, agreedToTerms: e.target.checked })}
                      className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 mt-0.5"
                    />
                    <span className="text-sm text-slate-600">
                      I agree to the <a href="#" className="text-emerald-600 hover:underline">Terms of Service</a> and <a href="#" className="text-emerald-600 hover:underline">Electronic Disclosure</a> *
                    </span>
                  </label>

                  <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 cursor-pointer hover:bg-emerald-50/30">
                    <input
                      type="checkbox"
                      checked={signupForm.agreedToPrivacy}
                      onChange={(e) => setSignupForm({ ...signupForm, agreedToPrivacy: e.target.checked })}
                      className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 mt-0.5"
                    />
                    <span className="text-sm text-slate-600">
                      I have read and agree to the <a href="#" className="text-emerald-600 hover:underline">Privacy Policy</a> *
                    </span>
                  </label>

                  <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 cursor-pointer hover:bg-emerald-50/30">
                    <input
                      type="checkbox"
                      checked={signupForm.agreedToCreditCheck}
                      onChange={(e) => setSignupForm({ ...signupForm, agreedToCreditCheck: e.target.checked })}
                      className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 mt-0.5"
                    />
                    <span className="text-sm text-slate-600">
                      I consent to a soft credit check for account opening purposes *
                    </span>
                  </label>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => {
                      setShowReviewModal(false);
                      setShowIdentityModal(true);
                    }}
                    className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-emerald-50 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleFinalSubmit}
                    disabled={!signupForm.agreedToTerms || !signupForm.agreedToPrivacy || !signupForm.agreedToCreditCheck}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold hover:shadow-lg hover:shadow-emerald-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Open Account
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card w-full max-w-md p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 className="w-10 h-10 text-emerald-600" />
            </motion.div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Application Received!</h2>
            <p className="text-slate-600 mb-6">
              Thank you for choosing OrbitPay. We've sent a verification email to {signupForm.email}.
              Your account will be activated once you verify your email address.
            </p>
            <div className="bg-emerald-50/50 rounded-xl p-4 mb-6">
              <p className="text-sm text-slate-600 mb-2">What's next?</p>
              <ul className="text-sm text-slate-700 space-y-1 text-left">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Check your email for verification link</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Complete identity verification</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Make your first deposit</li>
              </ul>
            </div>
            <button
              onClick={() => {
                setShowSuccessModal(false);
                setShowSignupModal(false);
                setSignupStep(1);
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
            >
              Done
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
