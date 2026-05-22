import React, { useState } from 'react';
import { PageId, FAQItem } from '../types';
import { HelpCircle, Search, ArrowRight, Phone, Mail, MapPin, ChevronRight } from 'lucide-react';

interface FAQProps {
  navigateTo: (pageId: PageId) => void;
}

export default function FAQ({ navigateTo }: FAQProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'terminal' | 'payment' | 'guide' | 'fee'>('all');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: '전체 보기' },
    { id: 'terminal', label: '통합 단말기 기기' },
    { id: 'payment', label: '결제 방식 (알리/위챗/DCC)' },
    { id: 'guide', label: '도입 / 계약 절차' },
    { id: 'fee', label: '가맹 수수료 / 수익 환원' }
  ] as const;

  const faqData: FAQItem[] = [
    {
      question: "알리페이와 위챗페이 승인 대금을 받기 위해 외화 통장이 있어야 하나요?",
      answer: "아닙니다. 페이로MAX의 독보적인 대행 정합 정산 플랫폼을 통해 결제 승인 즉시 자동 원화 환전 대사가 수행되어 사장님의 기존 은행 일반 원화(KRW) 통장으로 수령 주기 대조표와 함께 안정적으로 입금됩니다. 외화 통장 개설 등의 수고는 생략하셔도 무방합니다.",
      category: "payment"
    },
    {
      question: "단말기 개통을 완료하는 데 초기 비용이나 등록비가 발생하나요?",
      answer: "페이로MAX는 초기 마중 비용을 완전히 낮춰, 가맹 입회 등록 보증금이나 전산 가입 초기 설정비 수수료 등을 일체 무상 감면 혜택으로 가용합니다. 영세 및 우수 매장 대상 단말기 무상 무조건 수동 보급 특별 제도도 운용하고 있습니다.",
      category: "fee"
    },
    {
      question: "DCC 결제가 일어나면 가맹점주에게 어떠한 혜택이 돌아가나요?",
      answer: "외국인 고객이 자국 본토 통화(DCC) 거래 조건으로 최종 결제를 매칭하면, 외환 통신 거래에서 생겨나는 환전 이익금 중 일부(약 1.5% 수준)가 가맹점 사장님들의 통장으로 추가 cashback 형태로 환원 적립되어, 매달 카드 수수료 지출을 크게 상쇄하는 재정적 보전 성과를 선사합니다.",
      category: "fee"
    },
    {
      question: "단말기가 유선 와이파이를 잡지 못하는 야외 팝업이나 배달에서도 인가가 되나요?",
      answer: "네! 기기 내부에 기본적으로 고속 LTE 보조 수신망 및 유선 Wi-Fi 듀얼 무선 통신 이중화 펌웨어가 기본 탑재되어 있어, 유선 LAN 포트 접근이 어려운 가판, 뷰티 테이블 구석, 야외 테라스나 전시 박람회장 부스 정면에서도 전원만 켜면 즉시 승인 인가 처리가 가동됩니다.",
      category: "terminal"
    },
    {
      question: "가맹 구비서류 접수 시 어떤 채널이 가장 간편할까요?",
      answer: "대표 전산 이메일인 payro@payro.co.kr 혹은 전용 양식 사진 이첩을 이용하시면, 방문상담 대기 지연 시간 소요 없이 가맹 전용 게이트를 개방하여 당일 실시간 24시간 원스톱 서류 접수 계약 처리를 조력합니다.",
      category: "guide"
    },
    {
      question: "기존 점포에서 비치해 둔 일반 VAN 대리점 리더기와 중복 사용이 가용한가요?",
      answer: "네. 기존 국내 신용카드 수납용 결제기는 원장 대조용으로 카운터에 평이하게 거치해 두신 뒤, 유입되는 해외 전용 카드, DCC 및 중국계 모바일 간편 결제(알리/위챗)만 페이로MAX 한 기기를 통해 분리 구동 수납하시는 형태로 안전 연동 구동이 제공됩니다.",
      category: "terminal"
    },
    {
      question: "AS나 고장이 났을 때 기기를 직접 택배로 보낸 뒤 기다려야 하나요?",
      answer: "아닙니다. 기계 마모나 무선망 탈락 등 가동 중대 현안이 나오면, 전국 지부 파트 마케터 기사들이 신속히 당일 혹은 24시간 이내 무료 대체 수리 리더기를 손수 배송 보급하고, 현지에서 즉시 가동 지속을 담보합니다.",
      category: "terminal"
    },
    {
      question: "텍스리펀드(Tax Refund) 면세 즉시 환급은 어떻게 작동 보전되나요?",
      answer: "페이로MAX 단말기 내에 관세 지정 텍스리펀드 즉시 대행 모듈이 결합되어 있어, 해외 손님의 여권을 뒤쪽 광학 렌즈에 스캐닝 확인해주면 가용 사후면세액이 자동 매핑 조회되어 현장에서 즉각 감면 결제하는 구조를 선물합니다.",
      category: "payment"
    }
  ];

  // Filters logic
  const filteredFaqs = faqData.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleToggle = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      
      {/* Header */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.1),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
          <div className="max-w-3xl space-y-4">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-widest font-mono select-none">FAQ CENTER</span>
            <h1 className="text-4xl sm:text-5xl font-display font-black leading-tight select-none">
              자주 묻는 질문 (FAQ)
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-light font-sans">
              페이로MAX 글로벌 결제 도입, 대금 정산 주기, 자국통화 매칭 수수료 및 단말 무상 보급에 관해 궁금해하시는 정보를 빠르게 풀어 드립니다.
            </p>
          </div>
        </div>
      </section>

      {/* Instant Search Bar & Categories Tabs */}
      <section className="py-12 bg-slate-50 border-b border-slate-100 text-left">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          
          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="궁금하신 해외 결제 키워드를 입력하여 실시간 질문을 찾아보세요 (예: DCC, 수수료, 정산...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-205 rounded-xl pl-12 pr-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-blue-500 shadow-2xs font-sans"
            />
          </div>

          {/* Categories Tabs pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setExpandedIndex(null);
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all cursor-pointer ${
                  activeCategory === cat.id 
                    ? 'bg-blue-600 text-white border-blue-600 font-bold' 
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Main Collapsible FAQ Area */}
      <section className="py-16 bg-white text-left">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          {filteredFaqs.length > 0 ? (
            <div className="space-y-4">
              {filteredFaqs.map((item, idx) => {
                const isOpen = expandedIndex === idx;
                return (
                  <div 
                    key={idx} 
                    className="border border-slate-150 rounded-xl overflow-hidden bg-slate-50 hover:bg-slate-100/50 transition-all"
                  >
                    <button
                      onClick={() => handleToggle(idx)}
                      className="w-full p-5 flex justify-between items-center text-sm sm:text-base font-bold text-slate-900 focus:outline-hidden text-left"
                    >
                      <span className="flex items-start space-x-2.5">
                        <span className="text-blue-600 font-mono select-none">Q.</span>
                        <span>{item.question}</span>
                      </span>
                      <span className="text-slate-400 shrink-0 font-bold ml-2 text-xs">
                        {isOpen ? '▲' : '▼'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="p-5 pt-0 text-xs sm:text-sm text-slate-600 font-light leading-relaxed border-t border-slate-100 bg-white font-sans">
                        <p className="text-slate-500 mb-2 select-none text-[10px] font-bold font-mono text-blue-500 uppercase">A. PAYRO EXPERT FEEDBACK</p>
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl space-y-3 select-none">
              <HelpCircle className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-slate-400 text-sm font-semibold">검색 조건에 맞는 외국인 결제 질문이 없습니다.</p>
              <button 
                onClick={() => { setSearchQuery(''); setActiveCategory('all'); }} 
                className="text-xs text-blue-600 font-bold"
              >
                필터 초기화하기
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Redirect CTA section */}
      <section className="py-16 bg-slate-50 border-t border-slate-100 text-left">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-slate-900 text-white rounded-2xl p-8 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="space-y-1">
              <h4 className="font-bold text-base select-none">원하시는 특별 추가 현안이 아직 해소되지 않았나요?</h4>
              <p className="text-xs text-slate-400 font-light font-sans leading-relaxed">대표 1:1 창구를 통해 매장 특화 업태, 정산 수신, 입찰 비용 등의 개별 질문을 남겨주시면 마케터가 직속 회신해 드립니다.</p>
            </div>
            <button
              onClick={() => navigateTo('contact')}
              className="px-5 py-3.5 bg-blue-600 hover:bg-blue-505 text-white font-bold text-xs hover:bg-blue-500 rounded-lg whitespace-nowrap leading-none cursor-pointer"
            >
              1:1 맞춤형 전문문의 작성
            </button>
          </div>
        </div>
      </section>

      {/* Footer support details */}
      <section className="py-16 bg-white border-t border-slate-100" id="faq-direct-con">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-left space-y-1">
              <Phone className="w-5 h-5 text-blue-600 mb-1" />
              <p className="text-[10px] font-mono font-bold text-slate-400">설치 및 개통 지원 대표번호</p>
              <p className="text-lg font-mono font-black text-slate-900">02-777-1003</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-left space-y-1">
              <Mail className="w-5 h-5 text-blue-600 mb-1" />
              <p className="text-[10px] font-mono font-bold text-slate-400">구비 서류 전송 대외 이메일</p>
              <p className="text-base font-mono font-bold text-slate-900 break-all">payro@payro.co.kr</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-left space-y-1">
              <MapPin className="w-5 h-5 text-blue-600 mb-1" />
              <p className="text-[10px] font-mono font-bold text-slate-400">심사 등록 법인 본부</p>
              <p className="text-xs font-semibold text-slate-800">서울시 중구 퇴계로 141-7 뉴서울빌딩 1705호</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
