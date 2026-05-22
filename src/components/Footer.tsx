import React from 'react';
import { PageId } from '../types';
import { Phone, Mail, MapPin, Shield, Clock, Landmark } from 'lucide-react';

interface FooterProps {
  navigateTo: (pageId: PageId) => void;
}

export default function Footer({ navigateTo }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg font-display">
                P
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                페이로<span className="text-blue-500">MAX</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed font-sans select-none">
              외국인 결제 통합 솔루션, 페이로MAX.<br />
              알리페이, 위챗페이, DCC, 텍스리펀드 및 간편결제를 단 한 대의 단말기로 일원화하여 스마트한 외국인 결제 환경을 구축합니다.
            </p>
            <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono select-none">
              <Shield className="w-4 h-4 text-slate-500" />
              <span>보안 표준 규격 준수 (PCI-DSS ACCREDITED)</span>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider select-none border-b border-slate-900 pb-2">
              바로가기
            </h4>
            <div className="grid grid-cols-1 gap-2.5 text-sm">
              <button onClick={() => navigateTo('home')} className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer focus:outline-hidden">
                홈으로 이동
              </button>
              <button onClick={() => navigateTo('about')} className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer focus:outline-hidden">
                회사 소개
              </button>
              <button onClick={() => navigateTo('services')} className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer focus:outline-hidden">
                결제 솔루션 목록
              </button>
              <button onClick={() => navigateTo('guide')} className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer focus:outline-hidden">
                가입 및 도입 안내
              </button>
              <button onClick={() => navigateTo('faq')} className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer focus:outline-hidden">
                자주 묻는 질문 (FAQ)
              </button>
              <button onClick={() => navigateTo('contact')} className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer focus:outline-hidden">
                1:1 맞춤형 상담신청
              </button>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider select-none border-b border-slate-900 pb-2">
              고객 피드백 & 설치 문의
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2.5">
                <Phone className="w-4 h-4 text-blue-500 mt-1 shrink-0" />
                <div>
                  <p className="text-white font-semibold font-mono tracking-wider">02-777-1003</p>
                  <p className="text-xs text-slate-500 font-sans mt-0.5 select-none">전국 설치/상담 직통 회선</p>
                </div>
              </div>
              <div className="flex items-start space-x-2.5">
                <Mail className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                <p className="font-mono text-slate-400 hover:text-white break-all">payro@payro.co.kr</p>
              </div>
              <div className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                <p className="text-slate-400">전화상담 후 업종/지역별 맞춤 현장방문 안내</p>
              </div>
            </div>
          </div>

          {/* Legal / Business */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider select-none border-b border-slate-900 pb-2">
              법인 사업 정보
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400 font-sans">
              <div className="flex items-start space-x-2 text-slate-400 leading-relaxed">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span>서울시 중구 퇴계로 141-7 뉴서울빌딩 1705호</span>
              </div>
              <div className="space-y-1 pl-6 text-slate-500">
                <p className="line-clamp-2">(주)페이로 | 대표이사 임직원 일동</p>
                <p className="font-mono">사업자등록번호: 643-88-00687</p>
                <p>2018년부터 외국인 결제 전문 솔루션 제공</p>
              </div>
            </div>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-900 text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="select-none text-slate-600 font-mono">
            &copy; {currentYear} (주)페이로 All Rights Reserved. 페이로MAX 및 Cross-Border M.A.P는 등록상표입니다.
          </p>
          <div className="flex space-x-4 select-none">
            <a href="https://payro.co.kr/terms-of-use" target="_blank" rel="noreferrer" className="hover:text-slate-400 transition-colors">
              이용약관
            </a>
            <span>|</span>
            <span className="text-slate-600">개인정보처리방침</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
