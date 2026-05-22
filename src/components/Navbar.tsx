import React, { useState } from 'react';
import { PageId } from '../types';
import { Menu, X, ChevronDown, CreditCard, Landmark, Coins, HardDrive, Hotel, Stethoscope, Scissors, UtensilsCrossed } from 'lucide-react';

interface NavbarProps {
  currentPageId: PageId;
  navigateTo: (pageId: PageId) => void;
}

export default function Navbar({ currentPageId, navigateTo }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);

  const isServicesActive = [
    'services',
    'service-alipay',
    'service-wechat',
    'service-dcc',
    'service-terminal',
  ].includes(currentPageId);

  const isIndustriesActive = [
    'industries',
    'industry-hotel',
    'industry-clinic',
    'industry-beauty',
    'industry-fnb',
  ].includes(currentPageId);

  const handleLinkClick = (pageId: PageId) => {
    navigateTo(pageId);
    setIsOpen(false);
    setServicesOpen(false);
    setIndustriesOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-xs backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo & Brand ID */}
          <div className="flex items-center">
            <button
              onClick={() => handleLinkClick('home')}
              className="flex items-center space-x-2 text-left cursor-pointer focus:outline-hidden"
              id="nav-logo"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg font-display">
                P
              </div>
              <div>
                <span className="font-display font-bold text-xl tracking-tight text-slate-900">
                  페이로<span className="text-blue-600">MAX</span>
                </span>
                <span className="hidden sm:inline-block ml-2 px-1.5 py-0.5 text-[10px] font-medium bg-slate-100 rounded-sm text-slate-500 font-mono">
                  외국인결제1위
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <button
              onClick={() => handleLinkClick('home')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                currentPageId === 'home'
                  ? 'text-blue-600 bg-blue-50/50 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
              id="nav-link-home"
            >
              홈
            </button>

            <button
              onClick={() => handleLinkClick('about')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                currentPageId === 'about'
                  ? 'text-blue-600 bg-blue-50/50 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
              id="nav-link-about"
            >
              회사소개
            </button>

            {/* Services Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => {
                  setServicesOpen(true);
                  setIndustriesOpen(false);
                }}
                onClick={() => handleLinkClick('services')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1 cursor-pointer ${
                  isServicesActive
                    ? 'text-blue-600 bg-blue-50/50 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
                id="nav-link-services"
              >
                <span>결제서비스</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {servicesOpen && (
                <div
                  className="absolute left-0 mt-1 w-64 bg-white rounded-lg shadow-xl border border-slate-100 py-2 animate-fade-in-down"
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    onClick={() => handleLinkClick('services')}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-slate-400 hover:bg-slate-50 uppercase tracking-wider"
                  >
                    서비스 전체보기
                  </button>
                  <button
                    onClick={() => handleLinkClick('service-terminal')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center space-x-3"
                  >
                    <HardDrive className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="font-semibold select-none">외국인 통합 결제단말기</p>
                      <p className="text-[11px] text-slate-400 font-normal">단말기 1대로 멀티 결제 지원</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleLinkClick('service-alipay')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center space-x-3"
                  >
                    <Coins className="w-4 h-4 text-amber-500" />
                    <div>
                      <p className="font-semibold select-none">알리페이 (Alipay)</p>
                      <p className="text-[11px] text-slate-400 font-normal">중국 최대 모바일 간편결제</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleLinkClick('service-wechat')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center space-x-3"
                  >
                    <CreditCard className="w-4 h-4 text-emerald-500" />
                    <div>
                      <p className="font-semibold select-none">위챗페이 (WeChat Pay)</p>
                      <p className="text-[11px] text-slate-400 font-normal">위챗 생태계 결제 서비스</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleLinkClick('service-dcc')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center space-x-3"
                  >
                    <Landmark className="w-4 h-4 text-blue-500" />
                    <div>
                      <p className="font-semibold select-none">DCC (자국통화결제)</p>
                      <p className="text-[11px] text-slate-400 font-normal">자국통화 즉시확인 결제</p>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Industries Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => {
                  setIndustriesOpen(true);
                  setServicesOpen(false);
                }}
                onClick={() => handleLinkClick('industries')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1 cursor-pointer ${
                  isIndustriesActive
                    ? 'text-blue-600 bg-blue-50/50 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
                id="nav-link-industries"
              >
                <span>업종별 사례</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {industriesOpen && (
                <div
                  className="absolute left-0 mt-1 w-64 bg-white rounded-lg shadow-xl border border-slate-100 py-2"
                  onMouseLeave={() => setIndustriesOpen(false)}
                >
                  <button
                    onClick={() => handleLinkClick('industries')}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-slate-400 hover:bg-slate-50 uppercase tracking-wider"
                  >
                    전체 업종보기
                  </button>
                  <button
                    onClick={() => handleLinkClick('industry-hotel')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center space-x-3"
                  >
                    <Hotel className="w-4 h-4 text-cyan-600" />
                    <div>
                      <p className="font-semibold select-none">호텔/숙박</p>
                      <p className="text-[11px] text-slate-400 font-normal">카드&DCC 프런트 결제편의</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleLinkClick('industry-clinic')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center space-x-3"
                  >
                    <Stethoscope className="w-4 h-4 text-rose-500" />
                    <div>
                      <p className="font-semibold select-none">병원/클리닉</p>
                      <p className="text-[11px] text-slate-400 font-normal">의료관광 고액 해외결제 대응</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleLinkClick('industry-beauty')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center space-x-3"
                  >
                    <Scissors className="w-4 h-4 text-purple-500" />
                    <div>
                      <p className="font-semibold select-none">뷰티/리테일</p>
                      <p className="text-[11px] text-slate-400 font-normal">중국 관광객 알리/위챗 최적화</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleLinkClick('industry-fnb')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center space-x-3"
                  >
                    <UtensilsCrossed className="w-4 h-4 text-amber-600" />
                    <div>
                      <p className="font-semibold select-none">F&B/카페</p>
                      <p className="text-[11px] text-slate-400 font-normal">빠른 회전율을 위한 신속 결제</p>
                    </div>
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => handleLinkClick('guide')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                currentPageId === 'guide'
                  ? 'text-blue-600 bg-blue-50/50 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
              id="nav-link-guide"
            >
              도입안내
            </button>

            <button
              onClick={() => handleLinkClick('faq')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                currentPageId === 'faq'
                  ? 'text-blue-600 bg-blue-50/50 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
              id="nav-link-faq"
            >
              자주묻는질문
            </button>

            <button
              onClick={() => handleLinkClick('contact')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer text-white bg-blue-600 hover:bg-blue-700 shadow-xs hover:shadow-md ml-4`}
              id="nav-link-contact"
            >
              실시간 문의하기
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden cursor-pointer"
              id="nav-mobile-hamburger"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white" id="nav-mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button
              onClick={() => handleLinkClick('home')}
              className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
            >
              홈
            </button>
            <button
              onClick={() => handleLinkClick('about')}
              className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
            >
              회사소개
            </button>

            {/* Mobile Services Sections */}
            <div className="border-t border-slate-50 py-1">
              <p className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider select-none">
                결제서비스
              </p>
              <button
                onClick={() => handleLinkClick('services')}
                className="w-full text-left block pl-6 pr-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                전체 서비스 안내
              </button>
              <button
                onClick={() => handleLinkClick('service-terminal')}
                className="w-full text-left block pl-6 pr-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                외국인 통합 결제단말기
              </button>
              <button
                onClick={() => handleLinkClick('service-alipay')}
                className="w-full text-left block pl-6 pr-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                알리페이 (Alipay) 결제
              </button>
              <button
                onClick={() => handleLinkClick('service-wechat')}
                className="w-full text-left block pl-6 pr-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                위챗페이 (WeChat) 결제
              </button>
              <button
                onClick={() => handleLinkClick('service-dcc')}
                className="w-full text-left block pl-6 pr-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                자국통화결제 (DCC)
              </button>
            </div>

            {/* Mobile Industries Sections */}
            <div className="border-t border-slate-50 py-1">
              <p className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider select-none">
                업종별 활용사례
              </p>
              <button
                onClick={() => handleLinkClick('industries')}
                className="w-full text-left block pl-6 pr-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                전체 업종사례
              </button>
              <button
                onClick={() => handleLinkClick('industry-hotel')}
                className="w-full text-left block pl-6 pr-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                호텔 / 숙박 시설
              </button>
              <button
                onClick={() => handleLinkClick('industry-clinic')}
                className="w-full text-left block pl-6 pr-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                병원 / 메디컬 클리닉
              </button>
              <button
                onClick={() => handleLinkClick('industry-beauty')}
                className="w-full text-left block pl-6 pr-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                K-뷰티 / 리테일 샵
              </button>
              <button
                onClick={() => handleLinkClick('industry-fnb')}
                className="w-full text-left block pl-6 pr-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                F&B 맛집 / 카페 매장
              </button>
            </div>

            <div className="border-t border-slate-100 pt-2">
              <button
                onClick={() => handleLinkClick('guide')}
                className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
              >
                도입안내
              </button>
              <button
                onClick={() => handleLinkClick('faq')}
                className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
              >
                자주묻는질문
              </button>
              <button
                onClick={() => handleLinkClick('contact')}
                className="w-full text-center block px-3 py-2.5 rounded-md text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 mt-2 shadow-xs"
              >
                가맹 / 단말기 도입 상담신청
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
