import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard, GlassBadge, GlassButton } from '@/components/glass';
import { useStore } from '@/store';
import {
  CreditCard, Plus, Snowflake, Eye, EyeOff,
  Shield, Sparkles, Smartphone, Globe, Settings, Trash2, Copy, Bot, TrendingUp, AlertTriangle, Zap
} from 'lucide-react';

const aiSpendingInsights = [
  { icon: TrendingUp, text: "You've spent 15% less on dining this month", color: 'emerald' },
  { icon: AlertTriangle, text: "Unusual activity detected on Card ending 4242", color: 'amber' },
  { icon: Zap, text: "Tap-to-pay usage increased by 40%", color: 'cyan' },
  { icon: Shield, text: "Your cards are fully secured with AI monitoring", color: 'emerald' },
];

export default function CardsScreen() {
  const navigate = useNavigate();
  const { cards, user, freezeCard, unfreezeCard, blockCard } = useStore();
  const [showCVV, setShowCVV] = useState<string | null>(null);
  const [showCardNumber, setShowCardNumber] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'debit' | 'credit'>('all');
  const [showCardMenu, setShowCardMenu] = useState<string | null>(null);
  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [travelMode, setTravelMode] = useState<Record<string, boolean>>({});
  const [cardLimit, setCardLimit] = useState<Record<string, number>>({});
  const [currentInsight, setCurrentInsight] = useState(0);
  const [aiTypingText, setAiTypingText] = useState('');

  // AI typing effect for spending insights
  useEffect(() => {
    const insight = aiSpendingInsights[currentInsight];
    let charIndex = 0;
    const typeInterval = setInterval(() => {
      if (charIndex <= insight.text.length) {
        setAiTypingText(insight.text.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
      }
    }, 30);

    const switchInterval = setInterval(() => {
      setCurrentInsight((prev) => (prev + 1) % aiSpendingInsights.length);
    }, 8000);

    return () => {
      clearInterval(typeInterval);
      clearInterval(switchInterval);
    };
  }, [currentInsight]);

  const userCards = cards.filter((c) => c.userId === user?.id);
  const filteredCards = activeTab === 'all'
    ? userCards
    : userCards.filter((c) => c.type === activeTab);

  const getCardGradient = (card: typeof cards[0]) => {
    const gradients: Record<string, string> = {
      mint: 'from-[#A8E6CF] to-[#88D4AB]',
      purple: 'from-[#DDA0DD] to-[#C48BC4]',
      gold: 'from-[#F4F7C0] to-[#E5EB8A]',
      navy: 'from-[#1a1a2e] to-[#16213e]',
      coral: 'from-[#FF6B6B] to-[#EE5A5A]',
    };
    return gradients[card.color] || gradients.navy;
  };

  const handleFreeze = (cardId: string) => {
    const card = cards.find((c) => c.id === cardId);
    if (card?.status === 'frozen') {
      unfreezeCard(cardId);
    } else {
      freezeCard(cardId);
    }
    setShowCardMenu(null);
  };

  const handleBlock = (cardId: string) => {
    blockCard(cardId);
    setShowCardMenu(null);
  };

  const handleTravelMode = (cardId: string) => {
    setTravelMode((prev) => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  const copyCardInfo = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleAddCard = () => {
    setShowAddCardModal(false);
  };

  const currentInsightData = aiSpendingInsights[currentInsight];

  return (
    <div className="p-5 space-y-5 animate-fade-in pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-emerald-800">My Cards</h1>
          <p className="text-sm text-emerald-800/50">Manage and secure your cards</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddCardModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-800 text-white rounded-full text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Card
        </motion.button>
      </div>

      {/* AI Spending Insights Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="ai-widget p-4 rounded-2xl"
      >
        <div className="flex items-center gap-3">
          <motion.div
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center flex-shrink-0"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Bot className="w-5 h-5 text-white" />
          </motion.div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <p className="text-xs font-semibold text-cyan-600">AI Spending Insights</p>
              <motion.div
                className="w-2 h-2 rounded-full bg-emerald-500"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
            <div className="flex items-center gap-2">
              <currentInsightData.icon className={`w-4 h-4 ${
                currentInsightData.color === 'emerald' ? 'text-emerald-500' :
                currentInsightData.color === 'amber' ? 'text-amber-500' :
                'text-cyan-500'
              }`} />
              <p className="text-sm text-emerald-800/80 flex-1">
                {aiTypingText}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="ml-1"
                >
                  |
                </motion.span>
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tab Filter */}
      <div className="flex gap-2 p-1 bg-white/50 rounded-full">
        {(['all', 'debit', 'credit'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
              activeTab === tab
                ? 'bg-emerald-800 text-white'
                : 'text-emerald-800/60 hover:text-emerald-800'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Cards List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {/* Card */}
              <div
                className={`relative h-48 rounded-3xl bg-gradient-to-br ${getCardGradient(card)} p-5 overflow-hidden cursor-pointer`}
                onClick={() => navigate(`/app/card/${card.id}`)}
              >
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
                </div>

                {/* Floating Elements */}
                <motion.div
                  className="absolute top-4 right-4 w-16 h-16 border border-white/20 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                  className="absolute bottom-8 left-8 w-12 h-12 border border-white/10 rounded-full"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                />

                {/* Card Content */}
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {card.isVirtual && (
                        <div className="flex items-center gap-1 px-2 py-1 bg-white/20 rounded-full">
                          <Smartphone className="w-3 h-3" />
                          <span className="text-xs text-white">Virtual</span>
                        </div>
                      )}
                      <span className="text-white/80 text-xs uppercase tracking-wider">
                        {card.cardNetwork}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <motion.div
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          card.status === 'active' ? 'bg-[#2ECC71]/80 text-white' :
                          card.status === 'frozen' ? 'bg-[#3498DB]/80 text-white' :
                          'bg-[#E74C3C]/80 text-white'
                        }`}
                        animate={card.status === 'active' ? { scale: [1, 1.05, 1] } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {card.status}
                      </motion.div>
                    </div>
                  </div>

                  <div>
                    <p className="text-white/60 text-xs mb-1">Card Number</p>
                    <p className="text-white text-lg font-mono tracking-wider">
                      {showCardNumber === card.id ? `•••• •••• •••• ${card.lastFourDigits}` : '•••• •••• •••• ••••'}
                    </p>
                  </div>

                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-white/60 text-xs">Card Holder</p>
                      <p className="text-white text-sm font-medium">{card.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white/60 text-xs">Expires</p>
                      <p className="text-white text-sm font-medium">
                        {String(card.expiryMonth).padStart(2, '0')}/{card.expiryYear}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Frozen Overlay */}
                {card.status === 'frozen' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center z-20"
                  >
                    <div className="text-center text-white">
                      <Snowflake className="w-12 h-12 mx-auto mb-2 animate-pulse" />
                      <p className="font-medium">Card Frozen</p>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="mt-3 flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleFreeze(card.id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-all ${
                    card.status === 'frozen'
                      ? 'border-[#2ECC71] text-[#2ECC71]'
                      : 'border-[#0A0A0A]/20 text-emerald-800/60'
                  }`}
                >
                  {card.status === 'frozen' ? (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span className="text-sm font-medium">Unfreeze</span>
                    </>
                  ) : (
                    <>
                      <Snowflake className="w-4 h-4" />
                      <span className="text-sm font-medium">Freeze</span>
                    </>
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowCVV(showCVV === card.id ? null : card.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-[#0A0A0A]/20 text-emerald-800/60"
                >
                  {showCVV === card.id ? (
                    <>
                      <EyeOff className="w-4 h-4" />
                      <span className="text-sm font-medium">Hide CVV</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4" />
                      <span className="text-sm font-medium">Show CVV</span>
                    </>
                  )}
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowCardMenu(showCardMenu === card.id ? null : card.id)}
                  className="w-12 flex items-center justify-center py-3 rounded-xl border border-[#0A0A0A]/20 text-emerald-800/60"
                >
                  <Settings className="w-4 h-4" />
                </motion.button>
              </div>

              {/* CVV Display */}
              {showCVV === card.id && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute -top-12 left-1/2 -translate-x-1/2 px-4 py-2 bg-emerald-800 text-white rounded-lg text-sm font-mono shadow-lg z-30"
                >
                  CVV: {card.cvv}
                </motion.div>
              )}

              {/* Card Menu */}
              <AnimatePresence>
                {showCardMenu === card.id && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-lg border border-[#0A0A0A]/10 overflow-hidden z-40 w-48"
                  >
                    <button
                      onClick={() => copyCardInfo(`•••• •••• •••• ${card.lastFourDigits}`)}
                      className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 transition-colors"
                    >
                      <Copy className="w-4 h-4 text-emerald-800/60" />
                      <span className="text-sm text-emerald-800">Copy Number</span>
                    </button>
                    <button
                      onClick={() => handleTravelMode(card.id)}
                      className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 transition-colors"
                    >
                      <Globe className="w-4 h-4 text-emerald-800/60" />
                      <span className="text-sm text-emerald-800">
                        Travel Mode {travelMode[card.id] ? 'On' : 'Off'}
                      </span>
                    </button>
                    <button
                      onClick={() => navigate(`/app/card/${card.id}/spending`)}
                      className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 transition-colors"
                    >
                      <CreditCard className="w-4 h-4 text-emerald-800/60" />
                      <span className="text-sm text-emerald-800">Spending History</span>
                    </button>
                    <button
                      onClick={() => navigate(`/app/card/${card.id}/limits`)}
                      className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 transition-colors"
                    >
                      <Shield className="w-4 h-4 text-emerald-800/60" />
                      <span className="text-sm text-emerald-800">Set Limits</span>
                    </button>
                    <button
                      onClick={() => handleBlock(card.id)}
                      className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-red-50 transition-colors text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="text-sm">Block Card</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredCards.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <CreditCard className="w-16 h-16 mx-auto text-emerald-800/20 mb-4" />
            <p className="text-emerald-800/50">No cards found</p>
            <GlassButton className="mt-4" onClick={() => setShowAddCardModal(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Request a Card
            </GlassButton>
          </motion.div>
        )}
      </div>

      {/* Add Card Modal */}
      <AnimatePresence>
        {showAddCardModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-end"
            onClick={() => setShowAddCardModal(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="w-full bg-white rounded-t-3xl p-5 max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-12 h-1 bg-emerald-800/20 rounded-full mx-auto mb-4" />
              <h2 className="text-xl font-bold text-emerald-800 mb-6">Add New Card</h2>

              {/* Card Type Selection */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button className="p-4 rounded-2xl border-2 border-[#A8E6CF] bg-[#A8E6CF]/10 text-center">
                  <CreditCard className="w-8 h-8 mx-auto mb-2 text-emerald-800" />
                  <span className="text-sm font-medium text-emerald-800">Debit Card</span>
                </button>
                <button className="p-4 rounded-2xl border-2 border-[#0A0A0A]/10 text-center">
                  <CreditCard className="w-8 h-8 mx-auto mb-2 text-emerald-800/40" />
                  <span className="text-sm font-medium text-emerald-800/40">Credit Card</span>
                </button>
              </div>

              {/* Card Design Selection */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-emerald-800 mb-3">Card Color</h3>
                <div className="flex gap-3">
                  {['mint', 'purple', 'gold', 'navy', 'coral'].map((color) => (
                    <button
                      key={color}
                      className={`w-10 h-10 rounded-full bg-gradient-to-br ${
                        color === 'mint' ? 'from-[#A8E6CF] to-[#88D4AB]' :
                        color === 'purple' ? 'from-[#DDA0DD] to-[#C48BC4]' :
                        color === 'gold' ? 'from-[#F4F7C0] to-[#E5EB8A]' :
                        color === 'navy' ? 'from-[#1a1a2e] to-[#16213e]' :
                        'from-[#FF6B6B] to-[#EE5A5A]'
                      } border-2 border-transparent`}
                    />
                  ))}
                </div>
              </div>

              {/* Card Options */}
              <div className="space-y-4 mb-6">
                <label className="flex items-center gap-3 p-4 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 rounded-xl cursor-pointer">
                  <input type="checkbox" className="w-5 h-5 rounded" />
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-emerald-800/60" />
                    <span className="text-sm text-emerald-800">Create Virtual Card</span>
                  </div>
                </label>
              </div>

              <div className="flex gap-3">
                <GlassButton
                  variant="ghost"
                  className="flex-1"
                  onClick={() => setShowAddCardModal(false)}
                >
                  Cancel
                </GlassButton>
                <GlassButton
                  className="flex-1"
                  onClick={handleAddCard}
                >
                  Add Card
                </GlassButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card Benefits */}
      <GlassCard className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-emerald-500" />
          <h3 className="font-medium text-emerald-800">Card Benefits</h3>
        </div>
        <div className="space-y-3">
          {[
            { icon: Shield, title: 'Zero Liability Protection', desc: 'Your card is protected against unauthorized transactions' },
            { icon: Smartphone, title: 'Contactless Payments', desc: 'Pay securely with tap-to-pay anywhere' },
            { icon: CreditCard, title: 'Instant Notifications', desc: 'Real-time alerts for every transaction' },
          ].map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#A8E6CF]/20 flex items-center justify-center">
                <benefit.icon className="w-5 h-5 text-[#2ECC71]" />
              </div>
              <div>
                <p className="text-sm font-medium text-emerald-800">{benefit.title}</p>
                <p className="text-xs text-emerald-800/50">{benefit.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      {/* Spending Summary */}
      {userCards.length > 0 && (
        <div>
          <h3 className="font-medium text-emerald-800 mb-3">Spending This Month</h3>
          <div className="grid grid-cols-2 gap-3">
            <GlassCard className="p-4">
              <p className="text-xs text-emerald-800/50 mb-1">Total Spent</p>
              <p className="text-xl font-bold text-[#FF6B6B]">
                ${userCards.reduce((sum, c) => sum + c.balance, 0).toLocaleString()}
              </p>
            </GlassCard>
            <GlassCard className="p-4">
              <p className="text-xs text-emerald-800/50 mb-1">Available Credit</p>
              <p className="text-xl font-bold text-[#2ECC71]">
                ${userCards.reduce((sum, c) => sum + (c.availableCredit || 0), 0).toLocaleString()}
              </p>
            </GlassCard>
          </div>
        </div>
      )}
    </div>
  );
}
