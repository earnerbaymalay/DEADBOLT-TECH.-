export type PageId = 'home' | 'phones' | 'hardening' | 'repair' | 'trust';

export type DeviceGrade = 'Open-Box' | 'A-Grade' | 'B-Grade';

export interface CartItem {
  id: string;
  category: 'phone' | 'laptop' | 'network' | 'repair';
  title: string;
  subtitle: string;
  priceAud: number;
  quantity: number;
}

export interface PageProps {
  onNavigate: (page: PageId) => void;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

export interface GradeInfo {
  grade: DeviceGrade;
  badgeVariant: 'success' | 'info' | 'warning';
  warrantyMonths: number;
  batteryMinimum: string;
  cosmeticSummary: string;
  discountMultiplier: number;
}

export interface PhoneModel {
  id: string;
  name: string;
  generation: 'Pixel 9' | 'Pixel 8' | 'Pixel 7';
  storage: string;
  chipset: string;
  titanM2: boolean;
  openBoxAud: number;
  aGradeAud: number;
  bGradeAud: number;
  supportWindow: string;
  highlights: string[];
}

export interface PhoneAddon {
  id: string;
  label: string;
  description: string;
  priceAud: number;
}

export interface LaptopOption {
  id: string;
  title: string;
  mode: 'BYO Mail-In' | 'Turnkey Refurb';
  specs: string;
  priceAud: number;
  turnaroundDays: string;
  checks: string[];
}

export interface NetworkOption {
  id: string;
  title: string;
  tier: 'Travel' | 'Home' | 'SOHO';
  hardware: string;
  priceAud: number;
  features: string[];
}

export interface RepairService {
  id: string;
  deviceCategory: 'Google Pixel' | 'iPhone' | 'ThinkPad / Laptop';
  fault: string;
  estimateAud: number;
  turnaround: string;
  zeroAccessSupported: boolean;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}
