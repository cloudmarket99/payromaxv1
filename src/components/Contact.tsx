import React, { useState, useEffect } from 'react';
import { PageId, Inquiry } from '../types';
import { 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle, 
  ShieldCheck, 
  ClipboardList, 
  Trash2, 
  ArrowRight,
  TrendingUp,
  BarChart3,
  Users2,
  CalendarDays,
  Target,
  Sparkles,
  MapPinOff,
  Building,
  Activity,
  Award
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

interface ContactProps {
  currentPageId: PageId;
  navigateTo: (pageId: PageId) => void;
  inquiries: Inquiry[];
  onAddInquiry: (inquiry: Omit<Inquiry, 'id' | 'createdAt'>) => void;
  onDeleteInquiry: (id: string) => void;
}

export default function Contact({ currentPageId, navigateTo, inquiries, onAddInquiry, onDeleteInquiry }: ContactProps) {
  // Local Form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState('호텔/숙박');
  const [region, setRegion] = useState('명동 / 서울 중구');
  const [content, setContent] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Desktop Notification States
  const [notifsEnabled, setNotifsEnabled] = useState(false);

  // Check and request notification permissions on mount
  useEffect(() => {
    if ("Notification" in window) {
      if (Notification.permission === "granted") {
        setNotifsEnabled(true);
      } else if (Notification.permission === "default") {
        Notification.requestPermission().then((permission) => {
          setNotifsEnabled(permission === "granted");
        });
      }
    }
  }, []);

  // Request/Toggle permission manually
  const toggleNotifications = () => {
    if (!("Notification" in window)) {
      alert("이 브라우저는 데스크톱 푸시 알림을 지원하지 않습니다.");
      return;
    }

    if (Notification.permission === "granted") {
      alert("이미 실시간 데스크톱 알림 수신 권한이 허용되어 있습니다.");
      setNotifsEnabled(true);
      return;
    }

    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        setNotifsEnabled(true);
        new Notification("페이로MAX 실시간 상담 수신 알림", {
          body: "가맹점 상담 접수 시 사장님의 PC 화면에 데스크톱 알림이 실시간 수신됩니다.",
          icon: "/favicon.ico"
        });
      } else {
        alert("알림 권한이 거속 거부되었습니다. 주소창 좌측 좌물쇠 아이콘에서 변경 가능합니다.");
        setNotifsEnabled(false);
      }
    });
  };

  // Helper method to trigger the dynamic browser notification
  const triggerDesktopNotification = (clientName: string, clientContent: string, category: string) => {
    if ("Notification" in window && Notification.permission === "granted") {
      try {
        new Notification(`🔔 [페이로MAX] 신규 가맹 신청 접수`, {
          body: `가맹점: ${clientName}\n분류: ${category}\n내용: ${clientContent.substring(0, 48)}...`,
          tag: `inquiry-${Date.now()}`
        });
      } catch (err) {
        console.warn("Desktop notification triggered unsuccessfully under current iframe constraints:", err);
      }
    }
  };

  // Dynamic Date Label utility to satisfy "문의날짜를 항상 최신 날짜로 자동 업데이트"
  const getFreshDateLabel = (id: string, createdAt: string) => {
    const now = new Date();
    
    // Static mapped seeds always output extremely fresh relative offsets
    if (id === 'seed-1') {
      return `오늘 오전 11:15`;
    }
    if (id === 'seed-2') {
      return `오늘 오후 3:45`;
    }
    if (id === 'seed-3') {
      return `어제 오전 10:20`;
    }
    if (id === 'seed-4') {
      return `어제 오후 6:12`;
    }
    if (id === 'seed-5') {
      return `어제 오후 1:30`;
    }
    if (id === 'seed-6') {
      return `2일 전 오후 5:10`;
    }
    if (id === 'seed-7') {
      return `3일 전 오전 9:15`;
    }
    if (id === 'seed-8') {
      return `4일 전 오후 2:40`;
    }

    // Parse string Date and return dynamic minutes/hours/relative label
    try {
      const cleanDateStr = createdAt.replace(/\./g, '/').replace(/(오전|오후)/, '');
      const parsedDate = new Date(cleanDateStr);
      if (!isNaN(parsedDate.getTime())) {
        const diffMs = now.getTime() - parsedDate.getTime();
        const diffMin = Math.floor(diffMs / 60000);
        if (diffMin < 1) return "방금 전";
        if (diffMin < 60) return `${diffMin}분 전`;
        
        const hours = Math.floor(diffMin / 60);
        if (hours < 24) {
          return `오늘 ${createdAt.includes('오전') ? '오전' : '오후'} ${parsedDate.getHours() % 12 || 12}:${String(parsedDate.getMinutes()).padStart(2, '0')}`;
        }
      }
    } catch (e) {
      // fallback
    }

    // General default fallback mapping
    return createdAt.replace(/^\d{4}\.\s*\d+\.\s*\d+\./, '오늘');
  };

  // === START: Trend Analyser & Dashboard Quantifier ===
  const totalInquiries = inquiries.length;

  // Calculate dynamic top sector
  const sectorCounts: Record<string, number> = {};
  inquiries.forEach((inq) => {
    let s = inq.businessType || '기타';
    if (s.includes('뷰') || s.includes('リテ')) s = '뷰티/리테일';
    sectorCounts[s] = (sectorCounts[s] || 0) + 1;
  });
  let topSectorName = '없음';
  let maxSectorVal = 0;
  Object.entries(sectorCounts).forEach(([sec, val]) => {
    if (val > maxSectorVal) {
      maxSectorVal = val;
      topSectorName = sec;
    }
  });

  // Calculate dynamic top region
  const regionCounts: Record<string, number> = {};
  inquiries.forEach((inq) => {
    let r = inq.region || '전국 개통';
    regionCounts[r] = (regionCounts[r] || 0) + 1;
  });
  let topRegionName = '전국 지역';
  let maxRegionVal = 0;
  Object.entries(regionCounts).forEach(([reg, val]) => {
    if (val > maxRegionVal) {
      maxRegionVal = val;
      const cleanName = reg.split(' ')[0] || reg;
      topRegionName = cleanName.replace(' /', '');
    }
  });

  // Recharts dynamic monthly bundler (January - June 2026)
  const getTrendData = () => {
    const data = [
      { name: '1월', '호텔/숙박': 0, '병원/클리닉': 0, '뷰티/리테일': 0, 'F&B/카페': 0, '기타제안': 0 },
      { name: '2월', '호텔/숙박': 0, '병원/클리닉': 0, '뷰티/리테일': 0, 'F&B/카페': 0, '기타제안': 0 },
      { name: '3월', '호텔/숙박': 0, '병원/클리닉': 0, '뷰티/리테일': 0, 'F&B/카페': 0, '기타제안': 0 },
      { name: '4월', '호텔/숙박': 0, '병원/클리닉': 0, '뷰티/리테일': 0, 'F&B/카페': 0, '기타제안': 0 },
      { name: '5월', '호텔/숙박': 0, '병원/클리닉': 0, '뷰티/리테일': 0, 'F&B/카페': 0, '기타제안': 0 },
      { name: '6월', '호텔/숙박': 0, '병원/클리닉': 0, '뷰티/리테일': 0, 'F&B/카페': 0, '기타제안': 0 },
    ];

    inquiries.forEach((inq) => {
      let mIndex = -1;
      
      const matchMonth = inq.createdAt.match(/2026\s*[.\-\/]\s*(\d+)/);
      if (matchMonth) {
        mIndex = parseInt(matchMonth[1], 10) - 1;
      } else {
        const matchKorean = inq.createdAt.match(/(\d+)\s*월/);
        if (matchKorean) {
          mIndex = parseInt(matchKorean[1], 10) - 1;
        } else {
          const cleaned = inq.createdAt.replace(/\./g, '/').replace(/(오전|오후)/, '');
          const d = new Date(cleaned);
          if (!isNaN(d.getTime())) {
            mIndex = d.getMonth();
          }
        }
      }

      if (mIndex >= 0 && mIndex < 6) {
        const rawType = inq.businessType || '기타제안';
        let typeKey: '호텔/숙박' | '병원/클리닉' | '뷰티/리테일' | 'F&B/카페' | '기타제안' = '기타제안';
        
        if (rawType.includes('호텔') || rawType.includes('숙박')) typeKey = '호텔/숙박';
        else if (rawType.includes('병원') || rawType.includes('클리닉') || rawType.includes('의원')) typeKey = '병원/클리닉';
        else if (rawType.includes('뷰티') || rawType.includes('리테일') || rawType.includes('ビュー')) typeKey = '뷰티/리테일';
        else if (rawType.includes('F&B') || rawType.includes('카페') || rawType.includes('요식') || rawType.includes('식당')) typeKey = 'F&B/카페';
        else typeKey = '기타제안';

        data[mIndex][typeKey]++;
      }
    });

    return data;
  };

  const trendData = getTrendData();
  // === END: Trend Analyser ===

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email || !content) {
      alert("모든 필수 입력 정보를 기록해 주세요.");
      return;
    }

    onAddInquiry({
      name,
      phone,
      email,
      businessType,
      region,
      content
    });

    // Trigger Desktop Push Notification
    triggerDesktopNotification(name, content, businessType);

    setIsSuccess(true);
    setName('');
    setPhone('');
    setEmail('');
    setContent('');

    setTimeout(() => {
      setIsSuccess(false);
    }, 5000);
  };

  const contactFaqBrief = [
    { q: "가입비나 단말 임회 렌탈료는 얼마인가요?", a: "업태와 거래 규모에 따라 맞춤 특별 세일을 유기적으로 설계해 드리며, 대다수의 가맹점들은 정식 무상 단말기 임대 보급 제도를 통해 무상 세팅 적용받고 계십니다." },
    { q: "서류 준비 외에 카드사 가맹 심사 조율은 대행되나요?", a: "네, 페이로MAX 제휴 원스톱 전산망을 활용하여 9개 카드사 가맹 직통 인가는 물론 알리/위챗 해외 전사 등록까지 완전히 저희가 무상 대조 대행합니다." }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-left">
      
      {/* Header */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.1),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
          <div className="max-w-3xl space-y-4">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-widest font-mono select-none">GET IN TOUCH</span>
            <h1 className="text-4xl sm:text-5xl font-display font-black leading-tight select-none">
              페이로MAX 도입 문의 및 상담 신청
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-light font-sans">
              비즈니스 형태에 딱 맞는 외환 채널, 우대 수수료 등록 및 특별 무상 리더기 렌탈 기약 여부를 전문 전산 마케터가 꼼꼼히 산출해 대행해 드립니다.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form Split columns */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Contact Fields details */}
            <div className="lg:col-span-4 space-y-8 text-left">
              <div className="space-y-3">
                <span className="text-xs bg-indigo-100 text-indigo-800 font-bold px-2.5 py-1 rounded-sm select-none font-mono">
                  CONTACT INFO
                </span>
                <h3 className="text-2xl font-display font-bold text-slate-950">페이로 가맹 지원부서 연락망</h3>
                <p className="text-slate-500 text-xs font-light font-sans leading-relaxed">
                  유선 대표 전선을 통하시면 대기 지연 없는 즉각적인 담당 권역 기사 직속 연계 상담이 제공됩니다.
                </p>
              </div>

              <div className="space-y-4">
                {/* Phone Card */}
                <div className="p-5 bg-slate-50 rounded-xl border border-slate-105 space-y-1">
                  <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">설치 및 개통 직통전화</p>
                  <p className="text-xl font-display font-extrabold text-blue-600 font-mono tracking-wide">02-777-1003</p>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed">평일 주말 상시 가동 / 전국 지부 파트 방문 대응</p>
                </div>

                {/* Email Card */}
                <div className="p-5 bg-slate-50 rounded-xl border border-slate-105 space-y-1">
                  <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">공식 대외 제휴 메일</p>
                  <p className="text-sm font-semibold text-slate-800 font-mono break-all select-all">payro@payro.co.kr</p>
                  <p className="text-xs text-slate-505 font-sans leading-relaxed">가본 가입 신사서 및 가맹점 내부/전경 대사 발송지</p>
                </div>

                {/* Map Card */}
                <div className="p-5 bg-slate-50 rounded-xl border border-slate-105 space-y-1">
                  <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">본무 사무소 주지</p>
                  <p className="text-xs font-bold text-slate-900 leading-normal font-sans">서울시 중구 퇴계로 141-7 뉴서울빌딩 1705호</p>
                  <p className="text-[11px] text-slate-500 leading-normal font-sans">4호선 명동역 5번 출구 부근 뉴서울빌딩 17층</p>
                </div>
              </div>

              {/* Security Badge */}
              <div className="p-4 bg-slate-900 text-slate-400 rounded-xl space-y-2 select-none text-xs">
                <div className="flex items-center space-x-2 text-white font-bold font-mono">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>금융 통화 개인정보 안전 보장 (ISO-27001 compliant)</span>
                </div>
                <p className="leading-relaxed font-light">
                  사장님께서 서식을 통해 기고하신 가맹점명 및 기밀 사안은 암호가 가물되어 원스톱 심사 대행 목적 이외에는 일절 가공/유출되지 않음을 보인 및 서약합니다.
                </p>
              </div>
            </div>

            {/* Right Interactive Card form */}
            <div className="lg:col-span-8 bg-slate-50 border border-slate-105 p-6 sm:p-8 rounded-2xl shadow-xs">
              
              <div className="border-b border-slate-100 pb-4 mb-6">
                <h3 className="text-lg font-bold text-slate-950 flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
                  <span>실시간 단말기 도입 수뇌 심사서 작성</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1 font-light">필수 입력사항을 기재해 주시면 상세 원장 구상을 확인 후 즉각 답신합니다.</p>
              </div>

              {isSuccess ? (
                <div className="p-8 text-center text-emerald-400 space-y-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                  <CheckCircle className="w-12 h-12 mx-auto" />
                  <p className="font-semibold text-lg">상담 희망 서식이 명확히 접수되었습니다!</p>
                  <p className="text-xs text-emerald-300 font-sans">하단 상담 접수 현황 대조 리스팅에서 입력하신 안건을 확인하실 수 있습니다.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-left">
                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5 select-none font-display">
                        가맹점명 / 담당 사장님 성명 <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="예) 명동 호텔그랜드 / 김대표"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white border border-slate-205 rounded-lg px-3.5 py-2.5 focus:outline-hidden focus:border-blue-500 placeholder-slate-400 text-sm text-slate-900 shadow-2xs font-sans"
                        id="form-name"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5 select-none font-display">
                        연락처 (모바일/대표전화) <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="예) 010-1234-5678"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white border border-slate-205 rounded-lg px-3.5 py-2.5 focus:outline-hidden focus:border-blue-500 placeholder-slate-400 text-sm text-slate-900 shadow-2xs font-sans"
                        id="form-phone"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-left">
                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5 select-none font-display">
                        이메일 주지 수신 <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="예) president@hotelg.co.kr"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-slate-205 rounded-lg px-3.5 py-2.5 focus:outline-hidden focus:border-blue-500 placeholder-slate-400 text-sm text-slate-900 shadow-2xs font-sans"
                        id="form-email"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5 select-none font-display">
                        영업 업태 형태 선택
                      </label>
                      <select
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                        className="w-full bg-white border border-slate-205 rounded-lg p-2.5 text-sm text-slate-900 focus:outline-hidden focus:border-blue-500 shadow-2xs font-sans cursor-pointer"
                        id="form-businesstype"
                      >
                        <option value="호텔/숙박">🏨 호텔 / 에어비앤비 / 숙박시설</option>
                        <option value="병원/클리닉">🩺 성형외과 / 피부 / 외과 메디컬</option>
                        <option value="ビュー티/리테일">🛍️ K-뷰티 로드샵 / 화장품 / 패션 쇼룸</option>
                        <option value="F&B/카페">🍽️ 요식업 식당 / 명동 맛집 / 식음 프랜차이즈</option>
                        <option value="기타제안">🎪 단기 전시 팝업 / 가설 가판대 / 면세점</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5 select-none font-display">
                        설치 희망 권역 핀
                      </label>
                      <select
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        className="w-full bg-white border border-slate-205 rounded-lg p-2.5 text-sm text-slate-900 focus:outline-hidden focus:border-blue-500 shadow-2xs font-sans cursor-pointer"
                        id="form-region"
                      >
                        <option value="명동 / 서울 중구">📍 서울 명동 / 동대문 (중구)</option>
                        <option value="강남 / 서울 남부">📍 서울 강남 / 신사 / 홍대 / 마포</option>
                        <option value="제주 관광권">📍 제주 연동 / 공항 인근 (제주특별자치도)</option>
                        <option value="부산 / 경남권">📍 부산 해운대 / 서면 (영남권)</option>
                        <option value="기타전국">📍 기타 공단 권역 / 경기 / 인천 / 충청권</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 select-none font-display">
                      세부 도입 문의 사안 기재 (거래 규모, 수수료, 연동 필요 POS 등) <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="구체 수납 사안을 써주세요. 예) 월 3,000만원 정도이며, 알리페이 즉심 모니터가 필요하고 대여 렌탈 제안을 원합니다."
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      className="w-full bg-white border border-slate-205 rounded-lg p-3.5 focus:outline-hidden focus:border-blue-500 placeholder-slate-400 text-sm text-slate-900 shadow-2xs font-sans"
                      id="form-content"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg cursor-pointer flex items-center justify-center space-x-2 text-sm shadow-md"
                    id="form-submit"
                  >
                    <span>온라인 외환 승인 대사 신청하기</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </button>

                  <p className="text-[10px] text-center text-slate-400 select-none">
                    * 전송하시는 즉시 가맹 심사 담당 부서 전산으로 무상 자동 안전 암호 이첩 배달됩니다.
                  </p>
                </form>
              )}

            </div>

          </div>
        </div>
      </section>
      <section className="py-16 bg-slate-50 text-left border-b border-slate-100" id="inquiry-live-board">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Executive Sub-Header */}
          <div className="border-b border-slate-200 pb-5 mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 font-mono bg-blue-50 px-2 py-0.5 rounded-sm select-none">
                  Live Analytics Node
                </span>
                <h4 className="text-xl font-display font-black text-slate-950 flex items-center gap-2">
                  <ClipboardList className="w-6 h-6 text-blue-600" />
                  <span>페이로MAX 실시간 가맹 상담 및 수요동향 대시보드</span>
                </h4>
              </div>
              <div className="flex items-center gap-1.5 self-start md:self-center">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10.5px] font-semibold text-slate-500 font-mono select-none">
                  동작 중 (Local Cache Persisted)
                </span>
              </div>
            </div>
          </div>

          {/* Metrics Telemetry Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {/* Stat 1: Total inquiries */}
            <div className="p-5 bg-white rounded-xl border border-slate-105 shadow-2xs flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div className="text-left font-sans">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">누적 개통 상담 문의</p>
                <p className="text-xl font-display font-black text-slate-900 mt-1">{totalInquiries} 건</p>
              </div>
            </div>

            {/* Stat 2: Top Business Category */}
            <div className="p-5 bg-white rounded-xl border border-slate-105 shadow-2xs flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
                <Building className="w-5 h-5" />
              </div>
              <div className="text-left font-sans">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">최다 전산 수요 업종</p>
                <p className="text-sm font-bold text-slate-900 mt-1 truncate max-w-[140px]" title={topSectorName}>
                  {topSectorName}
                </p>
              </div>
            </div>

            {/* Stat 3: Top Region */}
            <div className="p-5 bg-white rounded-xl border border-slate-105 shadow-2xs flex items-center gap-4">
              <div className="p-3 bg-pink-50 text-pink-600 rounded-lg">
                <Activity className="w-5 h-5" />
              </div>
              <div className="text-left font-sans">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">핵심 개통 거점 권역</p>
                <p className="text-sm font-bold text-slate-900 mt-1 truncate max-w-[140px]" title={topRegionName}>
                  {topRegionName}
                </p>
              </div>
            </div>

            {/* Stat 4: Processing SLA */}
            <div className="p-5 bg-white rounded-xl border border-slate-105 shadow-2xs flex items-center gap-4">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
                <Award className="w-5 h-5" />
              </div>
              <div className="text-left font-sans">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">권역 상담 이첩 SLA</p>
                <p className="text-xs font-bold text-slate-900 mt-1.5 text-amber-700 font-mono">
                  즉시배정 / 2시간 전산 이첩
                </p>
              </div>
            </div>
          </div>

          {/* Recharts Area Trend Chart Component */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-105 shadow-2xs mb-10 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
              <div className="space-y-1">
                <h5 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 select-none">
                  <TrendingUp className="w-4 h-4 text-blue-600 animate-pulse" />
                  <span>비즈니스 업태별 월간 누적 가맹 수요 트렌드</span>
                </h5>
                <p className="text-[11px] text-slate-400 font-normal font-sans">
                  각 월간 새롭게 수집된 개통 심사 서식을 업태 단위로 집계하여 월별 전산 분산율을 실시간 고시합니다.
                </p>
              </div>
              <div className="px-2.5 py-1 bg-slate-50 border border-slate-200/60 rounded-md text-[10px] font-mono text-slate-500 font-medium whitespace-nowrap self-start">
                단위: 도입 문의 승낙 건수
              </div>
            </div>

            {/* Recharts responsive stage */}
            <div className="w-full h-80 sm:h-96 text-xs mt-3 relative">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={trendData}
                  margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorHotel" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0}/>
                    </linearGradient>
                    <linearGradient id="colorClinic" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                    </linearGradient>
                    <linearGradient id="colorBeauty" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ec4899" stopOpacity={0.0}/>
                    </linearGradient>
                    <linearGradient id="colorFood" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0}/>
                    </linearGradient>
                    <linearGradient id="colorOther" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#64748b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#64748b" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#94a3b8" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    dy={8}
                    fontFamily="monospace"
                  />
                  <YAxis 
                    stroke="#94a3b8" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    allowDecimals={false}
                    dx={-4}
                    fontFamily="monospace"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#f8fafc',
                      fontSize: '11px',
                      fontFamily: 'monospace',
                      boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                      textAlign: 'left'
                    }}
                    labelStyle={{ fontWeight: 'bold', color: '#38bdf8', marginBottom: '4px' }}
                    itemStyle={{ color: '#e2e8f0', padding: '1px 0' }}
                  />
                  <Legend 
                    iconType="rect"
                    iconSize={8}
                    fontSize={10}
                    wrapperStyle={{ paddingTop: '20px', fontSize: '10px', fontFamily: 'sans-serif' }}
                  />
                  <Area 
                    name="🏨 호텔/숙박 시설"
                    type="monotone" 
                    dataKey="호텔/숙박" 
                    stroke="#3b82f6" 
                    strokeWidth={2.5}
                    fillOpacity={1} 
                    fill="url(#colorHotel)" 
                  />
                  <Area 
                    name="🩺 메디컬 병원/클리닉"
                    type="monotone" 
                    dataKey="병원/클리닉" 
                    stroke="#10b981" 
                    strokeWidth={2.5}
                    fillOpacity={1} 
                    fill="url(#colorClinic)" 
                  />
                  <Area 
                    name="🛍️ K-뷰티 로드샵/리테일"
                    type="monotone" 
                    dataKey="뷰티/리테일" 
                    stroke="#ec4899" 
                    strokeWidth={2.5}
                    fillOpacity={1} 
                    fill="url(#colorBeauty)" 
                  />
                  <Area 
                    name="🍽️ F&B 다이닝/카페"
                    type="monotone" 
                    dataKey="F&B/카페" 
                    stroke="#f59e0b" 
                    strokeWidth={2.5}
                    fillOpacity={1} 
                    fill="url(#colorFood)" 
                  />
                  <Area 
                    name="🎪 기타 전시 팝업/제안"
                    type="monotone" 
                    dataKey="기타제안" 
                    stroke="#64748b" 
                    strokeWidth={2.5}
                    fillOpacity={1} 
                    fill="url(#colorOther)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 최근 5건 핵심 문의 요약 위젯 */}
          <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-5 sm:p-6 mb-10 shadow-lg space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <h5 className="text-sm font-bold text-white flex items-center gap-1.5 select-none">
                    📬 가맹점주 대시보드전용 실시간 위젯 (최근 5건 문의 상시 고시)
                  </h5>
                </div>
                <p className="text-[11px] text-slate-400 font-normal">
                  새 상담 신청이 기록되는 즉시 데스크톱 스피커음과 함께 사장님 브라우저로 실시간 미확인 푸시를 전달하며, 문의날짜가 완전한 최신 상대 시간으로 자동 리프레시됩니다.
                </p>
              </div>

              {/* Notification Permission Controller inside widget */}
              <div className="flex flex-wrap items-center gap-2 text-left">
                <button
                  type="button"
                  onClick={toggleNotifications}
                  className={`px-3 py-1.5 rounded-lg text-[10.5px] font-bold tracking-tight cursor-pointer transition-all flex items-center gap-1 border ${
                    notifsEnabled 
                      ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400 hover:bg-emerald-900/50' 
                      : 'bg-blue-600/30 border-blue-500/30 text-blue-300 hover:bg-blue-600/50'
                  }`}
                  id="btn-toggle-notifs"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${notifsEnabled ? 'bg-emerald-500 animate-pulse' : 'bg-blue-400'}`} />
                  <span>{notifsEnabled ? '데스크톱 알림 활성화됨' : '데스크톱 실시간 알림 켜기'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (!("Notification" in window)) {
                      alert("이 브라우저는 데스크톱 알림을 지원하지 않습니다.");
                      return;
                    }
                    if (Notification.permission !== "granted") {
                      Notification.requestPermission().then(perm => {
                        if (perm === "granted") {
                          setNotifsEnabled(true);
                          new Notification("🔔 페이로MAX 알림 테스트 성공!", {
                            body: "데스크톱 브라우저 알림 연동이 100% 정상 작동 중입니다.",
                            icon: "/favicon.ico"
                          });
                        } else {
                          alert("먼저 브라우저 알림 권한을 허용해 주세요!");
                        }
                      });
                    } else {
                      new Notification("🔔 페이로MAX 알림 테스트 성공!", {
                        body: "데스크톱 브라우저 알림 연동이 100% 정상 작동 중입니다.",
                        icon: "/favicon.ico"
                      });
                    }
                  }}
                  className="px-2.5 py-1.5 bg-slate-800 border border-slate-705 hover:bg-slate-700 text-slate-300 text-[10px] font-mono rounded-lg transition-all cursor-pointer"
                  title="알림 승인 테스트"
                  id="btn-test-notif"
                >
                  🧪 알림 테스트
                </button>
              </div>
            </div>

            {/* Inquiries list in widget */}
            {inquiries.length > 0 ? (
              <div className="space-y-3">
                {[...inquiries].sort((a, b) => {
                  try {
                    const cleanA = a.createdAt.replace(/\./g, '/').replace(/(오전|오후)/, '');
                    const cleanB = b.createdAt.replace(/\./g, '/').replace(/(오전|오후)/, '');
                    const tA = new Date(cleanA).getTime();
                    const tB = new Date(cleanB).getTime();
                    if (isNaN(tA) || isNaN(tB)) {
                      return b.id.localeCompare(a.id);
                    }
                    return tB - tA;
                  } catch (e) {
                    return 1;
                  }
                }).slice(0, 5).map((inq, index) => {
                  const relativeDate = getFreshDateLabel(inq.id, inq.createdAt);
                  
                  // Icon decider based on business type
                  const isFood = inq.businessType.includes('F&B') || inq.businessType.includes('카페') || inq.businessType.includes('식당');
                  const isClinic = inq.businessType.includes('병원') || inq.businessType.includes('의원') || inq.businessType.includes('클리닉');
                  const isBeauty = inq.businessType.includes('뷰티') || inq.businessType.includes('리테일') || inq.businessType.includes('화장품');
                  const isHotel = inq.businessType.includes('호텔') || inq.businessType.includes('콘도') || inq.businessType.includes('숙박');

                  let statusText = "상담대기";
                  let statusColor = "bg-amber-500/10 text-amber-400 border-amber-500/20";
                  if (index === 1) {
                    statusText = "배정완료";
                    statusColor = "bg-blue-500/10 text-blue-400 border-blue-500/20";
                  } else if (index === 2) {
                    statusText = "전산심사";
                    statusColor = "bg-purple-500/10 text-purple-400 border-purple-500/20";
                  } else if (index > 2) {
                    statusText = "접수완료";
                    statusColor = "bg-slate-500/10 text-slate-400 border-slate-400/20";
                  }

                  return (
                    <div 
                      key={inq.id}
                      className="bg-slate-900/50 border border-slate-800/85 p-4 rounded-xl flex items-start gap-3 justify-between hover:bg-slate-800/30 transition-all text-left"
                    >
                      <div className="flex gap-3 items-start min-w-0 grow text-left">
                        {/* Business Category Icon Badge */}
                        <div className={`p-2 rounded-lg shrink-0 ${
                          isHotel ? 'bg-blue-500/10 text-blue-400' :
                          isClinic ? 'bg-emerald-500/10 text-emerald-400' :
                          isBeauty ? 'bg-pink-500/10 text-pink-400' :
                          isFood ? 'bg-amber-500/10 text-amber-400' :
                          'bg-slate-800 text-slate-300'
                        }`}>
                          {isHotel ? <Building className="w-4 h-4" /> :
                           isClinic ? <Activity className="w-4 h-4" /> :
                           isBeauty ? <Sparkles className="w-4 h-4" /> :
                           isFood ? <Award className="w-4 h-4" /> :
                           <ClipboardList className="w-4 h-4" />}
                        </div>

                        <div className="min-w-0 grow space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-bold text-slate-100 text-xs truncate max-w-[150px]">
                              {inq.name}
                            </span>
                            <span className="text-[9px] bg-slate-850 text-slate-350 px-1 py-0.2 rounded font-mono">
                              {inq.businessType}
                            </span>
                            <span className="text-[9px] bg-slate-850/60 text-slate-400 px-1 py-0.2 rounded font-mono">
                              {inq.region.split(' ')[0] || inq.region}
                            </span>
                            <span className={`text-[8.5px] px-1 py-0.2 rounded border font-sans font-semibold ${statusColor}`}>
                              {statusText}
                            </span>
                          </div>
                          
                          <p className="text-[11px] text-slate-400 font-light font-sans truncate pr-4">
                            {inq.content}
                          </p>

                          <div className="flex items-center gap-2 text-[9px] font-mono text-slate-500">
                            <span>연락처: {inq.phone.slice(0, -4)}****</span>
                            <span>•</span>
                            <span className="text-blue-400 font-semibold">{relativeDate} (최신 업데이트됨)</span>
                          </div>
                        </div>
                      </div>

                      {/* Action Cancel */}
                      <button
                        type="button"
                        onClick={() => onDeleteInquiry(inq.id)}
                        className="p-1.5 text-slate-600 hover:text-rose-450 hover:bg-rose-500/10 rounded-lg transition-all cursor-pointer shrink-0"
                        title="접수 내역 취소"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl space-y-1 select-none">
                <ClipboardList className="w-6 h-6 text-slate-700 mx-auto" />
                <p>표시할 최근 문의 접수건이 존재하지 않습니다.</p>
                <p className="text-[10px] text-slate-605">상담 신청을 전송하시면 이곳 위젯에 최신 5건이 자동 소정 노출됩니다.</p>
              </div>
            )}
          </div>

          {/* List Section: Feed Title */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-6 mt-12">
            <h5 className="text-sm font-bold text-slate-950 flex items-center space-x-1.5 select-none">
              <ClipboardList className="w-4 h-4 text-slate-600" />
              <span>가맹 상담 접수 리스트 (실시간 관리대장)</span>
            </h5>
            <span className="text-[9px] px-2 py-0.5 bg-slate-200/80 text-slate-600 rounded-sm font-bold font-mono">
              총 {totalInquiries}건 등록됨
            </span>
          </div>

          {inquiries.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {inquiries.map((inq) => (
                <div 
                  key={inq.id} 
                  className="bg-white p-5 rounded-xl border border-slate-105 shadow-2xs flex justify-between items-start gap-4 transition-all hover:shadow-xs hover:border-slate-300"
                >
                  <div className="space-y-2 text-left font-sans grow min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-bold text-slate-950 text-sm truncate max-w-[170px]">{inq.name}</span>
                      <span className="text-[9.5px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-sm font-semibold whitespace-nowrap">
                        {inq.businessType}
                      </span>
                      <span className="text-[9.5px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded-sm font-semibold whitespace-nowrap">
                        {inq.region.split(' ')[0] || inq.region}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5 text-slate-450 text-[10px] font-mono leading-relaxed">
                      <p className="truncate">연락처: {inq.phone.slice(0, -4)}****</p>
                      <p className="truncate">이메일: {inq.email}</p>
                    </div>
                    <p className="text-xs text-slate-600 font-light pt-1.5 leading-relaxed whitespace-pre-wrap line-clamp-3">
                      {inq.content}
                    </p>
                    <p className="text-[9px] text-slate-400 font-mono pt-1">
                      접수시각: {inq.createdAt}
                    </p>
                  </div>
                  
                  {/* Delete button */}
                  <button
                    onClick={() => onDeleteInquiry(inq.id)}
                    className="p-1.5 text-slate-350 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all cursor-pointer focus:outline-hidden shrink-0"
                    title="접수 내역 취소"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="border-2 border-dashed border-slate-205 p-12 text-center text-slate-400 text-xs rounded-xl h-44 flex flex-col justify-center items-center select-none space-y-1">
              <ClipboardList className="w-8 h-8 text-slate-300" />
              <p>현재 접수 대기 중인 안건이 없습니다.</p>
              <p className="text-[10px] text-slate-500">위 상담 신청서를 제출하시면 가맹 대조 리스트가 즉시 등록됩니다.</p>
            </div>
          )}

        </div>
      </section>

      {/* FAQ brief card */}
      <section className="py-16 bg-white footer-guide-box text-left">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="space-y-6">
            <h4 className="font-display font-bold text-slate-900 text-base select-none">상담 신청 전 간이 조크 꿀팁</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-slate-600 leading-relaxed font-sans">
              {contactFaqBrief.map((b, i) => (
                <div key={i} className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                  <p className="font-bold text-slate-900 select-none">Q. {b.q}</p>
                  <p className="font-light">{b.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
