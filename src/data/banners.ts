import type { CategoryId } from './categories';

import heroSarinaKitchenImg from '../assets/images/hero_sarina_kitchen_1796817054882.jpg';
import organizerSetImg from '../assets/images/product_organizer_set_1796817056107.jpg';
import servingTrayImg from '../assets/images/product_serving_tray_set_1796817056464.jpg';
import spiceJarsImg from '../assets/images/product_spice_jars_1796817057660.jpg';
import cookingUtensilsImg from '../assets/images/product_cooking_utensils_1796817057570.jpg';
import plascoBasketsImg from '../assets/images/product_plasco_baskets_1796817058085.jpg';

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

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-kitchen-org',
    eyebrow: 'فروش تکی و عمده سارینا پلاسکو · اصفهان',
    title: 'چیدمان و نظم نو در آشپزخانه',
    subtitle:
      'تنوع کامل لوازم آشپزخانه، نظم‌دهنده‌های شفاف، بانکه حبوبات و اقلام پلاسکو برای خانواده‌ها، جهیزیه و همکاران فروشنده',
    ctaLabel: 'مشاهده ست‌های نظم‌دهنده',
    targetProductId: 'sarina-fridge-organizer',
    image: heroSarinaKitchenImg,
    gradientBg: 'from-[#060e27] via-[#0c183c] to-[#2c1118]',
  },
  {
    id: 'slide-serving',
    eyebrow: 'ویژه مهمانی و خرید جهیزیه',
    title: 'ظروف پذیرایی و سرویس‌های میز',
    subtitle:
      'اردوخوری سرامیکی با سینی چوب گردو و سرویس‌های پذیرایی هماهنگ با سلیقه زوج‌های جوان و چیدمان مدرن منزل',
    ctaLabel: 'بررسی ظروف پذیرایی',
    targetProductId: 'sarina-serving-platter',
    image: servingTrayImg,
    gradientBg: 'from-[#060e27] via-[#101c42] to-[#3a121a]',
  },
  {
    id: 'slide-wholesale',
    eyebrow: 'تأمین مستقیم برای فروشگاه‌ها و آنلاین‌شاپ‌ها',
    title: 'محصولات پلاسکو با عرضه تکی و عمده',
    subtitle:
      'سبدهای رخت و باکس‌های کاربردی، ابزار آشپزی و ملزومات منزل با امکان انتخاب بسته خانگی و کارتن عمده (نمونه نمایشی)',
    ctaLabel: 'مشاهده محصولات پلاسکو',
    targetCategory: 'plasco',
    image: plascoBasketsImg,
    gradientBg: 'from-[#060e27] via-[#131f47] to-[#4d141b]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-organizers',
    tag: 'چیدمان یخچال و کابینت',
    title: 'نظم‌دهنده‌های شفاف',
    subtitle: 'مدیریت فضا با باکس درب‌دار',
    categoryId: 'organizers',
    image: organizerSetImg,
    surfaceGradient: 'from-[#060e27] via-[#0f1c45] to-[#1a295c]',
  },
  {
    id: 'quad-serving',
    tag: 'میز پذیرایی و جهیزیه',
    title: 'ظروف پذیرایی مدرن',
    subtitle: 'اردوخوری و سرویس پارچ و لیوان',
    categoryId: 'serving',
    image: servingTrayImg,
    surfaceGradient: 'from-[#1a0b10] via-[#4a1218] to-[#060e27]',
  },
  {
    id: 'quad-plasco',
    tag: 'تکی و عمده در اصفهان',
    title: 'سبد و باکس پلاسکو',
    subtitle: 'سبک، قابل شست‌وشو و بادوام',
    categoryId: 'plasco',
    image: plascoBasketsImg,
    surfaceGradient: 'from-[#060e27] via-[#16234e] to-[#2e1018]',
  },
  {
    id: 'quad-utensils',
    tag: 'ابزار کاربردی آشپزخانه',
    title: 'ست ابزار آشپزی',
    subtitle: 'سیلیکونی نرم برای ظروف نچسب',
    categoryId: 'home-essentials',
    image: cookingUtensilsImg,
    surfaceGradient: 'from-[#0c1638] via-[#26121b] to-[#5d151b]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'line-organizers', name: 'Fridge Organizers', subtitle: 'نظم‌دهنده یخچال و فریزر' },
  { id: 'line-plasco', name: 'Home Plasco', subtitle: 'سبد، سطل و باکس پلیمری' },
  { id: 'line-serving', name: 'Serving Ware', subtitle: 'ظروف پذیرایی و اردوخوری' },
  { id: 'line-spice', name: 'Pantry & Spice', subtitle: 'بانکه حبوبات و جاادویه' },
  { id: 'line-cooking', name: 'Cooking Tools', subtitle: 'کفگیر، ملاقه و ابزار آشپزی' },
  { id: 'line-bridal', name: 'Bridal Selection', subtitle: 'اقلام منتخب جهیزیه عروس' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'line-wholesale', name: 'Wholesale Packs', subtitle: 'تأمین عمده همکاران اصفهان' },
  { id: 'line-drawers', name: 'Cabinet & Drawer', subtitle: 'تقسیم‌کننده کشو و کابینت' },
  { id: 'line-drinkware', name: 'Table Drinkware', subtitle: 'پارچ، لیوان و فلاسک سفر' },
  { id: 'line-washing', name: 'Prep & Drain', subtitle: 'آبکش، لگن و تخته کار' },
  { id: 'line-laundry', name: 'Laundry & Bath', subtitle: 'سبد رخت و نظم حمام' },
  { id: 'line-onlineshop', name: 'Online Shop Supply', subtitle: 'تأمین سبد کالای آنلاین‌شاپ‌ها' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-spice',
    title: 'نظم‌دهنده ادویه و بانکه آشپزخانه',
    subtitle: 'استندهای دوطبقه و بانکه‌های شیشه‌ای درب بامبو',
    categoryId: 'organizers',
    image: spiceJarsImg,
  },
  {
    id: 'spot-utensils',
    title: 'ابزار آشپزی و ملزومات روزمره منزل',
    subtitle: 'از ست کفگیر و ملاقه تا فلاسک دوجداره و آبکش و لگن',
    categoryId: 'home-essentials',
    image: cookingUtensilsImg,
  },
];
