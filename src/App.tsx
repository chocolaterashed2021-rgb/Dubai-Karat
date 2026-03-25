import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, BarChart2, Wallet, Bot, Settings, ChevronRight, ArrowUpRight, ArrowDownRight, Diamond, Coins, CreditCard, RefreshCw, Send, Download, Plus, Search, Bell, User, Lock, BellRing, Calculator, Calendar, TrendingUp, Newspaper, Users, MessageSquare, Heart, Building2, Landmark, Activity, TrendingDown, Mic, MicOff, StopCircle, Camera, Tv, PlayCircle, Clock, Radio, ScanLine, ShoppingBag, AlertTriangle, CheckCircle2, XCircle, Info, MapPin, Tag, ShieldCheck, Minus, ArrowRight, Navigation, Star, ChevronLeft, History } from 'lucide-react';
import { GoogleGenAI, Type } from '@google/genai';
import { LineChart, Line, ResponsiveContainer, YAxis, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, AreaChart, Area, Legend } from 'recharts';

// --- Types ---
type Screen = 'splash' | 'welcome' | 'login' | 'home' | 'trade' | 'wallet' | 'ai' | 'settings' | 'calculator' | 'diamond' | 'autoinvest' | 'charts' | 'news' | 'community' | 'uae-market' | 'ai-chat' | 'scanner' | 'ai-live' | 'smart-gold' | 'gold-shops' | 'investment-plan' | 'shop-details';

// --- Mock Data ---
const marketData = [
  { date: '2026-03-19', price: 2340, avg30: 2330 },
  { date: '2026-03-20', price: 2345, avg30: 2332 },
  { date: '2026-03-21', price: 2342, avg30: 2335 },
  { date: '2026-03-22', price: 2350, avg30: 2338 },
  { date: '2026-03-23', price: 2348, avg30: 2340 },
  { date: '2026-03-24', price: 2355, avg30: 2342 },
];

const walletData = [
  { name: 'Cash', value: 15000, color: '#00C853' },
  { name: 'Gold', value: 45000, color: '#FFD700' },
  { name: 'Silver', value: 5000, color: '#C0C0C0' },
  { name: 'Diamond', value: 20000, color: '#00BCD4' },
  { name: 'Crypto', value: 15000, color: '#FF9800' },
];

// --- Components ---

const GlassCard = ({ children, className = '', onClick, key }: { children: React.ReactNode, className?: string, onClick?: () => void, key?: React.Key }) => (
  <div 
    key={key}
    onClick={onClick}
    className={`glass-panel rounded-2xl p-4 ${onClick ? 'cursor-pointer hover:bg-white/10 transition-colors' : ''} ${className}`}
  >
    {children}
  </div>
);

