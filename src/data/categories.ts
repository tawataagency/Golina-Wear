export type CategoryId =
  | 'all'
  | 'knitwear'
  | 'crops'
  | 'lounge'
  | 'sweatshirts'
  | 'bottoms';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک منتخب زنانه و دخترانه در فروشگاه گلینا',
  },
  {
    id: 'knitwear',
    title: 'لباس بافت',
    shortTitle: 'بافت',
    description: 'کاردیگان، پلیور یقه اسکی و بافت‌های گرم و لطیف فصلی',
  },
  {
    id: 'crops',
    title: 'کراپ و تاپ',
    shortTitle: 'کراپ',
    description: 'کراپ‌های کبریتی، آستین‌بلند و تاپ‌های کژوال روزمره',
  },
  {
    id: 'lounge',
    title: 'ست راحتی',
    shortTitle: 'ست راحتی',
    description: 'ست‌های دوتکه خانگی، پنبه‌ای و ست دامن و بلوز راحت',
  },
  {
    id: 'sweatshirts',
    title: 'دورس و هودی',
    shortTitle: 'دورس',
    description: 'دورس‌های اورسایز سه‌نخ و هودی‌های اسپرت دخترانه',
  },
  {
    id: 'bottoms',
    title: 'شلوار و دامن',
    shortTitle: 'شلوار',
    description: 'شلوارهای جاگر کمرکش، بگ و دامن‌های بافت روزمره',
  },
];
