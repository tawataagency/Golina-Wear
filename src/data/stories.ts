import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'knitwear'
  | 'sweatshirt'
  | 'crop'
  | 'lounge'
  | 'sport'
  | 'casual'
  | 'season'
  | 'featured';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-knit',
    title: 'بافت فصلی',
    icon: 'knitwear',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کاردیگان گیس‌بافت یاسی و کرم',
        caption: 'بافت لطیف با دکمه‌های مرواریدی، مناسب لایه‌پوشی روی کراپ و تیشرت در هوای خنک.',
        accentLabel: 'لباس بافت گلینا',
        targetProductId: 'golina-cardigan-lilac',
        gradientClass: 'from-[#8e2168] via-[#b83287] to-[#6c3da6]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز در صفحه محصول',
        caption: 'مشاهده جزئیات سایز، جنس نخ و راهنمای شستشو پیش از افزودن به سبد خرید.',
        accentLabel: 'تنوع سایز و رنگ',
        targetProductId: 'golina-cardigan-lilac',
        gradientClass: 'from-[#6c3da6] via-[#8b5ac7] to-[#b83287]',
      },
    ],
  },
  {
    id: 'story-dors',
    title: 'دورس و هودی',
    icon: 'sweatshirt',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'دورس اورسایز رز چرک سه‌نخ',
        caption: 'پارچه پنبه‌ای گرم با یقه کشباف ضخیم و قواره آزاد برای استایل کژوال روزمره.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'golina-dors-dustyrose',
        gradientClass: 'from-[#9e2270] via-[#c2318e] to-[#7d49b8]',
      },
    ],
  },
  {
    id: 'story-crop',
    title: 'کراپ ترند',
    icon: 'crop',
    slides: [
      {
        id: 'st-3-1',
        headline: 'کراپ آستین‌بلند کبریتی دو‌رنگ',
        caption: 'ترکیب سبز مریم‌گلی و سرآستین کرم با بافت کشسان و تن‌خور راحت.',
        accentLabel: 'کراپ و تاپ',
        targetProductId: 'golina-crop-ribbed',
        gradientClass: 'from-[#6f44ad] via-[#9864cf] to-[#c2318e]',
      },
    ],
  },
  {
    id: 'story-lounge',
    title: 'ست راحتی',
    icon: 'lounge',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ست دوتکه بلوز و شلوار اوت‌میل',
        caption: 'رنگ خنثی و آرامش‌بخش با کمرکش راحت و جیب کاربردی برای خانه و سفر.',
        accentLabel: 'آسایش روزانه',
        targetProductId: 'golina-lounge-oat',
        gradientClass: 'from-[#7d49b8] via-[#a63596] to-[#c2318e]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'استایل اسپرت',
    icon: 'sport',
    slides: [
      {
        id: 'st-5-1',
        headline: 'هودی زیپ‌دار طوسی و آلبالویی',
        caption: 'طراحی نیمه‌کراپ با کلاه دولایه و زیپ فلزی روان برای استایل اسپرت دخترانه.',
        accentLabel: 'اسپرت و جوان‌پسند',
        targetProductId: 'golina-hoodie-plum',
        gradientClass: 'from-[#a62478] via-[#c93895] to-[#7c4db8]',
      },
    ],
  },
  {
    id: 'story-skirtset',
    title: 'ست دامن بافت',
    icon: 'casual',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست بلوز و دامن میدی بافت',
        caption: 'ترکیب شیری و کالباسی ملایم برای مهمانی‌های صمیمی و استایل پاییزی شیک.',
        accentLabel: 'ست فصلی',
        targetProductId: 'golina-knit-skirt-set',
        gradientClass: 'from-[#8c276a] via-[#b83b8b] to-[#7342b0]',
      },
    ],
  },
  {
    id: 'story-jogger',
    title: 'شلوار جاگر',
    icon: 'season',
    slides: [
      {
        id: 'st-7-1',
        headline: 'شلوار جاگر پاچه آزاد کمرکش',
        caption: 'فرم آزاد و راحت با قابلیت ست‌شدن سریع با کراپ، دورس و هودی.',
        accentLabel: 'شلوار و دامن',
        targetProductId: 'golina-jogger-wide',
        gradientClass: 'from-[#6c3da6] via-[#9c5ec9] to-[#b22880]',
      },
    ],
  },
  {
    id: 'story-turtleneck',
    title: 'پیشنهاد گلینا',
    icon: 'featured',
    slides: [
      {
        id: 'st-8-1',
        headline: 'پلیور یقه اسکی یاسی پاستلی',
        caption: 'آیتم پایه کمد پاییز با بافت نرم و مناسب ست‌های لایه‌ای.',
        accentLabel: 'گزیده گلینا',
        targetProductId: 'golina-knit-turtleneck',
        gradientClass: 'from-[#a82579] via-[#c2318e] to-[#834ec2]',
      },
    ],
  },
];
