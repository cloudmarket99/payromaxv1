import React from 'react';
import { PageId } from '../types';
import { 
  Hotel, 
  Stethoscope, 
  Scissors, 
  UtensilsCrossed, 
  Tv2, 
  CheckCircle, 
  Sparkles, 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight,
  TrendingUp,
  Clock,
  Coins,
  Palmtree,
  ShoppingBag,
  Trophy,
  Store,
  Compass,
  Anchor
} from 'lucide-react';

interface CaseStudiesProps {
  currentPageId: PageId;
  navigateTo: (pageId: PageId) => void;
}

export default function CaseStudies({ currentPageId, navigateTo }: CaseStudiesProps) {

  const renderIndustryPage = () => {
    switch (currentPageId) {
      
      // ==========================================
      // Sub-page: 호텔/숙박 (Hotel/Accommodation)
      // ==========================================
      case 'industry-hotel':
        return (
          <div className="space-y-16 py-8 text-left">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white p-8 sm:p-12 rounded-3xl space-y-4">
              <span className="text-xs bg-blue-500/30 text-blue-100 font-bold px-3 py-1 rounded-sm uppercase font-mono tracking-widest select-none">PREMIUM HOSPITALITY SOLUTUTION</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extra-black select-none">호텔 및 리조트 맞춤 결제 솔루션</h2>
              <p className="text-slate-200 text-base max-w-2xl font-light">
                해외 신용카드 소지 고객이 많은 호스피탈리티 현장 맞춤 기기 세팅. 프런트 오피스 결제 및 예약 수기 수납 연동으로 노쇼(No-Show) 불안을 기만하게 통제하세요.
              </p>
              <div className="pt-4 flex flex-wrap gap-3">
                <button onClick={() => navigateTo('contact')} className="px-5 py-2.5 bg-white text-blue-900 font-bold rounded-lg text-xs cursor-pointer">
                  호텔 전담 담당자 컨설팅 신청
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-8 space-y-6">
                <h3 className="text-2xl font-display font-bold text-slate-900 leading-snug">
                  DCC(자국통화결제)와 수기 승인의 완벽한 결합
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed font-light">
                  글로벌 호텔 가맹 현장에서는 단순 내방 결제 외에도 온라인 예약금 수취, 프런트 노쇼 수수료 유선 매핑 등의 변수가 무척 잦습니다. 페이로MAX의 고스펙 통합 무선기는 실물 카드 삽입 결제 외에도 예약 보증 전산 수기 수납을 하나의 클라우드 포탈로 공급하여 전 과정을 안전 통제하게 이끕니다.
                </p>

                <div className="space-y-4 text-xs font-sans">
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5"><CheckCircle className="w-3.5 h-3.5" /></div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">자국 통화(DCC) 확정 안심 수확</h4>
                      <p className="text-slate-500 mt-0.5">체크아웃 테이블에서 해외 비자/마스터 카드를 삽입하자마자 실시간 미국, 유럽 등 본토 환전 청구비를 확정 표기하여 귀국 후 환율 시비 분쟁을 사전에 완봉 소멸시킵니다.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5"><CheckCircle className="w-3.5 h-3.5" /></div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">예약 취소 수수료 원격 보정</h4>
                      <p className="text-slate-500 mt-0.5">손님이 매장에 오지 않아도 구비 양식 사인을 거친 카드 번호 캡처만으로 수기 입력 게이트를 열어 정직한 대사 연계 취소액을 보전 수취합니다.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center space-y-4">
                <Hotel className="w-16 h-16 text-slate-700 mx-auto" />
                <p className="text-xs text-slate-500 font-mono select-none">글로벌 호텔 99% 탑재 규약 호환</p>
                <div className="p-3 bg-white border border-slate-205 rounded-xl text-xs text-blue-600 font-bold select-none leading-relaxed">
                  [ 신한/비씨 등 카드 정산망 100% 매핑 개통 ]
                </div>
              </div>
            </div>

            {/* Onboarding Details specific to Hotel */}
            <div className="space-y-4">
              <h4 className="font-display font-bold text-slate-900 text-lg">호텔 전 가용 도입 절차</h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-xs leading-relaxed">
                <div className="p-4 bg-slate-50 border border-slate-105 rounded-xl space-y-1">
                  <p className="font-bold text-blue-600">1. 구상 컨설팅</p>
                  <p className="text-slate-500 font-light">가맹 법인 서류 접수 및 노쇼 정산 수기결제 한도 조율</p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-105 rounded-xl space-y-1">
                  <p className="font-bold text-blue-600">2. 현지 전산 매핑</p>
                  <p className="text-slate-500 font-light">은련, 비자 핀 인증 호스트 서버를 본사 게이트웨이 연계</p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-105 rounded-xl space-y-1">
                  <p className="font-bold text-blue-600">3. 단말기 세팅 무료포급</p>
                  <p className="text-slate-500 font-light">프런트 거치형 혹은 객실 서빙 무선기 안전 세팅</p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-105 rounded-xl space-y-1">
                  <p className="font-bold text-blue-600">4. 현장 롤 교육 가동</p>
                  <p className="text-slate-500 font-light">직원들의 알리페이 즉심, DCC 팝업 대처 실사용 가이드</p>
                </div>
              </div>
            </div>

            {/* Support section details */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-150 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-left space-y-1">
                <h4 className="font-bold text-slate-900 text-sm">호텔 및 에어비앤비 제휴 세팅 데스크</h4>
                <p className="text-xs text-slate-500">문의 직통 회선 02-777-1003 | payro@payro.co.kr</p>
              </div>
              <button onClick={() => navigateTo('contact')} className="px-4 py-2 bg-slate-900 text-white font-bold rounded-lg text-xs cursor-pointer">
                호텔 상담 카드 남기기
              </button>
            </div>
          </div>
        );

      // ==========================================
      // Sub-page: 병원/클리닉 (Clinic/Medical Tourism)
      // ==========================================
      case 'industry-clinic':
        return (
          <div className="space-y-16 py-8 text-left">
            <div className="bg-gradient-to-r from-rose-700 to-indigo-900 text-white p-8 sm:p-12 rounded-3xl space-y-4">
              <span className="text-xs bg-rose-500/30 text-rose-100 font-bold px-3 py-1 rounded-sm uppercase font-mono tracking-widest select-none">GLOBAL MEDICAL TOURISM CENTER</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extra-black select-none">메디컬 성형 및 피부 클리닉 전용 솔루션</h2>
              <p className="text-slate-200 text-base max-w-2xl font-light">
                의료관광 해외 환자 가이드를 유도하는 종합외과, 피부과, 안과, 덴탈 클리닉 대상 고액 안심 승인 및 즉시 텍스리펀드 자동 페어링.
              </p>
              <div className="pt-4 flex flex-wrap gap-3">
                <button onClick={() => navigateTo('contact')} className="px-5 py-2.5 bg-white text-rose-900 font-bold rounded-lg text-xs cursor-pointer">
                  의료기관 전산가입 상담신청
                </button>
              </div>
            </div>

            {/* clinic content details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-8 space-y-5">
                <h3 className="text-2xl font-display font-bold text-slate-900">고액 승인 한도 원활 확인 및 텍스리펀드</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-light">
                  K-의료 산업을 영위하는 성형외과 및 종합 뷰티 웰니스 센터에서는 해외 환자의 대규모 수강료 결제가 부지기수입니다. 외국인 환자가 고액 수술비를 카드 일시 승인하려 할 때, 한도 단절이나 해외 카드 보완 핀 오인 등으로 시술 직전 승인이 반려되는 곤경이 흔히 발생합니다.
                </p>
                <p className="text-slate-600 text-sm leading-relaxed font-light">
                  페이로MAX의 동적 해외 헬프 호스트망은 국내 유일하게 고액 결제 완화 모니터링을 공급하여 돌발 거절 에러 원인을 0.1초 만에 판독하고, 즉시 현장에서 대리 바코드로 알리페이/은련 세팅 분할 처리함으로써 의료관광 누수액을 완봉 처단합니다.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans pt-2">
                  <div className="p-3 bg-rose-50/50 rounded-xl border border-rose-100">
                    <p className="font-bold text-rose-700">● 텍스리펀드(사후면세) 리딩 탑재</p>
                    <p className="text-slate-500 mt-0.5">단말기 모듈 안에서 즉각 텍스리펀드 조회 조치로 손님의 구매 체감가를 인하 유도</p>
                  </div>
                  <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-105">
                    <p className="font-bold text-blue-700">● 현장 즉시 한도 분할 승인</p>
                    <p className="text-slate-500 mt-0.5">고객의 동의하에 다한도 초과액 분리 우회 처리로 의료 매출 포기 리스크 제거</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center space-y-4">
                <Stethoscope className="w-16 h-16 text-slate-600 mx-auto" />
                <p className="text-xs text-slate-505 font-mono select-none">병원 / 클리닉 전용 특화기 (MED-MAX)</p>
                <div className="p-3 bg-white border border-slate-205 rounded-xl text-xs text-rose-600 font-bold leading-normal">
                  [ 보건복지부 지정 사후면세 연동 규정 마스터 ]
                </div>
              </div>
            </div>

            {/* Clinic FAQ Checklist */}
            <div className="space-y-4">
              <h4 className="font-display font-extrabold text-slate-900 text-lg">메디컬 의료진 자주 묻는 질문</h4>
              <div className="space-y-2 text-xs">
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <p className="font-bold text-slate-900 mb-1">Q. 고액 수술 예약금 결제를 문자 링크로 받을 수 있나요?</p>
                  <p className="text-slate-500 font-light leading-relaxed">네, 가능합니다. 해외에 체류 중인 안심 예약 고객에게 페이로 수기 원격 결제 게이트 링크를 이첩 발송하면, 고객은 모국에서 안전하게 수술비를 선결제할 수 있어 내원 이탈을 최선으로 소멸 유도합니다.</p>
                </div>
              </div>
            </div>

            {/* Contact widget */}
            <div className="p-6 bg-slate-900 text-white rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-left space-y-1">
                <h4 className="font-bold text-slate-350 text-sm">성형/피부/치과 해외 외환 단사 제휴망</h4>
                <p className="text-xs text-slate-400">명동/강남/제주 전담 마케터: 02-777-1003 | payro@payro.co.kr</p>
              </div>
              <button onClick={() => navigateTo('contact')} className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg text-xs cursor-pointer whitespace-nowrap leading-none">
                의료기 도입 상담 신청
              </button>
            </div>
          </div>
        );

      // ==========================================
      // Sub-page: 뷰티/리테일 (Beauty/Retail)
      // ==========================================
      case 'industry-beauty':
        return (
          <div className="space-y-16 py-8 text-left">
            <div className="bg-gradient-to-r from-purple-700 to-indigo-805 text-white p-8 sm:p-12 rounded-3xl space-y-4">
              <span className="text-xs bg-purple-500/30 text-purple-100 font-bold px-3 py-1 rounded-sm uppercase font-mono tracking-widest select-none">K-BEAUTY EXCLUSIVE ROADSHOP</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extra-black select-none">K-뷰티 샵 및 화장품 리테일 전용 결제기</h2>
              <p className="text-slate-200 text-base max-w-2xl font-light">
                로드샵, 헤어숍, 편집샵, 패션 브랜드 쇼룸을 위한 알리페이/위챗페이 초고속 0.5초 스캐닝 수납 시스템.
              </p>
              <div className="pt-4">
                <button onClick={() => navigateTo('contact')} className="px-5 py-2.5 bg-white text-purple-900 font-bold rounded-lg text-xs cursor-pointer">
                  헤어살롱/의류 쇼룸 도입 견적 수령
                </button>
              </div>
            </div>

            {/* beauty retail features split columns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-left">
              <div className="space-y-5">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Scissors className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 select-none">분주한 명동 캐셔 회전율 극대화의 핵심</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light font-sans">
                  중국 요우커 및 대만, 동남아시아에서 내방한 손님들이 일시에 카운터에 몰리는 피크 시간대는 현금 거스름돈 환전 계산이나 서명 승인 지연만으로도 매장 가동 능력을 크게 소모시킵니다.
                </p>
                <p className="text-slate-500 text-xs leading-relaxed font-light font-sans">
                  페이로MAX의 광학 광센서 렌즈는 흐릿하거나 빛이 반사된 중국 본토 모바일 바코드도 0.5초 만에 신속 리딩 승인하여 직원의 단편적인 대면 시간을 최소로 조율하며 결제 포기 이탈 비중을 0%에 가깝게 개량합니다.
                </p>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center space-x-2 text-purple-700 font-semibold">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>알리페이 & 위챗페이 한 기기 동시 호환 전산 통제</span>
                  </div>
                  <div className="flex items-center space-x-2 text-purple-700 font-semibold">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>외국인 사후면세금 조회 즉시 단말 전표화</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-105 space-y-4">
                <h4 className="font-semibold text-slate-900 text-sm">실제 뷰티 매장 성공 지표 피드백</h4>
                <div className="p-4 bg-white rounded-xl border border-blue-50/50 space-y-1">
                  <p className="text-xs text-blue-600 font-bold">[가입 가맹점 설문 보고서 발취]</p>
                  <p className="font-bold text-slate-800 text-xs font-display">"카운터 태블릿 5대를 전부 치우고 페이로 1대로 압축하니 접객 미관이 확실히 개선되었습니다. 중국인 QR 결제가 기존 대비 30% 증가했습니다."</p>
                  <p className="text-[10px] text-slate-400 mt-1">- 마포구 K-화장품 로드샵 서대표대표 -</p>
                </div>
              </div>
            </div>

            {/* Support section details */}
            <div className="p-6 bg-slate-5 w-full rounded-2xl border border-slate-150 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-left space-y-1">
                <h4 className="font-bold text-slate-900 text-sm">K-뷰티/의류 편집 매장 동반 도입 파트</h4>
                <p className="text-xs text-slate-500">문의 연락망: 02-777-1003 | payro@payro.co.kr</p>
              </div>
              <button onClick={() => navigateTo('contact')} className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg text-xs cursor-pointer">
                입회 컨설팅 신청하기
              </button>
            </div>
          </div>
        );

      // ==========================================
      // Sub-page: F&B/카페 (F&B/Cafe)
      // ==========================================
      case 'industry-fnb':
        return (
          <div className="space-y-16 py-8 text-left">
            <div className="bg-gradient-to-r from-amber-700 to-amber-900 text-white p-8 sm:p-12 rounded-3xl space-y-4">
              <span className="text-xs bg-amber-500/30 text-amber-100 font-bold px-3 py-1 rounded-sm uppercase font-mono tracking-widest select-none">HIGH ROTATION GOURMET STATION</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extra-black select-none">F&B 식당 및 유명 플래그십 카페 솔루션</h2>
              <p className="text-slate-200 text-base max-w-2xl font-light">
                익숙한 모바일 페이 QR 리딩으로 분주한 한식당, 커피 스페셜티 브랜드, 주말 대형 베이커리의 주문 대기선 및 거스름돈 마찰을 깔끔히 극복합니다.
              </p>
              <div className="pt-4">
                <button onClick={() => navigateTo('contact')} className="px-5 py-2.5 bg-white text-amber-900 font-bold rounded-lg text-xs cursor-pointer">
                  F&B 전담 마케터 도입 상담신청
                </button>
              </div>
            </div>

            {/* fnb core features */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <UtensilsCrossed className="w-5 h-5 text-amber-655" style={{color: '#b45309'}} />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 select-none">지폐 환전 번거로움 극복 및 대인 회전율 극강 증가</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light">
                  유투버나 인스타그램 추천 맛집을 통해 유입된 글로벌 미식가 고객들은 대량의 카운터 지폐 지급이나 거스름 연동 계산 중 현금 위조 우려 등에 가로막힙니다.
                </p>
                <p className="text-slate-500 text-xs leading-relaxed font-light">
                  페이로MAX의 듀얼 무선기는 POS기 결합은 물론 무선 단말기 한 대로 식탁 현장 대면 승인을 도와주기 때문에, 손님들의 이동 시간 소요 및 환전에 대비한 매장 시재 관리 노고를 드라마틱하게 청산해 줍니다.
                </p>
              </div>

              <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div className="p-4 bg-white rounded-xl space-y-2 border border-slate-150 text-[11px] font-mono leading-relaxed text-slate-600">
                  <p className="font-bold text-slate-800">[F&B 최적 탑재 세트]</p>
                  <p>● 무선 테이블 사이드 모바일 페이</p>
                  <p>● 위챗 텐페이 QR 0.5초 디렉트 자동승인</p>
                  <p>● 식음 수치 정산용 일일 클라우드 간이대사표</p>
                </div>
              </div>
            </div>

            {/* Custom Contact block */}
            <div className="p-6 bg-slate-50 border border-slate-150 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-left space-y-1">
                <h4 className="font-bold text-slate-900 text-sm">유명 식당/프랜차이즈 카페 외환가맹 데스크</h4>
                <p className="text-xs text-slate-505 font-mono">가입 연락망: 02-777-1003 | payro@payro.co.kr</p>
              </div>
              <button onClick={() => navigateTo('contact')} className="px-4 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold rounded-lg text-xs cursor-pointer">
                F&B 도입문의 남기기
              </button>
            </div>
          </div>
        );

      // ==========================================
      // Sub-page: 면세점 (Duty-Free Shop)
      // ==========================================
      case 'industry-dutyfree':
        return (
          <div className="space-y-16 py-8 text-left">
            <div className="bg-gradient-to-r from-blue-700 to-cyan-800 text-white p-8 sm:p-12 rounded-3xl space-y-4">
              <span className="text-xs bg-cyan-500/30 text-cyan-100 font-bold px-3 py-1 rounded-sm uppercase font-mono tracking-widest select-none">DUTY FREE & PRESTIGE RETAIL</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extra-black select-none">면세점/사후면세 즉시 환급 솔루션</h2>
              <p className="text-slate-200 text-base max-w-2xl font-light">
                해외 쇼핑객들이 여권을 제시하면 뒤쪽 광학 렌즈 스캔을 거쳐 관세를 실시간 감면 환급하여 현장 즉시 텍스리펀드로 결제하는 쇼핑 경험을 제공합니다.
              </p>
              <div className="pt-4">
                <button onClick={() => navigateTo('contact')} className="px-5 py-2.5 bg-white text-blue-900 font-bold rounded-lg text-xs cursor-pointer">
                  면세점 솔루션 상담 신청
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-cyan-700" />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 select-none">여권 스캔으로 관세 현장 즉시 텍스리펀드 계산</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light font-sans">
                  도심 로드숍이나 디자이너 편집 매장을 찾는 글로벌 VIP 쇼퍼들은 출국장 환급 줄서기를 기피합니다. 매장 카운터에서 스마트 단말기로 카드 스캔과 여권 인증을 원클릭 통합 처리해 보세요. 외국인 쇼핑 만족도가 극대화되고 체감 구매 장벽이 대폭 낮아집니다.
                </p>
              </div>

              <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-100 font-sans">
                <div className="p-4 bg-white rounded-xl space-y-2 border border-slate-150 text-[11px] font-mono leading-relaxed text-slate-600">
                  <p className="font-bold text-slate-800">[면세점 최적 탑재 세트]</p>
                  <p>● 고성능 일체형 여권 광학 전용 스캐너</p>
                  <p>● 관세 대행사 실시간 API 자동 고속 거래 정합</p>
                  <p>● 즉석 세금 차감 금액 영수증 자동 즉시 발행</p>
                </div>
              </div>
            </div>
          </div>
        );

      // ==========================================
      // Sub-page: 리조트 (Resort)
      // ==========================================
      case 'industry-resort':
        return (
          <div className="space-y-16 py-8 text-left">
            <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-8 sm:p-12 rounded-3xl space-y-4">
              <span className="text-xs bg-emerald-500/30 text-emerald-100 font-bold px-3 py-1 rounded-sm uppercase font-mono tracking-widest select-none">LUXURY ESCAPE & WELLNESS RESORT</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extra-black select-none">대형 리조트 & 콘도미니엄 수납 솔루션</h2>
              <p className="text-slate-200 text-base max-w-2xl font-light">
                넓은 대지 내 레스토랑, 스파, 골프클래스, 어트랙션 인프라 전체를 스마트 무선 단말기로 통합 결합. 자국통화(DCC) 카드 즉석 승인으로 회계 정산을 극대화합니다.
              </p>
              <div className="pt-4">
                <button onClick={() => navigateTo('contact')} className="px-5 py-2.5 bg-white text-emerald-900 font-bold rounded-lg text-xs cursor-pointer">
                  리조트 전담 매니저 상담 신청
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Palmtree className="w-5 h-5 text-emerald-700" />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 select-none">다기능 빌링 및 컨시어지 고속 무선 결제</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light font-sans">
                  다양한 부대시설에서의 외국인 투숙객 비용 결제는 환율 시세 적용과 카드 승인의 번거로움이 존재합니다. 페이로MAX 단말기는 무선 Wi-Fi/LTE 망을 통해 현장 어디서든 해외 전용 자국통화 결제를 안전하게 도와주어 투숙 경험을 배가시킵니다.
                </p>
              </div>

              <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-100 font-sans">
                <div className="p-4 bg-white rounded-xl space-y-2 border border-slate-150 text-[11px] font-mono leading-relaxed text-slate-600">
                  <p className="font-bold text-slate-800">[리조트 프리미엄 전원 스펙]</p>
                  <p>● LTE/Wi-Fi 이중 백업 무선 신뢰망</p>
                  <p>● 부대시설용 다목적 멀티 페어링 리더기</p>
                  <p>● 7개국어 다국어 빌링 정밀 인터페이스</p>
                </div>
              </div>
            </div>
          </div>
        );

      // ==========================================
      // Sub-page: 골프장 (Golf Course)
      // ==========================================
      case 'industry-golf':
        return (
          <div className="space-y-16 py-8 text-left">
            <div className="bg-gradient-to-r from-emerald-700 to-green-900 text-white p-8 sm:p-12 rounded-3xl space-y-4">
              <span className="text-xs bg-green-500/30 text-green-100 font-bold px-3 py-1 rounded-sm uppercase font-mono tracking-widest select-none">CHAMPIONSHIP GOLF CLUB 솔루션</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extra-black select-none">골프 컨트리클럽 & VIP CC 클럽 솔루션</h2>
              <p className="text-slate-200 text-base max-w-2xl font-light">
                외국인 바이어 초청 라운딩, 그린피 분할 정산, 그늘집 식음료 자동 매치 및 원터치 환율 DCC 적용으로 귀빈들에게 오차 없는 품격을 전달합니다.
              </p>
              <div className="pt-4">
                <button onClick={() => navigateTo('contact')} className="px-5 py-2.5 bg-white text-green-900 font-bold rounded-lg text-xs cursor-pointer">
                  골프CC 전담 컨설턴트 상담 신청
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-green-700" />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 select-none">그린피 카드 분할 및 다국적 바이어 복수 정산</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light font-sans">
                  글로벌 VIP 귀빈을 모시는 골프 CC 현장에서는 비용 분할과 실시간 DCC 안내가 매끄러워야 합니다. 개별 카드의 해외 정산 한도 초과 위험 없이, 1/N 분할 대차와 세련된 환율 안내로 라운딩의 감동과 편의를 동시에 지켜냅니다.
                </p>
              </div>

              <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-100 font-sans">
                <div className="p-4 bg-white rounded-xl space-y-2 border border-slate-150 text-[11px] font-mono leading-relaxed text-slate-600">
                  <p className="font-bold text-slate-800">[골프 CC 프리미엄 스펙]</p>
                  <p>● 초정밀 카트 이동식 무선 단말기 탑재</p>
                  <p>● 1/N 그린피 정분배 고품격 분할 승인</p>
                  <p>● 귀빈용 다국어 결제 영수증 즉시 인쇄 지원</p>
                </div>
              </div>
            </div>
          </div>
        );

      // ==========================================
      // Sub-page: 럭셔리 요트투어 (Luxury Yacht Tour)
      // ==========================================
      case 'industry-yacht':
        return (
          <div className="space-y-16 py-8 text-left">
            <div className="bg-gradient-to-r from-blue-700 to-indigo-950 text-white p-8 sm:p-12 rounded-3xl space-y-4">
              <span className="text-xs bg-cyan-500/30 text-cyan-100 font-bold px-3 py-1 rounded-sm uppercase font-mono tracking-widest select-none">LUXURY YACHT RESORT SOLUTION</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extra-black select-none">해양 레저 & 럭셔리 요트투어 통합 솔루션</h2>
              <p className="text-slate-200 text-base max-w-2xl font-light">
                해상에서도 데이터 유실이나 통신 끊김 없이 100% 실시간 결제가 체결되는 LTE 독립형 단말기를 완벽 보급하며, 글로벌 마린 투어 고객의 알리페이/위챗 및 DCC 결제를 0.5초 만에 신속 완결시킵니다.
              </p>
              <div className="pt-4">
                <button onClick={() => navigateTo('contact')} className="px-5 py-2.5 bg-white text-blue-900 font-bold rounded-lg text-xs cursor-pointer">
                  요트투어 전담 마케터 상담 신청
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Compass className="w-5 h-5 text-blue-700" />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 select-none">해상 LTE 무선 원격 승인 및 해외 간편 결제 완벽 연동</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light font-sans">
                  도심지에서 멀리 떨어진 연안 및 해상 크루즈 환경에서도 요양 레저 특화 펌웨어가 작동하는 LTE 특수 단말기를 탑재하여 결제 멈춤 현상을 완전히 제거합니다. 바다 위에서도 해외 간편결제 및 다국적 바이어 카드 승인을 오차 없이 지원합니다.
                </p>
              </div>

              <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-100 font-sans">
                <div className="p-4 bg-white rounded-xl space-y-2 border border-slate-150 text-[11px] font-mono leading-relaxed text-slate-600">
                  <p className="font-bold text-slate-800">[럭셔리 요트투어 특화 스펙]</p>
                  <p>● 고성능 해상 LTE 무선 단말기 100% 무상 임대</p>
                  <p>● 마린 크루즈 전용 이중 백업 네트워크 연동</p>
                  <p>● 알리페이/위챗페이 바코드 스캔 결제 완벽 구동</p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      
      {/* If current page ID is a deep industry sub-path, render only its corresponding customized screen */}
      {currentPageId !== 'industries' ? (
        <section className="py-8 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Nav back breadcrumb */}
            <div className="mb-6 text-left">
              <button
                onClick={() => navigateTo('industries')}
                className="inline-flex items-center space-x-1.5 text-xs text-blue-600 hover:text-blue-800 font-semibold cursor-pointer"
              >
                <span>&larr; 업종별 맞춤 사례 전체 허브로 돌아가기</span>
              </button>
            </div>

            {renderIndustryPage()}

          </div>
        </section>
      ) : (
        <>
          {/* Main Industries Category hub home layout */}
          <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(37,99,235,0.1),transparent_50%)]" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
              <div className="max-w-3xl space-y-4">
                <span className="text-blue-400 font-bold text-xs uppercase tracking-widest font-mono select-none">SUCCESS STORY HUBS</span>
                <h1 className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight leading-tight select-none">
                  외국인 방문 핵심 업종별 활용 갤러리
                </h1>
                <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-light font-sans">
                  호텔의 DCC 이중 보전 도입부터 성형외과의 카드 분할 한도 대응, 사후면세(텍스리펀드) 리딩까지! 실제 비즈니스 영토에서 가동 중인 리얼 극대화 실적을 탐구해 보세요.
                </p>
              </div>
            </div>
          </section>

          {/* Bento list section 1 (3 types) */}
          <section className="py-16 bg-white border-b border-slate-100 text-left">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="max-w-3xl mb-12">
                <span className="text-blue-600 font-bold text-xs uppercase tracking-wider font-mono">BENTO STORIES</span>
                <h3 className="text-2xl font-display font-bold text-slate-950 mt-1 select-none">
                  외국인 주요 거점지의 대표 3대 도입 장벽 타파 사례
                </h3>
                <p className="text-slate-500 text-xs mt-1 font-light">
                  가장 비중이 높은 업종의 솔선수범 도입 효과를 한눈에 볼 수 있습니다.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Hub Hotel card */}
                <div className="bg-slate-55 p-6 rounded-2xl border border-slate-105 flex flex-col justify-between hover:scale-102 transition-transform duration-300">
                  <div className="space-y-4">
                    <div className="w-10 h-10 bg-cyan-150 text-cyan-600 rounded-xl flex items-center justify-center"><Hotel className="w-5 h-5" /></div>
                    <h4 className="font-bold text-slate-950 text-base select-none">호텔 / 숙박 서비스</h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-light font-sans">
                      DCC 자국화화 매칭 체크아웃 및 노쇼 취지금 문자 수기 승인 연동. 프런트 및 컨시어지 대기 피크타임 접객 지연 대폭 완수.
                    </p>
                  </div>
                  <button onClick={() => navigateTo('industry-hotel')} className="mt-8 w-full py-2 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs border border-slate-205 cursor-pointer text-center">
                    호텔 및 에어비앤비 상세사례 보기
                  </button>
                </div>

                {/* Hub medical card */}
                <div className="bg-slate-55 p-6 rounded-2xl border border-slate-105 flex flex-col justify-between hover:scale-102 transition-transform duration-300">
                  <div className="space-y-4">
                    <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center"><Stethoscope className="w-5 h-5" /></div>
                    <h4 className="font-bold text-slate-950 text-base select-none">메디컬 병원 / 성형외과</h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-light font-sans">
                      의료관광 해외 환자의 고액 수술비 다수 한도 분할 우회, 즉시 텍스리펀드 포팅으로 수용 단절 리스크 완전 해소.
                    </p>
                  </div>
                  <button onClick={() => navigateTo('industry-clinic')} className="mt-8 w-full py-2 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs border border-slate-205 cursor-pointer text-center">
                    성형외과 및 피부과 상세사례 보기
                  </button>
                </div>

                {/* Hub beauty card */}
                <div className="bg-slate-55 p-6 rounded-2xl border border-slate-105 flex flex-col justify-between hover:scale-102 transition-transform duration-300">
                  <div className="space-y-4">
                    <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center"><Scissors className="w-5 h-5" /></div>
                    <h4 className="font-bold text-slate-950 text-base select-none">K-뷰티 숍 / 로드 쇼룸</h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-light font-sans">
                      중국인 손님들이 요원한 화장품 매대 0.5초 광학 바코드 리딩, 즉석 텍스리펀드 전표화로 주말 카운터 회전율 80% 인상.
                    </p>
                  </div>
                  <button onClick={() => navigateTo('industry-beauty')} className="mt-8 w-full py-2 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs border border-slate-205 cursor-pointer text-center">
                    뷰티 편집샵 및 로드숍 상세사례 보기
                  </button>
                </div>

              </div>

            </div>
          </section>

          {/* Bento list section 2 (Remaining 2 types: F&B and Popup) */}
          <section className="py-16 bg-slate-50/50 text-left">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Remaining Case 1: F&B */}
                <div className="bg-white p-6 rounded-2xl border border-slate-105 hover:shadow-md transition-shadow flex items-start space-x-4">
                  <div className="w-10 h-10 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center mt-1 shrink-0"><UtensilsCrossed className="w-5 h-5" /></div>
                  <div className="space-y-2 text-left">
                    <h4 className="font-bold text-slate-950 text-base select-none">요식업 F&B 식당 및 유명 플래그십 카페</h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-light">
                      외국인 미식가들의 환전 지폐 대조 번거로움 제로화! 휴대용 통신 이중 무선기를 활용해 야외 테라스나 식탁 옆에서 즉시 바코드 QR 스캔 및 고속 써멀 프린팅 완료.
                    </p>
                    <button onClick={() => navigateTo('industry-fnb')} className="text-xs text-blue-600 hover:text-blue-800 font-bold pt-2 block">
                      F&B 맛집 세부 사례 보기 &rarr;
                    </button>
                  </div>
                </div>

                {/* Remaining Case 2: Popups and short terms */}
                <div className="bg-white p-6 rounded-2xl border border-slate-105 hover:shadow-md transition-shadow flex items-start space-x-4">
                  <div className="w-10 h-10 bg-slate-100 text-slate-800 rounded-xl flex items-center justify-center mt-1 shrink-0 animate-bounce"><Sparkles className="w-5 h-5" /></div>
                  <div className="space-y-2 text-left">
                    <h4 className="font-bold text-slate-950 text-base select-none">단기 전시회, 박람회 및 팝업 스토어</h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-light">
                      3일만 영업하는 팝업 매장이라도 신속 당일 전산 개통! LTE 통신망 자금 지원을 통해 별도의 매장 와이파이 설정 작업 없이 박스로 수령 후 전원 켜는 즉시 결제 처리.
                    </p>
                    <button onClick={() => navigateTo('contact')} className="text-xs text-blue-600 hover:text-blue-800 font-bold pt-2 block">
                      팝업 가설 제안상담 남기기 &rarr;
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </section>

          {/* CTA session to contact */}
          <section className="py-16 bg-slate-900 text-white text-left">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <div className="bg-blue-600 text-white rounded-2xl p-8 flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="space-y-1.5">
                  <h4 className="font-bold text-base select-none">손님이 운영 매장에 어울리는 결제 조건과 수수료를 맞춤으로 산출받고 싶나요?</h4>
                  <p className="text-xs text-blue-105 font-light">가맹 법인 신청 서류 및 수수료 절감 견적을 전담 파트너 마케터가 24시간 이내 완벽히 산출해 대행 통제해 드립니다.</p>
                </div>
                <button onClick={() => navigateTo('contact')} className="px-5 py-3.5 bg-slate-950 text-white font-bold text-xs hover:bg-slate-900 rounded-lg whitespace-nowrap leading-none cursor-pointer">
                  1:1 맞춤 견정상담
                </button>
              </div>
            </div>
          </section>
        </>
      )}

    </div>
  );
}
