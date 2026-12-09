export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  city: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const BASE = import.meta.env.BASE_URL || '/';

export const BRAND: BrandConfig = {
  id: 'sarinaplasco',
  persianName: 'سارینا پلاسکو',
  latinName: 'SARINAPLASCO',
  domainTitle: 'فروش تکی و عمده لوازم آشپزخانه و پلاسکو',
  city: 'اصفهان',
  slogan: 'تنوع، کیفیت و نظم در آشپزخانه؛ خرید تکی و عمده از اصفهان',
  description:
    'سارینا پلاسکو در اصفهان عرضه‌کننده تکی و عمده انواع لوازم آشپزخانه، محصولات پلاسکو، ظروف پذیرایی، نظم‌دهنده‌ها و ملزومات کاربردی منزل برای خانواده‌ها، خریداران جهیزیه، فروشگاه‌ها و آنلاین‌شاپ‌ها است.',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، موجودی و شرایط خرید تکی و عمده نمایشی و نمونه هستند.',
  logoUrl: `${BASE}assets/aistudio/572772315_18298832848248907_6654990789213939484_n_420fa0b1.jpg`,
  palette: {
    primary: '#9e1f24',
    primaryHover: '#7d171b',
    primarySoft: 'rgba(158, 31, 36, 0.1)',
    secondary: '#1e3a5f',
    background: '#f8f9fb',
    surface: '#ffffff',
    surfaceAlt: '#eff2f7',
    text: '#0a132c',
    muted: '#5a657d',
    border: '#e2e6ef',
    dark: '#060e27',
    darkElevated: '#0f1a3d',
  },
  searchKeywords: [
    'نظم‌دهنده یخچال',
    'ظروف پذیرایی',
    'بانکه و جاادویه',
    'سبد پلاسکو',
    'ابزار آشپزی',
    'جهیزیه آشپزخانه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
