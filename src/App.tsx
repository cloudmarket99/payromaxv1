import React, { useState, useEffect } from 'react';
import { PageId, Inquiry } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import Guide from './components/Guide';
import FAQ from './components/FAQ';
import Contact from './components/Contact';

export default function App() {
  const [currentPageId, setCurrentPageId] = useState<PageId>('home');
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // Initialize and load persisted inquiries
  useEffect(() => {
    const stored = localStorage.getItem('payromax_inquiries');
    if (stored) {
      try {
        setInquiries(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse local inquiries", e);
      }
    } else {
      // Seed initial high-quality realistic inquiries to make contact dashboard vivid
      const initialSeed: Inquiry[] = [
        {
          id: 'seed-1',
          name: '명동 K-화장품 벨뷰숍',
          phone: '010-3349-****',
          email: 'velview@kbeauty.co.kr',
          businessType: '뷰티/리테일',
          region: '명동 / 서울 중구',
          content: '알리페이와 위챗페이 결합 도입을 희망하며 피크 타임 대면 시간을 단축하기 위한 무선 리더기의 대여 견적 품평을 의뢰합니다.',
          createdAt: '2026. 5. 20. 오전 11:15:30'
        },
        {
          id: 'seed-2',
          name: '강남 에버성형외과 클리닉',
          phone: '010-8912-****',
          email: 'contact@everclinic.com',
          businessType: '병원/클리닉',
          region: '강남 / 서울 남부',
          content: '해외 환자의 의료 시술 가이드 고액 한도 분할 원활 대사 게이트 개통 절차 및 텍스리펀드 자동 페어링 여부 상담을 신청합니다.',
          createdAt: '2026. 5. 21. 오후 3:45:10'
        },
        {
          id: 'seed-3',
          name: '홍대 가성비 어반호텔',
          phone: '010-4492-****',
          email: 'booking@urbanhotel.co.kr',
          businessType: '호텔/숙박',
          region: '강남 / 서울 남부',
          content: 'VIP 오버시즈 카드 소유 손님들의 노쇼 보증금 원활 승인을 위해 자동 DCC 환산이 가능한 체크아웃 키오스크 연동을 검토합니다.',
          createdAt: '2026. 4. 15. 오전 10:20:00'
        },
        {
          id: 'seed-4',
          name: '명동 한우 명가 다이닝',
          phone: '010-7212-****',
          email: 'myeongdong@hanwoo.net',
          businessType: 'F&B/카페',
          region: '명동 / 서울 중구',
          content: '외국인 단체 바이어들을 위한 고액 접대 환차보존 실시간 DCC 및 모바일 QR 원터치 연계 리더기의 식탁용 이동식 모델 임대를 요청드립니다.',
          createdAt: '2026. 4. 02. 오후 7:15:45'
        },
        {
          id: 'seed-5',
          name: '명동 미라클 스킨케어 의원',
          phone: '010-5390-****',
          email: 'miracle@skinclinic.co.kr',
          businessType: '병원/클리닉',
          region: '명동 / 서울 중구',
          content: '외국인 환자 전용 면세 즉시환급 키오스크와 다국어 통합형 DCC 카드 수납 단말기의 간편 도입 심사를 부탁드립니다.',
          createdAt: '2026. 3. 24. 오후 4:10:12'
        },
        {
          id: 'seed-6',
          name: '신사동 에스테틱 메종',
          phone: '010-6218-****',
          email: 'contact@maisonbeauty.net',
          businessType: '뷰티/리테일',
          region: '강남 / 서울 남부',
          content: '동남아 및 중화권 VIP 쇼퍼들을 위한 맞춤 간편 모바일 간편결제(Alipay/WeChat) 조기 등록 및 요율 우대 혜택 적용을 신청합니다.',
          createdAt: '2026. 3. 11. 오전 11:30:25'
        },
        {
          id: 'seed-7',
          name: '제주 애월 오션뷰 풀빌라',
          phone: '010-8812-****',
          email: 'manager@jejuvilla.co.kr',
          businessType: '호텔/숙박',
          region: '제주 관광권',
          content: '해외 온라인 예약 포털 연동 에이전트 및 개별 VIP 워크인 고객들을 위한 실물 카드 DCC 단말기 배송 및 연동 조율 신청건입니다.',
          createdAt: '2026. 2. 28. 오후 1:55:00'
        },
        {
          id: 'seed-8',
          name: '캐릭터 팝업스토어 기획본부',
          phone: '010-9122-****',
          email: 'popup@eventagency.co.kr',
          businessType: '기타제안',
          region: '강남 / 서울 남부',
          content: '명동과 성수동 단기 대관 팝업 기간(2주) 동안 임시 운용할 해외 간편결제 원 패키지 QR 패널 및 이동식 LTE 결제기 3대 단기 임대 건입니다.',
          createdAt: '2026. 2. 10. 오후 2:05:30'
        },
        {
          id: 'seed-9',
          name: '동대문 한류 타운 푸드존',
          phone: '010-3112-****',
          email: 'foodtown@ddmmarket.com',
          businessType: 'F&B/카페',
          region: '명동 / 서울 중구',
          content: '야시장 외국인 관광객들의 소액 간편 결제를 비약적으로 빠르게 처리하고 카드 스캔 수납 오류를 개선하기 위한 리더기 설치 상담입니다.',
          createdAt: '2026. 1. 22. 오후 8:40:00'
        },
        {
          id: 'seed-10',
          name: '서면 오라클 안과/피부과',
          phone: '010-4411-****',
          email: 'seomyeon@oracleclinic.com',
          businessType: '병원/클리닉',
          region: '부산 / 경남권',
          content: '부산 의료 관광 투어를 통해 인입되는 중화권 환자 전용 전결제 등록 대사 및 해외 수납 요율 우대 혜택에 대해 견적을 구합니다.',
          createdAt: '2026. 1. 14. 오전 10:05:15'
        },
        {
          id: 'seed-11',
          name: '명동 한옥 전통게스트하우스',
          phone: '010-2210-****',
          email: 'guesthouse@hanokmyeongdong.co.kr',
          businessType: '호텔/숙박',
          region: '명동 / 서울 중구',
          content: '전체 결제 고객의 95% 이상이 외국인 배낭여행 자카드 고객입니다. 무상 단말기 임대 및 DCC 연동 심사서 제출 일체를 위탁합니다.',
          createdAt: '2026. 5. 22. 오후 5:30:00'
        }
      ];
      setInquiries(initialSeed);
      localStorage.setItem('payromax_inquiries', JSON.stringify(initialSeed));
    }
  }, []);

  // Update localStorage when inquiries change
  const saveInquiries = (newInqs: Inquiry[]) => {
    setInquiries(newInqs);
    localStorage.setItem('payromax_inquiries', JSON.stringify(newInqs));
  };

  // Scroll to top on routing
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPageId]);

  // Navigate function
  const navigateTo = (pageId: PageId) => {
    setCurrentPageId(pageId);
  };

  // Add client inquiry
  const handleAddInquiry = (form: Omit<Inquiry, 'id' | 'createdAt'>) => {
    const newInqt: Inquiry = {
      ...form,
      id: 'inq-' + Date.now(),
      createdAt: new Date().toLocaleString()
    };
    const updated = [newInqt, ...inquiries];
    saveInquiries(updated);
  };

  // Delete inquiry
  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter(i => i.id !== id);
    saveInquiries(updated);
  };

  // Quick hero banner inquiry
  const handleQuickInquiry = (form: { name: string; phone: string; businessType: string; content: string }) => {
    handleAddInquiry({
      name: form.name,
      phone: form.phone,
      email: 'quick-consult@payromax.net',
      businessType: form.businessType,
      region: '전국 설치 권역',
      content: form.content
    });
  };

  // Router dispatcher
  const renderPageContent = () => {
    switch (currentPageId) {
      case 'home':
        return <Home navigateTo={navigateTo} onQuickInquiry={handleQuickInquiry} />;
      
      case 'about':
        return <About navigateTo={navigateTo} />;
      
      // Services categories hub or any localized path under service-*
      case 'services':
      case 'service-alipay':
      case 'service-wechat':
      case 'service-dcc':
      case 'service-terminal':
        return <Services currentPageId={currentPageId} navigateTo={navigateTo} />;

      // Industries categories hub or any localized path under industry-*
      case 'industries':
      case 'industry-hotel':
      case 'industry-clinic':
      case 'industry-beauty':
      case 'industry-fnb':
      case 'industry-dutyfree':
      case 'industry-resort':
      case 'industry-golf':
      case 'industry-yacht':
        return <CaseStudies currentPageId={currentPageId} navigateTo={navigateTo} />;

      case 'guide':
        return <Guide navigateTo={navigateTo} />;

      case 'faq':
        return <FAQ navigateTo={navigateTo} />;

      case 'contact':
        return (
          <Contact
            currentPageId={currentPageId}
            navigateTo={navigateTo}
            inquiries={inquiries}
            onAddInquiry={handleAddInquiry}
            onDeleteInquiry={handleDeleteInquiry}
          />
        );

      default:
        return <Home navigateTo={navigateTo} onQuickInquiry={handleQuickInquiry} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 selection:bg-blue-600 selection:text-white">
      {/* Top Main Navigation Bar */}
      <Navbar currentPageId={currentPageId} navigateTo={navigateTo} />

      {/* Primary Transition Stage Content Area */}
      <main className="grow">
        {renderPageContent()}
      </main>

      {/* Footer Declared Details */}
      <Footer navigateTo={navigateTo} />
    </div>
  );
}
