export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  lilac: string;
  lilacStrong: string;
  lilacText: string;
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
  slogan: string;
  heroEyebrowDefault: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'golina',
  persianName: 'گلینا',
  latinName: 'Golina Wear',
  domainTitle: 'پوشاک زنانه و دخترانه',
  slogan: 'راحتی، زیبایی و استایل روزمره',
  heroEyebrowDefault: 'کالکشن جدید پوشاک زنانه و دخترانه',
  description:
    'فروشگاه اینترنتی گلینا (Golina Wear) عرضه‌کننده انواع پوشاک زنانه و دخترانه شامل لباس بافت، کراپ، ست راحتی و دورس، با تمرکز بر لطافت پارچه، تن‌خور زیبا و استایل‌های روزمره، اسپرت و فصلی.',
  previewNotice: 'پیشنمایش طراحی؛ محصولات، قیمتها و موجودی نمایشی و نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/847802453_18124717075780421_4676968398600331473_n_75789bfa.jpg`,
  palette: {
    primary: '#c2318e',
    primaryHover: '#a62478',
    primarySoft: 'rgba(194, 49, 142, 0.12)',
    secondary: '#7c4db8',
    lilac: '#e3d9f6',
    lilacStrong: '#d4c4f0',
    lilacText: '#3b1030',
    background: '#faf7fe',
    surface: '#ffffff',
    surfaceAlt: '#efe8fa',
    text: '#2d1229',
    muted: '#6b5373',
    border: '#dfd3f2',
    dark: '#a82579',
    darkElevated: '#c2318e',
  },
  searchKeywords: [
    'بافت',
    'کراپ',
    'ست راحتی',
    'دورس',
    'هودی',
    'شلوار جاگر',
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
  root.style.setProperty('--brand-lilac', palette.lilac);
  root.style.setProperty('--brand-lilac-strong', palette.lilacStrong);
  root.style.setProperty('--brand-lilac-text', palette.lilacText);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
