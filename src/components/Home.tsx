import React, { useState } from 'react';
import { PageId } from '../types';
import { 
  ChevronRight, 
  CheckCircle, 
  Coins, 
  HardDrive, 
  Landmark, 
  CreditCard, 
  Sparkles, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Zap, 
  Users, 
  ArrowRight, 
  HelpCircle, 
  Info,
  Bell,
  UtensilsCrossed,
  Hotel,
  Stethoscope,
  Scissors,
  Palmtree,
  ShoppingBag,
  Trophy,
  Store,
  Compass,
  Anchor
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip
} from 'recharts';

const DCC_RATES = { USD: 0.00073, CNY: 0.0053, JPY: 0.11, EUR: 0.00067 };

const getTrendData = (currency: 'USD' | 'CNY' | 'JPY' | 'EUR') => {
  const baseRate = DCC_RATES[currency];
  const data = [];
  const hours = [22, 20, 18, 16, 14, 12, 10, 8, 6, 4, 2, 0];
  
  for (let i = 0; i < hours.length; i++) {
    const t = i / (hours.length - 1);
    const wave = Math.sin(t * Math.PI * 1.5) * 0.4 + Math.cos(t * Math.PI * 2.5) * 0.2;
    const noise = Math.sin(t * 12) * 0.08;
    const rate = baseRate * (1 + (wave + noise) * 0.012);
    data.push({
      time: hours[i] === 0 ? '현재' : `${hours[i]}시간 전`,
      rate: Number(rate.toFixed(currency === 'JPY' || currency === 'CNY' ? 4 : 7))
    });
  }
  return data.reverse();
};

const DCC_SCENARIOS = [
  {
    id: 'sc-usd',
    title: '미국 VIP 호텔 보증',
    amount: '450000',
    currency: 'USD' as const,
    desc: '해외 VISA 카드로 프런트 No-Show 보증',
    flag: '🇺🇸'
  },
  {
    id: 'sc-jpy',
    title: '일본 쇼퍼 헤어/살롱',
    amount: '120000',
    currency: 'JPY' as const,
    desc: 'K-뷰티 살롱에서 자국통환 환산 즉시 결제',
    flag: '🇯🇵'
  },
  {
    id: 'sc-cny',
    title: '중국 코스메틱 의료',
    amount: '1500000',
    currency: 'CNY' as const,
    desc: '의료관광 고액 치료비 위안화 승인',
    flag: '🇨🇳'
  },
  {
    id: 'sc-eur',
    title: '유럽 바이어 다이닝',
    amount: '280000',
    currency: 'EUR' as const,
    desc: '파인 다이닝 유로화 이중 환전 없이 확정',
    flag: '🇪🇺'
  }
];

function DccAnimatedNumber({ value, currency }: { value: number; currency: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);

  // High-fidelity programmatic UI feedback synthesizer
  const playHoverSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      // High-pitched crystal tech hover chime
      osc.frequency.setValueAtTime(880, ctx.currentTime); // A5 high note
      osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.08); // E6 slide
      
      gain.gain.setValueAtTime(0.012, ctx.currentTime); // extremely quiet, non-obtrusive
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.12);
    } catch (_) {
      // Secure fallback for browsers that block premature audio contexts
    }
  };

  React.useEffect(() => {
    let start = displayValue;
    const end = value;
    if (start === end) {
      setDisplayValue(end);
      return;
    }

    const duration = 650; // fast but fluid count-up
    const startTime = performance.now();
    let animationFrameId: number;

    const animateCount = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // cubic bezier/easeOutQuart easing for premium fluid feel
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const current = start + (end - start) * easeProgress;

      setDisplayValue(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animateCount);
      } else {
        setDisplayValue(end);
      }
    };

    animationFrameId = requestAnimationFrame(animateCount);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [value, currency]);

  const symbol = currency === 'USD' ? '$' : currency === 'JPY' ? '¥' : currency === 'CNY' ? '¥' : currency === 'EUR' ? '€' : '₩';
  const decimals = currency === 'JPY' || currency === 'KRW' ? 0 : 2;

  // Real-time DCC dynamic rate message based on target currency
  const getRateLogicMessage = () => {
    const rateText = currency === 'USD' ? '1 KRW = 0.00073 USD' :
                     currency === 'JPY' ? '1 KRW = 0.11 JPY (100₩ ≈ 11¥)' :
                     currency === 'CNY' ? '1 KRW = 0.0053 CNY' :
                     currency === 'EUR' ? '1 KRW = 0.00067 EUR' : '기본 고시환율';
    return (
      <div className="space-y-1.5 text-left">
        <p className="font-bold text-slate-100 flex items-center gap-1 font-sans">
          <span>{currency} DCC 고시 환율:</span>
          <span className="text-emerald-400 font-mono">{rateText}</span>
        </p>
        <p className="leading-relaxed text-slate-300 font-sans font-light">
          해외 고객이 원화 금액을 자국 카드 발급국 통화인 <strong className="text-white font-medium">{currency}</strong>로 즉시 확인하여 안심하고 결제할 수 있는 시스템입니다.
        </p>
        <p className="leading-relaxed text-blue-300 font-sans font-normal border-t border-slate-800 pt-1.5">
          💡 <strong className="text-blue-200">추가 혜택:</strong> 환전 거래 마진 중 1.5%가 가맹점주님께 백그라운드 리베이트 보너스로 적립/환급되어 매장 매출 외 별도의 금융 정산 보너스가 지급됩니다.
        </p>
      </div>
    );
  };

  return (
    <span className="inline-flex items-center space-x-1 font-mono relative">
      <span>
        {symbol}
        {displayValue.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })}
      </span>
      
      {/* Interactive Tooltip Container */}
      <span 
        className="relative inline-flex items-center justify-center cursor-help text-slate-500 hover:text-blue-400 transition-colors"
        onMouseEnter={() => {
          setIsTooltipOpen(true);
          playHoverSound();
        }}
        onMouseLeave={() => setIsTooltipOpen(false)}
      >
        <Info className="w-3.5 h-3.5" />
        
        <AnimatePresence>
          {isTooltipOpen && (
            <motion.span
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="absolute z-50 bottom-6 right-1/2 translate-x-1/2 w-64 p-3 bg-slate-950/95 border border-slate-800 text-[10px] text-slate-300 rounded-lg shadow-2xl backdrop-blur-md pointer-events-none select-none normal-case block"
              style={{ minWidth: '240px' }}
            >
              {getRateLogicMessage()}
              {/* Tooltip Corner Arrow */}
              <span className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-slate-950 border-r border-b border-slate-800 rotate-45" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </span>
  );
}

interface HomeProps {
  navigateTo: (pageId: PageId) => void;
  onQuickInquiry: (form: { name: string; phone: string; businessType: string; content: string }) => void;
}

