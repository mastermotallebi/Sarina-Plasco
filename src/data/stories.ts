import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'package'
  | 'utensils'
  | 'wine'
  | 'sparkles'
  | 'shoppingBasket'
  | 'layers'
  | 'cupSoda'
  | 'store';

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
    id: 'story-organizer',
    title: 'نظم یخچال',
    icon: 'layers',
    badge: 'پرفروش',
    slides: [
      {
        id: 'st-1-1',
        headline: 'نظم‌دهنده‌های شفاف یخچال و کابینت',
        caption: 'درب‌دار، سبک و قابل چیدمان روی‌هم برای دسترسی سریع به میوه، سبزی و مواد غذایی.',
        accentLabel: 'چیدمان آشپزخانه',
        targetProductId: 'sarina-fridge-organizer',
        gradientClass: 'from-[#060e27] via-[#0f1d4a] to-[#3c1118]',
      },
      {
        id: 'st-1-2',
        headline: 'عرضه در پک ۶ و ۱۰ عددی و کارتن عمده',
        caption: 'امکان انتخاب بسته خانگی، پک جهیزیه و کارتن ۲۴ عددی همکاران در صفحه کالا.',
        accentLabel: 'تکی و عمده',
        targetProductId: 'sarina-fridge-organizer',
        gradientClass: 'from-[#060e27] via-[#142254] to-[#56141b]',
      },
    ],
  },
  {
    id: 'story-serving',
    title: 'اردوخوری',
    icon: 'wine',
    badge: 'جهیزیه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'سرویس اردوخوری ۵ خانه با سینی گردو',
        caption: 'ترکیب پیاله‌های سفید شیری و سینی چوب طبیعی برای پذیرایی مرتب و چشم‌نواز.',
        accentLabel: 'ظروف پذیرایی',
        targetProductId: 'sarina-serving-platter',
        gradientClass: 'from-[#1f0b10] via-[#511319] to-[#060e27]',
      },
    ],
  },
  {
    id: 'story-spice',
    title: 'جاادویه',
    icon: 'package',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ست ۱۲ عددی بانکه شیشه‌ای و استند دوطبقه',
        caption: 'درب بامبو واشر‌دار برای حفظ عطر ادویه و حبوبات روی کانتر آشپزخانه.',
        accentLabel: 'بانکه و استند',
        targetProductId: 'sarina-spice-rack-12',
        gradientClass: 'from-[#060e27] via-[#101c42] to-[#1e293b]',
      },
    ],
  },
  {
    id: 'story-utensils',
    title: 'ابزار آشپزی',
    icon: 'utensils',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ست ابزار آشپزی سیلیکونی دسته چوبی',
        caption: 'مناسب ظروف نچسب و گرانیتی همراه با استند سرامیکی رومیزی.',
        accentLabel: 'لوازم آشپزی',
        targetProductId: 'sarina-silicone-utensils',
        gradientClass: 'from-[#060e27] via-[#1a244d] to-[#3a141b]',
      },
    ],
  },
  {
    id: 'story-plasco',
    title: 'سبد پلاسکو',
    icon: 'shoppingBasket',
    slides: [
      {
        id: 'st-5-1',
        headline: 'سبد رخت و باکس نظم‌دهی هواکش‌دار',
        caption: 'بدنه مقاوم، قابل شست‌وشو و موجود در بسته تکی و پک عمده ۱۲ عددی.',
        accentLabel: 'محصولات پلاسکو',
        targetProductId: 'sarina-plasco-basket-set',
        gradientClass: 'from-[#0a132c] via-[#172554] to-[#060e27]',
      },
    ],
  },
  {
    id: 'story-colander',
    title: 'آبکش و لگن',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست آبکش و لگن دوتایی دسته‌دار',
        caption: 'طراحی تودرتو برای اشغال حداقل فضای کابینت در دو سایز کاربردی.',
        accentLabel: 'لوازم آشپزخانه',
        targetProductId: 'sarina-colander-bowl',
        gradientClass: 'from-[#060e27] via-[#1e293b] to-[#471319]',
      },
    ],
  },
  {
    id: 'story-pitcher',
    title: 'پارچ و لیوان',
    icon: 'cupSoda',
    slides: [
      {
        id: 'st-7-1',
        headline: 'سرویس ۷ پارچه پارچ و لیوان شیاردار',
        caption: 'شیشه شفاف همراه با درب بامبو برای سرو نوشیدنی در مهمانی‌ها.',
        accentLabel: 'پذیرایی سرد',
        targetProductId: 'sarina-pitcher-set',
        gradientClass: 'from-[#060e27] via-[#0f1f48] to-[#1e3a5f]',
      },
    ],
  },
  {
    id: 'story-wholesale',
    title: 'فروش عمده',
    icon: 'store',
    badge: 'اصفهان',
    slides: [
      {
        id: 'st-8-1',
        headline: 'تأمین سبد کالای فروشگاه‌ها و آنلاین‌شاپ‌ها',
        caption: 'سارینا پلاسکو در اصفهان آماده پاسخ‌گویی به سفارش‌های تکی خانگی و پک‌های عمده همکاران است.',
        accentLabel: 'همکاری و پخش',
        targetProductId: 'sarina-plasco-basket-set',
        gradientClass: 'from-[#230c12] via-[#6e161c] to-[#060e27]',
      },
    ],
  },
];
