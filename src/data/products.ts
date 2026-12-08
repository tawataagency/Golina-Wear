import type { CategoryId } from './categories';

import knitCardiganImg from '../assets/images/product_knit_cardigan_1796731951592.jpg';
import dorsSweatshirtImg from '../assets/images/product_dors_sweatshirt_1796731951229.jpg';
import cropTopImg from '../assets/images/product_crop_top_1796731952150.jpg';
import loungeSetImg from '../assets/images/product_lounge_set_1796731951405.jpg';
import hoodieZipImg from '../assets/images/product_hoodie_zip_1796731951746.jpg';
import knitTurtleneckSvg from '../assets/images/product_knit_turtleneck.svg';
import ribbedCropTankSvg from '../assets/images/product_ribbed_crop_tank.svg';
import wideJoggerSvg from '../assets/images/product_wide_jogger.svg';
import knitSkirtSetSvg from '../assets/images/product_knit_skirt_set.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'golina-cardigan-lilac',
    title: 'کاردیگان بافت دکمه‌مرواریدی طرح گیس‌بافت گلینا',
    englishModel: 'Golina Cable Knit Cardigan',
    brandName: 'Golina Wear',
    categoryId: 'knitwear',
    categoryLabel: 'لباس بافت',
    image: knitCardiganImg,
    gallery: [knitCardiganImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'ژاکت بافت ضخیم با ترکیب رنگ کرم و یاسی ملایم، دکمه‌های مرواریدی و بافت گیس‌بافت گرم.',
    fullDescription:
      'کاردیگان بافت گیس‌بافت گلینا با نخ لطیف و ضدحساسیت برای استایل‌های پاییزی و زمستانی طراحی شده است. قواره راحت آن به‌آسانی روی تیشرت یا کراپ قرار می‌گیرد. (مشخصات، قیمت و موجودی این محصول به‌عنوان نمونه در پیش‌نمایش ثبت شده‌اند.)',
    variants: [
      {
        id: 'cardigan-cream-lilac-sm',
        label: 'کرم و یاسی · سایز S / M',
        colorName: 'کرم و یاسی',
        colorHex: '#c6a8d8',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز S / M (۳۶ تا ۴۰)',
        price: 1180000,
        originalPrice: 1390000,
        stock: 8,
        image: knitCardiganImg,
      },
      {
        id: 'cardigan-cream-lilac-lxl',
        label: 'کرم و یاسی · سایز L / XL',
        colorName: 'کرم و یاسی',
        colorHex: '#c6a8d8',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز L / XL (۴۲ تا ۴۶)',
        price: 1180000,
        originalPrice: 1390000,
        stock: 5,
        image: knitCardiganImg,
      },
      {
        id: 'cardigan-ivory-sm',
        label: 'شیری وانیلی · سایز S / M',
        colorName: 'شیری وانیلی',
        colorHex: '#e7dfd3',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز S / M (۳۶ تا ۴۰)',
        price: 1150000,
        stock: 0,
        image: knitCardiganImg,
      },
    ],
    specs: [
      { label: 'جنس بافت', value: 'نخ اکریلیک لطیف و پنبه (نمونه)' },
      { label: 'قواره و برش', value: 'راحت و کمی آزاد (Relaxed Fit)' },
      { label: 'بسته شدن', value: 'چهار دکمه مرواریدی جلو' },
      { label: 'مناسب فصل', value: 'پاییز و زمستان' },
      { label: 'نحوه شستشو', value: 'شستشو با آب سرد و خشک‌کردن روی سطح صاف' },
    ],
    faqs: [
      {
        question: 'آیا تن‌خور این کاردیگان جذب است یا آزاد؟',
        answer: 'قواره این مدل به‌صورت راحت طراحی شده تا بتوانید به‌سادگی زیر آن کراپ یا شومیز بپوشید.',
      },
      {
        question: 'بهترین روش برای حفظ فرم بافت چیست؟',
        answer: 'توصیه می‌شود با دست یا برنامه شستشوی ملایم لباس‌های پشمی و آب ۳۰ درجه شسته شود.',
      },
    ],
  },
  {
    id: 'golina-dors-dustyrose',
    title: 'دورس سه‌نخ اورسایز گلینا مدل رز چرک',
    englishModel: 'Golina Oversize Fleece Sweatshirt',
    brandName: 'Golina Wear',
    categoryId: 'sweatshirts',
    categoryLabel: 'دورس و هودی',
    image: dorsSweatshirtImg,
    gallery: [dorsSweatshirtImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'دورس پنبه‌ای گرم با یقه و سرآستین کشباف ضخیم، داخل کرکی نرم و قواره آزاد روزمره.',
    fullDescription:
      'این دورس سه‌نخ با رنگ‌بندی مات و الهام‌گرفته از ترندهای کژوال، گزینه‌ای عالی برای استفاده روزانه، دانشگاه و دورهمی‌های دوستانه است. (اطلاعات و موجودی این محصول نمایشی است.)',
    variants: [
      {
        id: 'dors-rose-m',
        label: 'رز چرک · سایز M',
        colorName: 'رز چرک',
        colorHex: '#c98689',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز M (مناسب ۳۶ تا ۴۰)',
        price: 890000,
        originalPrice: 1050000,
        stock: 12,
        image: dorsSweatshirtImg,
      },
      {
        id: 'dors-rose-l',
        label: 'رز چرک · سایز L',
        colorName: 'رز چرک',
        colorHex: '#c98689',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز L (مناسب ۴۰ تا ۴۴)',
        price: 890000,
        originalPrice: 1050000,
        stock: 7,
        image: dorsSweatshirtImg,
      },
      {
        id: 'dors-plum-m',
        label: 'بادمجانی ملایم · سایز M',
        colorName: 'بادمجانی ملایم',
        colorHex: '#6f4b78',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز M (مناسب ۳۶ تا ۴۰)',
        price: 920000,
        stock: 6,
        image: dorsSweatshirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'دورس سه‌نخ پنبه‌ای با لایه داخلی نرم (نمونه)' },
      { label: 'مدل یقه', value: 'یقه گرد کشباف دو‌لایه' },
      { label: 'قواره', value: 'اورسایز (Oversize) با سرشانه افتاده' },
      { label: 'مناسب استایل', value: 'کژوال، روزمره و اسپرت' },
    ],
    faqs: [
      {
        question: 'آیا پارچه دورس بعد از شستشو آب‌رفت دارد؟',
        answer: 'در شستشو با آب سرد یا ولرم و بدون خشک‌کن داغ، تغییر سایز محسوسی نخواهد داشت.',
      },
    ],
  },
  {
    id: 'golina-crop-ribbed',
    title: 'کراپ آستین‌بلند کبریتی دو‌رنگ گلینا',
    englishModel: 'Golina Ribbed Colorblock Crop',
    brandName: 'Golina Wear',
    categoryId: 'crops',
    categoryLabel: 'کراپ و تاپ',
    image: cropTopImg,
    gallery: [cropTopImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کراپ کبریتی نرم و کشسان با ترکیب رنگ سبز مریم‌گلی و سرآستین کرم، مناسب استایل اسپرت.',
    fullDescription:
      'کراپ آستین‌بلند کبریتی گلینا با پارچه کشسان و تنفس‌پذیر، هم به‌صورت تک با شلوارهای فاق بلند و هم زیر ژاکت و هودی بسیار شیک دیده می‌شود. (مشخصات نمایشی و نمونه است.)',
    variants: [
      {
        id: 'crop-sage-s',
        label: 'سبز مریم‌گلی و کرم · سایز S',
        colorName: 'سبز مریم‌گلی و کرم',
        colorHex: '#92a891',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز S (۳۶ تا ۳۸)',
        price: 540000,
        originalPrice: 640000,
        stock: 15,
        image: cropTopImg,
      },
      {
        id: 'crop-sage-m',
        label: 'سبز مریم‌گلی و کرم · سایز M',
        colorName: 'سبز مریم‌گلی و کرم',
        colorHex: '#92a891',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز M (۳۸ تا ۴۲)',
        price: 540000,
        originalPrice: 640000,
        stock: 9,
        image: cropTopImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'نخ‌پنبه کبریتی کشسان (نمونه)' },
      { label: 'نوع آستین', value: 'آستین بلند راسته با ترکیب رنگ سرآستین' },
      { label: 'قد لباس', value: 'کراپ استاندارد روی کمر شلوار فاق‌بلند' },
      { label: 'مناسب برای', value: 'استایل روزمره، باشگاه و لایه‌پوشی' },
    ],
    faqs: [
      {
        question: 'میزان کشسانی پارچه چگونه است؟',
        answer: 'بافت کبریتی این کراپ کشسانی متعادلی دارد و با فرم بدن هماهنگ می‌شود بدون اینکه احساس فشار ایجاد کند.',
      },
    ],
  },
  {
    id: 'golina-lounge-oat',
    title: 'ست راحتی دوتکه بلوز و شلوار بگ مدل اوت‌میل',
    englishModel: 'Golina Oatmeal Cozy Lounge Set',
    brandName: 'Golina Wear',
    categoryId: 'lounge',
    categoryLabel: 'ست راحتی',
    image: loungeSetImg,
    gallery: [loungeSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ست دوتکه بسیار نرم شامل بلوز یقه گرد و شلوار کمرکش بنددار در رنگ خنثی کرم اوت‌میل.',
    fullDescription:
      'ست راحتی دوتکه گلینا برای تجربه حداکثر آسایش در خانه، سفر و استایل‌های کژوال بیرون از منزل طراحی شده است. شلوار کمرکش پهن و جیب‌های کاربردی آزادی حرکت کامل می‌دهند. (مشخصات نمونه است.)',
    variants: [
      {
        id: 'lounge-oat-m',
        label: 'کرم اوت‌میل · سایز M',
        colorName: 'کرم اوت‌میل',
        colorHex: '#d9cbb8',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز M (۳۸ تا ۴۰)',
        price: 1380000,
        originalPrice: 1590000,
        stock: 10,
        image: loungeSetImg,
      },
      {
        id: 'lounge-oat-l',
        label: 'کرم اوت‌میل · سایز L',
        colorName: 'کرم اوت‌میل',
        colorHex: '#d9cbb8',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز L (۴۰ تا ۴۴)',
        price: 1380000,
        originalPrice: 1590000,
        stock: 6,
        image: loungeSetImg,
      },
      {
        id: 'lounge-oat-xl',
        label: 'کرم اوت‌میل · سایز XL',
        colorName: 'کرم اوت‌میل',
        colorHex: '#d9cbb8',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز XL (۴۴ تا ۴۶)',
        price: 1420000,
        stock: 0,
        image: loungeSetImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'بلوز آستین بلند + شلوار راسته کمرکش' },
      { label: 'جنس پارچه', value: 'دورس دو‌نخ پنبه‌ای لطیف (نمونه)' },
      { label: 'کمر شلوار', value: 'کمر کشی پهن همراه با بند تنظیم' },
      { label: 'جیب', value: 'دارای دو جیب کناری در شلوار' },
    ],
    faqs: [
      {
        question: 'آیا بلوز و شلوار این ست با هم ارسال می‌شوند؟',
        answer: 'بله، این محصول به‌صورت ست دوتکه هماهنگ عرضه می‌شود.',
      },
    ],
  },
  {
    id: 'golina-hoodie-plum',
    title: 'هودی زیپ‌دار کراپ دو‌رنگ طوسی و آلبالویی گلینا',
    englishModel: 'Golina Plum Crop Zip Hoodie',
    brandName: 'Golina Wear',
    categoryId: 'sweatshirts',
    categoryLabel: 'دورس و هودی',
    image: hoodieZipImg,
    gallery: [hoodieZipImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'هودی زیپ‌دار دخترانه با کلاه آستر‌دار آلبالویی، زیپ فلزی روان و سرآستین کشباف.',
    fullDescription:
      'هودی زیپ‌دار کراپ گلینا ترکیب جذابی از طوسی ملانژ و آلبالویی عمیق است که با شلوار جاگر، لگ یا جین فاق بلند استایلی جوان‌پسند و اسپرت می‌سازد. (اطلاعات نمونه است.)',
    variants: [
      {
        id: 'hoodie-plum-sm',
        label: 'طوسی و آلبالویی · سایز S / M',
        colorName: 'طوسی و آلبالویی',
        colorHex: '#5e2c4d',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز S / M (۳۶ تا ۴۰)',
        price: 1090000,
        originalPrice: 1250000,
        stock: 9,
        image: hoodieZipImg,
      },
      {
        id: 'hoodie-plum-l',
        label: 'طوسی و آلبالویی · سایز L',
        colorName: 'طوسی و آلبالویی',
        colorHex: '#5e2c4d',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز L (۴۰ تا ۴۴)',
        price: 1090000,
        originalPrice: 1250000,
        stock: 4,
        image: hoodieZipImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'پنبه دورس داخل کرکی گرم (نمونه)' },
      { label: 'جزئیات', value: 'کلاه دولایه، جیب کانگورویی و زیپ فلزی سراسری' },
      { label: 'قد لباس', value: 'نیمه‌کراپ خوش‌فرم روی کمر' },
      { label: 'مناسب استایل', value: 'اسپرت، خیابانی و روزمره' },
    ],
    faqs: [
      {
        question: 'آیا کلاه این هودی ایستایی مناسبی دارد؟',
        answer: 'بله، کلاه به‌صورت دولایه با آستر پارچه هم‌جنس دوخته شده تا فرم خود را حفظ کند.',
      },
    ],
  },
  {
    id: 'golina-knit-turtleneck',
    title: 'پلیور یقه اسکی بافت ظریف یاسی گلینا',
    englishModel: 'Golina Soft Lilac Turtleneck',
    brandName: 'Golina Wear',
    categoryId: 'knitwear',
    categoryLabel: 'لباس بافت',
    image: knitTurtleneckSvg,
    gallery: [knitTurtleneckSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'پلیور بافت نرم با یقه اسکی برگردان، بافت راه‌راه ظریف و مناسب ست‌های لایه‌ای پاییز.',
    fullDescription:
      'پلیور یقه اسکی گلینا یکی از آیتم‌های پایه کمد فصلی است که هم به‌تنهایی و هم زیر پالتو و وست به‌خوبی ست می‌شود. (مشخصات نمایشی است.)',
    variants: [
      {
        id: 'turtleneck-lilac-free',
        label: 'یاسی پاستلی · فری‌سایز',
        colorName: 'یاسی پاستلی',
        colorHex: '#d5c1e8',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۲)',
        price: 780000,
        originalPrice: 890000,
        stock: 11,
        image: knitTurtleneckSvg,
      },
      {
        id: 'turtleneck-cream-free',
        label: 'کرم شیری · فری‌سایز',
        colorName: 'کرم شیری',
        colorHex: '#f1ebe4',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۲)',
        price: 780000,
        stock: 7,
        image: knitTurtleneckSvg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'ترکیب نخ ویسکوز و پنبه لطیف (نمونه)' },
      { label: 'مدل یقه', value: 'یقه اسکی کشسان راحت' },
      { label: 'سایز', value: 'فری‌سایز با کشسانی استاندارد ۳۶ تا ۴۲' },
    ],
    faqs: [
      {
        question: 'آیا یقه آن حس خارش ایجاد می‌کند؟',
        answer: 'در طراحی این بافت نمونه از نخ نرم با گرماژ سبک استفاده شده که روی پوست لطیف است.',
      },
    ],
  },
  {
    id: 'golina-crop-tank',
    title: 'کراپ تاپ کبریتی روزمره صورتی گلینا',
    englishModel: 'Golina Everyday Ribbed Tank',
    brandName: 'Golina Wear',
    categoryId: 'crops',
    categoryLabel: 'کراپ و تاپ',
    image: ribbedCropTankSvg,
    gallery: [ribbedCropTankSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'کراپ تاپ یقه گرد کبریتی در رنگ صورتی لطیف، مناسب استایل خانگی، زیر کاردیگان و ورزش.',
    fullDescription:
      'این کراپ تاپ ساده و کاربردی با رنگ صورتی الهام‌گرفته از هویت گلینا، به‌راحتی با کاردیگان بافت یا شلوارهای راحتی ست می‌شود. (اطلاعات محصول نمونه است.)',
    variants: [
      {
        id: 'crop-tank-pink-free',
        label: 'صورتی گلینا · فری‌سایز',
        colorName: 'صورتی گلینا',
        colorHex: '#e69fc4',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۰)',
        price: 360000,
        originalPrice: 430000,
        stock: 20,
        image: ribbedCropTankSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'نخ‌پنبه کبریتی ضدتعریق (نمونه)' },
      { label: 'نوع بند', value: 'رکابی پهن راحت' },
      { label: 'کاربرد', value: 'استایل روزمره، ورزشی و زیر کت یا بافت' },
    ],
    faqs: [],
  },
  {
    id: 'golina-jogger-wide',
    title: 'شلوار جاگر کمرکش پاچه آزاد گلینا',
    englishModel: 'Golina Relaxed Wide Jogger',
    brandName: 'Golina Wear',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار و دامن',
    image: wideJoggerSvg,
    gallery: [wideJoggerSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'شلوار راحتی کمرکش با جیب‌های عمیق و بند تنظیم، هماهنگ با انواع کراپ و دورس.',
    fullDescription:
      'شلوار جاگر پاچه آزاد گلینا با فرم ریلکس و پارچه سبک، انتخابی بی‌نقص برای پیاده‌روی، سفر و استفاده روزمره در کنار دورس‌ها و هودی‌هاست. (اطلاعات نمایشی است.)',
    variants: [
      {
        id: 'jogger-plum-3638',
        label: 'بادمجانی ذغالی · سایز ۳۶ تا ۳۸',
        colorName: 'بادمجانی ذغالی',
        colorHex: '#463e4d',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۳۸)',
        price: 760000,
        stock: 10,
        image: wideJoggerSvg,
      },
      {
        id: 'jogger-plum-4042',
        label: 'بادمجانی ذغالی · سایز ۴۰ تا ۴۲',
        colorName: 'بادمجانی ذغالی',
        colorHex: '#463e4d',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۲ (مناسب ۴۰ تا ۴۲)',
        price: 760000,
        stock: 8,
        image: wideJoggerSvg,
      },
    ],
    specs: [
      { label: 'مدل فاق', value: 'فاق بلند با کمر کشی و بند تنظیم' },
      { label: 'فرم پاچه', value: 'راسته و آزاد (Wide Relaxed)' },
      { label: 'جنس پارچه', value: 'دورس دو‌نخ پنبه‌ای با ایستایی خوب (نمونه)' },
    ],
    faqs: [],
  },
  {
    id: 'golina-knit-skirt-set',
    title: 'ست دوتکه بلوز و دامن میدی بافت گلینا',
    englishModel: 'Golina Knit Skirt Two-Piece',
    brandName: 'Golina Wear',
    categoryId: 'lounge',
    categoryLabel: 'ست راحتی',
    image: knitSkirtSetSvg,
    gallery: [knitSkirtSetSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'ست ظریف دخترانه شامل بلوز بافت آستین‌بلند شیری و دامن میدی کالباسی با کمر کشی راحت.',
    fullDescription:
      'ست دوتکه بلوز و دامن بافت برای علاقه‌مندان به استایل‌های لطیف و شیک پاییزی طراحی شده و قطعات آن به‌صورت جداگانه نیز به‌راحتی با لباس‌های دیگر ست می‌شوند. (اطلاعات نمونه است.)',
    variants: [
      {
        id: 'skirtset-rose-sm',
        label: 'کالباسی و شیری · سایز S / M',
        colorName: 'کالباسی و شیری',
        colorHex: '#cfaab5',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز S / M (۳۶ تا ۴۰)',
        price: 1290000,
        originalPrice: 1480000,
        stock: 6,
        image: knitSkirtSetSvg,
      },
      {
        id: 'skirtset-rose-l',
        label: 'کالباسی و شیری · سایز L',
        colorName: 'کالباسی و شیری',
        colorHex: '#cfaab5',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز L (۴۰ تا ۴۴)',
        price: 1290000,
        stock: 4,
        image: knitSkirtSetSvg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'بلوز بافت یقه گرد + دامن میدی کمرکش' },
      { label: 'قد دامن', value: 'میدی (زیر زانو)' },
      { label: 'جنس بافت', value: 'نخ ریزبافت نرم و منعطف (نمونه)' },
    ],
    faqs: [],
  },
  {
    id: 'golina-dors-sport',
    title: 'دورس یقه گرد کلاسیک روزمره گلینا',
    englishModel: 'Golina Classic Everyday Sweatshirt',
    brandName: 'Golina Wear',
    categoryId: 'sweatshirts',
    categoryLabel: 'دورس و هودی',
    image: dorsSweatshirtImg,
    gallery: [dorsSweatshirtImg],
    hasVariants: false,
    shortDescription:
      'دورس اسپرت سبک‌تر با تن‌خور استاندارد برای هوای معتدل بهاری و پاییزی.',
    fullDescription:
      'مدل کلاسیک روزمره گلینا بدون پرزدهی و با ضخامت متعادل برای استفاده چهارفصل و ست‌کردن سریع با شلوار جین یا جاگر طراحی شده است. (اطلاعات نمونه است.)',
    variants: [
      {
        id: 'dors-classic-rose',
        label: 'رز ملایم · فری‌سایز',
        colorName: 'رز ملایم',
        colorHex: '#c98689',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۸ تا ۴۲)',
        price: 790000,
        stock: 14,
        image: dorsSweatshirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'دورس دو‌نخ پنبه‌ای سبک (نمونه)' },
      { label: 'مناسب فصل', value: 'بهار، پاییز و روزهای خنک' },
      { label: 'قواره', value: 'استاندارد و راحت' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
