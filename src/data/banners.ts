import type { CategoryId } from './categories';

import heroGolinaImg from '../assets/images/hero_golina_collection_1796731951187.jpg';
import knitCardiganImg from '../assets/images/product_knit_cardigan_1796731951592.jpg';
import dorsSweatshirtImg from '../assets/images/product_dors_sweatshirt_1796731951229.jpg';
import cropTopImg from '../assets/images/product_crop_top_1796731952150.jpg';
import loungeSetImg from '../assets/images/product_lounge_set_1796731951405.jpg';
import hoodieZipImg from '../assets/images/product_hoodie_zip_1796731951746.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleHighlightItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-collection',
    eyebrow: 'کالکشن جدید پاییز و روزمره گلینا',
    title: 'راحتی و زیبایی در استایل هر روز',
    subtitle: 'انواع لباس بافت، کراپ، ست راحتی و دورس دخترانه با تن‌خور لطیف و رنگ‌های ترند فصل',
    ctaLabel: 'مشاهده کاردیگان بافت',
    targetProductId: 'golina-cardigan-lilac',
    image: heroGolinaImg,
    gradientBg: 'from-[#6c1b52] via-[#9e2775] to-[#7c4db8]',
  },
  {
    id: 'slide-dors',
    eyebrow: 'استایل اسپرت و کژوال',
    title: 'دورس‌های اورسایز و هودی‌های گرم',
    subtitle: 'دوخت تمیز، پارچه سه‌نخ نرم و رنگ‌های ملایم برای استایل دانشگاه و دورهمی',
    ctaLabel: 'مشاهده دورس‌ها و هودی‌ها',
    targetCategory: 'sweatshirts',
    image: dorsSweatshirtImg,
    gradientBg: 'from-[#7a1e5a] via-[#b42c82] to-[#d1479d]',
  },
  {
    id: 'slide-lounge',
    eyebrow: 'آسایش در خانه و سفر',
    title: 'ست‌های راحتی دوتکه نخ‌پنبه',
    subtitle: 'ترکیب لطافت پارچه و طراحی مینیمال برای بانوان و دختران خوش‌سلیقه',
    ctaLabel: 'مشاهده ست‌های راحتی',
    targetCategory: 'lounge',
    image: loungeSetImg,
    gradientBg: 'from-[#5d3394] via-[#8b5ac7] to-[#a82579]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-knitwear',
    tag: 'فصل سرد و لایه‌پوشی',
    title: 'لباس‌های بافت ظریف و گرم',
    subtitle: 'کاردیگان و یقه اسکی',
    categoryId: 'knitwear',
    image: knitCardiganImg,
    surfaceGradient: 'from-[#7d49b8] via-[#9661cc] to-[#c2318e]',
  },
  {
    id: 'quad-crops',
    tag: 'استایل جوان‌پسند',
    title: 'کراپ‌های کبریتی و روزمره',
    subtitle: 'تنوع رنگ‌های ترند',
    categoryId: 'crops',
    image: cropTopImg,
    surfaceGradient: 'from-[#b22880] via-[#c73893] to-[#d953a8]',
  },
  {
    id: 'quad-lounge',
    tag: 'آسایش روزانه',
    title: 'ست‌های راحتی و خانگی',
    subtitle: 'بلوز و شلوارهای نرم',
    categoryId: 'lounge',
    image: loungeSetImg,
    surfaceGradient: 'from-[#6c3da6] via-[#8654bf] to-[#a875db]',
  },
  {
    id: 'quad-dors',
    tag: 'کژوال و اسپرت',
    title: 'دورس اورسایز و هودی',
    subtitle: 'قواره‌های آزاد و شیک',
    categoryId: 'sweatshirts',
    image: hoodieZipImg,
    surfaceGradient: 'from-[#9e2270] via-[#bd2e89] to-[#8743b5]',
  },
];

export const STYLE_LINES_ROW_1: StyleHighlightItem[] = [
  { id: 's-knit', name: 'Knitwear Edit', subtitle: 'بافت‌های لطیف و گرم فصلی' },
  { id: 's-crop', name: 'Crop Studio', subtitle: 'کراپ‌های کبریتی و اسپرت' },
  { id: 's-lounge', name: 'Cozy Lounge', subtitle: 'ست‌های راحتی نخ‌پنبه' },
  { id: 's-dors', name: 'Oversize Dors', subtitle: 'دورس و هودی قواره آزاد' },
  { id: 's-pastel', name: 'Pastel Palette', subtitle: 'رنگ‌های یاسی، گلبهی و کرم' },
  { id: 's-casual', name: 'Daily Casual', subtitle: 'استایل راحت روزمره و دانشگاه' },
];

export const STYLE_LINES_ROW_2: StyleHighlightItem[] = [
  { id: 's-sport', name: 'Sport Chic', subtitle: 'پوشاک اسپرت دخترانه' },
  { id: 's-ribbed', name: 'Ribbed Basics', subtitle: 'کبریتی‌های خوش‌فرم و کشسان' },
  { id: 's-fleece', name: 'Soft Fleece', subtitle: 'داخل کرکی گرم و سبک' },
  { id: 's-layer', name: 'Layering', subtitle: 'مناسب ست‌کردن لایه‌ای' },
  { id: 's-teen', name: 'Young Trend', subtitle: 'طراحی جوان‌پسند و به‌روز' },
  { id: 's-season', name: 'Seasonal Drop', subtitle: 'گزیده‌های چهارفصل گلینا' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-knit',
    title: 'بافت‌های پاییزی و کاردیگان',
    subtitle: 'بافت‌های نرم یاسی، کرم و یقه اسکی‌های راحت',
    categoryId: 'knitwear',
    image: knitCardiganImg,
  },
  {
    id: 'spot-dors',
    title: 'دورس، هودی و استایل اسپرت',
    subtitle: 'مدل‌های اورسایز و زیپ‌دار برای استایل روزمره',
    categoryId: 'sweatshirts',
    image: hoodieZipImg,
  },
];
