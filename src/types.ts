export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'service-alipay'
  | 'service-wechat'
  | 'service-dcc'
  | 'service-terminal'
  | 'industries'
  | 'industry-hotel'
  | 'industry-clinic'
  | 'industry-beauty'
  | 'industry-fnb'
  | 'industry-dutyfree'
  | 'industry-resort'
  | 'industry-golf'
  | 'industry-yacht'
  | 'guide'
  | 'faq'
  | 'contact';

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  businessType: string;
  region: string;
  content: string;
  createdAt: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'all' | 'terminal' | 'payment' | 'guide' | 'fee';
}

export interface ExchangeRate {
  code: string;
  name: string;
  symbol: string;
  rate: number; // 1 KRW = X foreign currency
}
