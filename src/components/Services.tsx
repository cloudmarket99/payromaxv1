import React, { useState } from 'react';
import { PageId } from '../types';
import { 
  Coins, 
  CreditCard, 
  Landmark, 
  HardDrive, 
  CheckCircle, 
  Phone, 
  Mail, 
  MapPin, 
  Sparkles, 
  Zap, 
  ArrowRight,
  TrendingUp,
  HelpCircle,
  QrCode,
  ShieldAlert,
  Smartphone,
  Camera
} from 'lucide-react';

interface ServicesProps {
  currentPageId: PageId;
  navigateTo: (pageId: PageId) => void;
}

export default function Services({ currentPageId, navigateTo }: ServicesProps) {
  // Calculator State
  const [targetVolume, setTargetVolume] = useState(20000000); // 2천만원 기본
  const [overseasRatio, setOverseasRatio] = useState(30); // 해외고객 비중 (%)
  const [calcResult, setCalcResult] = useState({
    saving: 240000,
    cashback: 90000,
    totalProfit: 330000
  });

  const handleCalculatorUpdate = (volume: number, ratio: number) => {
    // 수수료 절감액 시뮬레이션: 월 매출액 * 비중% * (일반고가 대행수수료 4.0% - 우대 2.8%)
    const monthlyOverseasSales = volume * (ratio / 100);
    const saving = Math.round(monthlyOverseasSales * (0.04 - 0.028));
    
    // DCC 캐시백 마진 시뮬레이션: 월 해외매출액 * DCC 수수료 환원 마진 1.5%
    const cashback = Math.round(monthlyOverseasSales * 0.015);
    
    setCalcResult({
      saving,
      cashback,
      totalProfit: saving + cashback
    });
  };

  // On Range Change
  const onVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = Number(e.target.value);
    setTargetVolume(vol);
    handleCalculatorUpdate(vol, overseasRatio);
  };

  const onRatioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rat = Number(e.target.value);
    setOverseasRatio(rat);
    handleCalculatorUpdate(targetVolume, rat);
  };

  // FAQ Expanders for Sub Services
  const [secFaq, setSecFaq] = useState<number | null>(null);

  // 3-Step Qr Scan Guide Helper Method
  const renderQrScanGuide = (themeColor: 'blue' | 'emerald') => {
    const isBlue = themeColor === 'blue';
    const mainTextClass = isBlue ? 'text-blue-600 bg-blue-50' : 'text-emerald-600 bg-emerald-50';
    const accentBorderClass = isBlue ? 'border-blue-200' : 'border-emerald-200';
    const glowBgClass = isBlue ? 'bg-blue-500/10' : 'bg-emerald-500/10';
    const buttonBgClass = isBlue ? 'bg-blue-600 hover:bg-blue-500' : 'bg-emerald-600 hover:bg-emerald-500';
    
    return (
      <div className="space-y-6 pt-6 border-t border-slate-100">
        <div className="flex flex-col space-y-1">
          <span className={`px-2 py-0.5 rounded-sm font-semibold font-mono text-[10.5px] uppercase tracking-wider self-start ${mainTextClass}`}>
            스캔 가이드 (Camera Scanning Guide)
          </span>
          <h4 className="font-display font-bold text-slate-900 text-lg select-none">
            3단계 POS 단말기 카메라 스캔 그래픽 가이드
          </h4>
          <p className="text-slate-500 text-xs font-light">
            고객이 제시하는 간편결제용 바코드를 매장의 고속 오토포커스 리더 가속 카메라가 식별하고 대차 승인하는 하드웨어 흐름입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Step 1 Graphic Card */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${mainTextClass}`}>
                1
              </span>
              <h5 className="font-bold text-slate-900 text-xs">위챗/알리 모드 전환 & 금액 입력</h5>
              <p className="text-slate-500 text-[11px] leading-relaxed font-light">
                가맹점 POS 혹은 페이로 무선 단말기 화면에서 간편결제를 선택하고 상품 대금을 입력하면, 기기 내장형 고정식 오토 광학식 렌즈 셔터가 자동으로 켜지며 실시간 스캔 리딩 대기 상태로 전환됩니다.
              </p>
            </div>
            {/* Step 1 Simulation Graphics */}
            <div className="bg-white p-3 rounded-xl border border-slate-150 shadow-xs space-y-2 font-sans select-none">
              <div className="flex justify-between items-center bg-slate-50 p-1.5 rounded-md text-[9px] font-mono">
                <span className="text-slate-400">결제 구분</span>
                <span className={isBlue ? 'text-blue-600 font-bold' : 'text-emerald-600 font-bold'}>
                  {isBlue ? 'ALIPAY MOBILE' : 'WECHATPAY MOBILE'}
                </span>
              </div>
              <div className="text-right py-1">
                <p className="text-[8px] text-slate-400 font-medium">원화 금액 입력</p>
                <p className="text-sm font-mono font-bold text-slate-800">₩50,000 원</p>
              </div>
              <div className="w-full text-center py-1 text-[8.5px] font-mono text-slate-400 border-t border-dashed">
                📷 광학스캔 적외선 가이드빔 대기중
              </div>
            </div>
          </div>

          {/* Step 2 Graphic Card */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${mainTextClass}`}>
                2
              </span>
              <h5 className="font-bold text-slate-900 text-xs">고객 모바일 QR 생체 바코드 제시</h5>
              <p className="text-slate-500 text-[11px] leading-relaxed font-light">
                해외 고객이 현지에서 개장하여 가져온 전용 오프라인 앱 바코드/QR결제 화면을 띄워 결제기 뒤편 오토카메라 전방 5cm~10cm 지점에 근접 대접시킵니다.
              </p>
            </div>
            {/* Step 2 Simulation Graphics */}
            <div className="bg-white p-3.5 rounded-xl border border-slate-150 shadow-xs flex justify-center items-center relative overflow-hidden h-28">
              {/* Fake phone silhouette */}
              <div className="w-16 h-24 bg-slate-900 rounded-lg p-1.5 border border-slate-800 flex flex-col justify-between relative shadow-md">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-700 mx-auto mb-1" />
                <div className="bg-white rounded-md p-1 flex flex-col items-center justify-center flex-1 space-y-1">
                  <QrCode className="w-8 h-8 text-slate-900" />
                  {/* Fake barcode lines */}
                  <div className="w-10 h-2 bg-slate-900 space-y-1 opacity-80" />
                </div>
                <div className="w-4 h-1 bg-slate-700 rounded-xs mx-auto mt-1" />
              </div>
              
              {/* Scan laser line overlay */}
              <div className={`absolute left-0 right-0 h-0.5 top-1/2 animate-bounce ${isBlue ? 'bg-blue-500 shadow-[0_0_8px_#3b82f6]' : 'bg-emerald-500 shadow-[0_0_8px_#10b981]'}`} />
              <div className="absolute text-[8px] font-mono text-slate-400 top-2 right-2 animate-pulse">
                SCANNING...
              </div>
            </div>
          </div>

          {/* Step 3 Graphic Card */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${mainTextClass}`}>
                3
              </span>
              <h5 className="font-bold text-slate-900 text-xs">0.5초 고속 인식 & 전표 즉각 출력</h5>
              <p className="text-slate-500 text-[11px] leading-relaxed font-light">
                안정화 펌웨어가 0.5초 미만에 초고속 매커니즘 정밀 매독 처리를 완결하며, 해외 통화 한도조회 통과와 비프음 생성 후 상층 영수증 전표가 초고속 인출 자동 종료를 선사합니다.
              </p>
            </div>
            {/* Step 3 Simulation Graphics */}
            <div className="bg-white p-3 rounded-xl border border-slate-150 shadow-xs flex flex-col justify-between font-mono text-[9px] text-slate-600 h-28">
              <div className="space-y-1 leading-tight border-b pb-1.5">
                <div className="flex justify-between font-bold text-slate-800 text-[10px]">
                  <span>[페이로MAX 영업전표]</span>
                  <span className={isBlue ? 'text-blue-600' : 'text-emerald-600'}>완료됨</span>
                </div>
                <p>가맹점: PAYRO_HQ_MALL</p>
                <p>수납액: KRW 50,000</p>
              </div>
              <div className="flex justify-between items-center text-emerald-600 font-bold text-[9.5px] pt-1">
                <span>✓ APPROVED SUCCESS</span>
                <span className="text-[10px] animate-pulse">●</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  };

  // Render Sub page content or full page based on path
  const renderSubPage = () => {
    switch (currentPageId) {
      
      // ==========================================
      // Sub-page: 알리페이 결제 (Alipay)
      // ==========================================
      case 'service-alipay':
        return (
          <div className="space-y-16 py-8 text-left">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white p-8 sm:p-12 rounded-3xl space-y-4">
              <span className="text-xs bg-blue-500/30 text-blue-105 font-bold px-3 py-1 rounded-sm uppercase font-mono tracking-widest select-none">CHINA MOBILE NO.1 PLATFORM</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold select-none">알리페이 (Alipay) 결제 솔루션</h2>
              <p className="text-slate-200 text-base max-w-2xl font-light">
                중국 최대 핀테크 모바일 결제 수단으로 중국인 관광객이 최선호하는 인프라입니다. 페이로MAX 하나로 개별 복잡한 허가 절차 없이 단 하루 만에 신속하게 가입 승인 처리 됩니다.
              </p>
              <div className="pt-4 flex flex-wrap gap-3">
                <button onClick={() => navigateTo('contact')} className="px-5 py-2.5 bg-white text-blue-900 font-bold rounded-lg text-xs hover:bg-slate-50 cursor-pointer">
                  알리페이 가맹점 신청 양식 수령
                </button>
                <button onClick={() => navigateTo('services')} className="px-5 py-2.5 bg-blue-800/60 border border-blue-600 text-white font-bold rounded-lg text-xs hover:bg-blue-800/80 cursor-pointer">
                  다른 결제수단 살펴보기
                </button>
              </div>
            </div>

            {/* Core Advantage */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="w-10 h-10 bg-amber-100/80 text-amber-600 rounded-lg flex items-center justify-center font-bold text-lg select-none">
                  支
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900">환전 수수료 절감 및 이탈 없는 실시간 정산</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-light">
                  중국 현지 통화를 들고 내방하지 않아도, 스마트폰 앱을 바탕으로 즉각적인 원화 매핑 승인이 완료됩니다. 정밀 연동으로 중간 환차 가격의 오차에 따른 마찰이 일절 발생하지 않으며 정해진 약정 주기에 원화(KRW)로 정직하고 투명하게 입금됩니다.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                    <span className="text-xs text-slate-600">중국 국적 요우커가 지출하려 할 때 결제 거절율 Zero 달성</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                    <span className="text-xs text-slate-600">이중 환율 적용 및 수작업 암산 실수 완전 해결</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center space-y-4">
                <QrCode className="w-20 h-20 text-slate-800 mx-auto" />
                <p className="text-xs text-slate-500 font-mono select-none">페이로MAX 자체 QR 디렉트 스캔 구동</p>
                <div className="p-3 bg-white border border-slate-205 rounded-xl text-xs text-blue-600 font-bold select-none">[ 당일 전산 즉시 개통 지원 ]</div>
              </div>
            </div>

            {/* How to use */}
            <div className="space-y-6">
              <h4 className="font-display font-bold text-slate-900 text-lg">알리페이 결제 도입 승인 단계</h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-xs text-left">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 relative">
                  <p className="text-blue-600 font-mono font-bold mb-2">01. 신청서 작성</p>
                  <p className="text-slate-600 font-light text-xs">페이로 대표 사이트 혹은 구비 서류 가맹 신청 양식 접수</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 relative">
                  <p className="text-blue-600 font-mono font-bold mb-2">02. 가맹 심사 통과</p>
                  <p className="text-slate-600 font-light text-xs">본사 1일 전용 통로를 통한 간소화 심사 완료</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 relative">
                  <p className="text-blue-600 font-mono font-bold mb-2">03. 단말기 패치 자동포팅</p>
                  <p className="text-slate-600 font-light text-xs">무선 무동작 원격 어플리케이션에 알리페이 QR 모듈 배치</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 relative">
                  <p className="text-blue-600 font-mono font-bold mb-2">04. 개통 완료 및 전표출력</p>
                  <p className="text-slate-600 font-light text-xs">즉시 QR/바코드 승인 개시 및 익일 정산 정합 대조 가능</p>
                </div>
              </div>
            </div>

            {/* Benefit highlights */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
              <div className="space-y-1">
                <p className="text-xs text-blue-300 font-bold font-mono uppercase">BENEFIT A</p>
                <p className="font-bold text-base select-none">중국의 방대한 보이지 않는 부유층 고객 확보</p>
                <p className="text-slate-400 text-xs font-light">지갑을 놓고 다녀도 마음껏 결제할 수 있는 모바일 간편 결제를 세팅해 매출 한계를 즉시 극복합니다.</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-blue-300 font-bold font-mono uppercase">BENEFIT B</p>
                <p className="font-bold text-base select-none">신용카드 발급률 낮은 신세대 타겟팅</p>
                <p className="text-slate-400 text-xs font-light">해외 크레딧 카드가 없는 젊은 나이대의 유학생, 관광객 등도 편리하게 유입시킵니다.</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-blue-300 font-bold font-mono uppercase">BENEFIT C</p>
                <p className="font-bold text-base select-none">우대 수수료 세일즈 혜택 지원</p>
                <p className="text-slate-400 text-xs font-light">가장 경쟁력 있는 저렴한 수수료 모델을 설계하여 가맹점들의 수집 마진 비중을 보전합니다.</p>
              </div>
            </div>

            {/* 3-Step Qr Scanner Graphic Guide */}
            {renderQrScanGuide('blue')}

            {/* Custom Support Box */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-105 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-left space-y-1">
                <h4 className="font-bold text-slate-900 text-sm">알리페이 전담 기술 상담망</h4>
                <p className="text-xs text-slate-500">신속 설치 접수: 02-777-1003 | payro@payro.co.kr</p>
              </div>
              <button onClick={() => navigateTo('contact')} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs cursor-pointer">
                실시간 간편 문의하기
              </button>
            </div>
          </div>
        );

      // ==========================================
      // Sub-page: 위챗페이 결제 (WeChat Pay)
      // ==========================================
      case 'service-wechat':
        return (
          <div className="space-y-16 py-8 text-left">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-800 text-white p-8 sm:p-12 rounded-3xl space-y-4">
              <span className="text-xs bg-emerald-500/30 text-emerald-100 font-bold px-3 py-1 rounded-sm uppercase font-mono tracking-widest select-none">SOCIAL AND LIFE FINANCE</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold select-none">위챗페이 (WeChat) 결제 서비스</h2>
              <p className="text-slate-100 text-base max-w-2xl font-light">
                모바일 메신저 위챗 생태계와 텐페이 결제가 긴밀하게 밀착된 중국인들의 두 번째 필수 결제창입니다. 페이로MAX의 리더 스캐너는 0.5초 고속 쿼리 방식으로 단시간 승인을 든든히 보인합니다.
              </p>
              <div className="pt-4">
                <button onClick={() => navigateTo('contact')} className="px-5 py-2.5 bg-white text-emerald-900 font-bold rounded-lg text-xs hover:bg-slate-50 cursor-pointer">
                  위챗페이 전용 심사 의뢰하기
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <h3 className="text-2xl font-display font-bold text-slate-900">리테일, 뷰티, F&B 등 다각도 업종 선두 세팅</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-light">
                  위챗 모바일 앱 내 바코드를 단말기 뒤쪽 통합 오토카메라에 스윽 비춰주면 통신 지연 없이 안전 승인처리됩니다. 중국 가맹 카드사들과의 실시간 규격 호환을 완충 수행하여, 현장에서 언어나 네트워크 불량으로 전표가 무력하게 유실되는 돌발 사고는 완벽히 극복됩니다.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <p className="text-xs text-slate-600"><span className="font-bold">위챗 및 알리 통합:</span> 한 대의 결제기 화면에서 자동으로 알리/위챗 바코드를 분별 리딩</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <p className="text-xs text-slate-600"><span className="font-bold">가맹점 전담 수락:</span> 번가로운 개별 계약 요건 없이 1개의 페이로 MAX 신청망으로 자동 수납</p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div className="p-4 bg-white border border-slate-150 rounded-xl space-y-3 font-mono text-[11px] text-slate-600">
                  <div className="flex justify-between border-b pb-1">
                    <span>W-PAY CONNECTOR</span>
                    <span className="text-emerald-600 font-bold">READY</span>
                  </div>
                  <p>QR Code / Barcode 동시지원</p>
                  <p>정산주기: 타사 대비 평균 2영업일 단축</p>
                  <p className="text-slate-400">데이터 전송 종단점 무작위 암호화</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="font-display font-bold text-slate-900 text-lg">상담 및 위챗 개통 절차</h4>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 text-xs text-left">
                <div className="p-4 bg-slate-50 border border-slate-105 rounded-xl space-y-1">
                  <p className="font-bold text-emerald-600">Step 1. 서류 이첩</p>
                  <p className="text-slate-500 font-light">법인/개인 사업자 등록 양식과 정산 통장 사본 이메일 접수</p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-105 rounded-xl space-y-1">
                  <p className="font-bold text-emerald-600">Step 2. 얼라이언스 등록</p>
                  <p className="text-slate-500 font-light">중국 텐센트 본사 및 유관 파트너사 전산 대행 매핑 연계</p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-105 rounded-xl space-y-1">
                  <p className="font-bold text-emerald-600">Step 3. 기기 원격 무선 배포</p>
                  <p className="text-slate-500 font-light">등록 완료 시점 단말기 화면에 WeChatPay 승인 소프트웨어 로딩</p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-105 rounded-xl space-y-1">
                  <p className="font-bold text-emerald-600">Step 4. 영업 개시 승인</p>
                  <p className="text-slate-500 font-light">매장에서 0.5초 스캔 동작하여 빠른 피크타임 접객 유동 수납</p>
                </div>
              </div>
            </div>

            {/* 3-Step Qr Scanner Graphic Guide */}
            {renderQrScanGuide('emerald')}

            {/* Hospital Beauty Targeting */}
            <div className="p-6 bg-slate-900 text-slate-300 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-left space-y-1">
                <p className="text-emerald-400 font-bold text-xs select-none font-display">● K-뷰티 스토어, 명동 리테일 매장, 성형/피부과 최적 공급</p>
                <p className="text-xs text-slate-400 leading-normal font-sans">위챗페이 결제 가입 한 번으로 환전 이탈을 봉쇄하고 매장 만족도를 압도적으로 증폭하세요.</p>
              </div>
              <button onClick={() => navigateTo('contact')} className="px-5 py-2 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-white rounded-lg text-xs cursor-pointer shrink-0">
                빠른 설치 안내 02-777-1003
              </button>
            </div>
          </div>
        );

      // ==========================================
      // Sub-page: DCC (자국통화결제)
      // ==========================================
      case 'service-dcc':
        return (
          <div className="space-y-16 py-8 text-left">
            <div className="bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 text-white p-8 sm:p-12 rounded-3xl space-y-4">
              <span className="text-xs bg-indigo-500/30 text-indigo-100 font-bold px-3 py-1 rounded-sm uppercase font-mono tracking-widest select-none">DYNAMIC CURRENCY CONVERSION (DCC)</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold select-none">자국통화결제 (DCC) 솔루션</h2>
              <p className="text-slate-200 text-base max-w-2xl font-light">
                해외 카드를 삽입하는 순간 실시간 국제 환율을 고치에 반영하여 원화(KRW)와 손님의 자국 본원 통화(USD, CNY, JPY, EUR 등) 금액 중 하나를 선택해 결제 받게 이끄는 첨단 특화 솔루션입니다.
              </p>
              <div className="pt-4">
                <button onClick={() => navigateTo('contact')} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs cursor-pointer">
                  DCC 특화 대행 도입 문의하기
                </button>
              </div>
            </div>

            {/* DCC Flow graphic */}
            <div className="space-y-6">
              <h3 className="text-xl font-display font-bold text-slate-900 select-none">자국통화결제(DCC)의 영민한 직속 절차</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-xs font-sans">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">1</span>
                  <p className="font-bold text-slate-900">해외 카드 리더 삽입</p>
                  <p className="text-slate-500 text-xs">고객이 해외 비자, 마스터, 은련 등의 실물 카드를 단말기에 삽입합니다.</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">2</span>
                  <p className="font-bold text-slate-900">국가 및 카드 인식</p>
                  <p className="text-slate-500 text-xs">단말기 내장 M.A.P가 발행 국가 핀을 조회하고 DCC 가맹 대상인지 0.1초 판촉 대조합니다.</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">3</span>
                  <p className="font-bold text-slate-900">실시간 환율 제시</p>
                  <p className="text-slate-500 text-xs">단말기 화면에 투명하게 가맹 은행 실시간 매도 환율과 자국 표시 청구예정액을 동시 유도합니다.</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">4</span>
                  <p className="font-bold text-slate-900">승인 및 추가 적립</p>
                  <p className="text-slate-500 text-xs">고객이 통화 선택 버튼을 누르면 그 즉시 지체 없이 최종 승인 및 영수증 출력이 완료됩니다.</p>
                </div>
              </div>
            </div>

            {/* DCC advantages */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-left">
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-slate-950">가맹점과 해외 고객 모두가 윈-윈하는 이유</h4>
                <p className="text-slate-500 text-xs leading-relaxed font-light">
                  해외 여행객들이 외국 상점에서 원화(KRW)로 결제할 시 다음 달 해외 청구 고지서에 수많은 외화 수령 보정이 덧대어져 생각지 않았던 환율 차에 따른 마찰이 유발되나, DCC를 이용하면 결제 시점 청구액이 완전히 박제되어 안도감을 선물합니다.
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center space-x-2 text-emerald-600 font-semibold">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>귀국 후 외화 정합성이 달라 제기되던 영수증 관련 클레임 100% 원초 소멸</span>
                  </div>
                  <div className="flex items-center space-x-2 text-indigo-600 font-semibold">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>DCC 대상 가맹점의 경우 매출액 중 DCC 추가 전사 혜택 마진이 역으로 배당 적립</span>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-900 text-white rounded-2xl relative border border-slate-800">
                <div className="absolute top-4 right-4 animate-pulse uppercase tracking-wider font-mono text-[9px] bg-indigo-500/30 text-indigo-300 px-1.5 py-0.5 rounded-sm font-bold">Dcc active</div>
                <h4 className="text-base font-bold mb-4 font-display">DCC 지원 가능 해외 카드 규격</h4>
                <div className="grid grid-cols-2 gap-3.5 text-xs font-light">
                  <div className="p-3 bg-slate-800/60 rounded-xl">
                    <p className="font-bold text-blue-400">VISA Card Group</p>
                    <p className="text-[10px] text-slate-400">비자 전용 신용/체크카드 판정</p>
                  </div>
                  <div className="p-3 bg-slate-800/60 rounded-xl">
                    <p className="font-bold text-blue-400">MasterCard Group</p>
                    <p className="text-[10px] text-slate-400">마스터 해외 결제 및 원장 대조</p>
                  </div>
                  <div className="p-3 bg-slate-800/60 rounded-xl">
                    <p className="font-bold text-blue-400">UnionPay Int.</p>
                    <p className="text-[10px] text-slate-400">은련 산하 공식 제휴 카드 지원</p>
                  </div>
                  <div className="p-3 bg-slate-800/60 rounded-xl">
                    <p className="font-bold text-blue-400">JCB Group & Diners</p>
                    <p className="text-[10px] text-slate-400">일본 및 북미계열 해외 특화전용</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Contact block */}
            <div className="p-6 bg-indigo-50 border border-indigo-200 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-left space-y-1">
                <h4 className="font-bold text-slate-900 text-sm">자국통화결제 DCC 원스톱 대행 연동센터</h4>
                <p className="text-xs text-slate-500 font-mono">가입 연락망: 02-777-1003 | payro@payro.co.kr</p>
              </div>
              <button onClick={() => navigateTo('contact')} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-xs cursor-pointer">
                DCC 가맹 문의 남기기
              </button>
            </div>
          </div>
        );

      // ==========================================
      // Sub-page: 외국인 결제 단말기 (Terminal)
      // ==========================================
      case 'service-terminal':
        return (
          <div className="space-y-16 py-8 text-left">
            <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-8 sm:p-12 rounded-3xl space-y-4">
              <span className="text-xs bg-blue-500/30 text-blue-105 font-bold px-3 py-1 rounded-sm uppercase font-mono tracking-widest select-none">INTEGRATED WIRELESS TERMINAL</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold select-none">외국인 카드 통합 결제 단말기</h2>
              <p className="text-slate-200 text-base max-w-2xl font-light">
                가맹점 카운터의 복잡한 리더기들을 모두 버릴 시간입니다. 알리페이, 위챗페이, DCC, 해외 신용카드, 텍스리펀드 자동 페어링까지 단 1대에서 무선 고속 작동되는 완결형 고스펙 하드웨어입니다.
              </p>
              <div className="pt-4 flex flex-wrap gap-3">
                <button onClick={() => navigateTo('contact')} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs cursor-pointer">
                  무료 방문 데모 시연 및 설치 신청
                </button>
              </div>
            </div>

            {/* Main features checklist */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left text-sm font-sans">
              <div className="p-6 bg-slate-50 border border-slate-105 rounded-2xl space-y-3">
                <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold">A</span>
                <h4 className="font-bold text-slate-900">Wi-Fi & LTE 듀얼 무선망 세팅</h4>
                <p className="text-slate-500 text-xs font-light leading-relaxed">
                  유선 전화 포트나 LAN 선 배치 곤란한 장소, 팝업 지점, 프런트 가판대 등 어디서나 실시간 수납 승인 대면 완료.
                </p>
              </div>
              <div className="p-6 bg-slate-50 border border-slate-105 rounded-2xl space-y-3">
                <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold">B</span>
                <h4 className="font-bold text-slate-900">오토 포커스 광학 스캐너 카메라</h4>
                <p className="text-slate-500 text-xs font-light leading-relaxed">
                  어둡거나 반사되는 액정 스마트폰 위챗/알리 바코드 QR 인식 실패를 극복하기 위한 광역 CCD 카메라 렌즈 탑재.
                </p>
              </div>
              <div className="p-6 bg-slate-50 border border-slate-105 rounded-2xl space-y-3">
                <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold">C</span>
                <h4 className="font-bold text-slate-900">고속 써멀 영수증 프린터 매립</h4>
                <p className="text-slate-500 text-xs font-light leading-relaxed">
                  외국인 손님들이 선호하는 실제 서명날인 포함 종이 가상 전표를 그 자리에서 신속 발매 출력하는 전집 내장형 구조.
                </p>
              </div>
            </div>

            {/* Interactive display terminal specs */}
            <div className="bg-slate-950 p-8 text-white rounded-2xl text-left border border-slate-800 space-y-6">
              <h3 className="text-sm font-bold text-blue-400 font-mono tracking-wider select-none">[ PAYRO-MAX TERMINAL SPECIFICATION ]</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs text-slate-300">
                <div className="space-y-1">
                  <p className="text-slate-500 font-bold">OS Platform</p>
                  <p className="text-sm font-bold text-white">Safe-Android OS</p>
                  <p className="text-slate-400 font-light text-[10px]">엔터프라이즈 모바일 전산 암호 가공 탑재</p>
                </div>
                <div className="space-y-1">
                  <p className="text-slate-500 font-bold">Display</p>
                  <p className="text-sm font-bold text-white">5.5" HD IPS Touch</p>
                  <p className="text-slate-400 font-light text-[10px]">고해상도 터치 액정으로 직관 조작 용이</p>
                </div>
                <div className="space-y-1">
                  <p className="text-slate-500 font-bold">Battery Pack</p>
                  <p className="text-sm font-bold text-white">5200mAh 대용량 배터리</p>
                  <p className="text-slate-400 font-light text-[10px]">충전 도크 분리 후 최대 48시간 대기 가동</p>
                </div>
                <div className="space-y-1">
                  <p className="text-slate-500 font-bold">Hardware Reader</p>
                  <p className="text-sm font-bold text-white">IC, Magnetic, NFC Multi-Pin</p>
                  <p className="text-slate-400 font-light text-[10px]">Apple Pay, Google Pay 및 실물 IC 호환</p>
                </div>
              </div>
            </div>

            {/* Terminal FAQ Accordion */}
            <div className="space-y-4">
              <h4 className="font-display font-black text-slate-900 text-lg">단말기 보유 세부 질문</h4>
              <div className="space-y-3">
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <p className="font-bold text-slate-900 text-xs">Q. 단말기 구매 혹은 렌탈 비용은 어떤가요?</p>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">페이로MAX는 가맹 기업들의 도입 부담을 완전히 낮추기 위해 업종 규모와 거래 형태에 어울리는 파격 저가 렌탈 및 파격 무상 임대 특별 제도를 상시 연계 운영하고 있습니다. 개별 대표 번호 02-777-1003을 통하시면 상세 맞춤 견적이 확인됩니다.</p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <p className="font-bold text-slate-900 text-xs">Q. 결제망 전산 장애가 나면 어떻게 복구하나요?</p>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">통합 시스템 내에 백업 LTE 보조 무선 데이터를 즉시 가용 포진해 두어 기존 펌프 와이파이 단절이 일어나도 지체 없이 승인망 스위칭 복구가 무진행 자동 작동 조치됩니다. 단말기 파손의 경우 본사 무상 대체기를 신속히 배달 보장합니다.</p>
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
      
      {/* Conditionally render deep sub-pages directly under 'services' routing hash */}
      {currentPageId !== 'services' ? (
        <section className="py-8 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Breadcrumb back */}
            <div className="mb-6 text-left">
              <button
                onClick={() => navigateTo('services')}
                className="inline-flex items-center space-x-1.5 text-xs text-blue-600 hover:text-blue-800 font-semibold cursor-pointer"
              >
                <span>&larr; 결제 서비스 전체 카테고리로 돌아가기</span>
              </button>
            </div>

            {renderSubPage()}

          </div>
        </section>
      ) : (
        <>
          {/* Main Services Hub list */}
          <section className="bg-slate-900 text-white py-16 lg:py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.1),transparent_50%)]" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
              <div className="max-w-3xl space-y-4">
                <span className="text-blue-400 font-bold text-xs uppercase tracking-widest font-mono select-none">OUR SERVICE SUITE</span>
                <h1 className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight leading-tight select-none">
                  외국인 결제 통합 솔루션, 페이로MAX
                </h1>
                <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-light font-sans">
                  가장 저렴한 카드 수수료 체계 실현부터 무선 통합 결제기 보급까지! 알리페이, 위챗페이, DCC 자국통화결제, 간편결제 및 원격 수기 수납 시스템을 완벽히 매장 1대에 압축 세팅합니다.
                </p>
              </div>
            </div>
          </section>

          {/* Interactive slider checklist of all services */}
          <section className="py-16 bg-white border-b border-slate-100 text-left">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="max-w-3xl mb-12">
                <span className="text-blue-600 font-bold text-xs uppercase tracking-wider font-mono">SERVICE MATRIX</span>
                <h3 className="text-2xl font-display font-extrabold text-slate-950 mt-1 select-none">
                  매장을 글로벌 금융 허브로 만드는 4대 승인 솔루션
                </h3>
                <p className="text-slate-500 text-xs mt-1.5 font-light">
                  원하시는 세부 전용 채널 단추를 선택하여 특화 정보, 단계별 수납 가이드 및 도입 프로세스를 확인해 보세요.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Alipay card */}
                <div className="p-6 bg-slate-50 border border-slate-105 rounded-2xl hover:border-blue-400 hover:shadow-lg transition-all flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center font-bold text-lg select-none">支</div>
                    <h4 className="font-bold text-slate-900 text-base">알리페이 (Alipay)</h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-light">중국 최대 점유율 모바일 페이. 가맹 심사 프로세스를 대폭 간소화하여 단 하루 만에 신속 개통 지원.</p>
                  </div>
                  <button onClick={() => navigateTo('service-alipay')} className="mt-6 w-full py-2 bg-white hover:bg-slate-100 text-blue-600 font-semibold rounded-lg text-xs border border-blue-100 cursor-pointer">
                    알리페이 특화내용 자세히보기 &rarr;
                  </button>
                </div>

                {/* WeChat-pay card */}
                <div className="p-6 bg-slate-50 border border-slate-105 rounded-2xl hover:border-emerald-400 hover:shadow-lg transition-all flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center font-bold text-lg select-none">微信</div>
                    <h4 className="font-bold text-slate-900 text-base">위챗페이 (WeChat)</h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-light">메신저 위챗 밀착 생태계 결제. 요식업 매장, 뷰티숍, 리테일의 빠른 대면 회전 주동 결제 지원.</p>
                  </div>
                  <button onClick={() => navigateTo('service-wechat')} className="mt-6 w-full py-2 bg-white hover:bg-slate-100 text-emerald-600 font-semibold rounded-lg text-xs border border-emerald-100 cursor-pointer">
                    위챗페이 특화내용 자세히보기 &rarr;
                  </button>
                </div>

                {/* DCC card */}
                <div className="p-6 bg-slate-50 border border-slate-105 rounded-2xl hover:border-indigo-400 hover:shadow-lg transition-all flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold text-lg select-none">$</div>
                    <h4 className="font-bold text-slate-900 text-base">자국통화결제 (DCC)</h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-light">해외 크레딧 카드를 꽂는 순간 그 자리에서 자국 화폐 금액을 확정 인지받게 돕는 투명 거래.</p>
                  </div>
                  <button onClick={() => navigateTo('service-dcc')} className="mt-6 w-full py-2 bg-white hover:bg-slate-100 text-indigo-600 font-semibold rounded-lg text-xs border border-indigo-100 cursor-pointer">
                    DCC 특화내용 자세히보기 &rarr;
                  </button>
                </div>

                {/* terminal card */}
                <div className="p-6 bg-slate-50 border border-slate-105 rounded-2xl hover:border-slate-400 hover:shadow-lg transition-all flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="w-10 h-10 bg-slate-200 text-slate-700 rounded-xl flex items-center justify-center font-bold text-base"><HardDrive className="w-5 h-5" /></div>
                    <h4 className="font-bold text-slate-900 text-base">통합 결제 단말기</h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-light">Wi-Fi/LTE 무선 이중화 데이터 전송, 오토 스캔 카메라, 써멀 영수증 프린터 한 기기 내장.</p>
                  </div>
                  <button onClick={() => navigateTo('service-terminal')} className="mt-6 w-full py-2 bg-white hover:bg-slate-100 text-slate-700 font-semibold rounded-lg text-xs border border-slate-205 cursor-pointer">
                    단말기 하드웨어 명세보기 &rarr;
                  </button>
                </div>

              </div>

            </div>
          </section>

          {/* INTERACTIVE DCC & COMMISSION CALCULATOR FOR MERCHANTS */}
          <section className="py-16 bg-slate-50 text-left border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Left controls */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold select-none">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    <span>실시간 수수료 시뮬레이터</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 tracking-tight leading-snug">
                    페이로MAX 도입 시 사장님의 월간 영업 마진 보전 계산기
                  </h3>
                  <p className="text-slate-600 text-xs font-light leading-relaxed">
                    타사 대행 해외 카드 결제 수수료(평균 약 4.0%) 대비 페이로MAX의 우대 수수료 모델(약 2.8%)이 가용한 절감 효과와, DCC 거래 발생 시 가맹 마진 캐시백 성과를 실시간 조합하여 예측해 줍니다.
                  </p>

                  <div className="space-y-4 pt-4 border-t border-slate-200">
                    {/* Control 1: Card Volume */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700 font-display">
                        <span>● 월간 카드 총 매출액</span>
                        <span className="text-blue-600 font-mono">{(targetVolume / 10000).toLocaleString()}만원</span>
                      </div>
                      <input
                        type="range"
                        min="5000000"
                        max="200000000"
                        step="500000"
                        value={targetVolume}
                        onChange={onVolumeChange}
                        className="w-full accent-blue-600 cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-slate-400">
                        <span>500만</span>
                        <span>5,000만</span>
                        <span>1억</span>
                        <span>2억</span>
                      </div>
                    </div>

                    {/* Control 2: Overseas customer ratio */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700 font-display">
                        <span>● 외국인 결제 비중</span>
                        <span className="text-blue-600 font-mono">{overseasRatio}%</span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="95"
                        step="5"
                        value={overseasRatio}
                        onChange={onRatioChange}
                        className="w-full accent-blue-600 cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-slate-400">
                        <span>5% (관광지 외 상권)</span>
                        <span>50% (강남 메디컬/호텔)</span>
                        <span>95% (명동 뷰티로드)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right metrics results */}
                <div className="lg:col-span-6 bg-slate-900 border border-slate-850 p-8 rounded-2xl text-white space-y-6">
                  <div className="flex justify-between items-center text-xs text-slate-400 uppercase tracking-widest font-mono">
                    <span>ESTIMATED ROI REPORT</span>
                    <span className="text-emerald-400">CALCULATED</span>
                  </div>

                  <div className="space-y-4">
                    {/* Raw volume calc */}
                    <div className="flex justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
                      <span>월 해외 카드 기여액:</span>
                      <span className="font-mono text-white">KRW {Math.round(targetVolume * (overseasRatio / 100)).toLocaleString()}원</span>
                    </div>

                    {/* Component A: saving */}
                    <div className="flex justify-between items-center">
                      <div className="text-left">
                        <p className="text-xs text-slate-300 font-semibold">A. 우대 수수료 약 1.2% 절감 효과</p>
                        <p className="text-[10px] text-slate-500 font-light">기존 최고 4.0% 수수료 &rarr; 페이로MAX 2.8% 인하</p>
                      </div>
                      <span className="font-mono text-emerald-400 font-bold text-sm">+ {calcResult.saving.toLocaleString()}원</span>
                    </div>

                    {/* Component B: cashback */}
                    <div className="flex justify-between items-center">
                      <div className="text-left">
                        <p className="text-xs text-slate-300 font-semibold">B. DCC 자국통화 대사 가맹 백적립 환원</p>
                        <p className="text-[10px] text-slate-500 font-light">고객 DCC 매점 시 환마진의 일부(약 1.5%)를 가머니로 환원</p>
                      </div>
                      <span className="font-mono text-emerald-400 font-bold text-sm">+ {calcResult.cashback.toLocaleString()}원</span>
                    </div>

                    {/* Component C: Net Profit Total */}
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex justify-between items-center">
                      <span className="text-xs font-bold text-blue-300">사장님 총 월간 추가 확보 마진 (A+B):</span>
                      <span className="text-xl font-display font-extrabold text-white font-mono">
                        + {calcResult.totalProfit.toLocaleString()}원 / 월
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1 pl-4 border-l-2 border-indigo-600 text-[10px] text-slate-500 font-light leading-relaxed">
                    <p>* 본 시뮬레이션 산출 비용은 가맹 사업 연 단위 누적 거래 전산 대조 통계의 전국 평균 가중치를 대입한 추산 평가치입니다.</p>
                    <p>* 구체적인 업종 적용 카드 정산 우대율은 유선 상담 시 대리 확인 등록이 제공됩니다.</p>
                  </div>
                </div>

              </div>

            </div>
          </section>

          {/* How we onboard - steps timeline */}
          <section className="py-16 bg-white border-b border-slate-100 text-left">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              
              <div className="text-center space-y-2 mb-12">
                <span className="text-blue-600 font-bold text-xs uppercase tracking-wider font-mono">ONBOARDING PATH</span>
                <h3 className="text-2xl font-display font-extrabold text-slate-950 select-none">
                  서비스 승인 신청 및 설치 절차
                </h3>
                <p className="text-slate-500 text-xs font-light">
                  페이로MAX는 영업점의 비대면 안전 접수를 우선 보완합니다.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 hover:bg-slate-50 rounded-xl transition-colors">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">1</div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-950 text-sm">사업자 및 영업지 상세 전산 대조</h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-light">온라인 제휴 제안 혹은 대표 전선을 활용하여 영업 권역, 취급 평균 품목, 중국 모바일 페이 소화율 등을 1:1 상담 통제합니다.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 hover:bg-slate-50 rounded-xl transition-colors">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">2</div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-950 text-sm">구비 계약 완료 및 전산 등록</h4>
                    <p className="text-slate-505 text-xs leading-relaxed font-light">가맹 구비서류 대행 접수를 완료하고 은련, 텐센트, 알리 공식 핀 매핑 전산을 연동 등록 개통 처리합니다.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 hover:bg-slate-50 rounded-xl transition-colors">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">3</div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-950 text-sm">기기 수령 및 무상 배포 포팅 가동</h4>
                    <p className="text-slate-505 text-xs leading-relaxed font-light">단말기 내에 외환 암호 승인 로직이 정합 확인되면 가맹점으로 안전 단말기를 무료 배송 후 실영업 시연 교육을 보조합니다.</p>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* Support and footer metadata */}
          <section className="py-16 bg-slate-50 border-t border-slate-100 text-left">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <div className="bg-slate-900 text-white rounded-2xl p-8 flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="space-y-2">
                  <h4 className="font-bold text-base select-none">외국인 대상 결제 수수료 및 DCC 매칭에 관한 전문가 진단이 필요하신가요?</h4>
                  <p className="text-xs text-slate-400 font-light">전화 대표번호 02-777-1003을 통하시면 대기 시간 없는 전문 구상 조율 마케터를 즉각 매칭해 드립니다.</p>
                </div>
                <button onClick={() => navigateTo('contact')} className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs cursor-pointer whitespace-nowrap leading-none">
                  맞춤형 견적상담 신청
                </button>
              </div>
            </div>
          </section>
        </>
      )}

    </div>
  );
}