const Button = ({ children, variant = 'primary', className = '', onClick, fullWidth = false, disabled = false, key }: { children: React.ReactNode, variant?: 'primary' | 'secondary' | 'outline' | 'ghost', className?: string, onClick?: () => void, fullWidth?: boolean, disabled?: boolean, key?: React.Key }) => {
  const baseStyle = "px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-400 hover:to-yellow-500 gold-glow",
    secondary: "bg-white/10 text-white hover:bg-white/20",
    outline: "border border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10",
    ghost: "text-gray-400 hover:text-white"
  };
  
  return (
    <button 
      key={key}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

const Input = ({ placeholder, type = 'text', icon: Icon, value, onChange, className = '', key }: { placeholder: string, type?: string, icon?: React.ElementType, value?: any, onChange?: (e: any) => void, className?: string, key?: React.Key }) => (
  <div key={key} className={`relative w-full group ${className}`}>
    {Icon && <Icon className="absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-yellow-500 transition-colors" />}
    <input 
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full bg-white/5 border border-white/10 rounded-xl py-3 ${Icon ? 'ps-12' : 'ps-4'} pe-4 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50 transition-all`}
    />
  </div>
);

// --- Screens ---

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      className="absolute inset-0 flex flex-col items-center justify-center bg-dk-black z-50"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative"
      >
        <div className="absolute inset-0 bg-yellow-500/20 blur-[100px] rounded-full" />
        <Diamond className="w-24 h-24 text-yellow-500 mb-6 relative z-10" strokeWidth={1} />
      </motion.div>
      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-4xl font-bold text-gold-gradient tracking-wider"
      >
        Dubai Karat
      </motion.h1>
    </motion.div>
  );
};

const WelcomeScreen = ({ navigate }: { navigate: (s: Screen) => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className="flex flex-col h-full p-6 justify-end pb-12 relative overflow-hidden"
  >
    <div className="absolute top-1/4 start-1/2 -translate-x-1/2 w-64 h-64 bg-yellow-500/20 blur-[120px] rounded-full" />
    
    <GlassCard className="relative z-10 p-8 flex flex-col gap-6 items-center text-center">
      <Diamond className="w-16 h-16 text-yellow-500" strokeWidth={1.5} />
      <div>
        <h2 className="text-2xl font-bold mb-2">استثمر في الذهب بذكاء 💎</h2>
        <p className="text-gray-400">تداول • تحليل • استثمار</p>
      </div>
      
      <div className="w-full flex flex-col gap-3 mt-4">
        <Button onClick={() => navigate('login')} fullWidth>تسجيل الدخول 🔐</Button>
        <Button variant="secondary" fullWidth>إنشاء حساب 🆕</Button>
        <Button variant="ghost" onClick={() => navigate('home')} fullWidth>الدخول كزائر 👁️</Button>
      </div>
    </GlassCard>
  </motion.div>
);

const LoginScreen = ({ navigate }: { navigate: (s: Screen) => void }) => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="flex flex-col h-full p-6 justify-center relative"
  >
    <div className="absolute top-1/3 end-0 w-64 h-64 bg-yellow-500/10 blur-[100px] rounded-full" />
    
    <div className="mb-10 text-center">
      <h2 className="text-3xl font-bold text-gold-gradient mb-2">مرحباً بك</h2>
      <p className="text-gray-400">سجل دخولك لمتابعة استثماراتك</p>
    </div>

    <GlassCard className="flex flex-col gap-4 p-6">
      <Input placeholder="اسم المستخدم" icon={User} />
      <Input placeholder="البريد الإلكتروني" type="email" icon={Search} />
      <Input placeholder="كلمة المرور" type="password" icon={Lock} />
      
      <div className="flex justify-end">
        <button className="text-sm text-yellow-500 hover:text-yellow-400">نسيت كلمة المرور؟</button>
      </div>

      <Button onClick={() => navigate('home')} className="mt-4" fullWidth>دخول</Button>
      <Button variant="ghost" onClick={() => navigate('home')} fullWidth>الدخول كزائر</Button>
    </GlassCard>
  </motion.div>
);

const HomeScreen = ({ navigate, balance, goldHoldings, marketData, alerts, setAlerts, notifications, setNotifications }: { 
  navigate: (s: Screen) => void, 
  balance: number, 
  goldHoldings: number,
  marketData: any,
  alerts: any[],
  setAlerts: React.Dispatch<React.SetStateAction<any[]>>,
  notifications: any[],
  setNotifications: React.Dispatch<React.SetStateAction<any[]>>
}) => {
  const [selectedCarat, setSelectedCarat] = useState('21');
  const [country, setCountry] = useState('UAE');
  const [currencyMode, setCurrencyMode] = useState<'local' | 'usd'>('local');
  const [avg30Days, setAvg30Days] = useState<number | null>(null);
  const [isLoadingAvg, setIsLoadingAvg] = useState(false);
  const [priceHistory, setPriceHistory] = useState<{ date: string, price: number, country: string, carat: string }[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [liveChartData, setLiveChartData] = useState(marketData);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showAddAlertModal, setShowAddAlertModal] = useState(false);
  const [activeTrendTab, setActiveTrendTab] = useState<'chart' | 'analysis'>('chart');
  const [weeklyAnalysis, setWeeklyAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Alert Form State
  const [alertSymbol, setAlertSymbol] = useState('EMAAR');
  const [alertTargetValue, setAlertTargetValue] = useState('');
  const [alertMode, setAlertMode] = useState<'price' | 'percent'>('price');
  const [alertType, setAlertType] = useState<'above' | 'below'>('above');
  const [isAlertDismissed, setIsAlertDismissed] = useState(false);

  const fetchWeeklyAnalysis = async () => {
    if (weeklyAnalysis) return;
    setIsAnalyzing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `قم بإجراء تحليل أسبوعي لأسعار الذهب بناءً على البيانات الحالية (السعر الحالي: ${currentPrice} ${displayCurrency}). 
        يجب أن يتضمن التحليل:
        1. رؤى حول تحركات الأسعار في الأيام السبعة الماضية.
        2. الأحداث العالمية الهامة التي تؤثر على السعر (البنوك المركزية، التضخم، الجغرافيا السياسية).
        3. توقعات قصيرة المدى للأسبوع القادم.
        اجعل التحليل باللغة العربية وبأسلوب احترافي ومختصر.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              insights: { type: Type.STRING },
              events: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              forecast: { type: Type.STRING },
              sentiment: { 
                type: Type.STRING,
                enum: ['bullish', 'bearish', 'neutral']
              }
            },
            required: ['insights', 'events', 'forecast', 'sentiment']
          }
        }
      });
      
      const data = JSON.parse(response.text || '{}');
      setWeeklyAnalysis(data);
    } catch (error) {
      console.error("AI Analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const allStocks = [...marketData.stocks.dfmList, ...marketData.stocks.adxList];

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const basePrices: Record<string, Record<string, number>> = {
    'UAE': { '24': 519.82, '22': 476.51, '21': 454.85, '18': 389.87 },
    'KSA': { '24': 290, '22': 268, '21': 256, '18': 220 },
    'EGY': { '24': 3800, '22': 3500, '21': 3350, '18': 2870 }
  };
  const currency: Record<string, string> = { 'UAE': 'AED', 'KSA': 'SAR', 'EGY': 'EGP' };
  const exchangeRates: Record<string, number> = { 'UAE': 3.67, 'KSA': 3.75, 'EGY': 47.5 };

  const currentPrice = basePrices[country][selectedCarat];
  const displayPrice = currencyMode === 'local' ? currentPrice : currentPrice / exchangeRates[country];
  const displayCurrency = currencyMode === 'local' ? currency[country] : 'USD';

  useEffect(() => {
    const fetchAvg = async () => {
      setIsLoadingAvg(true);
      try {
        // Simulating a fetch from a market data API
        // In a real app, this would be: const res = await fetch(`https://api.gold-price.com/avg/30d/${country}/${selectedCarat}`);
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // For demonstration, we'll use a value slightly higher than current to trigger the "Opportunity Alert"
        // as requested in the previous turn's logic
        const mockAvg = currentPrice * 1.05;
        setAvg30Days(mockAvg);
      } catch (error) {
        console.error("Failed to fetch average price", error);
      } finally {
        setIsLoadingAvg(false);
      }
    };
    fetchAvg();

    // Load and update history
    const savedHistory = localStorage.getItem('gold_price_history');
    let history = savedHistory ? JSON.parse(savedHistory) : [];
    
    const today = new Date().toLocaleDateString();
    const alreadySaved = history.some((h: any) => h.date === today && h.country === country && h.carat === selectedCarat);
    
    if (!alreadySaved) {
      const newEntry = { date: today, price: currentPrice, country, carat: selectedCarat };
      history = [newEntry, ...history].slice(0, 50); // Keep last 50 entries
      localStorage.setItem('gold_price_history', JSON.stringify(history));
    }
    setPriceHistory(history);
  }, [country, selectedCarat, currentPrice]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveChartData(prevData => {
        const lastPoint = prevData[prevData.length - 1];
        const variation = (Math.random() - 0.5) * 10; // Random variation +/- 5
        const newPrice = Math.max(2000, lastPoint.price + variation);
        
        const now = new Date();
        const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
        
        const newDataPoint = {
          date: timeStr,
          price: Number(newPrice.toFixed(2)),
          avg30: lastPoint.avg30 // Keep average stable for simulation
        };

        // Keep last 10 points for the live view
        const updatedData = [...prevData, newDataPoint].slice(-10);
        return updatedData;
      });
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, []);

  // Smart Timing & Prediction Logic
  const avg7Days = currentPrice * 1.02; 
  const currentAvg30 = avg30Days || currentPrice * 1.05;
  const priceDiff7 = ((currentPrice - avg7Days) / avg7Days) * 100;
  const priceDiff30 = ((currentPrice - currentAvg30) / currentAvg30) * 100;
  
  let prediction = '';
  let predictionColor = '';
  if (priceDiff7 < 0 && priceDiff30 < 0) {
    prediction = 'متوقع ارتفاع بسيط 📈';
    predictionColor = 'text-green-500';
  } else if (priceDiff7 > 1) {
    prediction = 'احتمال نزول 📉';
    predictionColor = 'text-red-500';
  } else {
    prediction = 'استقرار متوقع ↔️';
    predictionColor = 'text-yellow-500';
  }

  let timingRecommendation = '';
  let timingColor = '';
  let timingIcon = null;
  
  if (priceDiff30 < -2) {
    timingRecommendation = 'Good time to buy ✅';
    timingColor = 'text-green-500';
    timingIcon = <TrendingDown className="w-5 h-5 text-green-500" />;
  } else if (priceDiff30 > 2) {
    timingRecommendation = 'الانتظار أفضل الآن ⏳';
    timingColor = 'text-red-500';
    timingIcon = <Clock className="w-5 h-5 text-red-500" />;
  } else {
    timingRecommendation = 'السعر مستقر ⚠️';
    timingColor = 'text-orange-500';
    timingIcon = <Minus className="w-5 h-5 text-orange-500" />;
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-full pb-24 overflow-y-auto no-scrollbar"
    >
      {/* Header */}
      <div className="p-6 pt-12 flex justify-between items-center sticky top-0 bg-dk-black/80 backdrop-blur-md z-20">
        <div className="flex flex-col gap-2">
          <div className="flex gap-2 bg-white/5 rounded-xl p-1">
            {['UAE', 'KSA', 'EGY'].map(c => (
              <button key={c} onClick={() => setCountry(c)} className={`px-3 py-1.5 text-xs font-medium rounded-lg ${country === c ? 'bg-yellow-500 text-black' : 'text-gray-400'}`}>
                {c === 'UAE' ? 'الإمارات' : c === 'KSA' ? 'السعودية' : 'مصر'}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrencyMode(prev => prev === 'local' ? 'usd' : 'local')}
            className="px-3 py-1.5 bg-white/5 rounded-xl border border-white/10 text-[10px] font-bold text-yellow-500"
          >
            {currencyMode === 'local' ? 'USD' : currency[country]}
          </button>
          <button 
            onClick={() => setShowNotificationModal(true)}
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 relative"
          >
            <Bell className="w-5 h-5" />
            {notifications.some(n => !n.read) && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-dk-black"></span>
            )}
          </button>
        </div>
      </div>

      {/* Portfolio Summary */}
      <div className="px-6 mb-6">
        <div className="flex gap-4">
          <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4">
            <p className="text-[10px] text-gray-500 mb-1">الرصيد النقدي</p>
            <p className="text-sm font-bold text-white">{balance.toLocaleString()} <span className="text-[8px] text-gray-500">AED</span></p>
          </div>
          <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4">
            <p className="text-[10px] text-gray-500 mb-1">رصيد الذهب</p>
            <p className="text-sm font-bold text-yellow-500">{goldHoldings.toLocaleString()} <span className="text-[8px] text-gray-500">جرام</span></p>
          </div>
        </div>
      </div>

      {/* Opportunity Alert */}
      <AnimatePresence>
        {priceDiff30 < -1 && !isAlertDismissed && (
          <motion.div 
            initial={{ height: 0, opacity: 0, scale: 0.95 }}
            animate={{ height: 'auto', opacity: 1, scale: 1 }}
            exit={{ height: 0, opacity: 0, scale: 0.95 }}
            className="px-6 mb-6"
          >
            <div className="bg-gradient-to-r from-red-600/20 via-orange-600/20 to-yellow-600/20 border-2 border-red-500/40 p-4 rounded-2xl flex flex-col gap-4 shadow-[0_0_15px_rgba(239,68,68,0.2)] relative overflow-hidden group">
              <div className="absolute inset-0 bg-white/5 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-500/20 flex items-center justify-center animate-bounce">
                    <AlertTriangle className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-red-500 uppercase tracking-wider">Opportunity Alert! 🔥</h4>
                    <p className="text-xs text-white font-medium">Price is {Math.abs(priceDiff30).toFixed(1)}% below monthly average!</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsAlertDismissed(true)}
                  className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <XCircle className="w-5 h-5 text-gray-400" />
                </button>
              </div>
              
              <div className="flex gap-3 relative z-10">
                <button 
                  onClick={() => navigate('smart-gold')}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white text-[10px] font-bold py-2.5 rounded-xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-red-500/20 flex items-center justify-center gap-2"
                >
                  View Details <ArrowUpRight className="w-3 h-3" />
                </button>
                <button 
                  onClick={() => setIsAlertDismissed(true)}
                  className="flex-1 bg-white/5 hover:bg-white/10 text-white text-[10px] font-bold py-2.5 rounded-xl border border-white/10 transition-all active:scale-95"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Gold Price Card */}
      <div className="px-6 mb-6">
        <GlassCard className="relative overflow-hidden border-yellow-500/30">
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 blur-[50px] rounded-full" />
          
          <div className="flex justify-between items-start mb-6">
            <div className="flex flex-col gap-1">
              <h2 className="text-gray-400 text-xs mb-1">سعر الذهب اليوم (جرام)</h2>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-white tracking-tight">{displayPrice.toLocaleString(undefined, { maximumFractionDigits: currencyMode === 'local' ? 0 : 2 })}</span>
                <span className="text-yellow-500 font-bold text-sm">{displayCurrency}</span>
              </div>
              
              {!isLoadingAvg && (
                <div className={`flex items-center gap-1.5 ${priceDiff30 >= 0 ? 'text-red-500' : 'text-green-500'}`}>
                  {priceDiff30 >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                  <span className="text-xs font-bold">{Math.abs(priceDiff30).toFixed(2)}%</span>
                  <span className="text-[10px] text-gray-500 font-medium">عن متوسط الشهر</span>
                </div>
              )}

              <div className="mt-2 flex items-center gap-2">
                <div className="px-2 py-0.5 bg-white/5 rounded-md border border-white/5 flex items-center gap-2">
                  <span className="text-[9px] text-gray-500">متوسط 30 يوم:</span>
                  {isLoadingAvg ? (
                    <div className="w-8 h-3 bg-white/10 animate-pulse rounded" />
                  ) : (
                    <span className="text-[10px] font-bold text-gray-300">
                      {(currencyMode === 'local' ? (avg30Days || currentPrice * 1.05) : (avg30Days || currentPrice * 1.05) / exchangeRates[country]).toLocaleString(undefined, { maximumFractionDigits: currencyMode === 'local' ? 0 : 2 })} {displayCurrency}
                    </span>
                  )}
                </div>
              </div>

              <div className={`mt-1 text-xs font-bold ${predictionColor}`}>
                {prediction}
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              {['24', '22', '21', '18'].map(c => (
                <button 
                  key={c} 
                  onClick={() => setSelectedCarat(c)}
                  className={`px-3 py-1 text-xs rounded-full border ${selectedCarat === c ? 'bg-yellow-500/20 border-yellow-500 text-yellow-500' : 'border-white/10 text-gray-400'}`}
                >
                  عيار {c}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-black/20 rounded-xl p-4 mb-6">
            <h3 className="text-sm text-gray-400 mb-2 flex items-center gap-2">
              <Tag className="w-4 h-4" /> السعر النهائي المتوقع (شامل المصنعية)
            </h3>
            <p className="text-2xl font-bold text-gold-gradient">
              {(displayPrice + (30 / (currencyMode === 'local' ? 1 : exchangeRates[country]))).toLocaleString(undefined, {maximumFractionDigits: 1})} <span className="text-sm font-normal text-gray-400">{displayCurrency}</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">*بناءً على متوسط مصنعية 30 {displayCurrency}</p>
          </div>

          <div className="flex gap-2">
            <button onClick={() => navigate('trade')} className="flex-1 bg-yellow-500 text-black py-2.5 rounded-xl font-bold text-[10px] flex items-center justify-center gap-1.5">
              <RefreshCw className="w-4 h-4" /> تداول الآن
            </button>
            <button onClick={() => navigate('smart-gold')} className="flex-1 bg-white/10 text-white py-2.5 rounded-xl font-bold text-[10px] flex items-center justify-center gap-1.5">
              <Calculator className="w-4 h-4" /> احسب السعر
            </button>
            <button onClick={() => navigate('gold-shops')} className="flex-1 bg-white/10 text-white py-2.5 rounded-xl font-bold text-[10px] flex items-center justify-center gap-1.5">
              <MapPin className="w-4 h-4" /> المحلات
            </button>
          </div>
        </GlassCard>
      </div>

      {/* Smart Timing */}
      <div className="px-6 mb-6">
        <div className={`p-4 rounded-xl border flex items-center justify-between ${priceDiff30 < -2 ? 'bg-green-500/10 border-green-500/30' : priceDiff30 > 2 ? 'bg-red-500/10 border-red-500/30' : 'bg-orange-500/10 border-orange-500/30'}`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${priceDiff30 < -2 ? 'bg-green-500/20' : priceDiff30 > 2 ? 'bg-red-500/20' : 'bg-orange-500/20'}`}>
              {timingIcon}
            </div>
            <div>
              <h4 className={`font-bold text-sm ${timingColor}`}>{timingRecommendation}</h4>
              <p className="text-xs text-gray-300">
                {priceDiff30 < -2 ? 'السعر أقل من متوسط الشهر بـ ' + Math.abs(priceDiff30).toFixed(1) + '% 🔥' : priceDiff30 > 2 ? 'السعر أعلى من متوسط الشهر بـ ' + priceDiff30.toFixed(1) + '%' : 'السعر حول متوسط الشهر.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mb-8 grid grid-cols-2 gap-4">
        <button onClick={() => navigate('investment-plan')} className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl flex items-center gap-3 text-start">
          <Calendar className="w-6 h-6 text-blue-400" />
          <div>
            <h4 className="font-bold text-xs text-blue-400">خطة ادخار</h4>
            <p className="text-[10px] text-gray-400">استثمار شهري ذكي</p>
          </div>
        </button>
        <button onClick={() => navigate('community')} className="bg-purple-500/10 border border-purple-500/20 p-4 rounded-xl flex items-center gap-3 text-start">
          <Users className="w-6 h-6 text-purple-400" />
          <div>
            <h4 className="font-bold text-xs text-purple-400">أسعار السوق</h4>
            <p className="text-[10px] text-gray-400">من المستخدمين مباشرة</p>
          </div>
        </button>
      </div>

      {/* Simple Chart / AI Analysis */}
      <div className="px-6 mb-8">
        <div className="flex justify-between items-end mb-4">
          <div className="flex gap-4">
            <button 
              onClick={() => setActiveTrendTab('chart')}
              className={`text-lg font-medium transition-colors ${activeTrendTab === 'chart' ? 'text-white' : 'text-gray-500'}`}
            >
              اتجاه السعر
            </button>
            <button 
              onClick={() => {
                setActiveTrendTab('analysis');
                fetchWeeklyAnalysis();
              }}
              className={`text-lg font-medium transition-colors ${activeTrendTab === 'analysis' ? 'text-white' : 'text-gray-500'}`}
            >
              التحليل الأسبوعي
            </button>
          </div>
          <div className="flex gap-2">
            {activeTrendTab === 'chart' && (
              <>
                <button 
                  onClick={() => setShowAddAlertModal(true)}
                  className="text-[10px] px-3 py-1.5 rounded-lg border bg-blue-500/10 text-blue-400 border-blue-500/20 flex items-center gap-1.5"
                >
                  <BellRing className="w-3 h-3" /> تنبيهات الأسهم
                </button>
                <button 
                  onClick={() => setShowHistory(!showHistory)}
                  className={`text-[10px] px-3 py-1.5 rounded-lg border flex items-center gap-1.5 transition-colors ${showHistory ? 'bg-yellow-500 text-black border-yellow-500' : 'bg-white/5 text-gray-400 border-white/10'}`}
                >
                  <History className="w-3 h-3" /> {showHistory ? 'إخفاء السجل' : 'سجل الأسعار'}
                </button>
                <div className="flex gap-2 bg-white/5 p-1 rounded-lg">
                  {['7 أيام', '30 يوم'].map((t, i) => (
                    <button key={t} className={`text-xs px-3 py-1.5 rounded-md ${i === 0 ? 'bg-yellow-500 text-black font-medium' : 'text-gray-400'}`}>{t}</button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {activeTrendTab === 'chart' ? (
          <>
            {showHistory ? (
              <GlassCard className="p-4 max-h-64 overflow-y-auto no-scrollbar">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-xs font-bold text-gray-400">سجل الأسعار المحفوظ</h4>
                  <button 
                    onClick={() => {
                      localStorage.removeItem('gold_price_history');
                      setPriceHistory([]);
                    }}
                    className="text-[10px] text-red-500 hover:underline"
                  >
                    مسح السجل
                  </button>
                </div>
                <div className="flex flex-col gap-3">
                  {priceHistory.length === 0 ? (
                    <p className="text-center text-gray-500 text-xs py-8">لا يوجد سجل متاح حالياً</p>
                  ) : (
                    priceHistory.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center">
                            <Calendar className="w-4 h-4 text-yellow-500" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-white">{item.date}</p>
                            <p className="text-[10px] text-gray-500">{item.country} • عيار {item.carat}</p>
                          </div>
                        </div>
                        <div className="text-end">
                          <p className="text-sm font-bold text-yellow-500">{item.price.toLocaleString()} <span className="text-[10px] text-gray-500">{currency[item.country]}</span></p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </GlassCard>
            ) : (
              <GlassCard className="h-48 sm:h-64 md:h-80 p-4 overflow-hidden relative">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={liveChartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                    <XAxis 
                      dataKey="date" 
                      hide={isMobile} 
                      tick={{ fontSize: 10, fill: '#666' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis 
                      domain={['dataMin - 10', 'dataMax + 10']} 
                      hide={isMobile} 
                      tick={{ fontSize: 10, fill: '#666' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '12px' }}
                      itemStyle={{ color: '#FFD700' }}
                      labelStyle={{ color: '#888' }}
                    />
                    <Legend verticalAlign="top" height={36} iconType="circle" />
                    <Line 
                      name="السعر الحالي" 
                      type="monotone" 
                      dataKey="price" 
                      stroke="#FFD700" 
                      strokeWidth={3} 
                      dot={{ r: 4, fill: '#FFD700' }} 
                      activeDot={{ r: 6 }}
                      isAnimationActive={true}
                      animationDuration={1500}
                    />
                    <Line 
                      name="متوسط 30 يوم" 
                      type="monotone" 
                      dataKey="avg30" 
                      stroke="#888" 
                      strokeWidth={2} 
                      strokeDasharray="5 5" 
                      dot={false}
                      isAnimationActive={true}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </GlassCard>
            )}
          </>
        ) : (
          <GlassCard className="p-6 min-h-[256px]">
            {isAnalyzing ? (
              <div className="flex flex-col items-center justify-center py-12 gap-4">
                <div className="w-12 h-12 border-4 border-yellow-500/20 border-t-yellow-500 rounded-full animate-spin" />
                <p className="text-sm text-gray-400 animate-pulse">جاري تحليل بيانات السوق بالذكاء الاصطناعي...</p>
              </div>
            ) : weeklyAnalysis ? (
              <div className="flex flex-col gap-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${weeklyAnalysis.sentiment === 'bullish' ? 'bg-green-500' : weeklyAnalysis.sentiment === 'bearish' ? 'bg-red-500' : 'bg-yellow-500'}`} />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">نظرة السوق: {weeklyAnalysis.sentiment === 'bullish' ? 'متفائلة' : weeklyAnalysis.sentiment === 'bearish' ? 'حذرة' : 'محايدة'}</span>
                  </div>
                  <Bot className="w-5 h-5 text-purple-500" />
                </div>

                <div>
                  <h4 className="text-xs font-bold text-yellow-500 mb-2">رؤى التحركات</h4>
                  <p className="text-xs text-gray-300 leading-relaxed">{weeklyAnalysis.insights}</p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-yellow-500 mb-2">الأحداث المؤثرة</h4>
                  <ul className="flex flex-col gap-2">
                    {weeklyAnalysis.events.map((event: string, i: number) => (
                      <li key={i} className="text-[10px] text-gray-400 flex gap-2">
                        <span className="text-yellow-500/50">•</span>
                        {event}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <h4 className="text-xs font-bold text-purple-400 mb-2 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" /> توقعات الأسبوع القادم
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed italic">{weeklyAnalysis.forecast}</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 gap-4">
                <AlertTriangle className="w-12 h-12 text-gray-600" />
                <p className="text-sm text-gray-500">فشل تحميل التحليل. يرجى المحاولة مرة أخرى.</p>
                <button onClick={fetchWeeklyAnalysis} className="text-xs text-yellow-500 font-bold hover:underline">إعادة المحاولة</button>
              </div>
            )}
          </GlassCard>
        )}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showNotificationModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowNotificationModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-sm bg-dk-black border border-white/10 rounded-[32px] overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
                <h3 className="text-lg font-bold">التنبيهات والإشعارات</h3>
                <button onClick={() => setShowNotificationModal(false)} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </button>
              </div>
              <div className="p-4 max-h-[400px] overflow-y-auto no-scrollbar">
                {notifications.length === 0 ? (
                  <div className="py-12 text-center text-gray-500">
                    <BellRing className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>لا توجد إشعارات جديدة</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {notifications.map(n => (
                      <div key={n.id} className={`p-4 rounded-2xl border ${n.read ? 'bg-white/5 border-white/5 opacity-60' : 'bg-yellow-500/10 border-yellow-500/20'}`}>
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-sm text-white">{n.title}</h4>
                          <span className="text-[10px] text-gray-500">{n.time}</span>
                        </div>
                        <p className="text-xs text-gray-400">{n.message}</p>
                      </div>
                    ))}
                    <button 
                      onClick={() => setNotifications(prev => prev.map(n => ({...n, read: true})))}
                      className="text-xs text-yellow-500 font-bold py-2"
                    >
                      تحديد الكل كمقروء
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}

        {showAddAlertModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowAddAlertModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-sm bg-dk-black border border-white/10 rounded-[32px] overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
                <h3 className="text-lg font-bold">إضافة تنبيه سعر</h3>
                <button onClick={() => setShowAddAlertModal(false)} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </button>
              </div>
              <div className="p-6 flex flex-col gap-6">
                <div className="flex gap-2 bg-white/5 p-1 rounded-xl">
                  <button 
                    onClick={() => setAlertMode('price')}
                    className={`flex-1 py-2 rounded-lg text-[10px] font-bold transition-all ${alertMode === 'price' ? 'bg-yellow-500 text-black' : 'text-gray-400'}`}
                  >
                    سعر محدد
                  </button>
                  <button 
                    onClick={() => setAlertMode('percent')}
                    className={`flex-1 py-2 rounded-lg text-[10px] font-bold transition-all ${alertMode === 'percent' ? 'bg-yellow-500 text-black' : 'text-gray-400'}`}
                  >
                    نسبة مئوية
                  </button>
                </div>

                <div>
                  <label className="text-xs text-gray-400 mb-2 block">اختر الشركة</label>
                  <select 
                    value={alertSymbol}
                    onChange={(e) => setAlertSymbol(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-yellow-500"
                  >
                    {allStocks.map(s => (
                      <option key={s.symbol} value={s.symbol} className="bg-dk-black">{s.name} ({s.symbol})</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => setAlertType('above')}
                    className={`flex-1 py-3 rounded-xl text-xs font-bold border transition-all ${alertType === 'above' ? 'bg-green-500/20 border-green-500 text-green-400' : 'bg-white/5 border-transparent text-gray-500'}`}
                  >
                    {alertMode === 'price' ? 'أعلى من 📈' : 'ارتفاع بـ 📈'}
                  </button>
                  <button 
                    onClick={() => setAlertType('below')}
                    className={`flex-1 py-3 rounded-xl text-xs font-bold border transition-all ${alertType === 'below' ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-white/5 border-transparent text-gray-500'}`}
                  >
                    {alertMode === 'price' ? 'أقل من 📉' : 'انخفاض بـ 📉'}
                  </button>
                </div>

                <div>
                  <label className="text-xs text-gray-400 mb-2 block">
                    {alertMode === 'price' ? 'السعر المستهدف (AED)' : 'النسبة المئوية (%)'}
                  </label>
                  <input 
                    type="number" 
                    value={alertTargetValue}
                    onChange={(e) => setAlertTargetValue(e.target.value)}
                    placeholder={alertMode === 'price' ? "أدخل السعر..." : "أدخل النسبة..."}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-yellow-500"
                  />
                  <p className="text-[10px] text-gray-500 mt-2">
                    السعر الحالي لـ {alertSymbol}: {allStocks.find(s => s.symbol === alertSymbol)?.price.toFixed(2)} AED
                  </p>
                </div>

                <Button 
                  fullWidth 
                  onClick={() => {
                    if (!alertTargetValue) return;
                    const stock = allStocks.find(s => s.symbol === alertSymbol);
                    setAlerts(prev => [...prev, {
                      id: Date.now(),
                      symbol: alertSymbol,
                      targetValue: parseFloat(alertTargetValue),
                      mode: alertMode,
                      type: alertType,
                      triggered: false,
                      basePrice: stock?.price
                    }]);
                    setShowAddAlertModal(false);
                    setAlertTargetValue('');
                  }}
                >
                  حفظ التنبيه 🔔
                </Button>

                {alerts.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-xs font-bold text-gray-400 mb-3">تنبيهاتك النشطة</h4>
                    <div className="flex flex-col gap-2">
                      {alerts.filter(a => !a.triggered).map(a => (
                        <div key={a.id} className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                          <span className="text-xs font-bold">{a.symbol}</span>
                          <span className={`text-[10px] ${a.type === 'above' ? 'text-green-500' : 'text-red-500'}`}>
                            {a.mode === 'price' 
                              ? `${a.type === 'above' ? '>' : '<'} ${a.targetValue} AED`
                              : `${a.type === 'above' ? '+' : '-'} ${a.targetValue}%`
                            }
                          </span>
                          <button onClick={() => setAlerts(prev => prev.filter(al => al.id !== a.id))} className="text-red-500 text-[10px]">حذف</button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const AIDashboard = ({ navigate }: { navigate: (s: Screen) => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex flex-col h-full p-6 pt-12 pb-24 overflow-y-auto"
  >
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
          <Bot className="w-6 h-6 text-purple-500" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">المستشار الذكي</h2>
          <p className="text-gray-400 text-sm">تحليل السوق بالذكاء الاصطناعي</p>
        </div>
      </div>
    </div>

    <div className="flex gap-4 mb-8">
      <button 
        onClick={() => navigate('ai-chat')}
        className="flex-1 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white border-none py-4 text-sm font-bold shadow-[0_0_20px_rgba(168,85,247,0.4)] flex items-center justify-center gap-2 transition-all active:scale-95"
      >
        <Mic className="w-5 h-5" />
        تحدث مع المستشار
      </button>
      <button 
        onClick={() => navigate('ai-live')}
        className="flex-1 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white border-none py-4 text-sm font-bold shadow-[0_0_20px_rgba(239,68,68,0.4)] flex items-center justify-center gap-2 transition-all active:scale-95"
      >
        <Tv className="w-5 h-5" />
        بث مباشر للتحليل
      </button>
    </div>

    <GlassCard className="mb-6 relative overflow-hidden border-purple-500/30">
      <div className="absolute top-0 end-0 w-32 h-32 bg-purple-500/10 blur-[50px] rounded-full" />
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-medium text-purple-400 mb-1">توصية الذهب الحالية</h3>
          <p className="text-sm text-gray-400">بناءً على تحليل 10,000 نقطة بيانات</p>
        </div>
        <div className="bg-green-500/20 text-green-500 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
          <ArrowUpRight className="w-4 h-4" /> شراء قوي
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-black/20 p-3 rounded-xl">
          <p className="text-xs text-gray-400 mb-1">السبب الرئيسي</p>
          <p className="font-medium text-sm">استقرار السوق وتضخم متوقع</p>
        </div>
        <div className="bg-black/20 p-3 rounded-xl">
          <p className="text-xs text-gray-400 mb-1">مستوى المخاطرة</p>
          <p className="font-medium text-sm text-yellow-500">متوسطة</p>
        </div>
      </div>

      <div className="flex items-center justify-between bg-black/30 p-4 rounded-xl">
        <span className="text-sm text-gray-300">مستوى الثقة في التوصية</span>
        <div className="flex items-center gap-3">
          <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-yellow-500 w-[82%]" />
          </div>
          <span className="font-bold text-yellow-500">82%</span>
        </div>
      </div>
    </GlassCard>

    <h3 className="text-lg font-medium mb-4">أدوات ذكية</h3>
    <div className="grid grid-cols-2 gap-4">
      <GlassCard onClick={() => navigate('autoinvest')} className="flex flex-col items-center text-center gap-3 p-6 cursor-pointer hover:bg-white/10">
        <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
          <RefreshCw className="w-6 h-6 text-blue-500" />
        </div>
        <h4 className="font-medium text-sm">استثمار آلي</h4>
        <p className="text-xs text-gray-400">شراء دوري ذكي</p>
      </GlassCard>
      
      <GlassCard onClick={() => navigate('diamond')} className="flex flex-col items-center text-center gap-3 p-6 cursor-pointer hover:bg-white/10">
        <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center">
          <Diamond className="w-6 h-6 text-cyan-500" />
        </div>
        <h4 className="font-medium text-sm">تقييم الألماس</h4>
        <p className="text-xs text-gray-400">تحليل الخصائص الـ 4Cs</p>
      </GlassCard>
    </div>
  </motion.div>
);

const WalletScreen = ({ navigate, transactions, balance, goldHoldings, onAdd }: { navigate: (s: Screen) => void, transactions: any[], balance: number, goldHoldings: number, onAdd: () => void }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'history'>('overview');

  const currentGoldValue = goldHoldings * 2350; // Mock current price for valuation
  const totalValue = balance + currentGoldValue;

  return (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex flex-col h-full p-6 pt-12 pb-24 overflow-y-auto no-scrollbar"
  >
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-bold">المحفظة الاستثمارية</h2>
      <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
        <Bell className="w-5 h-5 text-gray-300" />
      </div>
    </div>

    <GlassCard className="mb-6 p-6 bg-gradient-to-br from-yellow-500/20 to-dk-black border-yellow-500/30">
      <p className="text-xs text-gray-400 mb-1">إجمالي القيمة التقديرية</p>
      <h3 className="text-3xl font-bold text-white mb-4">{totalValue.toLocaleString()} <span className="text-sm text-gray-500">AED</span></h3>
      <div className="flex gap-4">
        <div className="flex-1">
          <p className="text-[10px] text-gray-500 mb-1">الرصيد النقدي</p>
          <p className="text-sm font-bold text-white">{balance.toLocaleString()} AED</p>
        </div>
        <div className="flex-1">
          <p className="text-[10px] text-gray-500 mb-1">قيمة الذهب</p>
          <p className="text-sm font-bold text-yellow-500">{currentGoldValue.toLocaleString()} AED</p>
        </div>
      </div>
    </GlassCard>

    <div className="flex gap-2 mb-6 bg-white/5 p-1 rounded-xl">
      <button 
        onClick={() => setActiveTab('overview')} 
        className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'overview' ? 'bg-yellow-500 text-black' : 'text-gray-400'}`}
      >
        توزيع الأصول
      </button>
      <button 
        onClick={() => setActiveTab('history')} 
        className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'history' ? 'bg-yellow-500 text-black' : 'text-gray-400'}`}
      >
        سجل العمليات
      </button>
    </div>

    {activeTab === 'overview' ? (
      <>
        <div className="h-48 w-full relative mb-8">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={[
                  { name: 'نقد', value: balance, color: '#FFFFFF' },
                  { name: 'ذهب', value: currentGoldValue, color: '#FFD700' }
                ]}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                <Cell fill="#FFFFFF" stroke="rgba(0,0,0,0)" />
                <Cell fill="#FFD700" stroke="rgba(0,0,0,0)" />
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-gray-400 text-[10px]">الذهب</span>
            <span className="font-bold text-lg text-yellow-500">{goldHoldings.toLocaleString()} <span className="text-[8px]">جم</span></span>
          </div>
        </div>

        <div className="flex gap-4 mb-8">
          <Button onClick={onAdd} className="flex-1 bg-yellow-500 text-black border-none py-3 flex items-center justify-center gap-2">
            <TrendingUp className="w-4 h-4" /> تداول الآن
          </Button>
          <Button onClick={() => navigate('smart-gold')} className="flex-1 bg-white/10 hover:bg-white/20 text-white border-none py-3 flex items-center justify-center gap-2">
            <Calculator className="w-4 h-4" /> استثمار ذكي
          </Button>
        </div>

        <h3 className="text-lg font-medium mb-4">الأصول</h3>
        <div className="flex flex-col gap-3 mb-8">
          <div className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5">
                <div className="w-3 h-3 rounded-full bg-white" />
              </div>
              <div>
                <span className="font-medium block">الرصيد النقدي</span>
                <span className="text-xs text-gray-400">AED</span>
              </div>
            </div>
            <div className="text-end">
              <p className="font-medium">{balance.toLocaleString()} AED</p>
            </div>
          </div>
          <div className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5">
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
              </div>
              <div>
                <span className="font-medium block">سبائك ذهب</span>
                <span className="text-xs text-gray-400">{goldHoldings.toLocaleString()} جرام</span>
              </div>
            </div>
            <div className="text-end">
              <p className="font-medium">{currentGoldValue.toLocaleString()} AED</p>
            </div>
          </div>
        </div>
      </>
    ) : (
      <div className="flex flex-col gap-4">
        {transactions.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
              <History className="w-8 h-8 text-gray-600" />
            </div>
            <p className="text-gray-500 text-sm">لا توجد عمليات سابقة</p>
          </div>
        ) : (
          transactions.map((tx, i) => (
            <GlassCard key={i} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'buy' ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                  {tx.type === 'buy' ? <TrendingUp className="w-5 h-5 text-green-500" /> : <TrendingDown className="w-5 h-5 text-red-500" />}
                </div>
                <div>
                  <p className="font-bold text-sm">{tx.type === 'buy' ? 'شراء' : 'بيع'} {tx.asset}</p>
                  <p className="text-[10px] text-gray-500">{tx.date}</p>
                </div>
              </div>
              <div className="text-end">
                <p className={`font-bold text-sm ${tx.type === 'buy' ? 'text-red-400' : 'text-green-400'}`}>
                  {tx.type === 'buy' ? '-' : '+'}{tx.total.toLocaleString()} AED
                </p>
                <p className="text-[10px] text-gray-500">{tx.amount} جرام</p>
              </div>
            </GlassCard>
          ))
        )}
      </div>
    )}
  </motion.div>
  );
};

const SettingsScreen = ({ navigate }: { navigate: (s: Screen) => void }) => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [biometrics, setBiometrics] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-full p-6 pt-12 pb-24 overflow-y-auto"
    >
      <h2 className="text-2xl font-bold mb-8">الإعدادات</h2>

      <div className="flex items-center gap-4 mb-8 bg-white/5 p-4 rounded-2xl border border-white/5">
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-500 to-yellow-200 flex items-center justify-center text-black font-bold text-xl">
          أ م
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg">أحمد محمد</h3>
          <p className="text-gray-400 text-sm">ahmed@example.com</p>
        </div>
        <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
          <Settings className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      <h3 className="text-sm font-medium text-gray-400 mb-3 px-2">إعدادات الحساب</h3>
      <div className="flex flex-col gap-2 mb-6">
        {[
          { icon: User, label: 'المعلومات الشخصية' },
          { icon: CreditCard, label: 'طرق الدفع والبطاقات' },
          { icon: Lock, label: 'تغيير كلمة المرور' },
        ].map((item, i) => (
          <GlassCard key={i} className="flex items-center justify-between p-4 hover:bg-white/10 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                <item.icon className="w-4 h-4 text-gray-300" />
              </div>
              <span className="font-medium">{item.label}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-500" />
          </GlassCard>
        ))}
      </div>

      <h3 className="text-sm font-medium text-gray-400 mb-3 px-2">التفضيلات</h3>
      <div className="flex flex-col gap-2 mb-8">
        <GlassCard className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
              <BellRing className="w-4 h-4 text-gray-300" />
            </div>
            <span className="font-medium">الإشعارات</span>
          </div>
          <button 
            onClick={() => setNotifications(!notifications)}
            className={`w-12 h-6 rounded-full transition-colors relative ${notifications ? 'bg-yellow-500' : 'bg-gray-600'}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${notifications ? 'left-0.5 translate-x-6' : 'left-0.5'}`} />
          </button>
        </GlassCard>
        
        <GlassCard className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
              <Lock className="w-4 h-4 text-gray-300" />
            </div>
            <span className="font-medium">تسجيل الدخول بالبصمة</span>
          </div>
          <button 
            onClick={() => setBiometrics(!biometrics)}
            className={`w-12 h-6 rounded-full transition-colors relative ${biometrics ? 'bg-yellow-500' : 'bg-gray-600'}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${biometrics ? 'left-0.5 translate-x-6' : 'left-0.5'}`} />
          </button>
        </GlassCard>
      </div>

      <Button onClick={() => navigate('welcome')} variant="outline" className="mt-auto text-red-500 border-red-500/30 hover:bg-red-500/10 py-4">تسجيل الخروج</Button>
    </motion.div>
  );
};

const ScannerScreen = ({ navigate }: { navigate: (s: Screen) => void }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleScan = () => {
    setIsScanning(true);
    setResult(null);
    // Simulate scanning process
    setTimeout(() => {
      setIsScanning(false);
      setResult('تم التعرف على القطعة: سبيكة ذهب عيار 24 بوزن 10 جرام. النقاء: 99.99%. القيمة التقديرية: 850 USD.');
    }, 3000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col h-full p-6 pt-12 pb-24 overflow-y-auto"
    >
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('home')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
          <ChevronRight className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold">فحص المجوهرات</h2>
      </div>

      <GlassCard className="flex flex-col items-center justify-center p-8 mb-6 text-center relative overflow-hidden min-h-[300px]">
        {isScanning ? (
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <ScanLine className="w-20 h-20 text-yellow-500 animate-pulse" />
              <div className="absolute inset-0 border-2 border-yellow-500 rounded-lg animate-ping opacity-20"></div>
            </div>
            <p className="text-yellow-500 font-medium animate-pulse">جاري تحليل القطعة...</p>
          </div>
        ) : result ? (
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-2">
              <Diamond className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="text-xl font-bold text-green-500">تم الفحص بنجاح</h3>
            <p className="text-gray-300 leading-relaxed">{result}</p>
            <Button onClick={() => setResult(null)} variant="outline" className="mt-4">فحص قطعة أخرى</Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-2">
              <Camera className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold">جاهز للفحص؟</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-[250px]">
              وجه الكاميرا نحو قطعة الذهب أو المجوهرات في إضاءة جيدة للحصول على أفضل النتائج.
            </p>
            <Button onClick={handleScan} className="mt-4 w-full flex items-center justify-center gap-2">
              <ScanLine className="w-5 h-5" />
              بدء الفحص
            </Button>
          </div>
        )}
      </GlassCard>

      <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl">
        <h4 className="font-medium text-blue-400 mb-2 flex items-center gap-2">
          <Activity className="w-4 h-4" />
          كيف يعمل الفحص الذكي؟
        </h4>
        <p className="text-sm text-gray-300 leading-relaxed">
          يستخدم التطبيق تقنيات الذكاء الاصطناعي لتحليل الصور والتعرف على الأختام والعلامات المميزة للمجوهرات لتقدير العيار والوزن التقريبي.
        </p>
      </div>
    </motion.div>
  );
};

const DiamondScreen = ({ navigate }: { navigate: (s: Screen) => void }) => {
  const [carat, setCarat] = useState<string>('1.0');
  const [color, setColor] = useState('d');
  const [clarity, setClarity] = useState('fl');
  const [cut, setCut] = useState('excellent');
  
  // Simulated price calculation
  const calculatePrice = () => {
    let basePrice = 5000;
    const caratValue = parseFloat(carat) || 0;
    
    // Carat multiplier (exponential)
    basePrice = basePrice * Math.pow(caratValue, 1.5);
    
    // Color multiplier
    const colorMultipliers: Record<string, number> = { d: 1.2, e: 1.1, f: 1.0, g: 0.9 };
    basePrice *= colorMultipliers[color] || 1;
    
    // Clarity multiplier
    const clarityMultipliers: Record<string, number> = { fl: 1.3, if: 1.2, vvs1: 1.1, vs1: 1.0 };
    basePrice *= clarityMultipliers[clarity] || 1;
    
    // Cut multiplier
    const cutMultipliers: Record<string, number> = { excellent: 1.2, very_good: 1.1, good: 1.0, fair: 0.8 };
    basePrice *= cutMultipliers[cut] || 1;
    
    return basePrice;
  };

  const estimatedPrice = calculatePrice();

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col h-full p-6 pt-12 pb-24 overflow-y-auto"
    >
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('home')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
          <ChevronRight className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold">تقييم الألماس الذكي</h2>
      </div>

      <GlassCard className="mb-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-500" />
        <div className="flex justify-center mb-6 mt-2">
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-400/20 blur-xl rounded-full" />
            <Diamond className="w-20 h-20 text-cyan-400 relative z-10 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" strokeWidth={1} />
          </div>
        </div>
        
        <div className="flex flex-col gap-5">
          <div>
            <label className="text-sm font-medium text-gray-300 mb-2 block">الوزن (Carat)</label>
            <div className="relative">
              <Input 
                placeholder="مثال: 1.5" 
                type="number" 
                value={carat}
                onChange={(e) => setCarat(e.target.value)}
                className="pl-12"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">ct</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">اللون (Color)</label>
              <select 
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyan-500/50 appearance-none"
              >
                <option value="d" className="bg-dk-black">D (عديم اللون تماماً)</option>
                <option value="e" className="bg-dk-black">E (عديم اللون)</option>
                <option value="f" className="bg-dk-black">F (عديم اللون)</option>
                <option value="g" className="bg-dk-black">G (شبه عديم اللون)</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">النقاء (Clarity)</label>
              <select 
                value={clarity}
                onChange={(e) => setClarity(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyan-500/50 appearance-none"
              >
                <option value="fl" className="bg-dk-black">FL (خالي من الشوائب)</option>
                <option value="if" className="bg-dk-black">IF (خالي داخلياً)</option>
                <option value="vvs1" className="bg-dk-black">VVS1 (شوائب دقيقة جداً)</option>
                <option value="vs1" className="bg-dk-black">VS1 (شوائب دقيقة)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-300 mb-2 block">القطع (Cut)</label>
            <select 
              value={cut}
              onChange={(e) => setCut(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyan-500/50 appearance-none"
            >
              <option value="excellent" className="bg-dk-black">Excellent (ممتاز)</option>
              <option value="very_good" className="bg-dk-black">Very Good (جيد جداً)</option>
              <option value="good" className="bg-dk-black">Good (جيد)</option>
              <option value="fair" className="bg-dk-black">Fair (مقبول)</option>
            </select>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="text-center bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/20 mb-6">
        <p className="text-gray-400 text-sm mb-2">السعر التقديري (USD)</p>
        <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
          ${estimatedPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}
        </p>
        <p className="text-xs text-gray-500 mt-3">
          * هذا السعر تقديري بناءً على أسعار السوق الحالية وقد يختلف السعر الفعلي.
        </p>
      </GlassCard>
      
      <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 shadow-[0_0_15px_rgba(34,211,238,0.3)] text-white" fullWidth>
        تحليل بالذكاء الاصطناعي <Bot className="w-4 h-4 ms-2" />
      </Button>
    </motion.div>
  );
};

const SmartGoldScreen = ({ navigate, onPurchase }: { navigate: (s: Screen) => void, onPurchase?: (p: any) => void }) => {
  const [weight, setWeight] = useState('10');
  const [carat, setCarat] = useState('21');
  const [makingCost, setMakingCost] = useState('20');
  const [country, setCountry] = useState('UAE');
  const [mode, setMode] = useState<'invest' | 'decorate'>('invest');
  const [goldType, setGoldType] = useState<'new' | 'used'>('new');
  const [smartBuyer, setSmartBuyer] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);
  const [shopPrice, setShopPrice] = useState('');

  const basePrices: Record<string, Record<string, number>> = {
    'UAE': { '24': 285, '22': 264, '21': 252, '18': 216 },
    'KSA': { '24': 290, '22': 268, '21': 256, '18': 220 },
    'EGY': { '24': 3800, '22': 3500, '21': 3350, '18': 2870 }
  };

  const currency: Record<string, string> = { 'UAE': 'AED', 'KSA': 'SAR', 'EGY': 'EGP' };

  const avgMakingCost: Record<string, Record<string, number>> = {
    'UAE': { 'invest': 10, 'decorate': 25 },
    'KSA': { 'invest': 15, 'decorate': 35 },
    'EGY': { 'invest': 80, 'decorate': 180 }
  };

  const currentBasePrice = basePrices[country][carat];
  const currentAvgMakingCost = avgMakingCost[country][mode];
  
  const w = parseFloat(weight) || 0;
  const mc = goldType === 'used' ? 0 : (parseFloat(makingCost) || 0);

  const priceWithoutAdditions = currentBasePrice * w;
  const totalMakingCost = mc * w;
  const totalPrice = priceWithoutAdditions + totalMakingCost;
  
  const finalPriceWithVat = totalPrice * 1.05; // 5% VAT

  // Fairness Checker logic
  const sPrice = parseFloat(shopPrice) || 0;
  const theoreticalPrice = finalPriceWithVat;
  const priceDiff = sPrice - theoreticalPrice;
  const priceDiffPercent = (priceDiff / theoreticalPrice) * 100;

  let fairnessMessage = '';
  let fairnessColor = '';
  let fairnessIcon = null;

  if (sPrice > 0) {
    if (priceDiffPercent < 2) {
      fairnessMessage = 'سعر ممتاز ومناسب ✅';
      fairnessColor = 'text-green-500';
      fairnessIcon = <CheckCircle2 className="w-5 h-5" />;
    } else if (priceDiffPercent < 7) {
      fairnessMessage = 'السعر مقبول ⚠️';
      fairnessColor = 'text-orange-500';
      fairnessIcon = <AlertTriangle className="w-5 h-5" />;
    } else {
      fairnessMessage = 'السعر مبالغ فيه! ❌';
      fairnessColor = 'text-red-500';
      fairnessIcon = <XCircle className="w-5 h-5" />;
    }
  }

  const handleSavePurchase = () => {
    if (onPurchase) {
      const today = new Date().toISOString().split('T')[0];
      onPurchase({
        asset: `ذهب عيار ${carat}`,
        weight: w,
        pricePerGram: currentBasePrice + mc,
        total: totalPrice,
        date: today,
        requestDate: today,
        currentPrice: currentBasePrice
      });
      navigate('wallet');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col h-full p-6 pt-12 pb-24 overflow-y-auto no-scrollbar"
    >
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('home')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
          <ChevronRight className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold">حاسبة الذهب الذكية</h2>
      </div>

      {/* Mode Selection */}
      <div className="flex gap-2 mb-6">
        <button onClick={() => setMode('invest')} className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 border ${mode === 'invest' ? 'bg-blue-500/20 border-blue-500 text-blue-400' : 'bg-white/5 border-transparent text-gray-400'}`}>
          <TrendingUp className="w-4 h-4" /> سبائك (استثمار)
        </button>
        <button onClick={() => setMode('decorate')} className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 border ${mode === 'decorate' ? 'bg-pink-500/20 border-pink-500 text-pink-400' : 'bg-white/5 border-transparent text-gray-400'}`}>
          <ShoppingBag className="w-4 h-4" /> مجوهرات (زينة)
        </button>
      </div>

      {/* Comparison Tip */}
      <div className="bg-white/5 border border-white/10 p-4 rounded-xl mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Info className="w-4 h-4 text-yellow-500" />
          <h4 className="text-sm font-bold">مقارنة سريعة</h4>
        </div>
        <p className="text-xs text-gray-400 leading-relaxed">
          {mode === 'invest' 
            ? 'السبائك تمتاز بمصنعية منخفضة جداً (5-15 درهم) مما يجعلها الخيار الأفضل لحفظ القيمة والربح السريع.' 
            : 'المجوهرات تمتاز بجمال التصميم ولكن مصنعيتها عالية (20-50 درهم) مما يقلل من صافي الربح عند البيع.'}
        </p>
      </div>

      {/* Inputs */}
      <GlassCard className="mb-6 flex flex-col gap-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="text-xs text-gray-400 mb-1 block">الوزن (جرام)</label>
            <Input type="number" placeholder="أدخل الوزن" value={weight} onChange={(e) => setWeight(e.target.value)} />
          </div>
          <div className="flex-1">
            <label className="text-xs text-gray-400 mb-1 block">العيار</label>
            <select value={carat} onChange={(e) => setCarat(e.target.value)} className="w-full bg-dk-black border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-yellow-500/50 appearance-none">
              <option value="24">عيار 24</option>
              <option value="22">عيار 22</option>
              <option value="21">عيار 21</option>
              <option value="18">عيار 18</option>
            </select>
          </div>
        </div>
        <div>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <label className="text-xs text-gray-400">المصنعية للجرام ({currency[country]})</label>
            <span className="text-sm font-bold text-yellow-500">{makingCost} {currency[country]}</span>
          </div>
          <div className="relative pt-2 pb-6">
            <div className="absolute top-2 left-0 w-full h-2 rounded-lg bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 opacity-20" />
            <input 
              type="range" 
              min="5" 
              max="100" 
              value={makingCost} 
              onChange={(e) => setMakingCost(e.target.value)}
              className="relative w-full h-2 bg-transparent rounded-lg appearance-none cursor-pointer accent-yellow-500"
            />
            <div className="flex justify-between mt-2 text-[10px] text-gray-500 px-1">
              <span>5 {currency[country]}</span>
              <span>50 {currency[country]}</span>
              <span>100 {currency[country]}</span>
            </div>
            <div className="flex justify-between mt-1 text-[8px] text-gray-600 px-1">
              <span>مصنعية منخفضة</span>
              <span>متوسطة</span>
              <span>مصنعية مرتفعة</span>
            </div>
          </div>
        </div>
        </div>
      </GlassCard>

      {/* Fairness Checker */}
      <GlassCard className="mb-6 border-blue-500/30">
        <h4 className="text-sm font-bold mb-3 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-blue-400" /> كاشف السعر المبالغ فيه
        </h4>
        <div className="flex gap-3 mb-3">
          <Input 
            placeholder="أدخل السعر المعروض في المحل" 
            type="number" 
            value={shopPrice} 
            onChange={(e) => setShopPrice(e.target.value)} 
          />
        </div>
        {sPrice > 0 && (
          <div className={`p-3 rounded-xl flex items-center gap-3 ${fairnessColor} bg-white/5 border border-white/10`}>
            {fairnessIcon}
            <div>
              <p className="text-sm font-bold">{fairnessMessage}</p>
              <p className="text-[10px] opacity-70">
                {priceDiffPercent > 0 
                  ? `أعلى من السعر العادل بـ ${priceDiff.toFixed(0)} ${currency[country]} (${priceDiffPercent.toFixed(1)}%)`
                  : 'السعر ممتاز وأقل من المتوقع!'}
              </p>
            </div>
          </div>
        )}
      </GlassCard>

      {/* Results Summary */}
      <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-2xl p-6 border border-yellow-500/20 mb-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-400">السعر العادل الإجمالي</span>
          <span className="text-2xl font-bold text-gold-gradient">{finalPriceWithVat.toLocaleString(undefined, {maximumFractionDigits: 0})} {currency[country]}</span>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">سعر الذهب الصافي</span>
            <span>{priceWithoutAdditions.toLocaleString()} {currency[country]}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">إجمالي المصنعية</span>
            <span>{totalMakingCost.toLocaleString()} {currency[country]}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">ضريبة القيمة المضافة (5%)</span>
            <span>{(totalPrice * 0.05).toLocaleString()} {currency[country]}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button fullWidth onClick={() => setShowInvoice(true)} variant="secondary">
          <Download className="w-4 h-4" /> عرض الفاتورة
        </Button>
        <Button fullWidth onClick={handleSavePurchase}>
          <Wallet className="w-4 h-4" /> إضافة للمحفظة
        </Button>
      </div>

      {/* Smart Invoice Modal */}
      <AnimatePresence>
        {showInvoice && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white text-black w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="bg-gray-100 p-6 text-center border-b border-dashed border-gray-300">
                <h3 className="text-xl font-bold uppercase tracking-widest">Dubai Karat</h3>
                <p className="text-xs text-gray-500">فاتورة تقديرية ذكية</p>
              </div>
              
              <div className="p-8 flex flex-col gap-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">التاريخ:</span>
                  <span className="font-medium">{new Date().toLocaleDateString('ar-AE')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">النوع:</span>
                  <span className="font-medium">ذهب عيار {carat}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">الوزن:</span>
                  <span className="font-medium">{w} جرام</span>
                </div>
                
                <div className="h-px bg-gray-200 my-2" />
                
                <div className="flex justify-between text-sm">
                  <span>سعر الذهب:</span>
                  <span>{priceWithoutAdditions.toLocaleString()} {currency[country]}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>المصنعية:</span>
                  <span>{totalMakingCost.toLocaleString()} {currency[country]}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>الضريبة:</span>
                  <span>{(totalPrice * 0.05).toLocaleString()} {currency[country]}</span>
                </div>
                
                <div className="h-px bg-gray-200 my-2" />
                
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">الإجمالي:</span>
                  <span className="font-bold text-2xl">{finalPriceWithVat.toLocaleString()} {currency[country]}</span>
                </div>
              </div>
              
              <div className="p-6 bg-gray-50 flex gap-3">
                <Button fullWidth onClick={() => setShowInvoice(false)}>إغلاق</Button>
                <Button fullWidth variant="secondary" onClick={() => window.print()}>طباعة</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const InvestmentPlanScreen = ({ navigate }: { navigate: (s: Screen) => void }) => {
  const [monthlyAmount, setMonthlyAmount] = useState(1000);
  const [years, setYears] = useState(1);
  const currentPrice = 285; // Mock price

  const totalGrams = (monthlyAmount / currentPrice) * 12 * years;
  const totalInvested = monthlyAmount * 12 * years;
  const expectedValue = totalGrams * currentPrice * 1.15; // Assuming 15% growth

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-24">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('home')} className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
          <ArrowRight className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold text-gold-gradient">خطة ادخار الذهب</h2>
      </div>

      <GlassCard className="mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <h3 className="font-bold">استثمار ذكي وشهري</h3>
            <p className="text-sm text-gray-400">حول مدخراتك إلى ذهب حقيقي</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm text-gray-400">المبلغ الشهري (درهم)</label>
              <span className="text-blue-500 font-bold">{monthlyAmount} AED</span>
            </div>
            <input 
              type="range" min="100" max="10000" step="100"
              value={monthlyAmount} onChange={(e) => setMonthlyAmount(Number(e.target.value))}
              className="w-full accent-blue-500"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm text-gray-400">مدة الادخار (سنوات)</label>
              <span className="text-blue-500 font-bold">{years} {years === 1 ? 'سنة' : 'سنوات'}</span>
            </div>
            <input 
              type="range" min="1" max="10" step="1"
              value={years} onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-blue-500"
            />
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <GlassCard className="border-blue-500/20">
          <p className="text-xs text-gray-400 mb-1">إجمالي الجرامات</p>
          <p className="text-xl font-bold text-blue-500">{totalGrams.toFixed(2)} g</p>
        </GlassCard>
        <GlassCard className="border-green-500/20">
          <p className="text-xs text-gray-400 mb-1">القيمة المتوقعة</p>
          <p className="text-xl font-bold text-green-500">{expectedValue.toLocaleString(undefined, { maximumFractionDigits: 0 })} AED</p>
        </GlassCard>
      </div>

      <GlassCard className="bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/30 mb-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-400">إجمالي ما ستدفعه</span>
          <span className="font-bold">{totalInvested.toLocaleString()} AED</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-400">الربح المتوقع (15%+)</span>
          <span className="font-bold text-green-500">{(expectedValue - totalInvested).toLocaleString(undefined, { maximumFractionDigits: 0 })} AED</span>
        </div>
      </GlassCard>

      <Button fullWidth className="bg-blue-600 hover:bg-blue-700">
        ابدأ خطة الادخار الآن
      </Button>
    </motion.div>
  );
};

const GoldShopsScreen = ({ navigate, onSelectShop }: { navigate: (s: Screen) => void, onSelectShop: (shop: any) => void }) => {
  const [selectedEmirate, setSelectedEmirate] = useState('دبي');
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [searchQuery, setSearchQuery] = useState('');

  const emirates = ['دبي', 'أبوظبي', 'الشارقة', 'عجمان', 'رأس الخيمة', 'الفجيرة', 'أم القيوين'];
  const categories = ['الكل', 'الأرخص', 'سبائك وليرات', 'ماركات شهيرة'];

  const allShops = [
    { id: 1, name: 'مجوهرات داماس', emirate: 'دبي', area: 'سوق الذهب', rating: 4.8, reviews: 1250, status: 'open', tags: ['ماركات شهيرة'], priceLevel: 'high', offer: 'خصم 10% على المصنعية', bestFor: 'مجوهرات فاخرة' },
    { id: 2, name: 'مالابار جولد', emirate: 'دبي', area: 'ديرة', rating: 4.9, reviews: 3400, status: 'open', tags: ['ماركات شهيرة', 'سبائك وليرات'], priceLevel: 'medium', offer: 'هدايا ذهبية عند الشراء بقيمة 5000', bestFor: 'سبائك وعملات' },
    { id: 3, name: 'مجوهرات الفردان', emirate: 'أبوظبي', area: 'شارع حمدان', rating: 4.7, reviews: 890, status: 'closed', tags: ['ماركات شهيرة'], priceLevel: 'high', offer: null, bestFor: 'أطقم زفاف' },
    { id: 4, name: 'سوق الذهب المركزي', emirate: 'الشارقة', area: 'المجاز', rating: 4.6, reviews: 5600, status: 'open', tags: ['الأرخص', 'سبائك وليرات'], priceLevel: 'low', offer: 'أقل سعر مصنعية في الشارقة', bestFor: 'سبائك وليرات' },
    { id: 5, name: 'مجوهرات جوي ألوكاس', emirate: 'دبي', area: 'بر دبي', rating: 4.8, reviews: 2100, status: 'open', tags: ['ماركات شهيرة'], priceLevel: 'medium', offer: 'استبدال الذهب القديم بدون خصم', bestFor: 'تبادل الذهب' },
    { id: 6, name: 'مجوهرات كنز', emirate: 'دبي', area: 'سوق الذهب', rating: 4.5, reviews: 450, status: 'open', tags: ['الأرخص'], priceLevel: 'low', offer: 'تخفيضات موسمية', bestFor: 'ذهب عيار 21' },
    { id: 7, name: 'مجوهرات الرميزان', emirate: 'الشارقة', area: 'السوق المركزي', rating: 4.7, reviews: 1800, status: 'open', tags: ['سبائك وليرات', 'الأرخص'], priceLevel: 'low', offer: 'أسعار خاصة للسبائك الكبيرة', bestFor: 'ليرات ذهبية' },
    { id: 8, name: 'مجوهرات ليالي', emirate: 'أبوظبي', area: 'ياس مول', rating: 4.8, reviews: 670, status: 'open', tags: ['ماركات شهيرة'], priceLevel: 'high', offer: 'تقسيط بدون فوائد', bestFor: 'خواتم ألماس' },
    { id: 9, name: 'مجوهرات سكاي', emirate: 'عجمان', area: 'سوق الذهب', rating: 4.4, reviews: 320, status: 'open', tags: ['الأرخص'], priceLevel: 'low', offer: 'هدايا فورية', bestFor: 'ذهب عيار 18' },
    { id: 10, name: 'مجوهرات بيور جولد', emirate: 'رأس الخيمة', area: 'المنار مول', rating: 4.6, reviews: 410, status: 'open', tags: ['ماركات شهيرة'], priceLevel: 'medium', offer: 'ضمان مدى الحياة', bestFor: 'مجوهرات يومية' },
  ];

  const filteredShops = allShops.filter(shop => {
    const matchesEmirate = shop.emirate === selectedEmirate;
    const matchesCategory = selectedCategory === 'الكل' || shop.tags.includes(selectedCategory);
    const matchesSearch = shop.name.includes(searchQuery) || shop.area.includes(searchQuery);
    return matchesEmirate && matchesCategory && matchesSearch;
  });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-24 flex flex-col h-full overflow-hidden">
      <div className="p-6 pb-2">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate('home')} className="p-2 bg-white/5 rounded-full hover:bg-white/10">
            <ArrowRight className="w-6 h-6" />
          </button>
          <h2 className="text-2xl font-bold text-gold-gradient">دليل محلات الذهب</h2>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="ابحث عن محل أو منطقة..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-yellow-500/50 transition-colors"
          />
        </div>

        {/* Emirate Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
          {emirates.map(emirate => (
            <button
              key={emirate}
              onClick={() => setSelectedEmirate(emirate)}
              className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${selectedEmirate === emirate ? 'bg-yellow-500 text-black' : 'bg-white/5 text-gray-400'}`}
            >
              {emirate}
            </button>
          ))}
        </div>

        {/* Market Comparison Card */}
        <GlassCard className="mb-6 bg-gradient-to-br from-dk-black to-dk-black/40 border-white/5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-bold text-gray-300">مقارنة الأسواق (متوسط المصنعية)</h3>
            <TrendingUp className="w-4 h-4 text-yellow-500" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { name: 'دبي', price: 'منخفضة', color: 'text-green-500' },
              { name: 'أبوظبي', price: 'متوسطة', color: 'text-yellow-500' },
              { name: 'الشارقة', price: 'منخفضة جداً', color: 'text-cyan-500' },
            ].map(m => (
              <div key={m.name} className="bg-white/5 p-2 rounded-lg text-center">
                <p className="text-[8px] text-gray-500 mb-1">{m.name}</p>
                <p className={`text-[10px] font-bold ${m.color}`}>{m.price}</p>
              </div>
            ))}
          </div>
          <p className="text-[8px] text-gray-500 mt-3 text-center italic">تعتبر الشارقة ودبي الأفضل لشراء السبائك والليرات.</p>
        </GlassCard>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-[10px] font-bold whitespace-nowrap transition-all border ${selectedCategory === cat ? 'border-yellow-500 text-yellow-500 bg-yellow-500/10' : 'border-white/10 text-gray-500'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 space-y-4">
        {filteredShops.length > 0 ? (
          filteredShops.map(shop => (
            <GlassCard 
              key={shop.id} 
              onClick={() => {
                onSelectShop(shop);
                navigate('shop-details');
              }}
              className="hover:border-yellow-500/30 transition-colors"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center relative">
                    <ShoppingBag className="w-6 h-6 text-yellow-500" />
                    {shop.priceLevel === 'low' && (
                      <div className="absolute -top-1 -right-1 bg-green-500 text-[8px] font-bold px-1.5 py-0.5 rounded-full text-white">
                        أرخص
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{shop.name}</h4>
                    <p className="text-[10px] text-gray-400">{shop.area} • {shop.emirate}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      <span className="text-[10px] font-medium">{shop.rating} ({shop.reviews})</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className={`text-[8px] px-2 py-0.5 rounded-full ${shop.status === 'open' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                    {shop.status === 'open' ? 'مفتوح' : 'مغلق'}
                  </span>
                  {shop.tags.includes('سبائك وليرات') && (
                    <div className="flex items-center gap-1 text-cyan-500">
                      <Coins className="w-3 h-3" />
                      <span className="text-[8px] font-bold">سبائك</span>
                    </div>
                  )}
                </div>
              </div>

              {shop.offer && (
                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-2 flex items-center gap-2 mb-3">
                  <Tag className="w-3 h-3 text-yellow-500" />
                  <span className="text-[10px] text-yellow-500 font-bold">{shop.offer}</span>
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <span className="text-[10px] text-gray-500">الأفضل لـ: <span className="text-gray-300">{shop.bestFor}</span></span>
                <ChevronLeft className="w-4 h-4 text-gray-500" />
              </div>
            </GlassCard>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-50">
            <Search className="w-12 h-12 mb-4" />
            <p>لا توجد نتائج تطابق بحثك في {selectedEmirate}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const ShopDetailsScreen = ({ shop, navigate }: { shop: any, navigate: (s: Screen) => void }) => {
  if (!shop) return null;

  const experiences = [
    { id: 1, user: 'أحمد م.', rating: 5, comment: 'أفضل مكان لشراء الليرات الذهبية في دبي. تعامل راقي وسعر مصنعية منافس جداً.', date: 'منذ يومين' },
    { id: 2, user: 'سارة ل.', rating: 4, comment: 'المحل مزدحم دائماً لكن بضاعتهم ممتازة. اشتريت طقم عيار 21 وكان السعر عادلاً.', date: 'منذ أسبوع' },
    { id: 3, user: 'محمد خ.', rating: 5, comment: 'أنصح به للمستثمرين، لديهم شفافية عالية في عرض أسعار السبائك والضريبة.', date: 'منذ شهر' },
  ];

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="pb-24 flex flex-col h-full overflow-y-auto no-scrollbar">
      <div className="relative h-64">
        <img src={`https://picsum.photos/seed/${shop.id}/800/600`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-dk-black via-dk-black/20 to-transparent" />
        <button onClick={() => navigate('gold-shops')} className="absolute top-12 right-6 p-2 bg-black/50 backdrop-blur-md rounded-full">
          <ArrowRight className="w-6 h-6" />
        </button>
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center gap-2 mb-2">
            {shop.tags.map((tag: string) => (
              <span key={tag} className="text-[8px] font-bold px-2 py-0.5 bg-yellow-500 text-black rounded-full uppercase tracking-wider">{tag}</span>
            ))}
          </div>
          <h2 className="text-3xl font-bold mb-1">{shop.name}</h2>
          <p className="text-sm text-gray-300 flex items-center gap-1">
            <MapPin className="w-4 h-4 text-yellow-500" /> {shop.area}، {shop.emirate}
          </p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/5 p-3 rounded-2xl text-center">
            <p className="text-[10px] text-gray-400 mb-1">التقييم</p>
            <p className="font-bold text-yellow-500 flex items-center justify-center gap-1">
              {shop.rating} <Star className="w-3 h-3 fill-yellow-500" />
            </p>
          </div>
          <div className="bg-white/5 p-3 rounded-2xl text-center">
            <p className="text-[10px] text-gray-400 mb-1">المستوى</p>
            <p className="font-bold text-green-500">{shop.priceLevel === 'low' ? 'اقتصادي' : shop.priceLevel === 'medium' ? 'متوسط' : 'فاخر'}</p>
          </div>
          <div className="bg-white/5 p-3 rounded-2xl text-center">
            <p className="text-[10px] text-gray-400 mb-1">الحالة</p>
            <p className={`font-bold ${shop.status === 'open' ? 'text-green-500' : 'text-red-500'}`}>{shop.status === 'open' ? 'مفتوح' : 'مغلق'}</p>
          </div>
        </div>

        {shop.offer && (
          <GlassCard className="bg-yellow-500/10 border-yellow-500/30">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-500 rounded-xl flex items-center justify-center">
                <Tag className="w-6 h-6 text-black" />
              </div>
              <div>
                <h4 className="font-bold text-yellow-500">عرض حصري</h4>
                <p className="text-xs text-gray-300">{shop.offer}</p>
              </div>
            </div>
          </GlassCard>
        )}

        <div>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-yellow-500" /> لماذا ننصح به؟
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            يعتبر {shop.name} من الوجهات المفضلة في {shop.emirate} خاصة لمن يبحث عن {shop.bestFor}. يتميز المحل بـ {shop.priceLevel === 'low' ? 'أسعار مصنعية منخفضة جداً' : 'جودة تصميمات استثنائية'} وخدمة عملاء متميزة.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-cyan-500" /> تجارب المشترين
          </h3>
          <div className="space-y-4">
            {experiences.map(exp => (
              <div key={exp.id} className="bg-white/5 p-4 rounded-2xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-sm">{exp.user}</span>
                  <span className="text-[10px] text-gray-500">{exp.date}</span>
                </div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < exp.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-600'}`} />
                  ))}
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{exp.comment}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <Button className="flex-1">اتصل الآن</Button>
          <Button variant="outline" className="flex-1">الاتجاهات</Button>
        </div>
      </div>
    </motion.div>
  );
};

const CalculatorScreen = ({ navigate }: { navigate: (s: Screen) => void }) => {
  const [activeTab, setActiveTab] = useState<'invest' | 'zakat'>('zakat');
  
  // Investment State
  const [amount, setAmount] = useState('1000');
  const [asset, setAsset] = useState('gold');
  const [years, setYears] = useState(5);
  
  // Zakat State
  const [goldWeight, setGoldWeight] = useState('0');
  const [silverWeight, setSilverWeight] = useState('0');
  const [cashAmount, setCashAmount] = useState('0');
  
  // Investment calculations
  const rates = { gold: 0.08, silver: 0.06, crypto: 0.25 };
  const currentRate = rates[asset as keyof typeof rates];
  const principal = Number(amount) || 0;
  const finalAmount = principal * Math.pow(1 + currentRate, years);
  const profit = finalAmount - principal;

  const projectionData = Array.from({ length: years + 1 }).map((_, i) => ({
    year: `سنة ${i}`,
    value: Math.round(principal * Math.pow(1 + currentRate, i))
  }));

  // Zakat calculations
  const goldPricePerGram = 75.5; // Example USD price
  const silverPricePerGram = 0.8; // Example USD price
  
  const goldValue = (Number(goldWeight) || 0) * goldPricePerGram;
  const silverValue = (Number(silverWeight) || 0) * silverPricePerGram;
  const cashValue = Number(cashAmount) || 0;
  
  const totalWealth = goldValue + silverValue + cashValue;
  const nisabGoldValue = 85 * goldPricePerGram; // Nisab is 85 grams of gold
  
  const isEligibleForZakat = totalWealth >= nisabGoldValue;
  const zakatAmount = isEligibleForZakat ? totalWealth * 0.025 : 0;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col h-full p-6 pt-12 pb-24 overflow-y-auto"
    >
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('home')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
          <ChevronRight className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold">الحاسبة الذكية</h2>
      </div>

      <div className="flex bg-white/5 rounded-xl p-1 mb-6">
        <button 
          onClick={() => setActiveTab('zakat')}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'zakat' ? 'bg-yellow-500 text-black' : 'text-gray-400'}`}
        >
          حاسبة الزكاة
        </button>
        <button 
          onClick={() => setActiveTab('invest')}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'invest' ? 'bg-yellow-500 text-black' : 'text-gray-400'}`}
        >
          حاسبة الاستثمار
        </button>
      </div>

      {activeTab === 'invest' ? (
        <>
          <GlassCard className="mb-6 flex flex-col gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">اختيار الأصل</label>
              <select 
                value={asset}
                onChange={(e) => setAsset(e.target.value)}
                className="w-full bg-dk-black border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-yellow-500/50 appearance-none"
              >
                <option value="gold">ذهب عيار 24 (عائد متوقع 8%)</option>
                <option value="silver">فضة نقية (عائد متوقع 6%)</option>
                <option value="crypto">بيتكوين (عائد متوقع 25%)</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">مبلغ الاستثمار المبدئي (USD)</label>
              <div className="relative">
                <input 
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-dk-black border border-white/10 rounded-xl py-3 ps-4 pe-16 text-white focus:outline-none focus:border-yellow-500/50"
                />
                <span className="absolute end-4 top-1/2 -translate-y-1/2 text-gray-400">
                  USD
                </span>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-sm text-gray-400">مدة الاستثمار</label>
                <span className="text-yellow-500 font-medium">{years} سنوات</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="20" 
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-yellow-500"
              />
            </div>
          </GlassCard>

          <GlassCard className="mb-6 h-48 p-4">
            <h3 className="text-sm text-gray-400 mb-4">توقعات النمو</h3>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={projectionData}>
                <Line type="monotone" dataKey="value" stroke="#FFD700" strokeWidth={3} dot={{ r: 4, fill: '#FFD700' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(value: number) => [`${value.toLocaleString()} USD`, 'القيمة المتوقعة']}
                />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>

          <GlassCard className="bg-gradient-to-br from-yellow-500/20 to-transparent border-yellow-500/30">
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">إجمالي المبلغ المتوقع</span>
                <span className="font-bold text-xl text-gold-gradient">{finalAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })} USD</span>
              </div>
              <div className="h-px w-full bg-white/10" />
              <div className="flex justify-between items-center">
                <span className="text-gray-400">صافي الربح</span>
                <span className="font-bold text-lg text-green-500">+{profit.toLocaleString(undefined, { maximumFractionDigits: 0 })} USD</span>
              </div>
            </div>
          </GlassCard>
        </>
      ) : (
        <>
          <GlassCard className="mb-6 flex flex-col gap-4">
            <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-xl mb-2">
              <p className="text-sm text-yellow-500/90 leading-relaxed">
                نصاب الزكاة الحالي يعادل 85 جراماً من الذهب الخالص (حوالي {nisabGoldValue.toLocaleString(undefined, { maximumFractionDigits: 0 })} USD). تجب الزكاة بنسبة 2.5% إذا بلغ إجمالي ثروتك النصاب وحال عليها الحول.
              </p>
            </div>
            
            <div>
              <label className="text-sm text-gray-400 mb-1 block">الذهب المملوك (جرام)</label>
              <div className="relative">
                <input 
                  type="number"
                  value={goldWeight}
                  onChange={(e) => setGoldWeight(e.target.value)}
                  className="w-full bg-dk-black border border-white/10 rounded-xl py-3 ps-4 pe-16 text-white focus:outline-none focus:border-yellow-500/50"
                  placeholder="0"
                />
                <span className="absolute end-4 top-1/2 -translate-y-1/2 text-gray-400">g</span>
              </div>
            </div>
            
            <div>
              <label className="text-sm text-gray-400 mb-1 block">الفضة المملوكة (جرام)</label>
              <div className="relative">
                <input 
                  type="number"
                  value={silverWeight}
                  onChange={(e) => setSilverWeight(e.target.value)}
                  className="w-full bg-dk-black border border-white/10 rounded-xl py-3 ps-4 pe-16 text-white focus:outline-none focus:border-yellow-500/50"
                  placeholder="0"
                />
                <span className="absolute end-4 top-1/2 -translate-y-1/2 text-gray-400">g</span>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-1 block">السيولة النقدية والمدخرات (USD)</label>
              <div className="relative">
                <input 
                  type="number"
                  value={cashAmount}
                  onChange={(e) => setCashAmount(e.target.value)}
                  className="w-full bg-dk-black border border-white/10 rounded-xl py-3 ps-4 pe-16 text-white focus:outline-none focus:border-yellow-500/50"
                  placeholder="0"
                />
                <span className="absolute end-4 top-1/2 -translate-y-1/2 text-gray-400">USD</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard className={`border ${isEligibleForZakat ? 'border-green-500/30 bg-gradient-to-br from-green-500/10 to-transparent' : 'border-white/10'}`}>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">إجمالي الثروة المقدرة</span>
                <span className="font-bold text-lg">{totalWealth.toLocaleString(undefined, { maximumFractionDigits: 2 })} USD</span>
              </div>
              <div className="h-px w-full bg-white/10" />
              <div className="flex justify-between items-center">
                <span className="text-gray-400">حالة النصاب</span>
                <span className={`font-bold text-sm ${isEligibleForZakat ? 'text-green-500' : 'text-red-500'}`}>
                  {isEligibleForZakat ? 'بلغت النصاب' : 'لم تبلغ النصاب'}
                </span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-white font-medium">مقدار الزكاة المستحقة</span>
                <span className={`font-bold text-2xl ${isEligibleForZakat ? 'text-green-500' : 'text-gray-500'}`}>
                  {zakatAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })} USD
                </span>
              </div>
            </div>
          </GlassCard>
        </>
      )}
    </motion.div>
  );
};

const AutoInvestScreen = ({ navigate }: { navigate: (s: Screen) => void }) => {
  const [plans, setPlans] = useState([
    { id: 1, asset: 'ذهب عيار 24', amount: 500, frequency: 'شهري', nextDate: '1 أبريل 2026', status: 'active' }
  ]);
  const [amount, setAmount] = useState('500');
  const [frequency, setFrequency] = useState('شهري');
  const [asset, setAsset] = useState('ذهب عيار 24');

  const handleCreatePlan = () => {
    if (!amount) return;
    setPlans([...plans, {
      id: Date.now(),
      asset,
      amount: Number(amount),
      frequency,
      nextDate: 'غداً',
      status: 'active'
    }]);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col h-full p-6 pt-12 pb-24 overflow-y-auto"
    >
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('home')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
          <ChevronRight className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold">الاستثمار الآلي</h2>
      </div>

      <GlassCard className="mb-8 flex flex-col gap-4">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center">
            <RefreshCw className="w-10 h-10 text-blue-500" />
          </div>
        </div>
        
        <div>
          <label className="text-sm text-gray-400 mb-1 block">المبلغ</label>
          <div className="relative">
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-dk-black border border-white/10 rounded-xl py-3 ps-4 pe-16 text-white focus:outline-none focus:border-blue-500/50" 
            />
            <span className="absolute end-4 top-1/2 -translate-y-1/2 text-gray-400">AED</span>
          </div>
        </div>
        
        <div>
          <label className="text-sm text-gray-400 mb-1 block">التكرار</label>
          <select 
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="w-full bg-dk-black border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500/50 appearance-none"
          >
            <option value="يومي">يومي</option>
            <option value="أسبوعي">أسبوعي</option>
            <option value="شهري">شهري</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-gray-400 mb-1 block">الأصل</label>
          <select 
            value={asset}
            onChange={(e) => setAsset(e.target.value)}
            className="w-full bg-dk-black border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500/50 appearance-none"
          >
            <option value="ذهب عيار 24">ذهب عيار 24</option>
            <option value="فضة نقية">فضة نقية</option>
            <option value="بيتكوين">بيتكوين</option>
          </select>
        </div>

        <Button onClick={handleCreatePlan} className="mt-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)] text-white" fullWidth>
          تفعيل الخطة
        </Button>
      </GlassCard>

      <h3 className="text-lg font-medium mb-4">الخطط النشطة</h3>
      <div className="flex flex-col gap-3">
        {plans.map(plan => (
          <GlassCard key={plan.id} className="flex justify-between items-center p-4 border-l-4 border-l-blue-500">
            <div>
              <h4 className="font-medium">{plan.asset}</h4>
              <p className="text-sm text-gray-400">{plan.amount} AED • {plan.frequency}</p>
              <p className="text-xs text-blue-400 mt-1">الموعد القادم: {plan.nextDate}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
              <Settings className="w-5 h-5 text-gray-400" />
            </div>
          </GlassCard>
        ))}
      </div>
    </motion.div>
  );
};

const TradeScreen = ({ navigate, balance, goldHoldings, onTrade }: { navigate: (s: Screen) => void, balance: number, goldHoldings: number, onTrade: (type: 'buy' | 'sell', amount: number, price: number, asset: string) => boolean }) => {
  const [activeAsset, setActiveAsset] = useState('الذهب');
  const [timeframe, setTimeframe] = useState('1d');
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState<string>('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [chartData, setChartData] = useState<{time: string, price: number}[]>([]);

  useEffect(() => {
    // Initial data generation based on asset and timeframe
    const points = timeframe === '1m' ? 60 : timeframe === '5m' ? 60 : timeframe === '1h' ? 24 : 30;
    let basePrice = 2350;
    if (activeAsset === 'الفضة') basePrice = 25;
    if (activeAsset === 'البيتكوين') basePrice = 65000;
    if (activeAsset === 'سوق دبي') basePrice = 4250;
    if (activeAsset === 'سوق أبوظبي') basePrice = 9230;

    const volatility = basePrice * 0.005;
    let current = basePrice - (volatility * points / 2);
    
    const initialData = Array.from({ length: points }).map((_, i) => {
      current += (Math.random() - 0.45) * volatility;
      let timeLabel = '';
      if (timeframe === '1m') timeLabel = `${i}ث`;
      else if (timeframe === '5m') timeLabel = `${i * 5}ث`;
      else if (timeframe === '1h') timeLabel = `${i}:00`;
      else timeLabel = `يوم ${i + 1}`;

      return {
        time: timeLabel,
        price: Number(current.toFixed(2))
      };
    });
    setChartData(initialData);

    // Real-time update interval (every 3 seconds)
    const interval = setInterval(() => {
      setChartData(prev => {
        if (prev.length === 0) return prev;
        const lastPrice = prev[prev.length - 1].price;
        const newPrice = Number((lastPrice + (Math.random() - 0.5) * (basePrice * 0.001)).toFixed(2));
        const now = new Date();
        const newPoint = {
          time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          price: newPrice
        };
        // Keep the same number of points by sliding the window
        return [...prev.slice(1), newPoint];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [activeAsset, timeframe]);

  const currentPrice = chartData.length > 0 ? chartData[chartData.length - 1].price : 0;
  const firstPrice = chartData.length > 0 ? chartData[0].price : 0;
  const change = currentPrice - firstPrice;
  const changePercent = firstPrice !== 0 ? (change / firstPrice) * 100 : 0;

  const handleExecuteTrade = () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) return;
    
    const success = onTrade(tradeType, numAmount, currentPrice, activeAsset);
    if (success) {
      setShowConfirm(true);
      setAmount('');
      setTimeout(() => setShowConfirm(false), 3000);
    } else {
      alert(tradeType === 'buy' ? 'رصيد غير كافٍ' : 'كمية ذهب غير كافية');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-full p-6 pt-12 pb-24 overflow-y-auto no-scrollbar"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">التداول والتحليل</h2>
        <div className="flex gap-2">
          <div className="bg-white/5 px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2">
            <Wallet className="w-3 h-3 text-yellow-500" />
            <span className="text-[10px] font-bold">{balance.toLocaleString()} AED</span>
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-2 scrollbar-hide -mx-6 px-6">
        {['الذهب', 'الفضة', 'البيتكوين', 'سوق دبي', 'سوق أبوظبي'].map((asset) => (
          <button
            key={asset}
            onClick={() => setActiveAsset(asset)}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
              activeAsset === asset 
                ? 'bg-yellow-500 text-black font-medium' 
                : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
            }`}
          >
            {asset}
          </button>
        ))}
      </div>

      <GlassCard className="mb-6 p-6">
        <div className="flex justify-between items-end mb-6">
          <div>
            <p className="text-xs text-gray-400 mb-1">{activeAsset} / AED</p>
            <h3 className="text-3xl font-bold">{currentPrice.toLocaleString()}</h3>
            <p className={`text-sm font-medium mt-1 ${change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {change >= 0 ? '+' : ''}{change.toFixed(2)} ({changePercent.toFixed(2)}%)
            </p>
          </div>
          <div className="flex gap-1 bg-white/5 p-1 rounded-xl">
            {[
              { label: '1د', value: '1m' },
              { label: '5د', value: '5m' },
              { label: '1س', value: '1h' },
              { label: '1ي', value: '1d' }
            ].map((tf) => (
              <button
                key={tf.value}
                onClick={() => setTimeframe(tf.value)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-colors ${
                  timeframe === tf.value ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-48 -mx-6">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={change >= 0 ? '#22c55e' : '#ef4444'} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={change >= 0 ? '#22c55e' : '#ef4444'} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '12px' }}
                itemStyle={{ color: '#FFD700' }}
                labelStyle={{ color: '#888' }}
              />
              <Area type="monotone" dataKey="price" stroke={change >= 0 ? '#22c55e' : '#ef4444'} strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Trading Panel */}
      <GlassCard className="p-6">
        <div className="flex gap-2 mb-6 bg-white/5 p-1 rounded-2xl">
          <button 
            onClick={() => setTradeType('buy')}
            className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${tradeType === 'buy' ? 'bg-green-500 text-white shadow-lg shadow-green-500/20' : 'text-gray-500'}`}
          >
            شراء
          </button>
          <button 
            onClick={() => setTradeType('sell')}
            className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${tradeType === 'sell' ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'text-gray-500'}`}
          >
            بيع
          </button>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <span className="absolute end-4 top-1/2 -translate-y-1/2 text-xs text-gray-500">جرام</span>
            <Input 
              type="number" 
              placeholder="الكمية" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="text-center text-xl font-bold"
            />
          </div>

          <div className="flex justify-between text-xs text-gray-400 px-2">
            <span>الإجمالي المتوقع:</span>
            <span className="font-bold text-white">{(parseFloat(amount || '0') * currentPrice).toLocaleString()} AED</span>
          </div>

          <Button 
            fullWidth 
            onClick={handleExecuteTrade}
            className={tradeType === 'buy' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'}
          >
            {tradeType === 'buy' ? 'تأكيد الشراء' : 'تأكيد البيع'}
          </Button>
          
          <div className="flex justify-between text-[10px] text-gray-500 px-2">
            <span>متاح: {balance.toLocaleString()} AED</span>
            <span>مملوك: {goldHoldings.toLocaleString()} جرام</span>
          </div>
        </div>
      </GlassCard>

      {/* Success Animation Overlay */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
          >
            <GlassCard className="w-full max-w-xs p-8 flex flex-col items-center text-center border-green-500/50">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">تمت العملية بنجاح!</h3>
              <p className="text-sm text-gray-400">تم تحديث محفظتك الاستثمارية فوراً</p>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const NewsScreen = ({ navigate }: { navigate: (s: Screen) => void }) => {
  const [activeCategory, setActiveCategory] = useState('الكل');
  
  const categories = ['الكل', 'الذهب', 'الفضة', 'الأسهم', 'العملات الرقمية'];
  
  const newsItems = [
    { title: 'الذهب يسجل مستوى قياسي جديد وسط توقعات بخفض الفائدة', time: 'قبل ساعتين', category: 'الذهب', img: 'https://picsum.photos/seed/gold/400/200' },
    { title: 'تحليل: هل يستمر صعود الفضة في الربع القادم؟', time: 'قبل 5 ساعات', category: 'الفضة', img: 'https://picsum.photos/seed/silver/400/200' },
    { title: 'سوق دبي المالي يغلق على ارتفاع بدعم من أسهم العقارات', time: 'قبل 6 ساعات', category: 'الأسهم', img: 'https://picsum.photos/seed/dubai/400/200' },
    { title: 'الأسواق تترقب بيانات التضخم الأمريكية', time: 'قبل 8 ساعات', category: 'الكل', img: 'https://picsum.photos/seed/market/400/200' },
    { title: 'البيتكوين يتجاوز حاجز 65 ألف دولار مجدداً', time: 'قبل 12 ساعة', category: 'العملات الرقمية', img: 'https://picsum.photos/seed/bitcoin/400/200' },
  ];

  const filteredNews = activeCategory === 'الكل' 
    ? newsItems 
    : newsItems.filter(item => item.category === activeCategory || item.category === 'الكل');

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-full p-6 pt-12 pb-24 overflow-y-auto"
    >
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('home')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
          <ChevronRight className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold">أخبار السوق</h2>
        <div className="flex-1" />
        <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
          <Bell className="w-5 h-5 text-gray-300" />
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide -mx-6 px-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
              activeCategory === cat 
                ? 'bg-yellow-500 text-black font-medium' 
                : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      
      <div className="flex flex-col gap-4">
        <AnimatePresence mode="popLayout">
          {filteredNews.map((news, i) => (
            <motion.div
              key={news.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <GlassCard className="p-0 overflow-hidden group cursor-pointer">
                <div className="relative h-40 overflow-hidden">
                  <img src={news.img} alt="News" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <span className="absolute bottom-3 right-3 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
                    {news.category === 'الكل' ? 'عاجل' : news.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-medium mb-2 leading-tight group-hover:text-yellow-500 transition-colors">{news.title}</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-400">{news.time}</p>
                    <span className="text-xs text-yellow-500 flex items-center gap-1">
                      اقرأ المزيد <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const CommunityScreen = ({ navigate }: { navigate: (s: Screen) => void }) => {
  const [posts, setPosts] = useState([
    { id: 1, user: 'أحمد س.', content: 'أعتقد أن الذهب سيصل إلى 2400 دولار قريباً. ما رأيكم؟', likes: 24, comments: 5, time: 'قبل ساعة', isLiked: false },
    { id: 2, user: 'سارة م.', content: 'تم تفعيل الاستثمار الآلي للفضة بنجاح! 🚀', likes: 12, comments: 2, time: 'قبل 3 ساعات', isLiked: true },
    { id: 3, user: 'خالد ع.', content: 'هل تنصحون بشراء الألماس كاستثمار طويل الأجل؟', likes: 8, comments: 14, time: 'قبل 5 ساعات', isLiked: false },
  ]);
  const [newPost, setNewPost] = useState('');

  const handleLike = (id: number) => {
    setPosts(posts.map(post => {
      if (post.id === id) {
        return { ...post, likes: post.isLiked ? post.likes - 1 : post.likes + 1, isLiked: !post.isLiked };
      }
      return post;
    }));
  };

  const handlePost = () => {
    if (!newPost.trim()) return;
    setPosts([
      { id: Date.now(), user: 'أنت', content: newPost, likes: 0, comments: 0, time: 'الآن', isLiked: false },
      ...posts
    ]);
    setNewPost('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-full p-6 pt-12 pb-24 overflow-y-auto"
    >
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('home')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
          <ChevronRight className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold">المجتمع</h2>
        <div className="flex-1" />
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
            <Search className="w-5 h-5 text-gray-300" />
          </button>
        </div>
      </div>

      <GlassCard className="mb-6 p-4">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-500 to-yellow-200 flex items-center justify-center font-bold text-black shrink-0">
            أنت
          </div>
          <div className="flex-1">
            <textarea 
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="شارك أفكارك مع المجتمع..."
              className="w-full bg-transparent border-none outline-none resize-none text-sm h-12 text-white placeholder-gray-500"
            />
            <div className="flex justify-between items-center mt-2">
              <div className="flex gap-2">
                <button className="p-2 rounded-full hover:bg-white/5 text-gray-400"><TrendingUp className="w-4 h-4" /></button>
                <button className="p-2 rounded-full hover:bg-white/5 text-gray-400"><Coins className="w-4 h-4" /></button>
              </div>
              <Button 
                onClick={handlePost}
                disabled={!newPost.trim()}
                className="bg-yellow-500 text-black hover:bg-yellow-400 px-4 py-1.5 h-auto text-sm disabled:opacity-50"
              >
                نشر
              </Button>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <GlassCard key={post.id} className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 flex items-center justify-center font-bold text-sm">
                {post.user.charAt(0)}
              </div>
              <div>
                <h4 className="font-medium text-sm">{post.user}</h4>
                <p className="text-xs text-gray-400">{post.time}</p>
              </div>
            </div>
            <p className="text-sm mb-4 leading-relaxed">{post.content}</p>
            <div className="flex gap-6 text-gray-400 border-t border-white/5 pt-3">
              <button 
                onClick={() => handleLike(post.id)}
                className={`flex items-center gap-1.5 text-xs transition-colors ${post.isLiked ? 'text-red-500' : 'hover:text-red-500'}`}
              >
                <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} /> {post.likes}
              </button>
              <button className="flex items-center gap-1.5 text-xs hover:text-white transition-colors">
                <MessageSquare className="w-4 h-4" /> {post.comments}
              </button>
              <button className="flex items-center gap-1.5 text-xs hover:text-white transition-colors ml-auto">
                <Send className="w-4 h-4" /> مشاركة
              </button>
            </div>
          </GlassCard>
        ))}
      </div>
    </motion.div>
  );
};

const UAEMarketScreen = ({ navigate, data, setData }: { navigate: (s: Screen) => void, data: any, setData: any }) => {
  const [mainTab, setMainTab] = useState<'gold' | 'stocks'>('gold');
  const [goldTab, setGoldTab] = useState<'uae' | 'gulf' | 'global' | 'bullion'>('uae');
  const [stockTab, setStockTab] = useState<'dfm' | 'adx'>('dfm');

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full pb-24 overflow-y-auto no-scrollbar"
    >
      <div className="p-6 pt-12 sticky top-0 bg-dk-black/90 backdrop-blur-md z-20 border-b border-white/5">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate('home')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
            <ChevronRight className="w-6 h-6" />
          </button>
          <h2 className="text-2xl font-bold">الأسواق المالية والذهب</h2>
        </div>

        <div className="flex gap-2 bg-white/5 p-1 rounded-xl">
          <button 
            onClick={() => setMainTab('gold')} 
            className={`flex-1 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors ${mainTab === 'gold' ? 'bg-yellow-500 text-black' : 'text-gray-400 hover:text-white'}`}
          >
            <Coins className="w-4 h-4" /> أسواق الذهب
          </button>
          <button 
            onClick={() => setMainTab('stocks')} 
            className={`flex-1 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors ${mainTab === 'stocks' ? 'bg-blue-500 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <Landmark className="w-4 h-4" /> أسواق الأسهم
          </button>
        </div>
      </div>

      <div className="p-6">
        {mainTab === 'gold' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-6">
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
              {[
                { id: 'uae', label: 'الإمارات' },
                { id: 'bullion', label: 'السبائك والعملات' },
                { id: 'gulf', label: 'الخليج' },
                { id: 'global', label: 'عالمي (أونصة)' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setGoldTab(tab.id as any)}
                  className={`px-4 py-2 rounded-full text-sm whitespace-nowrap border ${goldTab === tab.id ? 'bg-yellow-500/20 border-yellow-500 text-yellow-500' : 'border-white/10 text-gray-400'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {goldTab === 'uae' && (
              <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                  <div className="flex-1 bg-white/5 p-3 rounded-xl border border-white/10">
                    <p className="text-xs text-gray-400 mb-1">أعلى سعر (30 يوم)</p>
                    <p className="font-bold text-green-400">290.50 <span className="text-[10px] text-gray-500">AED</span></p>
                  </div>
                  <div className="flex-1 bg-white/5 p-3 rounded-xl border border-white/10">
                    <p className="text-xs text-gray-400 mb-1">أدنى سعر (30 يوم)</p>
                    <p className="font-bold text-red-400">275.20 <span className="text-[10px] text-gray-500">AED</span></p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { carat: 'عيار 24', price: data.gold.uae.k24, color: 'text-yellow-500' },
                    { carat: 'عيار 22', price: data.gold.uae.k22, color: 'text-yellow-400' },
                    { carat: 'عيار 21', price: data.gold.uae.k21, color: 'text-yellow-300' },
                    { carat: 'عيار 18', price: data.gold.uae.k18, color: 'text-yellow-200' },
                    { carat: 'عيار 14', price: data.gold.uae.k14, color: 'text-yellow-100' },
                  ].map((item, i) => (
                    <GlassCard key={i} className="p-4 flex flex-col items-center justify-center text-center">
                      <span className="text-sm text-gray-400 mb-1">{item.carat}</span>
                      <span className={`text-xl font-bold ${item.color}`}>{item.price?.toFixed(2)} <span className="text-xs text-gray-500">AED</span></span>
                    </GlassCard>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <GlassCard className="p-4 border-green-500/20 text-center">
                    <p className="text-[10px] text-gray-400 mb-1">أونصة الذهب (بيع)</p>
                    <p className="text-sm font-bold text-green-500">{data.gold.uae.ounceSell?.toLocaleString()} <span className="text-[8px] text-gray-500">AED</span></p>
                  </GlassCard>
                  <GlassCard className="p-4 border-blue-500/20 text-center">
                    <p className="text-[10px] text-gray-400 mb-1">أونصة الذهب (شراء)</p>
                    <p className="text-sm font-bold text-blue-500">{data.gold.uae.ounceBuy?.toLocaleString()} <span className="text-[8px] text-gray-500">AED</span></p>
                  </GlassCard>
                </div>

                <p className="text-[10px] text-gray-500 text-center italic">آخر تحديث: الثلاثاء 2026/03/24 - 11:37 ص</p>
              </div>
            )}

            {goldTab === 'bullion' && (
              <div className="flex flex-col gap-4">
                <div className="bg-yellow-500/10 border border-yellow-500/30 p-4 rounded-xl mb-2">
                  <h3 className="text-sm font-bold text-yellow-500 mb-1 flex items-center gap-2">
                    <Coins className="w-4 h-4" /> أسعار سبائك الذهب 999.9
                  </h3>
                  <p className="text-[10px] text-gray-400">تاريخ البيانات: 2026/03/24</p>
                </div>
                <div className="space-y-2">
                  {data.gold.bullion.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                      <span className="text-xs font-medium">{item.name}</span>
                      <div className="text-right">
                        <p className="text-sm font-bold text-white">{item.aed.toLocaleString()} AED</p>
                        <p className="text-[10px] text-gray-500">{item.usd.toLocaleString()} USD</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {goldTab === 'gulf' && (
              <div className="flex flex-col gap-3">
                <div className="bg-white/5 p-3 rounded-xl border border-white/10 mb-2">
                  <p className="text-xs text-gray-400 mb-1">متوسط السعر الخليجي (عيار 24)</p>
                  <p className="font-bold text-yellow-500">~ 288.50 <span className="text-xs text-gray-500">AED</span></p>
                </div>
                <h3 className="text-sm text-gray-400 mb-2">أسعار الذهب عيار 24 في دول الخليج</h3>
                {data.gold.gulf.map((item, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-xl flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <span className="font-medium">{item.country}</span>
                    </div>
                    <div className="text-end">
                      <span className="font-bold text-lg text-yellow-500">{item.price.toFixed(2)}</span>
                      <span className="text-xs text-gray-400 ml-1">{item.currency}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {goldTab === 'global' && (
              <div className="flex flex-col gap-4">
                <GlassCard className="flex flex-col items-center justify-center p-8 border-yellow-500/30 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 blur-[50px] rounded-full" />
                  <h3 className="text-gray-400 mb-2">السعر العالمي للأونصة (XAU/USD)</h3>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-bold text-white">{data.gold.global.price.toFixed(2)}</span>
                    <span className="text-yellow-500 font-medium">USD</span>
                  </div>
                  <div className={`flex items-center gap-1 text-sm ${data.gold.global.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {data.gold.global.change >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                    <span>{Math.abs(data.gold.global.change).toFixed(2)} USD (اليوم)</span>
                  </div>
                </GlassCard>
                <div className="flex gap-2">
                  <div className="flex-1 bg-white/5 p-3 rounded-xl border border-white/10">
                    <p className="text-xs text-gray-400 mb-1">أعلى سعر سنوي</p>
                    <p className="font-bold text-green-400">2450.00 <span className="text-[10px] text-gray-500">USD</span></p>
                  </div>
                  <div className="flex-1 bg-white/5 p-3 rounded-xl border border-white/10">
                    <p className="text-xs text-gray-400 mb-1">أدنى سعر سنوي</p>
                    <p className="font-bold text-red-400">1850.00 <span className="text-[10px] text-gray-500">USD</span></p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4">
              <h3 className="text-lg font-medium mb-4">
                {goldTab === 'uae' ? 'أداء الذهب في الإمارات' : goldTab === 'gulf' ? 'أداء الذهب في الخليج' : 'أداء الأونصة عالمياً'}
              </h3>
              <GlassCard className="h-48 p-0 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/10 to-transparent opacity-50" />
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data.gold.chartData}>
                    <defs>
                      <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FFD700" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#FFD700" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="price" stroke="#FFD700" fillOpacity={1} fill="url(#colorPrice)" />
                    <YAxis domain={['dataMin - 5', 'dataMax + 5']} hide />
                  </AreaChart>
                </ResponsiveContainer>
              </GlassCard>
            </div>
          </motion.div>
        )}

        {mainTab === 'stocks' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-6">
            <div className="flex gap-2 mb-2">
              <button 
                onClick={() => setStockTab('dfm')} 
                className={`flex-1 py-3 rounded-xl text-sm font-bold transition-colors border ${stockTab === 'dfm' ? 'bg-blue-500/20 border-blue-500 text-blue-400' : 'bg-white/5 border-transparent text-gray-400'}`}
              >
                سوق دبي (DFM)
              </button>
              <button 
                onClick={() => setStockTab('adx')} 
                className={`flex-1 py-3 rounded-xl text-sm font-bold transition-colors border ${stockTab === 'adx' ? 'bg-teal-500/20 border-teal-500 text-teal-400' : 'bg-white/5 border-transparent text-gray-400'}`}
              >
                سوق أبوظبي (ADX)
              </button>
            </div>

            {stockTab === 'dfm' && (
              <div className="flex flex-col gap-4">
                <GlassCard className="flex justify-between items-center border-l-4 border-l-blue-500">
                  <div>
                    <h4 className="font-medium text-lg">المؤشر العام (DFMGI)</h4>
                    <p className="text-sm text-gray-400">سوق دبي المالي</p>
                  </div>
                  <div className="text-end">
                    <p className="font-bold text-2xl">{data.stocks.dfm.value.toFixed(2)}</p>
                    <p className={`text-sm flex items-center justify-end gap-1 ${data.stocks.dfm.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {data.stocks.dfm.change >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      {Math.abs(data.stocks.dfm.change).toFixed(2)}%
                    </p>
                  </div>
                </GlassCard>

                <h3 className="text-lg font-medium mt-2">أبرز الشركات المدرجة</h3>
                <div className="flex flex-col gap-3">
                  {data.stocks.dfmList.map(stock => (
                    <div key={stock.symbol} className="bg-white/5 border border-white/10 p-4 rounded-xl flex flex-col gap-3">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold">
                            {stock.symbol.substring(0, 2)}
                          </div>
                          <div>
                            <p className="font-bold">{stock.name}</p>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-gray-400">{stock.symbol}</span>
                              <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-gray-300">{stock.sector}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-end">
                          <p className="font-bold">{stock.price.toFixed(2)} <span className="text-xs text-gray-500">AED</span></p>
                          <p className={`text-xs flex items-center justify-end gap-1 ${stock.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {stock.change >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                            {Math.abs(stock.change).toFixed(2)}%
                          </p>
                        </div>
                      </div>
                      <div className="pt-3 border-t border-white/5">
                        <p className="text-xs text-gray-400 leading-relaxed">{stock.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {stockTab === 'adx' && (
              <div className="flex flex-col gap-4">
                <GlassCard className="flex justify-between items-center border-l-4 border-l-teal-500">
                  <div>
                    <h4 className="font-medium text-lg">مؤشر فادكس 15 (FADX15)</h4>
                    <p className="text-sm text-gray-400">سوق أبوظبي للأوراق المالية</p>
                  </div>
                  <div className="text-end">
                    <p className="font-bold text-2xl">{data.stocks.adx.value.toFixed(2)}</p>
                    <p className={`text-sm flex items-center justify-end gap-1 ${data.stocks.adx.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {data.stocks.adx.change >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      {Math.abs(data.stocks.adx.change).toFixed(2)}%
                    </p>
                  </div>
                </GlassCard>

                <h3 className="text-lg font-medium mt-2">أبرز الشركات المدرجة</h3>
                <div className="flex flex-col gap-3">
                  {data.stocks.adxList.map(stock => (
                    <div key={stock.symbol} className="bg-white/5 border border-white/10 p-4 rounded-xl flex flex-col gap-3">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-400 font-bold">
                            {stock.symbol.substring(0, 2)}
                          </div>
                          <div>
                            <p className="font-bold">{stock.name}</p>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-gray-400">{stock.symbol}</span>
                              <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-gray-300">{stock.sector}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-end">
                          <p className="font-bold">{stock.price.toFixed(2)} <span className="text-xs text-gray-500">AED</span></p>
                          <p className={`text-xs flex items-center justify-end gap-1 ${stock.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {stock.change >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                            {Math.abs(stock.change).toFixed(2)}%
                          </p>
                        </div>
                      </div>
                      <div className="pt-3 border-t border-white/5">
                        <p className="text-xs text-gray-400 leading-relaxed">{stock.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

const AILiveScreen = ({ navigate }: { navigate: (s: Screen) => void }) => {
  const [messages, setMessages] = useState([
    { user: 'سالم', text: 'ما هو توقعك لسهم إعمار اليوم؟' },
    { user: 'فهد', text: 'هل الوقت مناسب لشراء الذهب؟' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSend = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, { user: 'أنت', text: newMessage }]);
    setNewMessage('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col h-full bg-black relative"
    >
      {/* Video/Live Stream Area */}
      <div className="flex-1 relative bg-gradient-to-b from-gray-900 to-black flex flex-col items-center justify-center overflow-hidden">
        {/* Animated AI Avatar/Pulse */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          <div className="relative w-32 h-32 mb-6">
            <div className="absolute inset-0 bg-yellow-500 rounded-full animate-ping opacity-20"></div>
            <div className="absolute inset-2 bg-yellow-500 rounded-full animate-pulse opacity-40"></div>
            <div className="absolute inset-4 bg-gradient-to-tr from-yellow-600 to-yellow-400 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(234,179,8,0.5)]">
              <Bot className="w-12 h-12 text-black" />
            </div>
          </div>
          <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            <span className="text-sm font-medium">بث مباشر: تحليل السوق</span>
          </div>
        </div>

        {/* Live Stats Overlay */}
        <div className="absolute top-6 left-6 right-6 flex justify-between items-start z-20">
          <button onClick={() => navigate('ai')} className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center border border-white/10">
            <ChevronRight className="w-6 h-6" />
          </button>
          <div className="flex flex-col gap-2 items-end">
            <div className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-2">
              <Users className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-bold">1,245</span>
            </div>
            <div className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-2">
              <span className="text-yellow-500 text-xs font-bold">DFM</span>
              <span className="text-sm text-green-400">+1.2%</span>
            </div>
          </div>
        </div>

        {/* AI Subtitles / Analysis Text */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent z-20">
          <p className="text-xl font-medium text-center text-white leading-relaxed drop-shadow-lg">
            "بالنظر إلى مؤشرات سوق دبي المالي اليوم، نلاحظ سيولة قوية تتجه نحو قطاع العقارات، وتحديداً سهم إعمار الذي كسر حاجز المقاومة..."
          </p>
        </div>
      </div>

      {/* Live Chat Area */}
      <div className="h-1/3 bg-dk-black border-t border-white/10 flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {messages.map((msg, i) => (
            <div key={i} className="flex flex-col gap-1">
              <span className="text-xs text-gray-400 font-medium">{msg.user}</span>
              <p className="text-sm bg-white/5 self-start px-3 py-2 rounded-2xl rounded-tr-sm">{msg.text}</p>
            </div>
          ))}
        </div>
        <div className="p-4 bg-white/5 border-t border-white/10 flex gap-2">
          <input 
            type="text" 
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="اسأل المستشار مباشرة..."
            className="flex-1 bg-black/50 border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-yellow-500/50"
          />
          <button onClick={handleSend} className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center text-black">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const AIChatScreen = ({ navigate }: { navigate: (s: Screen) => void }) => {
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    { role: 'model', text: 'مرحباً بك! أنا المستشار الذكي الخاص بك. كيف يمكنني مساعدتك اليوم في استثماراتك؟' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const speakText = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const handleSend = async (textToProcess: string = inputText) => {
    if (!textToProcess.trim()) return;
    
    const newMessages = [...messages, { role: 'user' as const, text: textToProcess }];
    setMessages(newMessages);
    setInputText('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      
      const history = messages.map(m => `${m.role === 'user' ? 'User' : 'Model'}: ${m.text}`).join('\n');
      const prompt = `أنت مستشار مالي ذكي لتطبيق استثمار إماراتي (ذهب، فضة، أسهم، كريبتو).\nتاريخ المحادثة:\n${history}\nUser: ${textToProcess}\nModel:`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      const replyText = response.text || 'عذراً، لم أتمكن من معالجة طلبك.';
      setMessages([...newMessages, { role: 'model', text: replyText }]);
      speakText(replyText);
    } catch (error) {
      console.error('Error generating response:', error);
      setMessages([...newMessages, { role: 'model', text: 'عذراً، حدث خطأ في الاتصال بالمستشار الذكي.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
    } else {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) {
        alert('متصفحك لا يدعم التعرف على الصوت.');
        return;
      }
      
      const recognition = new SpeechRecognition();
      recognition.lang = 'ar-SA';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsRecording(true);
        stopSpeaking();
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        handleSend(transcript);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognition.start();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full bg-dk-bg"
    >
      <div className="p-6 pt-12 flex items-center gap-4 bg-dk-black/80 backdrop-blur-md z-20 border-b border-white/5">
        <button onClick={() => { stopSpeaking(); navigate('ai'); }} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
          <ChevronRight className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center relative">
            <Bot className="w-5 h-5 text-purple-500" />
            {isSpeaking && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
              </span>
            )}
          </div>
          <div>
            <h2 className="text-lg font-bold">المستشار الذكي</h2>
            <p className="text-xs text-purple-400">{isSpeaking ? 'يتحدث الآن...' : 'متصل'}</p>
          </div>
        </div>
        <div className="flex-1" />
        {isSpeaking && (
          <button onClick={stopSpeaking} className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-500 hover:bg-red-500/30 transition-colors">
            <StopCircle className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 no-scrollbar">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl ${
              msg.role === 'user' 
                ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white rounded-tr-none' 
                : 'bg-white/10 text-gray-100 rounded-tl-none border border-white/5'
            }`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-end">
            <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none border border-white/5 flex gap-2 items-center">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-dk-black/90 backdrop-blur-lg border-t border-white/5 pb-safe">
        <div className="flex items-end gap-2 max-w-md mx-auto">
          <button 
            onClick={toggleRecording}
            className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-all ${
              isRecording 
                ? 'bg-red-500 text-white animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.5)]' 
                : 'bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white'
            }`}
          >
            {isRecording ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>
          
          <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl flex items-center p-1 focus-within:border-purple-500/50 transition-colors">
            <textarea 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="اسأل المستشار الذكي..."
              className="flex-1 bg-transparent border-none text-white text-sm p-3 focus:outline-none resize-none max-h-32 min-h-[44px]"
              rows={1}
            />
            <button 
              onClick={() => handleSend()}
              disabled={!inputText.trim() || isLoading}
              className="w-10 h-10 rounded-xl bg-purple-500 flex items-center justify-center text-white shrink-0 disabled:opacity-50 disabled:bg-white/10 transition-colors"
            >
              <Send className="w-4 h-4 rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App Component ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [selectedShop, setSelectedShop] = useState<any>(null);
  
  // Market Data State (Moved to App for global access)
  const [marketDataState, setMarketDataState] = useState({
    gold: {
      uae: { k24: 285.50, k22: 262.10, k21: 250.30, k18: 214.50 },
      gulf: [
        { country: 'السعودية', price: 290.00, currency: 'SAR' },
        { country: 'الكويت', price: 23.50, currency: 'KWD' },
        { country: 'عمان', price: 29.80, currency: 'OMR' },
        { country: 'قطر', price: 282.00, currency: 'QAR' },
        { country: 'البحرين', price: 29.20, currency: 'BHD' },
      ],
      global: { price: 2345.50, change: 12.5, trend: 'up' },
      chartData: [
        { time: '10:00', price: 2340 }, { time: '11:00', price: 2345 },
        { time: '12:00', price: 2342 }, { time: '13:00', price: 2350 },
        { time: '14:00', price: 2348 }, { time: '15:00', price: 2355 },
      ]
    },
    stocks: {
      dfm: { value: 4250.30, change: 1.2 },
      adx: { value: 9230.15, change: -0.4 },
      dfmList: [
        { symbol: 'EMAAR', name: 'إعمار العقارية', sector: 'العقارات', price: 8.45, change: 1.5, desc: 'أكبر شركة تطوير عقاري في المنطقة، مطور برج خليفة.' },
        { symbol: 'DIB', name: 'بنك دبي الإسلامي', sector: 'البنوك', price: 6.20, change: 0.8, desc: 'أول بنك إسلامي متكامل في العالم.' },
        { symbol: 'ENBD', name: 'الإمارات دبي الوطني', sector: 'البنوك', price: 17.30, change: -0.5, desc: 'من أكبر المجموعات المصرفية في الشرق الأوسط.' },
        { symbol: 'SALIK', name: 'سالك', sector: 'النقل', price: 3.55, change: 2.1, desc: 'المشغل الحصري لبوابات التعرفة المرورية في دبي.' },
        { symbol: 'DEWA', name: 'هيئة كهرباء ومياه دبي', sector: 'المرافق', price: 2.45, change: 0.4, desc: 'المزود الحصري للكهرباء والمياه في دبي.' },
      ],
      adxList: [
        { symbol: 'FAB', name: 'بنك أبوظبي الأول', sector: 'البنوك', price: 13.80, change: 0.2, desc: 'أكبر بنك في دولة الإمارات العربية المتحدة.' },
        { symbol: 'EAND', name: 'مجموعة إي آند (اتصالات)', sector: 'الاتصالات', price: 18.50, change: 1.1, desc: 'مجموعة التكنولوجيا والاتصالات الرائدة عالمياً.' },
        { symbol: 'ALDAR', name: 'الدار العقارية', sector: 'العقارات', price: 5.75, change: -1.2, desc: 'الشركة الرائدة في مجال تطوير وإدارة العقارات في أبوظبي.' },
        { symbol: 'IHC', name: 'الشركة العالمية القابضة', sector: 'الاستثمار', price: 399.50, change: 0.5, desc: 'من أكبر الشركات القابضة الاستثمارية في المنطقة.' },
        { symbol: 'ADNOC', name: 'أدنوك للتوزيع', sector: 'الطاقة', price: 3.65, change: 0.8, desc: 'الشركة الرائدة في توزيع الوقود ومتاجر التجزئة.' },
      ]
    }
  });

  // Alerts State
  const [stockAlerts, setStockAlerts] = useState<{
    id: number, 
    symbol: string, 
    targetValue: number, 
    mode: 'price' | 'percent',
    type: 'above' | 'below', 
    triggered: boolean,
    basePrice?: number
  }[]>([]);
  const [notifications, setNotifications] = useState<{id: number, title: string, message: string, time: string, read: boolean}[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMarketDataState(prev => {
        const nextStocks = {
          ...prev.stocks,
          dfm: {
            value: prev.stocks.dfm.value + (Math.random() - 0.5) * 5,
            change: prev.stocks.dfm.change + (Math.random() - 0.5) * 0.1
          },
          adx: {
            value: prev.stocks.adx.value + (Math.random() - 0.5) * 10,
            change: prev.stocks.adx.change + (Math.random() - 0.5) * 0.1
          },
          dfmList: prev.stocks.dfmList.map(s => ({
            ...s,
            price: Math.max(0.1, s.price + (Math.random() - 0.5) * 0.1),
            change: s.change + (Math.random() - 0.5) * 0.2
          })),
          adxList: prev.stocks.adxList.map(s => ({
            ...s,
            price: Math.max(0.1, s.price + (Math.random() - 0.5) * 0.1),
            change: s.change + (Math.random() - 0.5) * 0.2
          }))
        };

        // Check alerts
        const allStocks = [...nextStocks.dfmList, ...nextStocks.adxList];
        stockAlerts.forEach(alert => {
          if (alert.triggered) return;
          const stock = allStocks.find(s => s.symbol === alert.symbol);
          if (stock) {
            let isMet = false;
            if (alert.mode === 'price') {
              isMet = alert.type === 'above' ? stock.price >= alert.targetValue : stock.price <= alert.targetValue;
            } else if (alert.mode === 'percent' && alert.basePrice) {
              const currentPercentChange = ((stock.price - alert.basePrice) / alert.basePrice) * 100;
              isMet = alert.type === 'above' ? currentPercentChange >= alert.targetValue : currentPercentChange <= alert.targetValue;
            }

            if (isMet) {
              setNotifications(prevNotifs => [{
                id: Date.now(),
                title: `تنبيه سعر: ${alert.symbol}`,
                message: alert.mode === 'price' 
                  ? `وصل سعر سهم ${stock.name} إلى ${stock.price.toFixed(2)} AED`
                  : `تغير سعر سهم ${stock.name} بنسبة ${((stock.price - alert.basePrice!) / alert.basePrice! * 100).toFixed(2)}%`,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                read: false
              }, ...prevNotifs]);
              
              setStockAlerts(prevAlerts => prevAlerts.map(a => a.id === alert.id ? { ...a, triggered: true } : a));
            }
          }
        });

        return {
          ...prev,
          gold: {
            ...prev.gold,
            uae: {
              k24: prev.gold.uae.k24 + (Math.random() - 0.5) * 0.5,
              k22: prev.gold.uae.k22 + (Math.random() - 0.5) * 0.4,
              k21: prev.gold.uae.k21 + (Math.random() - 0.5) * 0.4,
              k18: prev.gold.uae.k18 + (Math.random() - 0.5) * 0.3,
            },
            global: {
              ...prev.gold.global,
              price: prev.gold.global.price + (Math.random() - 0.5) * 2,
            }
          },
          stocks: nextStocks
        };
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [stockAlerts]);

  const [balance, setBalance] = useState(100000); // Starting with 100k AED
  const [goldHoldings, setGoldHoldings] = useState(150.5); // Grams of gold
  const [transactions, setTransactions] = useState([
    { id: 1, type: 'buy', asset: 'ذهب عيار 24', weight: 50, pricePerGram: 280, total: 14000, date: '2023-10-15', currentPrice: 285 },
    { id: 2, type: 'buy', asset: 'ذهب عيار 21', weight: 20, pricePerGram: 245, total: 4900, date: '2023-11-02', currentPrice: 252 },
    { id: 3, type: 'buy', asset: 'سبيكة ذهب', weight: 100, pricePerGram: 275, total: 27500, date: '2023-08-20', currentPrice: 285 },
  ]);

  const handleTrade = (type: 'buy' | 'sell', amount: number, price: number, asset: string) => {
    const total = amount * price;
    if (type === 'buy') {
      if (balance >= total) {
        setBalance(prev => prev - total);
        setGoldHoldings(prev => prev + amount);
        setTransactions(prev => [{
          id: Date.now(),
          type: 'buy',
          asset,
          weight: amount,
          pricePerGram: price,
          total,
          date: new Date().toISOString().split('T')[0],
          currentPrice: price
        }, ...prev]);
        return true;
      }
      return false;
    } else {
      if (goldHoldings >= amount) {
        setBalance(prev => prev + total);
        setGoldHoldings(prev => prev - amount);
        setTransactions(prev => [{
          id: Date.now(),
          type: 'sell',
          asset,
          weight: amount,
          pricePerGram: price,
          total,
          date: new Date().toISOString().split('T')[0],
          currentPrice: price
        }, ...prev]);
        return true;
      }
      return false;
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash': return <SplashScreen onComplete={() => setCurrentScreen('welcome')} />;
      case 'welcome': return <WelcomeScreen navigate={setCurrentScreen} />;
      case 'login': return <LoginScreen navigate={setCurrentScreen} />;
      case 'home': return <HomeScreen navigate={setCurrentScreen} balance={balance} goldHoldings={goldHoldings} marketData={marketDataState} alerts={stockAlerts} setAlerts={setStockAlerts} notifications={notifications} setNotifications={setNotifications} />;
      case 'trade': return <TradeScreen navigate={setCurrentScreen} balance={balance} goldHoldings={goldHoldings} onTrade={handleTrade} />;
      case 'ai': return <AIDashboard navigate={setCurrentScreen} />;
      case 'ai-chat': return <AIChatScreen navigate={setCurrentScreen} />;
      case 'ai-live': return <AILiveScreen navigate={setCurrentScreen} />;
      case 'wallet': return <WalletScreen navigate={setCurrentScreen} transactions={transactions} balance={balance} goldHoldings={goldHoldings} onAdd={() => setCurrentScreen('trade')} />;
      case 'settings': return <SettingsScreen navigate={setCurrentScreen} />;
      case 'diamond': return <DiamondScreen navigate={setCurrentScreen} />;
      case 'calculator': return <CalculatorScreen navigate={setCurrentScreen} />;
      case 'autoinvest': return <AutoInvestScreen navigate={setCurrentScreen} />;
      case 'news': return <NewsScreen navigate={setCurrentScreen} />;
      case 'community': return <CommunityScreen navigate={setCurrentScreen} />;
      case 'uae-market': return <UAEMarketScreen navigate={setCurrentScreen} data={marketDataState} setData={setMarketDataState} />;
      case 'scanner': return <ScannerScreen navigate={setCurrentScreen} />;
      case 'smart-gold': return <SmartGoldScreen navigate={setCurrentScreen} onPurchase={(p: any) => handleTrade('buy', p.weight, p.pricePerGram, p.asset)} />;
      case 'gold-shops': return <GoldShopsScreen navigate={setCurrentScreen} onSelectShop={setSelectedShop} />;
      case 'shop-details': return <ShopDetailsScreen shop={selectedShop} navigate={setCurrentScreen} />;
      case 'investment-plan': return <InvestmentPlanScreen navigate={setCurrentScreen} />;
      default: return <HomeScreen navigate={setCurrentScreen} balance={balance} goldHoldings={goldHoldings} marketData={marketDataState} alerts={stockAlerts} setAlerts={setStockAlerts} notifications={notifications} setNotifications={setNotifications} />;
    }
  };

  const showBottomNav = ['home', 'trade', 'wallet', 'ai', 'settings'].includes(currentScreen);

  return (
    <div className="flex justify-center items-center min-h-screen bg-black sm:p-4">
      <div className="w-full max-w-[400px] md:max-w-4xl h-[100dvh] sm:h-[850px] bg-dk-black sm:rounded-[40px] sm:border-[8px] border-gray-900 relative overflow-hidden shadow-2xl flex flex-col transition-all duration-500">
        
        {/* Status Bar Mock */}
        <div className="h-6 w-full flex justify-between items-center px-6 pt-2 text-[10px] text-gray-400 z-50 absolute top-0">
          <span>10:00</span>
          <div className="flex gap-1">
            <span>📶</span>
            <span>🔋</span>
          </div>
        </div>

        {/* Screen Content */}
        <div className="flex-1 relative">
          <AnimatePresence mode="wait">
            <React.Fragment key={currentScreen}>
              {renderScreen()}
            </React.Fragment>
          </AnimatePresence>
        </div>

        {/* Bottom Navigation */}
        {showBottomNav && (
          <div className="absolute bottom-0 w-full bg-dk-black/90 backdrop-blur-xl border-t border-white/10 pb-safe pt-2 px-6 flex justify-between items-center z-50">
            {[
              { id: 'home', icon: Home, label: 'الرئيسية' },
              { id: 'trade', icon: BarChart2, label: 'تداول' },
              { id: 'wallet', icon: Wallet, label: 'المحفظة' },
              { id: 'ai', icon: Bot, label: 'الذكاء' },
              { id: 'settings', icon: Settings, label: 'إعدادات' },
            ].map((tab) => {
              const isActive = currentScreen === tab.id;
              return (
                <button 
                  key={tab.id}
                  onClick={() => setCurrentScreen(tab.id as Screen)}
                  className="flex flex-col items-center gap-1 p-2"
                >
                  <tab.icon className={`w-6 h-6 transition-colors ${isActive ? 'text-yellow-500' : 'text-gray-500'}`} />
                  <span className={`text-[10px] ${isActive ? 'text-yellow-500' : 'text-gray-500'}`}>{tab.label}</span>
                  {isActive && (
                    <motion.div layoutId="nav-indicator" className="w-1 h-1 bg-yellow-500 rounded-full mt-1" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