export default function Home({ navigateTo, onQuickInquiry }: HomeProps) {
  // Simulator State
  const [payAmount, setPayAmount] = useState('50000');
  const [payMethod, setPayMethod] = useState<'alipay' | 'wechat' | 'dcc' | 'noc_card'>('alipay');
  const [dccCurrency, setDccCurrency] = useState<'USD' | 'CNY' | 'JPY' | 'EUR'>('USD');
  const [simStep, setSimStep] = useState<'idle' | 'processing' | 'dcc_select' | 'receipt'>('idle');
  const [simConsole, setSimConsole] = useState<string[]>([]);
  const [receiptData, setReceiptData] = useState<any>(null);
  const [previewAsKrw, setPreviewAsKrw] = useState(false);

  // Quick Inline Contact Form
  const [quickName, setQuickName] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickType, setQuickType] = useState('호텔/숙박');
  const [formDataSubmitted, setFormDataSubmitted] = useState(false);

  // Newsletter subscription
  const [newsEmail, setNewsEmail] = useState('');
  const [newsSubscribed, setNewsSubscribed] = useState(false);

  // FAQ Expand state
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Rebate Modal State
  const [isRebateModalOpen, setIsRebateModalOpen] = useState(false);
  const [rebateInputAmount, setRebateInputAmount] = useState('1000000');

  const startSimulator = () => {
    if (!payAmount || isNaN(Number(payAmount)) || Number(payAmount) <= 0) {
      alert("올바른 결제 금액을 입력해주세요.");
      return;
    }
    
    setSimStep('processing');
    setSimConsole(['🔥 페이로MAX 단말기 결제 프로세스 시작...', `금액: KRW ${Number(payAmount).toLocaleString()}`]);

    setTimeout(() => {
      if (payMethod === 'dcc') {
        setSimConsole(prev => [...prev, '🔍 해외 신용카드 인식됨 (VISA/MASTER)', '💰 자국통화결제(DCC) 옵션 활성화 중...']);
        setTimeout(() => {
          setSimStep('dcc_select');
        }, 1000);
      } else {
        setSimConsole(prev => [
          ...prev, 
          payMethod === 'alipay' ? '📱 알리페이 QR 스캔 완료' : 
          payMethod === 'wechat' ? '📱 위챗페이 바코드 확인완료' : '💳 일반 해외 신용카드 결제 시작',
          '📨 승인 호스트 통신 중...', 
          '✅ 결제 최종 승인 완료!'
        ]);
        setTimeout(() => {
          generateReceipt(Number(payAmount), 'KRW', 1, 'KRW');
        }, 1200);
      }
    }, 1000);
  };

  const handleDccSelect = (currency: 'USD' | 'CNY' | 'JPY' | 'EUR') => {
    const rates = { USD: 0.00073, CNY: 0.0053, JPY: 0.11, EUR: 0.00067 };
    const rate = rates[currency];
    const foreignAmount = Number(payAmount) * rate;
    
    setSimStep('processing');
    setSimConsole(prev => [
      ...prev,
      `👉 고객 자국통화 선택: ${currency}`,
      `환율: 1 KRW = ${rate} ${currency}`,
      `해외 청구 예정금액: ${foreignAmount.toFixed(2)} ${currency}`,
      '📨 DCC 승인 요청 중...',
      '✅ 자국통화결제 승인 완료!'
    ]);

    setTimeout(() => {
      generateReceipt(Number(payAmount), currency, rate, foreignAmount.toFixed(2));
    }, 1200);
  };

  const generateReceipt = (krw: number, foreignCode: string, rate: number, foreignAmount: any) => {
    const now = new Date();
    setReceiptData({
      tid: 'T-MAX-' + Math.floor(Math.random() * 900000 + 100000),
      time: now.toLocaleDateString() + ' ' + now.toLocaleTimeString(),
      krw: krw,
      foreignCode: foreignCode,
      rate: rate,
      foreignAmount: foreignAmount,
      isDCC: payMethod === 'dcc',
      methodName: payMethod === 'alipay' ? '알리페이 (Alipay)' : 
                  payMethod === 'wechat' ? '위챗페이 (WeChat)' : 
                  payMethod === 'dcc' ? '해외카드 (DCC)' : '해외카드 (일반)'
    });
    setSimStep('receipt');
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName || !quickPhone) {
      alert("이름과 연락처를 입력해 주세요.");
      return;
    }
    onQuickInquiry({
      name: quickName,
      phone: quickPhone,
      businessType: quickType,
      content: "홈페이지 빠른상담 신청입니다."
    });
    setFormDataSubmitted(true);
    setTimeout(() => {
      setFormDataSubmitted(false);
      setQuickName('');
      setQuickPhone('');
    }, 3000);
  };

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;
    setNewsSubscribed(true);
    setTimeout(() => {
      setNewsSubscribed(false);
      setNewsEmail('');
    }, 3000);
  };

  const homepageFaqs = [
    {
      q: "알리페이와 위챗페이 가맹점 신청을 따로 해야 하나요?",
      a: "아닙니다. 페이로MAX에서는 국내 가맹점 계약 한 번으로 알리페이, 위챗페이, DCC(자국통화결제)까지 올인원으로 자동 대행 연동을 수행하므로 개별적으로 연락하고 신청하시는 복잡한 절차가 모두 생략됩니다."
    },
    {
      q: "카드 가맹점 수수료는 어떻게 되나요?",
      a: "해외 카드 및 간편결제 업계에서 가장 경쟁력 있는 우대 수수료를 적용받으실 수 있습니다. 또한 DCC 거래 발생 시 매출액의 일부가 수수료 절감 형태로 가맹점에 혜택으로 제공되어 매장 운영 경쟁력이 크게 강화됩니다."
    },
    {
      q: "설치 및 도입까지 기간이 얼마나 걸릴까요?",
      a: "상담이 접수되면 업종 및 지역 담당자가 24시간 이내 연락을 취한 뒤, 가맹점 구비서류가 접수완료되는 즉시 단말기 세팅 및 배송, 현장 설치 교육까지 수일 내 신속하게 마무리됩니다."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 overflow-x-hidden">
      
      {/* 1. HERO HEADER SECTION */}
      <section 
        className="relative overflow-hidden py-20 lg:py-28 text-white bg-slate-950 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://payro.net/payro-backgroundv1.jpeg")' }}
      >
        {/* Dark overlays for high contrast and readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.1),transparent_60%)]" />
        <div className="absolute -bottom-48 left-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Info */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold select-none">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>업계 최고 수준의 해외 결제 만족도 제공</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold leading-tight tracking-tight select-none">
                외국인 카드결제,<br />
                이제 <span className="text-blue-400 font-display">페이로MAX</span><br />
                하나로 해결하세요.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-light">
                알리페이·위챗페이·DCC 자국통화결제·해외신용카드·텍스리펀드·수기결제까지!<br />
                복잡한 외국인 방문 매장의 결제 프로세스를 단 한 대의 통합 단말기로 완벽하게 일원화합니다.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={() => navigateTo('contact')}
                  className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:shadow-blue-500/10 transition-all flex items-center justify-center space-x-2 cursor-pointer focus:outline-hidden"
                  id="hero-cta-contact"
                >
                  <span>가맹 가입 및 상담신청</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => navigateTo('services')}
                  className="px-6 py-3.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-white font-semibold rounded-lg shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer focus:outline-hidden"
                  id="hero-cta-services"
                >
                  <span>결제 서비스 전체보기</span>
                </button>
              </div>

              {/* Stat Brief */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-800/80 max-w-xl text-center sm:text-left select-none">
                <div>
                  <p className="text-2xl sm:text-3xl font-display font-bold text-white">2018</p>
                  <p className="text-xs text-slate-400 mt-1">외국인결제 전문 노하우</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-display font-bold text-blue-400">All-in-One</p>
                  <p className="text-xs text-slate-400 mt-1">단 한대의 단말기로 연동</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-display font-bold text-white">99%</p>
                  <p className="text-xs text-slate-400 mt-1">만족도 및 정기 업데이트</p>
                </div>
              </div>
            </div>

            {/* Hero Right Quick form */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 p-6 sm:p-8 rounded-2xl shadow-2xl">
                <h3 className="text-lg font-bold text-white flex items-center space-x-2 mb-4">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                  <span>24H 빠른 도입 문의</span>
                </h3>
                <p className="text-xs text-slate-400 mb-6 font-light">
                  정보를 남겨주시면 지역/업종별 전담 마케터가 신속하게 맞춤 상담을 안내해 드립니다.
                </p>

                {formDataSubmitted ? (
                  <div className="p-8 text-center text-emerald-400 space-y-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                    <CheckCircle className="w-12 h-12 mx-auto" />
                    <p className="font-semibold text-lg">상담 요청이 정상 접수되었습니다!</p>
                    <p className="text-xs text-emerald-300">내용 확인 후 바로 연락해 드리겠습니다.</p>
                  </div>
                ) : (
                  <form onSubmit={handleQuickSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 select-none font-display">
                        가맹점명 / 담당자명
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="예) 명동 화장품점 / 홍길동 대표"
                        value={quickName}
                        onChange={(e) => setQuickName(e.target.value)}
                        className="w-full bg-slate-800/50 border border-slate-700/80 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-hidden focus:border-blue-500"
                        id="hero-quick-name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 select-none font-display">
                        상담 연락처
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="예) 010-1234-5678"
                        value={quickPhone}
                        onChange={(e) => setQuickPhone(e.target.value)}
                        className="w-full bg-slate-800/50 border border-slate-700/80 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-hidden focus:border-blue-500"
                        id="hero-quick-phone"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 select-none font-display">
                        비즈니스 업종 선택
                      </label>
                      <select
                        value={quickType}
                        onChange={(e) => setQuickType(e.target.value)}
                        className="w-full bg-slate-800/55 border border-slate-700/80 rounded-lg p-2.5 text-sm text-white focus:outline-hidden focus:border-blue-500"
                        id="hero-quick-type"
                      >
                        <option value="호텔/숙박">🏨 호텔 / 에어비앤비 / 숙박</option>
                        <option value="병원/클리닉">🩺 종합병원 / 외과 / 성형·피부 클리닉</option>
                        <option value="뷰티/리테일">🛍️ K-뷰티 스토어 / 화장품 / 패션몰</option>
                        <option value="F&B/카페">🍽️ 요식업 식당 / 카페 / 프랜차이즈</option>
                        <option value="팝업매장및기타">🎪 팝업 / 단기 전시회 / 면세 기념품샵</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-colors cursor-pointer text-sm"
                      id="hero-quick-submit"
                    >
                      무료 맞춤 컨설팅 요청하기
                    </button>
                    <p className="text-[10px] text-center text-slate-500 select-none">
                      전화상담은 대표번호 02-777-1003을 통해서도 즉각 가능합니다.
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. FEATURE LIST SECTION 1 (3 Key features) */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto text-center space-y-2 mb-12">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-widest font-mono">CORE ADVANTAGES</span>
            <h2 className="text-3xl font-display font-extrabold text-slate-900 tracking-tight leading-snug">
              해외 결제 도입의 고질적 불편함,<br className="hidden sm:inline" />
              페이로MAX로 한 번에 날려버리세요
            </h2>
            <p className="text-slate-500 text-sm font-light">
              기존의 까다로운 절차와 속 터지는 응대 지연은 그만. 매장용 맞춤 설계 최고 스펙 단말기를 제공합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {/* Feature 1 */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-slate-200 shadow-xs hover:shadow-md transition-all space-y-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                <Coins className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 select-none">외국인 대상 결제수단 통합 지원</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-light">
                중국인 방문객 필수 결제인 알리페이와 위챗페이는 물론 해외 신용카드 결제 및 자국통화 세팅, 텍스리펀드 연동까지 완전히 결합했습니다.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-slate-200 shadow-xs hover:shadow-md transition-all space-y-4">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
                <HardDrive className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 select-none">단말기 1대 완결형 매장 전용</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-light">
                수많은 기기와 태블릿, 매대 가득 정신없는 패드를 모두 치우세요. 무선 휴대는 물론 카운터 고정식으로도 완벽한 콤팩트 단말기 단 하나로 작동합니다.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-slate-200 shadow-xs hover:shadow-md transition-all space-y-4">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 select-none">접수부터 설치까지 원스톱</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-light">
                카드 가맹계약 대행부터 시스템 설치, 임직원 사용법 교육, 정기 보안 패치 업데이트, 완벽한 무상 에어로 A/S를 원스톱 서비스로 끝까지 조력합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURE LIST SECTION 2 (Additional 3 strengths) */}
      <section className="py-16 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content text */}
            <div className="space-y-6 text-left">
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-sm select-none font-mono">
                VALUE CREATION
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight leading-tight select-none">
                오직 페이로MAX만 제공하는<br />
                최적화된 서비스 강점
              </h2>
              <p className="text-slate-600 text-base leading-relaxed font-light">
                국내 수많은 VAN/POS 솔루션 중 페이로는 국내 유일의 M.A.P(Mobile Application Platform)를 통하여 단순 카드리더 기능에 국한되지 않고, 지속적으로 글로벌 결제 앱을 실시간 추가/업데이트 가능한 동적 인프라를 공급합니다.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mt-1 shrink-0">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm select-none">업종·지역별 맞춤 컨설팅 제공</h4>
                    <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">가맹점의 외국인 방문 비중, 평균 단가 패턴을 수학적으로 분석하여 알맞은 최적 정산 주기와 수수료 모델을 산출합니다.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mt-1 shrink-0">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm select-none">저렴한 카드 수수료 / DCC 추가 보전 마진</h4>
                    <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">수익 구조 개선에 직접 이바지할 수 있도록 우대 수수료를 지원하며, 자국통화결제 수수료 일부를 마진으로 보전받을 수 있습니다.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mt-1 shrink-0">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm select-none">실시간 24H 전담 모니터링</h4>
                    <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">결제망 장애 시 가맹점의 외국인 이탈 가능성을 0%로 줄이기 위한 상시 백업 및 무선망 이중화 구조를 적용했습니다.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigateTo('about')}
                  className="inline-flex items-center space-x-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                >
                  <span>(주)페이로의 성장 스토리 및 가치 알아보기</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Right Content Graphic card */}
            <div className="bg-white border border-slate-100 rounded-2xl shadow-lg p-6 space-y-6 text-left">
              <span className="text-xs font-bold text-blue-600 tracking-widest uppercase block font-mono select-none">
                 SERVICE ARCHITECTURE
              </span>
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-xl space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-400 font-mono select-none">
                    <span>CONNECT CHANNEL</span>
                    <span className="text-blue-600">LIVE</span>
                  </div>
                  <p className="font-bold text-slate-900 text-sm">WeChat Pay & Alipay 공식 가맹 심사 프로세스 일원화</p>
                  <p className="text-xs text-slate-500">개별 가입 서류 없이 1회 심사로 즉시 개통 완료</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-400 font-mono select-none">
                    <span>FOREIGN CURRENCY CONVERSION</span>
                    <span className="text-emerald-600">ACTIVE</span>
                  </div>
                  <p className="font-bold text-slate-900 text-sm">DCC (Dynamic Currency Conversion) 실시간 환율 엔진</p>
                  <p className="text-xs text-slate-500">외국인 고객 자국통화 금액 확인 후 정직한 투명 거래 달성</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-400 font-mono select-none">
                    <span>SECURITY CRITERIA</span>
                    <span className="text-slate-500">SECURE</span>
                  </div>
                  <p className="font-bold text-slate-900 text-sm">데이터 종단암호화 및 스마트 어플리케이션 플랫폼</p>
                  <p className="text-xs text-slate-500">최신 IC칩 핀패드 및 국/내외 금융사 연동 규격 호환</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE PAYROMAX TERMINAL SIMULATOR SECTION */}
      <section className="py-16 bg-slate-900 text-white relative overflow-hidden" id="sandbox-simulator">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(30,58,138,0.2),transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-wider font-mono">EXPERIENCE ZONE</span>
            <h2 className="text-3xl font-display font-extrabold text-white">
              페이로MAX 단말기 가상 결제 시물레이션
            </h2>
            <p className="text-slate-400 text-sm font-light">
              실제 단말기가 결제 요청을 처리하는 내부 로직과 영수증 출력을 가상으로 미리 체험해 보세요.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left: Input parameters */}
            <div className="lg:col-span-4 bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div className="space-y-6 animate-fade-in">
                
                {/* Real-time DCC Scenario select */}
                <div>
                  <h3 className="text-base font-bold text-white mb-2 flex items-center space-x-1.5 select-none text-left">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span>DCC 실시간 시나리오 예시 선택</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 mb-3.5 font-light leading-relaxed">
                    매장에 방한한 외국인 고객의 결제 단말기 수납 상황을 원클릭으로 가상 세팅하여 환차 수익 흐름과 영수증을 직접 모니터링할 수 있습니다.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {DCC_SCENARIOS.map((sc) => {
                      const isCurrentSc = payMethod === 'dcc' && payAmount === sc.amount && dccCurrency === sc.currency;
                      return (
                        <button
                          key={sc.id}
                          onClick={() => {
                            setPayAmount(sc.amount);
                            setDccCurrency(sc.currency);
                            setPayMethod('dcc');
                          }}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            isCurrentSc 
                              ? 'bg-blue-600/20 border-blue-500 text-white shadow-xs' 
                              : 'bg-slate-900/50 border-slate-850 text-slate-400 hover:bg-slate-850 hover:text-slate-350'
                          }`}
                          type="button"
                        >
                          <div className="flex items-center space-x-1.5 mb-1">
                            <span className="text-xs select-none">{sc.flag}</span>
                            <span className="text-[11px] font-bold truncate">{sc.title}</span>
                          </div>
                          <p className="text-[10px] font-mono text-slate-400 leading-none">
                            {Number(sc.amount).toLocaleString()} ₩
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Payment Method section */}
                <div>
                  <h3 className="text-base font-bold text-white mb-3 flex items-center space-x-1.5 select-none text-left">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>결제 통화 및 결제 수단 선택</span>
                  </h3>
                  <div className="space-y-2">
                    
                    {/* Option alipay */}
                    <label className={`block p-2.5 rounded-lg border cursor-pointer transition-all ${
                      payMethod === 'alipay' 
                        ? 'bg-blue-600/10 border-blue-500 text-white' 
                        : 'bg-slate-900 border-slate-850 text-slate-400 hover:bg-slate-850'
                    }`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <input
                            type="radio"
                            name="payMethod"
                            checked={payMethod === 'alipay'}
                            onChange={() => setPayMethod('alipay')}
                            className="text-blue-500 focus:ring-0 cursor-pointer"
                          />
                          <span className="text-xs font-semibold select-none">알리페이 (Alipay QR)</span>
                        </div>
                        <span className="text-[10px] font-semibold bg-blue-500/10 text-blue-400 px-1.5 py-0.5 rounded-sm select-none">중국 필수</span>
                      </div>
                    </label>

                    {/* Option wechat */}
                    <label className={`block p-2.5 rounded-lg border cursor-pointer transition-all ${
                      payMethod === 'wechat' 
                        ? 'bg-emerald-600/10 border-emerald-500 text-white' 
                        : 'bg-slate-900 border-slate-850 text-slate-400 hover:bg-slate-850'
                    }`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <input
                            type="radio"
                            name="payMethod"
                            checked={payMethod === 'wechat'}
                            onChange={() => setPayMethod('wechat')}
                            className="text-emerald-500 focus:ring-0 cursor-pointer"
                          />
                          <span className="text-xs font-semibold select-none">위챗페이 (WeChat QR)</span>
                        </div>
                        <span className="text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded-sm select-none">모바일 간편</span>
                      </div>
                    </label>

                    {/* Option dcc */}
                    <label className={`block p-2.5 rounded-lg border cursor-pointer transition-all ${
                      payMethod === 'dcc' 
                        ? 'bg-indigo-600/10 border-indigo-500 text-white' 
                        : 'bg-slate-900 border-slate-850 text-slate-400 hover:bg-slate-850'
                    }`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <input
                            type="radio"
                            name="payMethod"
                            checked={payMethod === 'dcc'}
                            onChange={() => setPayMethod('dcc')}
                            className="text-indigo-500 focus:ring-0 cursor-pointer"
                          />
                          <span className="text-xs font-semibold select-none">해외 신용카드 (실시간 DCC제공)</span>
                        </div>
                        <span className="text-[10px] font-semibold bg-indigo-500/10 text-indigo-400 px-1.5 py-0.5 rounded-sm select-none">최적 통화</span>
                      </div>
                    </label>

                    {/* Option normal card */}
                    <label className={`block p-2.5 rounded-lg border cursor-pointer transition-all ${
                      payMethod === 'noc_card' 
                        ? 'bg-slate-800 border-slate-600 text-white' 
                        : 'bg-slate-900 border-slate-850 text-slate-400 hover:bg-slate-850'
                    }`}>
                      <div className="flex items-center space-x-3">
                        <input
                          type="radio"
                          name="payMethod"
                          checked={payMethod === 'noc_card'}
                          onChange={() => setPayMethod('noc_card')}
                          className="text-white focus:ring-0 cursor-pointer"
                        />
                        <span className="text-xs font-semibold select-none">해외 신용카드 (DCC 없이 일반 KRW)</span>
                      </div>
                    </label>

                  </div>
                </div>

                {/* DCC real-time calculation preview card */}
                {payMethod === 'dcc' && (
                  <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-900/40 space-y-3.5 text-left animate-fade-in">
                    <div className="flex justify-between items-center border-b border-blue-950 pb-1.5">
                      <span className="text-[11px] font-bold text-blue-400 tracking-tight">DCC 실시간 환산 미리보기</span>
                      <span className="flex items-center space-x-1 animate-pulse">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider">CALCULATING</span>
                      </span>
                    </div>

                    {/* Toggle Currency Control */}
                    <div className="flex items-center justify-between bg-slate-900/50 p-2 rounded-lg border border-blue-900/20">
                      <span className="text-[10px] text-slate-300 font-medium">대조 결제통화</span>
                      <button
                        onClick={() => setPreviewAsKrw(!previewAsKrw)}
                        className={`px-2 py-1 text-[9.5px] font-bold rounded border cursor-pointer flex items-center gap-1 transition-all select-none ${
                          previewAsKrw 
                            ? 'bg-rose-950/50 text-rose-300 border-rose-800 hover:bg-rose-900/40' 
                            : 'bg-blue-950/60 text-blue-300 border-blue-800 hover:bg-blue-900/50'
                        }`}
                        id="btn-toggle-currency"
                        type="button"
                      >
                        🔄 {previewAsKrw ? "DCC 외화 기준으로 보기" : "원화(수수료 포함) 기준으로 보기"}
                      </button>
                    </div>

                    {!previewAsKrw ? (
                      <div className="grid grid-cols-5 items-center gap-1 bg-slate-900/30 p-2 rounded-lg border border-blue-920/10">
                        <div className="col-span-2 text-left">
                          <p className="text-[9px] text-slate-500 font-medium">원화 금액</p>
                          <p className="text-xs font-mono font-bold text-slate-100">
                            {Number(payAmount || 0).toLocaleString()} ₩
                          </p>
                        </div>
                        <div className="col-span-1 text-center text-slate-600 text-xs font-bold">➡️</div>
                        <div className="col-span-2 text-right">
                          <p className="text-[9px] text-slate-500 font-medium">{dccCurrency} 환산 총액 (DCC 확정)</p>
                          <p className="text-xs font-mono font-bold text-emerald-400">
                            <DccAnimatedNumber value={Number(payAmount || 0) * DCC_RATES[dccCurrency]} currency={dccCurrency} />
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-5 items-center gap-1 bg-slate-900/30 p-2 rounded-lg border border-rose-950/20">
                        <div className="col-span-2 text-left">
                          <p className="text-[9px] text-slate-500 font-medium">기본 상품 가격 (KRW)</p>
                          <p className="text-xs font-mono font-bold text-slate-100">
                            {Number(payAmount || 0).toLocaleString()} ₩
                          </p>
                        </div>
                        <div className="col-span-1 text-center text-rose-900 text-xs font-bold">➡️</div>
                        <div className="col-span-2 text-right">
                          <p className="text-[9px] text-rose-400 font-medium">해외 청구 부담액 (수수료 포함)</p>
                          <p className="text-xs font-mono font-bold text-rose-400">
                            {Number(Math.round(Number(payAmount || 0) * 1.035)).toLocaleString()} ₩ *
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Live Exchange Rate Trend Line (Last 24 Hours) */}
                    <div className="pt-2.5 border-t border-blue-950/70">
                      <div className="flex justify-between items-center mb-1 select-none">
                        <span className="text-[9.5px] font-bold text-slate-400 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>최근 24시간 실시간 {dccCurrency}/KRW 변동 트렌드</span>
                        </span>
                        <span className="text-[8px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-1 py-0.5 rounded">Live Feed</span>
                      </div>
                      
                      <div className="h-[55px] w-full mt-1 bg-slate-900/30 rounded-lg p-1 border border-blue-950/30">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart 
                            data={getTrendData(dccCurrency)} 
                            margin={{ top: 2, right: 2, left: 2, bottom: 2 }}
                          >
                            <defs>
                              <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#34d399" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#34d399" stopOpacity={0.0}/>
                              </linearGradient>
                            </defs>
                            <XAxis dataKey="time" hide />
                            <YAxis domain={['auto', 'auto']} hide />
                            <RechartsTooltip
                              content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                  return (
                                    <div className="bg-slate-950/95 border border-blue-900 p-1 rounded text-[8px] font-mono shadow-md text-slate-200">
                                      <p className="font-semibold text-slate-400">{payload[0].payload.time}</p>
                                      <p className="text-emerald-400">환율: {payload[0].value}</p>
                                    </div>
                                  );
                                }
                                return null;
                              }}
                            />
                            <Area 
                              type="monotone" 
                              dataKey="rate" 
                              stroke="#34d399" 
                              strokeWidth={1.5} 
                              fillOpacity={1} 
                              fill="url(#colorRate)"
                              isAnimationActive={true}
                              animationDuration={450}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="text-[10px] space-y-1 pt-1.5 border-t border-blue-950/70 text-slate-400">
                      <div className="flex justify-between">
                        <span>적용 고시환율:</span>
                        <span className="font-mono text-slate-300">1 KRW = {DCC_RATES[dccCurrency]} {dccCurrency}</span>
                      </div>
                      <div className="flex justify-between font-medium">
                        <span>{!previewAsKrw ? "가맹점 마진 보너스 (1.5%):" : "DCC 미사용시 추가 부담 (추정 3.5%):"}</span>
                        <span className={`font-mono ${!previewAsKrw ? "text-blue-400" : "text-rose-400"}`}>
                          {!previewAsKrw 
                            ? `+₩${(Number(payAmount || 0) * 0.015).toLocaleString(undefined, { maximumFractionDigits: 0 })} 원 적립`
                            : `+₩${(Number(payAmount || 0) * 0.035).toLocaleString(undefined, { maximumFractionDigits: 0 })} 원`
                          }
                        </span>
                      </div>
                      <p className="text-[9px] text-slate-500 leading-normal pt-1.5 border-t border-blue-950/20">
                        {!previewAsKrw 
                          ? "* DCC 결제 시 고객은 원화 상품 대금 그대로 외화로 결제되며 가맹점은 1.5%의 정산 보너스를 추가 수령합니다."
                          : "* 원화 청구 시 해외 카드 발급사 브랜드 환전 수수료가 뒤늦게 가중 청구되어 청약 최종 요금이 비싸질 수 있습니다."
                        }
                      </p>
                    </div>

                    {/* Quick Access to Rebate Calculator Modal */}
                    <div className="pt-2 border-t border-blue-950/50">
                      <button
                        type="button"
                        onClick={() => {
                          if (payAmount && !isNaN(Number(payAmount)) && Number(payAmount) > 0) {
                            setRebateInputAmount(payAmount);
                          }
                          setIsRebateModalOpen(true);
                        }}
                        className="w-full py-2 bg-gradient-to-r from-blue-900 to-indigo-900 hover:from-blue-800 hover:to-indigo-800 text-blue-200 border border-blue-700/40 rounded-lg text-xs font-semibold cursor-pointer flex items-center justify-center gap-1.5 transition-all shadow-sm active:scale-98"
                        id="btn-open-rebate-calc"
                      >
                        <Coins className="w-3.5 h-3.5 text-blue-400" />
                        <span>가맹점 순수익 계산기 (리베이트 조회)</span>
                      </button>
                    </div>

                  </div>
                )}
                
              </div>

              <div className="pt-4 border-t border-slate-850/80 mt-6 lg:mt-4">
                <button
                  onClick={startSimulator}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg leading-none cursor-pointer text-sm shadow-md flex items-center justify-center space-x-2 transition-all hover:shadow-[0_0_12px_rgba(59,130,246,0.3)] active:scale-98"
                >
                  <Zap className="w-4 h-4 text-white" />
                  <span>단말기 결제 시작하기</span>
                </button>
              </div>
            </div>

            {/* Middle: Live Terminal Simulation Monitor */}
            <div className="lg:col-span-4 bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-400 mb-3 select-none uppercase tracking-wider font-mono">
                  페이로MAX 스크린 모니터 (TID-MAX103)
                </h3>

                {/* Automation Flow Pipeline Tracker */}
                <div className="mb-4 bg-slate-900/40 p-3 rounded-xl border border-slate-850 select-none">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">DCC AUTOMATION FLOW PIPELINE</span>
                    <span className="flex items-center space-x-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${simStep === 'idle' ? 'bg-amber-500 animate-ping' : 'bg-emerald-500 animate-pulse'}`} />
                      <span className="text-[8px] text-slate-500 font-mono font-bold uppercase">{simStep === 'idle' ? 'STANDBY' : 'REALTIME CORE'}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-1 relative text-center pt-1.5 pb-0.5">
                    {/* Connecting background progress line */}
                    <div className="absolute top-4 left-6 right-6 h-[2px] bg-slate-800 z-0" />
                    
                    {/* Active glowing color progress line */}
                    <div 
                      className="absolute top-4 left-6 h-[2px] bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500 transition-all duration-700 ease-in-out z-0" 
                      style={{
                        width: 
                          simStep === 'idle' ? '0%' :
                          simStep === 'processing' && simConsole.length < 3 ? '15%' :
                          simStep === 'dcc_select' ? '50%' :
                          simStep === 'receipt' ? '100%' : '80%'
                      }}
                    />

                    {[
                      { id: 1, label: '원화 감지', highlight: simStep !== 'idle' },
                      { id: 2, label: '환율 조회', highlight: simStep === 'dcc_select' || simStep === 'receipt' || (simStep === 'processing' && simConsole.length > 2) },
                      { id: 3, label: '자동 환산', highlight: simStep === 'receipt' },
                      { id: 4, label: '수익 정산', highlight: simStep === 'receipt' && receiptData?.isDCC }
                    ].map((step) => {
                      const active = step.highlight;
                      return (
                        <div key={step.id} className="flex flex-col items-center relative z-10">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-extrabold font-mono transition-all duration-500 select-none ${
                            active 
                              ? 'bg-blue-600 text-white shadow-[0_0_10px_rgba(59,130,246,0.5)] scale-110' 
                              : 'bg-slate-900 text-slate-500 border border-slate-800'
                          }`}>
                            {active ? '✓' : step.id}
                          </div>
                          <span className={`text-[8.5px] mt-1.5 font-semibold transition-colors truncate w-full ${
                            active ? 'text-blue-400 font-bold' : 'text-slate-500 font-normal'
                          }`}>
                            {step.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Screen main content area */}
                <div className="min-h-52 bg-slate-900 rounded-lg p-4 font-mono text-xs text-slate-300 border border-slate-850 space-y-2 max-h-72 overflow-y-auto">
                  {simStep === 'idle' && (
                    <div className="text-slate-500 text-center py-10 select-none">
                      <p className="animate-pulse">🔴 단말기 접속 대기 중...</p>
                      <p className="text-[10px] mt-2 font-normal leading-relaxed">
                        상단의 시나리오 예시를 클릭하거나<br />
                        결제 수단을 지정 후 결제 시작을 눌러주세요.
                      </p>
                    </div>
                  )}

                  {simStep === 'processing' && (
                    <div className="space-y-1.5 text-blue-400 transition-all">
                      {simConsole.map((log, i) => (
                        <p key={i}>&gt; {log}</p>
                      ))}
                      <div className="flex items-center space-x-2.5 pt-4 text-slate-400">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping" />
                        <span>통신 대기 중...</span>
                      </div>
                    </div>
                  )}

                  {simStep === 'dcc_select' && (
                    <div className="space-y-4">
                      <p className="text-amber-400 font-semibold">&gt; DCC 통화선택 옵션 활성화:</p>
                      <p className="text-[11px] text-slate-400 leading-normal select-none">
                        해외 발행 카드가 식별되었습니다. 결제 받으실 통화를 선택해 주세요.
                      </p>
                      <div className="grid grid-cols-2 gap-2 text-center text-xs">
                        <button
                          onClick={() => handleDccSelect('USD')}
                          className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-sm border border-indigo-500 cursor-pointer"
                        >
                          미국 달러 (USD)
                        </button>
                        <button
                          onClick={() => handleDccSelect('JPY')}
                          className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-sm border border-indigo-500 cursor-pointer"
                        >
                          일본 엔 (JPY)
                        </button>
                        <button
                          onClick={() => handleDccSelect('CNY')}
                          className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-sm border border-indigo-500 cursor-pointer"
                        >
                          중국 위안 (CNY)
                        </button>
                        <button
                          onClick={() => handleDccSelect('EUR')}
                          className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-sm border border-indigo-500 cursor-pointer"
                        >
                          유로화 (EUR)
                        </button>
                      </div>
                      <button
                        onClick={() => {
                          setSimStep('processing');
                          setSimConsole(prev => [...prev, '👉 고객 원화결제(KRW) 선택', '📨 원화 승인 요청 중...']);
                          setTimeout(() => {
                            generateReceipt(Number(payAmount), 'KRW', 1, 'KRW');
                          }, 1000);
                        }}
                        className="w-full py-1.5 border border-slate-700 hover:bg-slate-800 text-slate-400 rounded-sm text-[11px] cursor-pointer"
                      >
                        원화 우회 결제 (KRW)
                      </button>
                    </div>
                  )}

                  {simStep === 'receipt' && (
                    <div className="space-y-3.5 pr-0.5 animate-fade-in">
                      {/* Interactive visual currency map after approval */}
                      <div className="p-3 bg-slate-950 rounded-lg border border-emerald-500/30 text-slate-200 space-y-2.5 relative overflow-hidden text-left font-sans">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rounded-full blur-lg" />
                        
                        <div className="flex items-center space-x-1.5 text-emerald-400">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-[10px] font-bold font-mono tracking-wider">AUTO DCC CONVERSION COMPLETE</span>
                        </div>

                        <div className="space-y-2">
                          <div className="p-2 bg-slate-900 rounded-md border border-slate-800 space-y-0.5">
                            <span className="text-[9px] text-slate-500 block font-light select-none">원화 결제 기저액 (KRW)</span>
                            <div className="flex justify-between items-center text-xs font-mono">
                              <span className="text-slate-400 select-none">🇰🇷 대한민국 원화</span>
                              <span className="font-bold text-slate-100">₩{Number(payAmount).toLocaleString()}</span>
                            </div>
                          </div>

                          <div className="flex justify-center -my-1">
                            <div className="w-5 h-5 rounded-full bg-blue-600/10 flex items-center justify-center border border-blue-500/25">
                              <span className="text-blue-400 text-[10px]">↓</span>
                            </div>
                          </div>

                          <div className="p-2 bg-slate-900 rounded-md border border-slate-800 space-y-0.5">
                            <span className="text-[9px] text-slate-500 block font-light select-none">자국통화 변환액 (DCC 정산 완료)</span>
                            <div className="flex justify-between items-center text-xs font-mono">
                              <span className="text-emerald-400 font-bold">
                                {receiptData?.foreignCode === 'USD' ? '🇺🇸 미국 달러' :
                                 receiptData?.foreignCode === 'JPY' ? '🇯🇵 일본 엔' :
                                 receiptData?.foreignCode === 'CNY' ? '🇨🇳 중국 위안' :
                                 receiptData?.foreignCode === 'EUR' ? '🇪🇺 유럽 유로' : '🇰🇷 원화'}
                              </span>
                              <span className="font-bold text-emerald-400 animate-pulse">
                                <DccAnimatedNumber value={Number(receiptData?.foreignAmount || 0)} currency={receiptData?.foreignCode || 'KRW'} />
                              </span>
                            </div>
                            <p className="text-[8px] text-slate-500 text-right leading-none font-mono mt-1">
                              적용 고시환율: 1 KRW = {receiptData?.rate} {receiptData?.foreignCode}
                            </p>
                          </div>

                          {receiptData?.isDCC && (
                            <div className="p-2 bg-blue-950/40 rounded-md border border-blue-900/40 flex justify-between items-center text-[10px]">
                              <div className="flex items-center space-x-1">
                                <Coins className="w-3 h-3 text-blue-400" />
                                <span className="text-slate-300 font-light select-none">가맹점 환출 보너스</span>
                              </div>
                              <span className="font-mono font-bold text-blue-400">
                                +₩{(Number(payAmount) * 0.015).toLocaleString(undefined, { maximumFractionDigits: 0 })} KRW (1.5%)
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="text-center pt-1">
                        <button
                          onClick={() => setSimStep('idle')}
                          className="px-3 py-1 bg-slate-800 text-slate-300 hover:bg-slate-700 rounded-md border border-slate-700 text-[10px] uppercase font-mono tracking-wider font-bold cursor-pointer transition-colors"
                        >
                          초기화 (Reset)
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Console logs box */}
              <div className="bg-slate-900 border border-slate-850 p-3.5 rounded-lg mt-4 text-[10px] text-slate-500 space-y-1 select-none">
                <p>● 페이로 글로벌 트랜잭션 수치: 실시간 활성화</p>
                <p>● DCC 가맹 마진 전표 연동: 자동화 세팅완료</p>
                <p>● 중국 모바일 결제 라이버리 버전: v12.4.0</p>
              </div>
            </div>

            {/* Right: Virtual Receipt */}
            <div className="lg:col-span-4 bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between overflow-hidden">
              <div>
                <h3 className="text-sm font-bold text-slate-400 mb-3 select-none uppercase tracking-wider font-mono flex items-center space-x-2">
                  <span>실시간 가상 영수증 출력</span>
                </h3>

                <div className="relative pt-2">
                  {/* Visual Paper Exit Slot for the Terminal */}
                  <div className="h-2 w-full bg-slate-900 rounded-t-lg border-t border-l border-r border-slate-800 shadow-inner z-15 relative" />
                  
                  <AnimatePresence mode="wait">
                    {receiptData ? (
                      <motion.div
                        key={receiptData.time + '-' + receiptData.tid}
                        initial={{ y: -180, opacity: 0, scaleY: 0.1, transformOrigin: 'top' }}
                        animate={{
                          y: [ -180, 0, 0, -3, 3, -1.5, 1.5, -0.5, 0.5, 0 ],
                          opacity: 1,
                          scaleY: 1,
                          rotate: [0, 0, 0, -0.5, 0.5, -0.25, 0.25, -0.1, 0.1, 0]
                        }}
                        exit={{ y: -180, opacity: 0, scaleY: 0.1 }}
                        transition={{
                          duration: 1.4,
                          times: [0, 0.72, 0.76, 0.8, 0.84, 0.88, 0.91, 0.94, 0.97, 1],
                          ease: "easeOut"
                        }}
                        className="bg-white text-slate-900 p-4 rounded-b-md font-mono text-left select-none text-[10px] leading-relaxed shadow-2xl border border-slate-200 mt-[-1px] relative z-10 origin-top"
                      >
                        <div className="text-center font-bold text-sm border-b border-slate-300 pb-2 mb-2">
                          [승인 전표 복사본]
                        </div>
                        <p><span className="font-bold">가맹점:</span> (주)페이로MAX 테스트</p>
                        <p><span className="font-bold">단말기번호:</span> {receiptData.tid}</p>
                        <p><span className="font-bold">승인일시:</span> {receiptData.time}</p>
                        <div className="border-t border-slate-200 my-1.5" />
                        
                        <p><span className="font-bold">결제 수단:</span> {receiptData.methodName}</p>
                        <p><span className="font-bold">승인 금액:</span> KRW {receiptData.krw.toLocaleString()}</p>
                        
                        {receiptData.isDCC && (
                          <div className="p-1.5 bg-blue-50/50 rounded-sm mt-1 mb-1 border border-blue-100 text-blue-900">
                            <p className="font-semibold text-[9px] text-blue-800">[DCC 거래 세정 내역]</p>
                            <p><span className="font-bold">고객 통화:</span> {receiptData.foreignCode}</p>
                            <p><span className="font-bold">적용 환율:</span> {receiptData.rate} {receiptData.foreignCode}/KRW</p>
                            <p><span className="font-bold">해외 청구액:</span> {receiptData.foreignCode} {receiptData.foreignAmount}</p>
                          </div>
                        )}

                        <div className="border-t-2 border-dashed border-slate-300 mt-2 pt-2 text-center text-[9px] text-slate-400 leading-snug">
                          페이로MAX 통합 무선결제기<br />
                          www.payro.co.kr 02-777-1003
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="empty-receipt-state"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="border-2 border-dashed border-slate-800 p-12 text-center text-slate-600 text-xs rounded-b-xl flex flex-col items-center justify-center space-y-2 select-none h-60 mt-[-1px] relative z-10"
                      >
                        <HardDrive className="w-8 h-8 text-slate-800" />
                        <p>승인 완료된 트랜잭션이 없습니다.</p>
                        <p className="text-[10px] text-slate-705">좌측 승인 요청을 먼저 완료해 주세요.</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-850/80">
                <p className="text-[10px] text-slate-500 leading-normal">
                  * 본 시뮬레이션은 실제 페이로 API와 신한/비씨카드 및 중국 본사 제휴 네트워크 통신 규격을 기반으로 동작하도록 에뮬레이션된 가상 샌드박스 영역입니다.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 5. SERVICES SECTION */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div className="text-left space-y-2">
              <span className="text-blue-600 font-bold text-xs uppercase tracking-widest font-mono">INTEGRATIONAL SUITE</span>
              <h2 className="text-3xl font-display font-extrabold text-slate-900 tracking-tight select-none">
                페이로MAX에서 하나로 무상 번들되는 결제 도구들
              </h2>
              <p className="text-slate-500 text-sm font-light">
                가입 한 번으로 이 모든 글로벌 결제 수단이 전부 풀려 단말기에 자동 무상 세팅됩니다.
              </p>
            </div>
            <button
              onClick={() => navigateTo('services')}
              className="mt-4 md:mt-0 px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1 justify-center shrink-0 cursor-pointer"
            >
              <span>전체 안내 보러가기</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
              <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center font-bold text-lg select-none">
                支
              </div>
              <h3 className="text-lg font-bold text-slate-900 flex justify-between items-center select-none">
                <span>알리페이 (Alipay)</span>
                <span className="text-xs text-blue-600 font-mono tracking-widest font-bold">중국 최대</span>
              </h3>
              <p className="text-slate-500 text-sm font-light leading-relaxed">
                중국 내 활성 이용자 9억 명이 넘는 자국 최고 모바일 앱. 모바일 생성 QR 코드 혹은 매커니즘 스캔을 바탕으로 지체 없이 즉시 실시간 환율 결제 정산을 실현시킵니다.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center font-bold text-lg select-none">
                微信
              </div>
              <h3 className="text-lg font-bold text-slate-900 flex justify-between items-center select-none">
                <span>위챗페이 (WeChat)</span>
                <span className="text-xs text-blue-600 font-mono tracking-widest font-bold">소셜 연동</span>
              </h3>
              <p className="text-slate-500 text-sm font-light leading-relaxed">
                텐센트 텐페이 위챗 연동 간편결제 도구. 대면 결제 실패율 0%를 목표로 고속 로딩 바코드 방식을 활용하여 매장의 회전율 및 고객 접객 친화도를 최선으로 상승시킵니다.
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-lg select-none">
                $
              </div>
              <h3 className="text-lg font-bold text-slate-900 flex justify-between items-center select-none">
                <span>DCC (자국통화결제)</span>
                <span className="text-xs text-blue-600 font-mono tracking-widest font-bold">환율확정</span>
              </h3>
              <p className="text-slate-500 text-sm font-light leading-relaxed">
                해외 신용카드 소지 고객에게 본국 자국 통화 결제 전표를 실시간 확정 표시하고 인지하게 도와줌으로써, 귀국 후 이중 환율 변동으로 인한 부가 클레임을 100% 제로화합니다.
              </p>
            </div>

            {/* Service 4 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
              <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center font-bold text-lg">
                <HardDrive className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 flex justify-between items-center select-none">
                <span>외국인 카드 통합단말기</span>
                <span className="text-xs text-blue-600 font-mono tracking-widest font-bold">무선대면</span>
              </h3>
              <p className="text-slate-500 text-sm font-light leading-relaxed">
                해외에서 발급받은 정통 IC 칩 카드, NFC 마스터/비자 카드 등을 오차 없이 완벽 승인하며 고속 Wi-Fi/LTE 통신망을 결합하여 매장 어느 위치에서든 고속 작동합니다.
              </p>
            </div>

            {/* Service 5 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
              <div className="w-10 h-10 bg-slate-200 text-slate-700 rounded-lg flex items-center justify-center font-bold text-lg">
                <CreditCard className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 flex justify-between items-center select-none">
                <span>수기 및 원격 간편결제</span>
                <span className="text-xs text-blue-600 font-mono tracking-widest font-bold">수기대응</span>
              </h3>
              <p className="text-slate-500 text-sm font-light leading-relaxed">
                고객이 매장에 실제 내방하기 무척 곤란하거나 호텔 예약금 등으로 유선상 즉시 확보가 필요할 때 카드 번호와 정보 입력만으로 안전하게 일시 결제 승인하는 수기결제 시스템입니다.
              </p>
            </div>

            {/* Service 6 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
              <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-lg flex items-center justify-center font-bold text-lg">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 flex justify-between items-center select-none">
                <span>텍스리펀드 대행 연동</span>
                <span className="text-xs text-blue-600 font-mono tracking-widest font-bold">즉시환급</span>
              </h3>
              <p className="text-slate-500 text-sm font-light leading-relaxed">
                국내 세법상 외국인 사후면세 제도를 단말기 모듈 안에서 간편 조회하여 즉시 환급액 처리가 작동하도록 지원해, 매장 매출 증가 및 구매 전환 동기를 드라마틱하게 자극합니다.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS SECTION (Onboarding Steps) */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-2 mb-16">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-widest font-mono">ONBOARDING PROCESS</span>
            <h2 className="text-3xl font-display font-extrabold text-slate-900 tracking-tight select-none">
              페이로MAX 도입 프로세스
            </h2>
            <p className="text-slate-500 text-sm font-light">
              접수부터 승인 개시까지 귀찮고 어려운 대관 업무를 일체 대행하여 깔끔하게 세팅해 드립니다.
            </p>
          </div>

          <div className="relative">
            {/* Timeline center line */}
            <div className="hidden lg:block absolute left-1/2 top-10 bottom-10 w-0.5 bg-slate-200 transform -translate-x-1/2" />

            <div className="space-y-12 lg:space-y-20 relative">
              
              {/* Step 1 */}
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="w-full lg:w-[45%] text-left lg:text-right space-y-2 order-2 lg:order-1">
                  <span className="text-xs font-mono font-bold text-blue-600 uppercase">STEP 01</span>
                  <h3 className="text-xl font-bold text-slate-900 select-none">유선 상담 및 가맹 신청 업종·지역 확인</h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-light">
                    전화 대표번호 02-777-1003 혹은 실시간 온라인 신청서를 통해 문의를 접수해 주시면 가맹 업종 상태와 희망 주소 지역을 1차 스크리닝하여 분석합니다.
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-mono font-bold text-sm flex items-center justify-center shrink-0 shadow-lg relative z-20 order-1 lg:order-2 select-none">
                  1
                </div>
                <div className="hidden lg:block w-[45%] order-3" />
              </div>

              {/* Step 2 */}
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="hidden lg:block w-[45%] text-right" />
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-mono font-bold text-sm flex items-center justify-center shrink-0 shadow-lg relative z-20 select-none">
                  2
                </div>
                <div className="w-full lg:w-[45%] text-left space-y-2">
                  <span className="text-xs font-mono font-bold text-blue-600 uppercase">STEP 02</span>
                  <h3 className="text-xl font-bold text-slate-900 select-none">전담 마케터 1:1 방문상담 및 구비 계약</h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-light">
                    실제 가맹 현장을 유선 확인 후 전문 마케터가 약속 시각에 맞춤 방문하여 수수료 최적 계약 가구조와 필수 지참 구비서류 대행 접수를 완료 유도합니다.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="w-full lg:w-[45%] text-left lg:text-right space-y-2 order-2 lg:order-1">
                  <span className="text-xs font-mono font-bold text-blue-600 uppercase">STEP 03</span>
                  <h3 className="text-xl font-bold text-slate-900 select-none">솔루션 단말기 세팅 설치 및 사내 개시 교육</h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-light">
                    각 카드 정산 승인 매핑 및 심사가 승인 처리 완료되는 대로, 본사 보안 세팅이 각인된 정식 고스펙 단말기를 직접 안전 배송 및 작동 교육까지 무료 보급합니다.
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-mono font-bold text-sm flex items-center justify-center shrink-0 shadow-lg relative z-20 order-1 lg:order-2 select-none">
                  3
                </div>
                <div className="hidden lg:block w-[45%] order-3" />
              </div>

              {/* Step 4 */}
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="hidden lg:block w-[45%] text-right" />
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-mono font-bold text-sm flex items-center justify-center shrink-0 shadow-lg relative z-20 select-none">
                  4
                </div>
                <div className="w-full lg:w-[45%] text-left space-y-2">
                  <span className="text-xs font-mono font-bold text-blue-600 uppercase">STEP 04</span>
                  <h3 className="text-xl font-bold text-slate-900 select-none">실시간 24H A/S 모니터링 및 지속 펌웨어 업그레이드</h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-light">
                    기기 구동 중 물리 버튼 마모나 고장, 알리페이/위챗 본사 정책 변화 등 급한 긴급 현안이 생겼을 때 무상 대체품 임대 및 자동 소프트웨어 리모트 가동 업데이트를 제공합니다.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="mt-16 text-center">
            <button
              onClick={() => navigateTo('guide')}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50/50 font-semibold transition-all shadow-xs cursor-pointer focus:outline-hidden"
              id="middle-onboarding-btn"
            >
              <span>세부 준비물 및 우대 조건 확인하기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* 7. GALLERY SECTION (Industry Case Studies Showcase) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-2 mb-16">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-widest font-mono">INDUSTRY SHOWCASE</span>
            <h2 className="text-3xl font-display font-extrabold text-slate-900 tracking-tight leading-snug select-none">
              전국 외국인 고객 다수 보유 업종의 페이로MAX 도입 사례
            </h2>
            <p className="text-slate-500 text-sm font-light">
              호텔, 리조트, 면세점, 골프장, 클리닉, 뷰티살롱, F&B 맛집 등 외국인 관광객들의 발길이 머무는 8대 선도 분야의 도입 갤러리입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Gallery Case 1 */}
            <div className="group overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="h-44 bg-slate-200 flex items-center justify-center text-slate-400 font-bold select-none text-sm group-hover:scale-102 transition-transform duration-300">
                  <Hotel className="w-12 h-12 text-slate-400 group-hover:text-blue-500 transition-colors" />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[10px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded-sm font-semibold uppercase font-mono">HOTEL / ACCOMMODATION</span>
                  <h4 className="font-bold text-slate-950 text-base group-hover:text-blue-600 transition-colors select-none">글로벌 호텔 프런트</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    외국인 개별 자유여행자(FIT)들의 예약 카드 수기 결제 처리 및 현장 자국통화(DCC) 카드 즉시 승인으로 결제 투명성 200% 신뢰 만족.
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button onClick={() => navigateTo('industry-hotel')} className="w-full py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-[11px] font-bold rounded-lg cursor-pointer">
                  호텔 사례 상세 보기
                </button>
              </div>
            </div>

            {/* Gallery Case 2 */}
            <div className="group overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="h-44 bg-slate-200 flex items-center justify-center text-slate-400 font-bold select-none text-sm group-hover:scale-102 transition-transform duration-300">
                  <Stethoscope className="w-12 h-12 text-slate-400 group-hover:text-rose-500 transition-colors" />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[10px] text-rose-600 bg-rose-50 px-2 py-0.5 rounded-sm font-semibold uppercase font-mono">MEDICAL CLINIC</span>
                  <h4 className="font-bold text-slate-950 text-base group-hover:text-rose-500 transition-colors select-none">성형외과 & 피부과 메디컬클리닉</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    K-의료관광 해외 환자들의 고액 의료비 비이탈 카드 승인 한도 원활 확인, 알리페이 즉각 스캔으로 카드 소지 한계 및 누락 문제 말끔히 소멸.
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button onClick={() => navigateTo('industry-clinic')} className="w-full py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-[11px] font-bold rounded-lg cursor-pointer">
                  의료관광 사례 상세 보기
                </button>
              </div>
            </div>

            {/* Gallery Case 3 */}
            <div className="group overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="h-44 bg-slate-200 flex items-center justify-center text-slate-400 font-bold select-none text-sm group-hover:scale-102 transition-transform duration-300">
                  <Scissors className="w-12 h-12 text-slate-400 group-hover:text-purple-500 transition-colors" />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[10px] text-purple-600 bg-purple-50 px-2 py-0.5 rounded-sm font-semibold uppercase font-mono">K-BEAUTY & EXCLUSIVE RETAIL</span>
                  <h4 className="font-bold text-slate-950 text-base group-hover:text-purple-600 transition-colors select-none">헤어숍 & 립 라운지 뷰티매장</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    중국 요우커 가득한 매대의 필수 아이템인 알리앱스캔 0.5초 고속 전표화, 현장 즉시 텍스리펀드 자동 페어링으로 만족도 급상승 및 실적 인상.
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button onClick={() => navigateTo('industry-beauty')} className="w-full py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-[11px] font-bold rounded-lg cursor-pointer">
                  K-뷰티 사례 상세 보기
                </button>
              </div>
            </div>

            {/* Gallery Case 4 */}
            <div className="group overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="h-44 bg-slate-200 flex items-center justify-center text-slate-400 font-bold select-none text-sm group-hover:scale-102 transition-transform duration-300">
                  <UtensilsCrossed className="w-12 h-12 text-slate-400 group-hover:text-amber-500 transition-colors" />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[10px] text-amber-600 bg-amber-50 px-2 py-0.5 rounded-sm font-semibold uppercase font-mono">F&B & FRANCHISE CAFE</span>
                  <h4 className="font-bold text-slate-950 text-base group-hover:text-amber-600 transition-colors select-none">유명 한식 맛집 & 대형 플래그십 카페</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    글로벌 미식 여행객 줄을 서는 분주한 피크타임, 복잡한 지폐 환전 거스름돈 확인 필요 없이 무선 모바일 간편결제로 대면 회전 주동 시간 단축.
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button onClick={() => navigateTo('industry-fnb')} className="w-full py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-[11px] font-bold rounded-lg cursor-pointer">
                  요식업 사례 상세 보기
                </button>
              </div>
            </div>

            {/* Gallery Case 5 */}
            <div className="group overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="h-44 bg-slate-200 flex items-center justify-center text-slate-400 font-bold select-none text-sm group-hover:scale-102 transition-transform duration-300">
                  <ShoppingBag className="w-12 h-12 text-slate-400 group-hover:text-cyan-500 transition-colors" />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[10px] text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded-sm font-semibold uppercase font-mono">DUTY FREE & PRESTIGE RETAIL</span>
                  <h4 className="font-bold text-slate-950 text-base group-hover:text-cyan-600 transition-colors select-none">도심 사후 면세점 & 편집숍</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    여권 광학 스캐너 탑재로 현장에서 즉각 면세 세액을 자동 연산하고 즉시 텍스리펀드 환급 차감 영수증을 즉시 발행해 손님의 면세 구매 편의 보장.
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button onClick={() => navigateTo('industry-dutyfree')} className="w-full py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-[11px] font-bold rounded-lg cursor-pointer">
                  면세점 사례 상세 보기
                </button>
              </div>
            </div>

            {/* Gallery Case 6 */}
            <div className="group overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="h-44 bg-slate-200 flex items-center justify-center text-slate-400 font-bold select-none text-sm group-hover:scale-102 transition-transform duration-300">
                  <Palmtree className="w-12 h-12 text-slate-400 group-hover:text-emerald-500 transition-colors" />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-sm font-semibold uppercase font-mono">LUXURY ESCAPE RESORT & SPA</span>
                  <h4 className="font-bold text-slate-950 text-base group-hover:text-emerald-600 transition-colors select-none">프리미엄 리조트 & 콘도미니엄</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    넓은 야외 부대시설 내 식음 업장과 스파 룸 전체를 LTE/Wi-Fi 무선 이중 단말기로 통합 연동하여 글로벌 VIP 투숙객의 자국통화 정산.
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button onClick={() => navigateTo('industry-resort')} className="w-full py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-[11px] font-bold rounded-lg cursor-pointer">
                  리조트 사례 상세 보기
                </button>
              </div>
            </div>

            {/* Gallery Case 7 */}
            <div className="group overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="h-44 bg-slate-200 flex items-center justify-center text-slate-400 font-bold select-none text-sm group-hover:scale-102 transition-transform duration-300">
                  <Trophy className="w-12 h-12 text-slate-400 group-hover:text-green-600 transition-colors" />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[10px] text-green-700 bg-green-50 px-2 py-0.5 rounded-sm font-semibold uppercase font-mono">LEISURE & VIP GOLF</span>
                  <h4 className="font-bold text-slate-950 text-base group-hover:text-green-600 transition-colors select-none font-display">VIP 골프 라운딩</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    VIP 동반 라운딩 귀빈들을 위한 실시간 다국어 영수증 매칭, 그린피 자동 1/N 정분배 분할 결제와 실시간 DCC 안내로 고품격 응대를 완성합니다.
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button onClick={() => navigateTo('industry-golf')} className="w-full py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-[11px] font-bold rounded-lg cursor-pointer">
                  VIP 골프 라운딩 상세 보기
                </button>
              </div>
            </div>

            {/* Gallery Case 8 */}
            <div className="group overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="h-44 bg-slate-200 flex items-center justify-center text-slate-400 font-bold select-none text-sm group-hover:scale-102 transition-transform duration-300">
                  <Compass className="w-12 h-12 text-slate-400 group-hover:text-sky-500 transition-colors" />
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[10px] text-sky-600 bg-sky-50 px-2 py-0.5 rounded-sm font-semibold uppercase font-mono">LUXURY MARIN TOUR</span>
                  <h4 className="font-bold text-slate-950 text-base group-hover:text-sky-500 transition-colors select-none font-display">럭셔리 요트투어</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    해상 크루즈 환경에서도 물리적 승인 끊김 없는 무선 LTE 레이어 연동 기능과 즉각 환율 고시로 글로벌 해양 레저 관광객 대상 원활한 체크인 보장.
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button onClick={() => navigateTo('industry-yacht')} className="w-full py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-[11px] font-bold rounded-lg cursor-pointer">
                  럭셔리 요트투어 상세 보기
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. BENEFIT SECTION (Highlighting returns/ROI) */}
      <section className="py-20 bg-slate-50/50 border-t border-b border-slate-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            
            <div className="lg:col-span-1 text-left space-y-3">
              <span className="text-xs font-bold text-blue-600 tracking-wider uppercase font-mono select-none">BUSINESS OUTCOME</span>
              <h3 className="text-3xl font-display font-extrabold text-slate-900 tracking-tight leading-tight select-none">
                페이로MAX 도입이 매장에 선사할 경제적 전리품
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed font-light">
                단순히 단말기 하나 바꿨을 뿐인데, 외국인 유입 고객의 구매 허들 하락으로 인한 매출 증대 결과를 체감할 수 있습니다.
              </p>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="p-6 bg-white border border-slate-100 rounded-xl space-y-2 text-left">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold font-mono text-sm select-none">
                  A
                </div>
                <h4 className="font-bold text-slate-900 text-base select-none">외국인 카드 결제 응대 및 처리 속도 향상</h4>
                <p className="text-slate-500 text-xs font-light leading-relaxed">
                  국인 전담 캐셔 채용 없이도 일반 직원이 단말기 한 대로 간편하게 스캔 처리하며, 결제 유도 시간이 기존 대비 평균 약 80% 줄어듭니다.
                </p>
              </div>

              <div className="p-6 bg-white border border-slate-100 rounded-xl space-y-2 text-left">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold font-mono text-sm select-none">
                  B
                </div>
                <h4 className="font-bold text-slate-900 text-base select-none">환율 손실 등으로 인한 결제 이탈 완전 불식</h4>
                <p className="text-slate-500 text-xs font-light leading-relaxed">
                  현금 지참 부족이나 고가 환불을 우려하던 해외 바이어/관광객이 익숙한 알리페이/DCC 단위를 확인하자마자 망설임 없이 확실한 대리 지출을 고수합니다.
                </p>
              </div>

              <div className="p-6 bg-white border border-slate-100 rounded-xl space-y-2 text-left">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold font-mono text-sm select-none">
                  C
                </div>
                <h4 className="font-bold text-slate-900 text-base select-none">수정 영수증 발행 및 완벽한 정산 관리</h4>
                <p className="text-slate-500 text-xs font-light leading-relaxed">
                  국내 카드 통합 승인용 클라우드 전산망을 이용해 복잡한 DCC 해외 매출 내역도 일일 원화 대조표 형태로 똑같이 쉽게 연동 다운로드할 수 있습니다.
                </p>
              </div>

              <div className="p-6 bg-white border border-slate-100 rounded-xl space-y-2 text-left">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold font-mono text-sm select-none">
                  D
                </div>
                <h4 className="font-bold text-slate-900 text-base select-none">추가 가맹 비용 제로 및 지속 무상 패치</h4>
                <p className="text-slate-500 text-xs font-light leading-relaxed">
                  초기 입회 등록 보증금 등이 일절 요구되지 않으며 향후 위챗페이 본사 제휴 등 결제수단 확대 패치도 단말기가 자동 무선 업데이트를 완수합니다.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 9. FAST CTA SECTION */}
      <section className="py-16 bg-blue-750 text-white text-center sm:text-left relative overflow-hidden" style={{backgroundColor: '#1e40af'}}>
        <div className="absolute inset-0 bg-radial-gradient" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-display font-black leading-tight select-none">
              어려운 해외 결제 연동, 지금 1위 서비스로 선점하세요.
            </h3>
            <p className="text-blue-100 text-sm font-light leading-relaxed">
              페이로MAX 단말기는 유선 전화 상담을 통해서도 신속 계약 조율이 개시 가능합니다.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <button
              onClick={() => navigateTo('contact')}
              className="px-6 py-3.5 bg-slate-900 hover:bg-slate-950 font-bold text-white rounded-lg transition-transform hover:scale-103 cursor-pointer text-sm"
              id="middle-contact-cta"
            >
              온라인 도입 심사 문의
            </button>
            <a
              href="tel:027771003"
              className="px-6 py-3.5 bg-white text-blue-900 font-bold rounded-lg transition-transform hover:scale-103 flex items-center justify-center space-x-2 text-sm"
            >
              <Phone className="w-4 h-4 text-blue-900" />
              <span>02-777-1003 전화하기</span>
            </a>
          </div>
        </div>
      </section>

      {/* 10. REAL CONTACT DETAILS SECTION */}
      <section className="py-16 bg-slate-100/50" id="contact-info-block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-6 rounded-2xl border border-slate-105 hover:shadow-md transition-all flex items-start space-x-4">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mt-1 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-left space-y-1">
                <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">대표전화 번호</p>
                <p className="text-xl font-display font-extrabold text-slate-900 tracking-wider font-mono">02-777-1003</p>
                <p className="text-xs text-slate-500 font-sans leading-relaxed">전국 설치 대행 및 제휴 제안 직통 연락망</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-105 hover:shadow-md transition-all flex items-start space-x-4">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mt-1 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-left space-y-1">
                <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">공식 이메일</p>
                <p className="text-lg font-mono font-bold text-slate-900 break-all select-all">payro@payro.co.kr</p>
                <p className="text-xs text-slate-500 font-sans leading-relaxed">가입 구비 양식 파일 발송 및 기업 제휴처</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-105 hover:shadow-md transition-all flex items-start space-x-4">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mt-1 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-left space-y-1">
                <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">페이로 본사 주소</p>
                <p className="text-sm font-semibold text-slate-900 leading-normal">서울시 중구 퇴계로 141-7 뉴서울빌딩 1705호</p>
                <p className="text-xs text-slate-500 font-sans leading-relaxed mt-1">4호선 명동역 5번 출구 부근 뉴서울빌딩 17층</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 11. ENRICHED FAQ BRIEF ACCORDION */}
      <section className="py-16 bg-white border-b border-slate-150">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center space-y-2 mb-10">
            <HelpCircle className="w-8 h-8 text-blue-600 mx-auto" />
            <h3 className="text-2xl font-display font-extrabold text-slate-950 tracking-tight select-none">
              자주 묻는 질문 베스트 3
            </h3>
            <p className="text-slate-500 text-xs">
              가장 빈번하게 문의하시는 쟁점 사안의 핵심 정리 리스트입니다.
            </p>
          </div>

          <div className="space-y-4">
            {homepageFaqs.map((faq, index) => {
              const isExpanded = expandedFaq === index;
              return (
                <div
                  key={index}
                  className="bg-slate-50 hover:bg-slate-100/70 border border-slate-150 rounded-xl overflow-hidden transition-all text-left"
                >
                  <button
                    onClick={() => setExpandedFaq(isExpanded ? null : index)}
                    className="w-full p-4 flex justify-between items-center text-sm font-bold text-slate-800 transition-colors focus:outline-hidden text-left"
                  >
                    <span>Q. {faq.q}</span>
                    <span className="text-slate-400 shrink-0 font-bold ml-2">
                      {isExpanded ? '▲' : '▼'}
                    </span>
                  </button>
                  {isExpanded && (
                    <div className="px-4 pb-4 pt-1 text-xs text-slate-600 leading-relaxed font-light border-t border-slate-100 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center mt-6">
            <button
              onClick={() => navigateTo('faq')}
              className="text-xs text-blue-600 hover:text-blue-800 font-bold tracking-tight cursor-pointer"
            >
              전체 자주묻는질문 페이지에서 더 많은 질문 보기 &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* 12. NEWSLETTER SUBSCRIPTION SECTION */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <Bell className="w-8 h-8 text-blue-400 mx-auto animate-bounce" />
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-display font-extrabold tracking-tight select-none">
              페이로MAX 글로벌 비즈니스 인사이트 레터 구독
            </h3>
            <p className="text-slate-400 text-xs font-light max-w-xl mx-auto leading-relaxed">
              주기적인 중국 간편결제 규정 개정, DCC 정산 팁, 수수료 인하 프로모션 안내 소식을 메일함으로 가장 먼저 안전 배송합니다.
            </p>
          </div>

          {newsSubscribed ? (
            <div className="max-w-md mx-auto p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg font-semibold">
              🎉 뉴스레터 구독 신청이 명확히 완료되었습니다! 격주간 발송 예정입니다.
            </div>
          ) : (
            <form onSubmit={handleNewsSubmit} className="max-w-md mx-auto flex gap-2">
              <input
                type="email"
                required
                placeholder="인사트를 수령할 이메일을 입력하세요"
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700/80 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-blue-500"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg whitespace-nowrap cursor-pointer transition-colors"
              >
                무료 소식받기
              </button>
            </form>
          )}
          <p className="text-[10px] text-slate-500 select-none">
            영리 목적의 스팸 발송은 일체 행하지 않으며 언제든지 마크 해제가 가능합니다.
          </p>
        </div>
      </section>

      {/* 가맹점 순수익 계산기 Modal */}
      <AnimatePresence>
        {isRebateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsRebateModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 p-6 sm:p-8 space-y-6 text-left"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-wider font-mono">PARTNER MARGIN SIMULATOR</span>
                  <h3 className="text-xl font-display font-extrabold text-slate-900 select-none">
                    가맹점 순수익 백그라운드 계산기
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsRebateModalOpen(false)}
                  className="rounded-full w-7 h-7 bg-slate-100 hover:bg-slate-200 text-slate-500 font-bold flex items-center justify-center cursor-pointer text-xs"
                >
                  ✕
                </button>
              </div>

              <p className="text-slate-500 text-xs leading-relaxed font-light">
                자국통화결제(DCC)가 완료되면 해외 카드사가 독식하던 수수료 환전 차익 중 **1.5%**가 매장 사장님의 보너스 백그라운드 리베이트로 자동 귀속 정산됩니다. 금액을 슬라이드하거나 직접 수정하여 순수익을 확인하세요.
              </p>

              {/* Input & Presets */}
              <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-700">시뮬레이션 결제 금액</label>
                  <span className="text-xs font-mono font-bold text-slate-500">KRW (₩)</span>
                </div>
                
                <input
                  type="text"
                  value={rebateInputAmount}
                  onChange={(e) => {
                    const cleanVal = e.target.value.replace(/[^0-size9]/g, '').replace(/\D/g, '');
                    setRebateInputAmount(cleanVal || '0');
                  }}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-lg font-mono font-bold text-slate-900 focus:outline-hidden focus:border-blue-500 text-right"
                />

                {/* Range Slider for convenience */}
                <input
                  type="range"
                  min="50000"
                  max="10000000"
                  step="50000"
                  value={Number(rebateInputAmount) || 50000}
                  onChange={(e) => setRebateInputAmount(e.target.value)}
                  className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 mt-2"
                />

                {/* Presets */}
                <div className="grid grid-cols-5 gap-1.5 pt-1">
                  {[
                    { label: '10만', val: '100000' },
                    { label: '50만', val: '500000' },
                    { label: '100만', val: '1000000' },
                    { label: '500만', val: '5000000' },
                    { label: '1,000만', val: '10000000' }
                  ].map((preset) => (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => setRebateInputAmount(preset.val)}
                      className={`py-1 text-[10.5px] rounded-lg font-semibold border transition-all cursor-pointer ${
                        rebateInputAmount === preset.val
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Real-time Calculation Display */}
              <div className="space-y-3.5 pt-2">
                <div className="grid grid-cols-2 gap-4">
                  
                  {/* Metric 1 */}
                  <div className="p-4 bg-blue-50/50 border border-blue-100/60 rounded-2xl">
                    <p className="text-[10px] text-slate-500 font-medium">수수료 우대 환급률</p>
                    <p className="text-xl font-display font-extrabold text-blue-600 mt-1">1.5% <span className="text-xs text-blue-500 font-sans font-medium">리베이트</span></p>
                    <p className="text-[9px] text-slate-400 mt-1 font-light leading-snug">
                      DCC 결제 완료 시 가맹점주 통장으로 즉시 백그라운드 적립
                    </p>
                  </div>

                  {/* Metric 2 */}
                  <div className="p-4 bg-emerald-50/50 border border-emerald-100/60 rounded-2xl">
                    <p className="text-[10px] text-slate-500 font-medium font-sans">예상 보너스 수령액</p>
                    <p className="text-xl font-mono font-bold text-emerald-600 mt-1">
                      ₩{(Number(rebateInputAmount) * 0.015).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                    <p className="text-[9px] text-slate-400 mt-1 font-light leading-snug">
                      일반 결제 대비 매장에 지급되는 순수 이익 보너스금 수취
                    </p>
                  </div>

                </div>

                {/* Cumulative Comparison Table */}
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-3">
                  <h4 className="text-[11px] font-bold text-slate-800">월 누적 해외 결제액에 따른 보너스 연산 테이블</h4>
                  
                  <div className="space-y-2 text-[11px] font-sans">
                    <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                      <span className="text-slate-500 font-light">월평균 해외 매출액</span>
                      <span className="text-slate-500 font-light">페이로MAX DCC 수령액 (연간 누적 보너스)</span>
                    </div>
                    
                    <div className="flex justify-between items-center text-slate-700">
                      <span>₩5,000,000 (소규모 상가)</span>
                      <span className="font-mono font-bold text-slate-800">₩900,000 / 년 <span className="text-[9px] text-emerald-600 font-semibold bg-emerald-50 px-1 py-0.2 rounded font-sans">지급(1.5%)</span></span>
                    </div>

                    <div className="flex justify-between items-center text-slate-700">
                      <span>₩15,000,000 (일반 로드숍)</span>
                      <span className="font-mono font-bold text-slate-800">₩2,700,000 / 년 <span className="text-[9px] text-emerald-600 font-semibold bg-emerald-50 px-1 py-0.2 rounded font-sans">지급(1.5%)</span></span>
                    </div>

                    <div className="flex justify-between items-center text-slate-700">
                      <span>₩50,000,000 (호텔·메디컬)</span>
                      <span className="font-mono font-bold text-slate-800">₩9,000,000 / 년 <span className="text-[9px] text-emerald-600 font-semibold bg-emerald-50 px-1 py-0.2 rounded font-sans">지급(1.5%)</span></span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl flex items-start gap-2.5">
                  <div className="w-5 h-5 bg-blue-600 text-white font-mono font-bold rounded-full flex items-center justify-center shrink-0 text-[10px]">!</div>
                  <p className="text-[10px] text-blue-800 leading-normal font-light">
                    독자 제휴망을 구축한 **페이로MAX**는 해외 고객이 자국 전표 환전 차액을 누리는 즉시 그 수입의 일부(1.5%)를 사장님께 추가 환원하는 유일무이한 합법적 정산 마진을 세팅해 드립니다.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsRebateModalOpen(false)}
                  className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition-all cursor-pointer text-center"
                >
                  시뮬레이터로 돌아가기
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
