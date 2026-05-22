import React from 'react';
import { PageId } from '../types';
import { 
  Building2, 
  Target, 
  Award, 
  TrendingUp, 
  Users, 
  Globe2, 
  CheckCircle, 
  ShieldCheck, 
  ArrowUpRight,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  HelpCircle
} from 'lucide-react';

interface AboutProps {
  navigateTo: (pageId: PageId) => void;
}

export default function About({ navigateTo }: AboutProps) {
  const stats = [
    { label: '설립 연도', value: '2018', suffix: '년', desc: '외국인 결제 시장 한 우물 연구' },
    { label: '누적 가맹점 수', value: '15,000', suffix: '개소+', desc: '전국 단위 가맹 지원' },
    { label: '연간 누적 처리량', value: '2.5', suffix: '조원+', desc: '안정적인 인프라 보장' },
    { label: '고객 만족 등급', value: '98.7', suffix: '%', desc: '원스톱 응대 및 완벽 A/S' }
  ];

  const coreValues = [
    {
      title: '국내 유일 M.A.P 기술력',
      desc: 'Mobile Application Platform을 탑재하여, 단말기 하드웨어 교체 없이 원격으로 새로운 국가의 해외 결제 어플리케이션을 즉각 소프트웨어 패치할 수 있는 독보적 기술을 지녔습니다.',
      icon: <Sparkles className="w-5 h-5 text-blue-600" />
    },
    {
      title: '철저한 가맹점 중심의 사후관리',
      desc: '수백만 관광객 대면 현장의 변수를 누구보다 잘 알기에, 명동·강남·제주 등 권역 전담 파트 수리 요원들이 빠른 원격 혹은 24시간 내 긴급 현장 출동 대체 제어를 무상 대행합니다.',
      icon: <Users className="w-5 h-5 text-blue-600" />
    },
    {
      title: '정합하고 투명한 금융 준수',
      desc: 'PCI-DSS 국제 신용거래 보안 라이센스 획득 및 유관 은행 에스크로 보안 결제망 규격을 성실히 준수하며 가맹 외환 대금은 단 1원도 유출 없는 안심 자동 환전 대사 정산을 원스톱 통제합니다.',
      icon: <ShieldCheck className="w-5 h-5 text-blue-600" />
    }
  ];

  const milestones = [
    { year: '2018', title: '(주)페이로 법인 창립', desc: 'Cross-Border 모바일 간편결제 시스템 프레임 개발 선언 및 회사 공식 출범' },
    { year: '2019', title: '중국 알리페이·위챗페이 공식 얼라이언스 계약', desc: '중국 국내 대행 VAN 라이센스를 획득하고 원스톱 가맹 심사 자동 게이트 개발' },
    { year: '2020', title: '자국통화결제 (DCC) 환율 엔진 연동', desc: '해외 크레딧 카드 수납 즉시 실시간 환율을 반영하여 자국통화 인지를 유도하는 콤팩트 전용 모듈 정식 가설' },
    { year: '2022', title: '페이로MAX 올인원 스마트 무선 단말기 정식 출시', desc: 'Wi-Fi/LTE 무선 데이터 이중화 펌웨어 탑재, K-뷰티, 호텔 프런트, 클리닉 등 1만여 처 가맹 돌파 및 정기 리포트 시스템 구축' },
    { year: '2024~현재', title: '수기결제 원격 연동 및 누적 거래 대차 2조원 돌파', desc: '비대면 프런트 수기결제 및 텍스리펀드 자동 환급 결합 지원 패러독스 개통, 외국인 결제 분야 최정상 브랜드 입지 수성' }
  ];

  const partners = [
    { name: 'Alipay (알리페이)', desc: '중국 모바일 금융의 독보적 선두주자, 공식 지정 에이전시 파트너쉽' },
    { name: 'WeChat Pay (위챗페이)', desc: '텐센트 메신저 생태계를 이끄는 금융 플랫폼, 정식 가맹 심사 계약 체결' },
    { name: 'Visa & MasterCard Group', desc: '국제 신용카드사 DCC 승인 게이트웨이 정합 협의 완료' },
    { name: 'UnionPay International (은련)', desc: '은련 모바일 앱 및 실물 카드 스캔 모듈 공식 가맹 연계' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      
      {/* Header Section */}
      <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.1),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
          <div className="max-w-3xl space-y-4">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-widest font-mono select-none">ABOUT PAYRO</span>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight leading-tight select-none">
              세상 모든 외국인 결제 채널을<br />
              단 한대로 통합하는 <span className="text-blue-400">페이로MAX</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-light font-sans">
              (주)페이로는 2018년부터 국내 가맹점들이 해외 고객을 유치할 때 겪는 수수료, 연동, 다기기 배치 수작업 등의 비효율을 완벽히 해결하기 위한 Cross-Border Payment 솔루션 한 우물만을 깊게 연구해 왔습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Main Intro Concept Section */}
      <section className="py-16 bg-white text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs bg-blue-50 text-blue-700 font-extrabold px-3 py-1 rounded-sm select-none font-mono">
                VISION & MISSION
              </span>
              <h2 className="text-3xl font-display font-extrabold text-slate-900 tracking-tight leading-snug select-none">
                글로벌 결제의 복잡함을 단번에 없애고<br />
                가맹점의 해외 매출 기회를 무한히 넓힙니다.
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed font-light font-sans">
                관광 대국으로 나아가는 대한민국의 K-뷰티, 숙박, 의료 메디컬, 요식 F&B 상권 매장 현장은 오늘도 수많은 해외 신용카드와 동양권 모바일 간편결제 고객들을 마주합니다. 그러나 개별 앱 전용 리더기를 매대에 난잡하게 전시하는 기존 방식은 매장 미관도 헤치고 직원 교육 실패 등 누락 결제 리스크를 유발해 왔습니다.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed font-light font-sans">
                (주)페이로는 국내 유일의 Mobile Application Platform (M.A.P)를 도입하여, 신규 핀테크가 출시될 때마다 무선 단말기가 마치 스마트폰처럼 실시간 원격 백그라운드로 로딩/설치되게 만들었습니다. 저희의 소명은 가맹점이 어떠한 국가의 결제 조건에도 아무런 기술적 망설임 없이 기쁘게 응대함으로써 실질적인 매출 지표 급인상을 도모하는 것입니다.
              </p>
              
              <div className="p-4 bg-slate-50 border-l-4 border-blue-600 rounded-r-xl">
                <p className="text-slate-800 text-xs italic select-none font-serif leading-relaxed">
                  "우리의 기술은 가맹점의 수고스러움을 대신하는 것에서 피어납니다. 복잡한 가입 계약서, 보전 은행 대조, 단말 패키지 포팅까지 페이로가 100% 대행하겠습니다."<br />
                  <span className="block text-right mt-1.5 font-sans font-bold text-slate-500 not-italic">- 임직원 일동 -</span>
                </p>
              </div>
            </div>

            {/* Graphics Stats Widget */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-100 rounded-2xl p-6 space-y-6">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest font-mono select-none">
                PAYRO CRITERIA IN NUMBERS
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 shadow-xs text-left">
                    <p className="text-slate-400 text-[11px] font-bold select-none">{stat.label}</p>
                    <p className="text-2xl font-display font-extrabold text-blue-600 mt-1 font-mono tracking-tight">
                      {stat.value}<span className="text-xs text-slate-700 font-sans">{stat.suffix}</span>
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-light">{stat.desc}</p>
                  </div>
                ))}
              </div>
              <div className="bg-blue-600 text-white p-4 rounded-xl text-center space-y-2 select-none">
                <p className="font-semibold text-xs text-blue-105 uppercase tracking-widest font-mono">[ 국세청 가맹 심사 안전 인증 ]</p>
                <p className="text-xs font-light">사업자등록번호: 643-88-00687</p>
                <p className="text-[11px] text-blue-200">2018년부터 외국인 모바일VAN 대행 및 DCC 공식 계약 정합 완수</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Corporate core value features */}
      <section className="py-16 bg-slate-50/50 border-t border-b border-slate-100 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-wider font-mono select-none">DIFFERESTIATING POINTS</span>
            <h3 className="text-2xl font-display font-extrabold text-slate-950 mt-1 select-none">
              왜 수많은 메이저 가맹점들이 페이로MAX를 지명할까요?
            </h3>
            <p className="text-slate-500 text-xs mt-1.5 font-light">
              단순 결제 단말기 유통 대리점들과는 달리, 페이로는 본사에서 직접 원천 특허 플랫폼에 기반하여 토탈 전산을 통제합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((val, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-3.5 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  {val.icon}
                </div>
                <h4 className="font-bold text-slate-900 text-base select-none">{val.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed font-light">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Visual Timeline */}
      <section className="py-20 bg-white text-left">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center space-y-2 mb-16">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-wide font-mono select-none">ORGANIZATIONAL HISTORY</span>
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 select-none">
              페이로MAX 연혁 및 주요 이정표
            </h3>
            <p className="text-slate-500 text-xs font-light">
              2018년 첫 발을 내디딘 후 고단한 시장 검증 과정을 거쳐 전국구 1위 서비스로 자리잡기까지의 발자취입니다.
            </p>
          </div>

          <div className="relative border-l border-slate-205 pl-6 ml-4 sm:ml-10 space-y-12">
            {milestones.map((m, i) => (
              <div key={i} className="relative">
                {/* Timeline node */}
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-xs" />
                
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <div className="sm:col-span-2">
                    <span className="text-lg font-display font-extrabold text-blue-600 font-mono tracking-wider">
                      {m.year}
                    </span>
                  </div>
                  <div className="sm:col-span-10 space-y-1">
                    <h4 className="font-bold text-slate-900 text-sm select-none">{m.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-light">{m.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner logos block */}
      <section className="py-16 bg-slate-50 text-left border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-12">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-wider font-mono select-none">TRUSTED ALLIANCE</span>
            <h3 className="text-2xl font-display font-extrabold text-slate-950 select-none">
              글로벌 결제 네트워크 대표 협력 제휴처
            </h3>
            <p className="text-slate-500 text-xs font-light">
              공식 제휴 라인을 통해 외국인 결제 승인에 관한 우대 보안망 및 정산 원장을 철저히 확보받고 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((partner, key) => (
              <div key={key} className="bg-white p-5 rounded-xl border border-slate-105 shadow-2xs space-y-1.5">
                <p className="font-display font-bold text-slate-900 text-sm tracking-tight">{partner.name}</p>
                <div className="w-10 h-0.5 bg-blue-500 mt-2 mb-2" />
                <p className="text-slate-500 text-[11px] leading-relaxed font-light">{partner.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Legal, Contact Block */}
      <section className="py-16 bg-white border-t border-slate-100 text-left">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-slate-900 text-white rounded-2xl p-8 space-y-6">
            <div className="flex items-center space-x-3 select-none">
              <Building2 className="w-6 h-6 text-blue-400" />
              <h3 className="text-lg font-bold">페이로 공식 법인 사업자 명세</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-slate-300 font-sans border-b border-slate-800 pb-6">
              <div className="space-y-2 leading-relaxed">
                <p><span className="text-slate-500 font-bold">법인 상호:</span> (주)페이로</p>
                <p><span className="text-slate-500 font-bold">브랜드 제품군:</span> 페이로MAX 외국인 결제 멀티 솔루션</p>
                <p><span className="text-slate-500 font-bold">사업자등록번호:</span> 643-88-00687</p>
              </div>
              <div className="space-y-2 leading-relaxed">
                <p><span className="text-slate-500 font-bold">본사 위치:</span> 서울시 중구 퇴계로 141-7 뉴서울빌딩 1705호</p>
                <p><span className="text-slate-500 font-bold">대표전화 회선:</span> 02-777-1003 (설치 및 상담 대사)</p>
                <p><span className="text-slate-500 font-bold">지원 이메일:</span> payro@payro.co.kr</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-400 pt-2 select-none">
              <p>● 본사는 안전 정산 및 외환 대금 세무 적법성 확보를 위해 매월 무상 리포트를 발송합니다.</p>
              <button
                onClick={() => navigateTo('contact')}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs leading-none shrink-0"
              >
                도입문의 작성하기
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
