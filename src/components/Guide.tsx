import React, { useState } from 'react';
import { PageId } from '../types';
import { 
  CheckCircle, 
  ArrowRight, 
  HelpCircle, 
  Clock, 
  Phone, 
  Mail, 
  MapPin, 
  FileText, 
  TrendingUp,
  Award,
  ChevronRight
} from 'lucide-react';

interface GuideProps {
  navigateTo: (pageId: PageId) => void;
}

export default function Guide({ navigateTo }: GuideProps) {
  // Wizard State
  const [businessType, setBusinessType] = useState<'individual' | 'corporate'>('individual');
  const [dccInterest, setDccInterest] = useState<boolean>(true);
  const [hasTerminal, setHasTerminal] = useState<boolean>(false);

  const stats = [
    { label: '누적 가맹 점포 수', value: '15,000+', desc: '전국 요식, 뷰티, 숙박 로드숍 및 메디컬 타운 연계 가용완료' },
    { label: '평균 서령 개통 시간', value: '48시간', desc: '서류 접수 후 카드사 승인 직영 매핑 완료까지 평균 타수' },
    { label: '종합 서비스 만족 평가', value: '98.4%', desc: '정기 보안망 펌웨어 공급 및 무상 부속 대체품 임대 조치 포함' },
    { label: 'DCC 자동 cashback', value: '1.5%', desc: '가맹점 대상 외환 환차 수수료 캐시플로우 적립 마진' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      
      {/* Header */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.1),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
          <div className="max-w-3xl space-y-4">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-widest font-mono select-none">JOIN PROCESS</span>
            <h1 className="text-4xl sm:text-5xl font-display font-black leading-tight select-none">
              페이로MAX 가입 및 단말기 도입 안내
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-light font-sans">
              구비서류 대행 접수부터 대동 승인 개통, 무상 무선 통화 세팅까지 사장님의 추가 노고가 0%가 되도록 페이로가 든든하게 조력합니다.
            </p>
          </div>
        </div>
      </section>

      {/* Main Process timeline step detailed description */}
      <section className="py-20 bg-white border-b border-slate-100 text-left">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center space-y-2 mb-16">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-wider font-mono">CHRONOLOGICAL PROTOCOL</span>
            <h3 className="text-2xl font-display font-extrabold text-slate-950 select-none">
              단 4단계를 통한 완벽한 글로벌 결제 도입
            </h3>
            <p className="text-slate-500 text-xs font-light">
              유선 유선 통화 접수가 시작되면 이후 모든 진행은 가맹점의 귀찮음이 생기지 않도록 직속 대행 완료됩니다.
            </p>
          </div>

          <div className="space-y-12 relative border-l border-slate-200 pl-6 ml-4 sm:ml-8">
            
            {/* Step 1 */}
            <div className="relative">
              <div className="absolute -left-[35px] top-1 w-[18px] h-[18px] rounded-full bg-blue-600 ring-4 ring-white" />
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-blue-600 uppercase">STEP 01</span>
                <h4 className="text-lg font-bold text-slate-900 select-none">유선 유선 상담 및 업종·공식 구비 주소 대조확인</h4>
                <p className="text-slate-600 text-sm font-light leading-relaxed">
                  인입 창구 직통 번호 02-777-1003 혹은 홈페이지 문의 카드를 배치해 주시면, 마케터가 1차적으로 비즈니스 실 업태(호텔, 에어비앤비, 리테일, 웰니스, 요식 등) 상태와 설치 희망 권역을 찰나 분석 조치합니다.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="absolute -left-[35px] top-1 w-[18px] h-[18px] rounded-full bg-blue-600 ring-4 ring-white" />
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-blue-600 uppercase">STEP 02</span>
                <h4 className="text-lg font-bold text-slate-900 select-none">전문 파트너 마케터 1:1 현장방문 및 서류 이첩 계약</h4>
                <p className="text-slate-600 text-sm font-light leading-relaxed">
                  가장 저렴한 카드 수수료 체킹 및 타사 대비 월간 수익 시뮬레이션을 면밀히 설계받은 뒤, 법적 전산 대사 가입에 필요한 기본 구비물(사업자 사본, 통장 사본 등)을 본사 마케터 편으로 신속 대위 이첩 전사 등록합니다.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="absolute -left-[35px] top-1 w-[18px] h-[18px] rounded-full bg-blue-600 ring-4 ring-white" />
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-blue-600 uppercase">STEP 03</span>
                <h4 className="text-lg font-bold text-slate-900 select-none">글로벌 카드 연동망 심사 완료 및 단말 탑재 포팅</h4>
                <p className="text-slate-600 text-sm font-light leading-relaxed">
                  은련, 알리페이, 위챗페이 및 비자/마스터 DCC 금융 인가망 심사가 떨어지는 날짜에 즉시, 보안 원장이 포트 탑재된 페이로MAX 전용 하드웨어 기기들을 본사 전산 가설하여 무료 배달 및 대면 모의 교육을 수반합니다.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative">
              <div className="absolute -left-[35px] top-1 w-[18px] h-[18px] rounded-full bg-blue-600 ring-4 ring-white" />
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-blue-600 uppercase">STEP 04</span>
                <h4 className="text-lg font-bold text-slate-900 select-none">사후 리포트 캡처 및 상시 무상 소프트 업데이트</h4>
                <p className="text-slate-600 text-sm font-light leading-relaxed">
                  단말기 버튼 마모 등 돌발 AS 대응 긴급 원본 기기 무상 임대 지원은 물론, 향후 새로운 해외 간편 결제 핀테크 표준 정책이 가용될 때마다 점주 부담 없이 자동으로 무선 펌웨어 실시간 업데이트를 실사합니다.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* INTERACTIVE COMPREHENSIVE ONBOARDING WIZARD */}
      <section className="py-16 bg-slate-50 text-left border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center space-y-2 mb-12">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-wider font-mono select-none">INTERACTIVE WIZARD</span>
            <h3 className="text-2xl font-display font-extrabold text-slate-950 select-none">
              도입 구비서류 자동 자가 진단기
            </h3>
            <p className="text-slate-500 text-xs font-light font-sans">
              영업 주체 상태에 따라 사장님께서 실제 구비해 두셔야 할 준비물 목록이 자동으로 걸러집니다.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-105 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-b border-slate-100 pb-6">
              
              {/* Question 1: Entity type */}
              <div className="space-y-2 text-left">
                <p className="text-xs font-bold text-slate-700">1. 사업 주체 선택</p>
                <div className="flex gap-2 text-xs">
                  <button
                    onClick={() => setBusinessType('individual')}
                    className={`flex-1 py-2 font-semibold rounded-md border ${
                      businessType === 'individual' 
                        ? 'bg-blue-600 text-white border-blue-600' 
                        : 'bg-white text-slate-500 border-slate-205 hover:bg-slate-50'
                    }`}
                  >
                    💡 개인 사업자
                  </button>
                  <button
                    onClick={() => setBusinessType('corporate')}
                    className={`flex-1 py-2 font-semibold rounded-md border ${
                      businessType === 'corporate' 
                        ? 'bg-blue-600 text-white border-blue-600' 
                        : 'bg-white text-slate-500 border-slate-205 hover:bg-slate-50'
                    }`}
                  >
                    🏢 법인 사업자
                  </button>
                </div>
              </div>

              {/* Question 2: DCC check */}
              <div className="space-y-2 text-left">
                <p className="text-xs font-bold text-slate-700">2. DCC 추가 환온 유원 희망</p>
                <div className="flex gap-2 text-xs">
                  <button
                    onClick={() => setDccInterest(true)}
                    className={`flex-1 py-2 font-semibold rounded-md border ${
                      dccInterest 
                        ? 'bg-blue-605 text-white bg-blue-600 border-blue-600' 
                        : 'bg-white text-slate-550 border-slate-205 hover:bg-slate-50'
                    }`}
                  >
                    수령 보전 희망
                  </button>
                  <button
                    onClick={() => setDccInterest(false)}
                    className={`flex-1 py-2 font-semibold rounded-md border ${
                      !dccInterest 
                        ? 'bg-blue-605 text-white bg-blue-600 border-blue-600' 
                        : 'bg-white text-slate-550 border-slate-205 hover:bg-slate-50'
                    }`}
                  >
                    희망 안함
                  </button>
                </div>
              </div>

              {/* Question 3: pos check */}
              <div className="space-y-2 text-left">
                <p className="text-xs font-bold text-slate-700">3. 기존 POS 연동 여부</p>
                <div className="flex gap-2 text-xs">
                  <button
                    onClick={() => setHasTerminal(true)}
                    className={`flex-1 py-2 font-semibold rounded-md border ${
                      hasTerminal 
                        ? 'bg-blue-605 text-white bg-blue-600 border-blue-600' 
                        : 'bg-white text-slate-550 border-slate-205 hover:bg-slate-50'
                    }`}
                  >
                    연동 필요
                  </button>
                  <button
                    onClick={() => setHasTerminal(false)}
                    className={`flex-1 py-2 font-semibold rounded-md border ${
                      !hasTerminal 
                        ? 'bg-blue-605 text-white bg-blue-600 border-blue-600' 
                        : 'bg-white text-slate-550 border-slate-205 hover:bg-slate-50'
                    }`}
                  >
                    단독 구동 희망
                  </button>
                </div>
              </div>

            </div>

            {/* Resulting customized checklist dynamically compiled */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-sm font-bold text-blue-600 select-none">
                <FileText className="w-5 h-5" />
                <span>사장님 맞춤 구비서류 보완 리스트</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700 leading-normal font-sans">
                
                <div className="p-4 bg-slate-50 rounded-xl space-y-2 border border-slate-100">
                  <p className="font-bold text-slate-900 select-none">● 공통 서류 양식</p>
                  <p className="flex items-start space-x-1.5 font-light">
                    <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span>사업자등록증 복사 사본 1부</span>
                  </p>
                  <p className="flex items-start space-x-1.5 font-light">
                    <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span>외환 정산 입금받으실 대표 통장 사본 1부</span>
                  </p>
                  {businessType === 'corporate' && (
                    <>
                      <p className="flex items-start space-x-1.5 font-light">
                        <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>법인등기부등본 및 인감증명서 각 1부</span>
                      </p>
                      <p className="flex items-start space-x-1.5 font-light">
                        <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>대표이사 신분증 복사본 1부 (혹은 대리인 위임장)</span>
                      </p>
                    </>
                  )}
                  {businessType === 'individual' && (
                    <p className="flex items-start space-x-1.5 font-light">
                      <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>점주 본인 신분증 앞면 사본 1부</span>
                    </p>
                  )}
                </div>

                <div className="p-4 bg-slate-50 rounded-xl space-y-2 border border-slate-100">
                  <p className="font-bold text-slate-900 select-none">● 추가 특화 준비사항</p>
                  <p className="flex items-start space-x-1.5 font-light">
                    <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span>가맹 실존 확인을 위한 매장 정면/내부 사진 각 1장</span>
                  </p>
                  {dccInterest ? (
                    <p className="flex items-start space-x-1.5 text-indigo-700 font-semibold leading-relaxed">
                      <CheckCircle className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                      <span>[DCC 환원 활성화]: 별도 추가 특수 보증 계약을 본사 마케터와 대행 원스톱 날인 예정</span>
                    </p>
                  ) : null}
                  {hasTerminal ? (
                    <p className="flex items-start space-x-1.5 text-blue-700 font-semibold leading-relaxed">
                      <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>[POS 연동형]: 사용 중인 POS 제조사 규격 및 API 프로토콜 버전을 본사로 사전 통보</span>
                    </p>
                  ) : (
                    <p className="flex items-start space-x-1.5 font-light">
                      <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>[단독 구동형]: 단말기 전원 투입 즉시 별도 POS 연결 절차 없이 대면 모바일 승인 작동</span>
                    </p>
                  )}
                </div>

              </div>

              <div className="p-3 bg-blue-100/50 rounded-xl border border-blue-200 text-xs text-blue-900 text-center select-none font-bold">
                💡 사업자 사본 및 통장 사본을 payro@payro.co.kr 혹은 유선 연락 주시면 확인 즉시 가입 대행이 개시됩니다.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Reliability statistics widgets on guide page */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="p-6 bg-slate-50 border border-slate-105 rounded-xl text-left hover:shadow-md transition-shadow">
                <p className="text-slate-400 text-xs font-semibold select-none">{stat.label}</p>
                <p className="text-3xl font-display font-black text-blue-600 mt-2 font-mono tracking-tight">{stat.value}</p>
                <div className="w-10 h-0.5 bg-blue-500 mt-3 mb-2" />
                <p className="text-[11px] text-slate-500 font-light leading-relaxed">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fast contact CTA block */}
      <section className="py-16 bg-slate-900 text-white text-left">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-blue-600 text-white rounded-2xl p-8 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="space-y-1">
              <h4 className="font-bold text-base select-none">도입 상담 신청을 즉각 접수하시겠습니까?</h4>
              <p className="text-xs text-blue-105 font-light leading-relaxed">내용을 남겨주시면 담당 파트너 기사가 약속 일정을 조율해 현장 방문해 드립니다.</p>
            </div>
            <button
              onClick={() => navigateTo('contact')}
              className="px-5 py-3.5 bg-slate-950 text-white font-bold text-xs hover:bg-slate-900 rounded-lg whitespace-nowrap leading-none cursor-pointer"
            >
              온라인 상담신청 서식 이동
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
