import type { CategoryId } from './categories';

import organizerSetImg from '../assets/images/product_organizer_set_1796817056107.jpg';
import servingTrayImg from '../assets/images/product_serving_tray_set_1796817056464.jpg';
import spiceJarsImg from '../assets/images/product_spice_jars_1796817057660.jpg';
import cookingUtensilsImg from '../assets/images/product_cooking_utensils_1796817057570.jpg';
import plascoBasketsImg from '../assets/images/product_plasco_baskets_1796817058085.jpg';
import colanderBowlSvg from '../assets/images/product_colander_bowl_set.svg';
import pedalBinSvg from '../assets/images/product_pedal_bin.svg';
import servingPitcherSvg from '../assets/images/product_serving_pitcher.svg';
import drawerOrganizerSvg from '../assets/images/product_drawer_organizer.svg';
import vacuumFlaskSvg from '../assets/images/product_vacuum_flask.svg';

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
    id: 'sarina-fridge-organizer',
    title: 'ست نظم‌دهنده شفاف یخچال و کابینت سارینا (نمونه ۶ و ۱۰ عددی)',
    englishModel: 'Clear Pantry Organizer Set',
    brandName: 'سارینا پلاسکو',
    categoryId: 'organizers',
    categoryLabel: 'نظم‌دهنده و چیدمان',
    image: organizerSetImg,
    gallery: [organizerSetImg, drawerOrganizerSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پرفروش جهیزیه',
    bestSellerRank: 1,
    shortDescription:
      'باکس‌های شفاف درب‌دار با دستگیره یکپارچه برای دسته‌بندی میوه، سبزیجات و اقلام یخچال.',
    fullDescription:
      'این محصول نمونه برای نمایش تنوع تعداد پارچه و پک خرید تکی و عمده طراحی شده است. بدنه شفاف بدون رنگ، مشاهده محتویات داخل یخچال و قفسه را آسان می‌کند و طراحی لبه‌دار امکان روی‌هم‌چینی مرتب را فراهم می‌آورد. مشخصات و موجودی درج‌شده در این صفحه نمایشی هستند.',
    variants: [
      {
        id: 'org-clear-6',
        label: 'شفاف کریستالی · پک ۶ عددی (تکی)',
        colorName: 'شفاف کریستالی',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'نوع بسته‌بندی',
        optionValue: 'پک ۶ عددی خانگی (تکی)',
        price: 790000,
        originalPrice: 920000,
        stock: 18,
        image: organizerSetImg,
      },
      {
        id: 'org-clear-10',
        label: 'شفاف کریستالی · پک ۱۰ عددی کامل',
        colorName: 'شفاف کریستالی',
        colorHex: '#94a3b8',
        optionGroupLabel: 'نوع بسته‌بندی',
        optionValue: 'پک ۱۰ عددی جهیزیه',
        price: 1240000,
        originalPrice: 1450000,
        stock: 9,
        image: organizerSetImg,
      },
      {
        id: 'org-wholesale-24',
        label: 'شفاف کریستالی · کارتن عمده ۲۴ عددی',
        colorName: 'شفاف استاندارد',
        colorHex: '#64748b',
        optionGroupLabel: 'نوع بسته‌بندی',
        optionValue: 'کارتن عمده ۲۴ عددی همکاران',
        price: 2680000,
        stock: 6,
        image: organizerSetImg,
      },
    ],
    specs: [
      { label: 'وضعیت اطلاعات', value: 'کالا و مشخصات نمونه نمایشی' },
      { label: 'جنس بدنه', value: 'پلیمر شفاف سبک و مقاوم در برابر سردخانه یخچال' },
      { label: 'طراحی', value: 'درب‌دار با دستگیره کناری و قابلیت چیدمان روی‌هم' },
      { label: 'مناسب برای', value: 'یخچال، فریزر، کابینت و چیدمان جهیزیه' },
      { label: 'نحوه عرضه نمونه', value: 'قابل انتخاب به‌صورت تکی و پک عمده' },
    ],
    faqs: [
      {
        question: 'آیا این باکس‌ها روی هم قرار می‌گیرند؟',
        answer: 'در این مدل نمونه، درب‌ها دارای لبه تراز برای چیدمان طبقاتی داخل یخچال و کابینت هستند.',
      },
      {
        question: 'تفاوت پک ۶ عددی و کارتن ۲۴ عددی چیست؟',
        answer: 'پک ۶ و ۱۰ عددی برای مصرف خانگی و جهیزیه و کارتن ۲۴ عددی برای نمایش خرید عمده فروشگاه‌ها و آنلاین‌شاپ‌ها در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'sarina-serving-platter',
    title: 'سرویس اردوخوری ۵ خانه چینی با سینی چوب گردو (نمونه)',
    englishModel: 'Porcelain & Walnut Serving Set',
    brandName: 'سارینا پلاسکو',
    categoryId: 'serving',
    categoryLabel: 'ظروف پذیرایی',
    image: servingTrayImg,
    gallery: [servingTrayImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'انتخاب جهیزیه',
    bestSellerRank: 2,
    shortDescription:
      'پنج پیاله پذیرایی سفید شیری روی سینی چوبی شیاردار، مناسب سرو آجیل، تنقلات و مزه.',
    fullDescription:
      'سرویس اردوخوری نمونه سارینا پلاسکو ترکیبی از پیاله‌های سرامیکی با لعاب براق و سینی چوب طبیعی است. پیاله‌ها به‌صورت مجزا از سینی جدا می‌شوند تا شست‌وشو و چیدمان روی میز پذیرایی ساده‌تر باشد. قیمت و موجودی این کالا نمایشی است.',
    variants: [
      {
        id: 'serv-ivory-walnut',
        label: 'سفید شیری / گردویی · تک‌سرویس',
        colorName: 'سفید شیری',
        colorHex: '#e7e5e4',
        optionGroupLabel: 'تعداد بسته',
        optionValue: '۱ ست کامل (سینی + ۵ پیاله)',
        price: 1150000,
        originalPrice: 1320000,
        stock: 12,
        image: servingTrayImg,
      },
      {
        id: 'serv-cream-6pack',
        label: 'کرم استخوانی · پک ۶ ست عمده',
        colorName: 'کرم استخوانی',
        colorHex: '#d6d3d1',
        optionGroupLabel: 'تعداد بسته',
        optionValue: 'پک عمده ۶ ست فروشگاهی',
        price: 6180000,
        stock: 4,
        image: servingTrayImg,
      },
    ],
    specs: [
      { label: 'وضعیت اطلاعات', value: 'کالا و مشخصات نمونه نمایشی' },
      { label: 'اجزای سرویس', value: '۱ عدد سینی چوبی شیاردار + ۵ عدد پیاله مجزا' },
      { label: 'کاربرد', value: 'سرو خشکبار، تنقلات، اردو و پذیرایی مهمان' },
      { label: 'شست‌وشو', value: 'پیاله‌ها قابل شست‌وشو و سینی با دستمال مرطوب تمیز می‌شود' },
    ],
    faqs: [
      {
        question: 'آیا پیاله‌ها از سینی چوبی جدا می‌شوند؟',
        answer: 'بله، هر پنج پیاله به‌صورت مجزا روی جایگاه مخصوص خود داخل سینی قرار می‌گیرند.',
      },
    ],
  },
  {
    id: 'sarina-spice-rack-12',
    title: 'ست جاادویه و بانکه شیشه‌ای ۱۲ عددی با استند دوطبقه (نمونه)',
    englishModel: '12-Piece Glass Spice & Rack Set',
    brandName: 'سارینا پلاسکو',
    categoryId: 'organizers',
    categoryLabel: 'نظم‌دهنده و چیدمان',
    image: spiceJarsImg,
    gallery: [spiceJarsImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'دوازده بانکه شیشه‌ای با درب واشر‌دار بامبو همراه با استند فلزی و چوبی دوطبقه رومیزی.',
    fullDescription:
      'این مجموعه نمونه برای نظم‌دهی ادویه، خشکبار و دمنوش‌ها روی کانتر آشپزخانه یا داخل کابینت طراحی شده است. درب واشر‌دار به حفظ عطر ادویه‌ها کمک می‌کند و استند دوطبقه فضای عمودی روی کابینت را بهینه می‌سازد.',
    variants: [
      {
        id: 'spice-bamboo-12',
        label: 'درب بامبو طبیعی · ست ۱۲ عددی با استند',
        colorName: 'بامبو و مشکی',
        colorHex: '#b48a5a',
        optionGroupLabel: 'چیدمان ست',
        optionValue: '۱۲ بانکه + استند دوطبقه',
        price: 1480000,
        originalPrice: 1720000,
        stock: 15,
        image: spiceJarsImg,
      },
      {
        id: 'spice-dark-6',
        label: 'درب چوب تیره · ست ۶ عددی تک‌طبقه',
        colorName: 'چوب گردویی تیره',
        colorHex: '#5c4033',
        optionGroupLabel: 'چیدمان ست',
        optionValue: '۶ بانکه بدون استند',
        price: 690000,
        stock: 10,
        image: spiceJarsImg,
      },
    ],
    specs: [
      { label: 'وضعیت اطلاعات', value: 'کالا و مشخصات نمونه نمایشی' },
      { label: 'جنس ظروف', value: 'شیشه شفاف ضخیم با درب واشر‌دار' },
      { label: 'تعداد ظرف', value: '۱۲ عدد در نسخه کامل / ۶ عدد در نسخه پایه' },
      { label: 'پایه نگهدارنده', value: 'فریم فلزی با رنگ کوره‌ای مات و طبقات چوبی' },
    ],
    faqs: [
      {
        question: 'آیا درب بانکه‌ها واشر آب‌بندی دارد؟',
        answer: 'در طراحی نمونه این محصول، هر درب دارای واشر سیلیکونی جهت بسته شدن محکم‌تر است.',
      },
    ],
  },
  {
    id: 'sarina-silicone-utensils',
    title: 'سرویس ابزار آشپزی سیلیکونی دسته چوبی ۶ تکه با استند (نمونه)',
    englishModel: 'Silicone Cooking Utensils Set',
    brandName: 'سارینا پلاسکو',
    categoryId: 'home-essentials',
    categoryLabel: 'ابزار آشپزی و منزل',
    image: cookingUtensilsImg,
    gallery: [cookingUtensilsImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کفگیر، ملاقه، همزن، انبر و لیسک سیلیکونی بدون خش‌انداختن روی ظروف نچسب به همراه استند سرامیکی.',
    fullDescription:
      'سرویس ابزار آشپزی نمونه شامل اقلام پرکاربرد پخت‌وپز روزمره است که سر سیلیکونی آن‌ها از آسیب به پوشش قابلمه‌های نچسب جلوگیری می‌کند. دسته‌های چوبی خوش‌فرم و استند رومیزی، این مجموعه را به گزینه‌ای محبوب برای خانواده‌ها و خریداران جهیزیه تبدیل کرده است.',
    variants: [
      {
        id: 'utensil-charcoal-6',
        label: 'نوک‌مدادی مات · ست ۶ تکه با استند',
        colorName: 'نوک‌مدادی مات',
        colorHex: '#374151',
        optionGroupLabel: 'تعداد تکه',
        optionValue: '۶ تکه + استند رومیزی',
        price: 960000,
        originalPrice: 1120000,
        stock: 22,
        image: cookingUtensilsImg,
      },
      {
        id: 'utensil-cream-6',
        label: 'طوسی روشن · ست ۶ تکه با استند',
        colorName: 'طوسی روشن',
        colorHex: '#94a3b8',
        optionGroupLabel: 'تعداد تکه',
        optionValue: '۶ تکه + استند رومیزی',
        price: 960000,
        stock: 8,
        image: cookingUtensilsImg,
      },
    ],
    specs: [
      { label: 'وضعیت اطلاعات', value: 'کالا و مشخصات نمونه نمایشی' },
      { label: 'متریال سر ابزار', value: 'سیلیکون نرم مقاوم در برابر حرارت پخت‌وپز' },
      { label: 'جنس دسته', value: 'چوب سبک با پوشش محافظ سطحی' },
      { label: 'اقلام مجموعه', value: 'کفگیر شیاردار، ملاقه، لیسک، همزن دستی، انبر و استند' },
    ],
    faqs: [
      {
        question: 'آیا برای قابلمه‌های تفلون و گرانیتی مناسب است؟',
        answer: 'بله، سر سیلیکونی نرم مانع خط‌افتادن کف ظروف نچسب می‌شود.',
      },
    ],
  },
  {
    id: 'sarina-plasco-basket-set',
    title: 'ست سبد رخت و باکس نظم‌دهی پلاسکو ۴ تکه مدل هواکش‌دار (نمونه)',
    englishModel: 'Ventilated Plasco Basket Set',
    brandName: 'سارینا پلاسکو',
    categoryId: 'plasco',
    categoryLabel: 'محصولات پلاسکو',
    image: plascoBasketsImg,
    gallery: [plascoBasketsImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ست کامل شامل سبد رخت درب‌دار دسته‌دار و سه سبد چندمنظوره برای حمام، رخت‌شویی و کمد.',
    fullDescription:
      'یکی از پرفروش‌ترین اقلام نمونه در رده محصولات پلاسکو که برای نظم‌دهی رخت، حوله، وسایل شست‌وشو و چیدمان کمد طراحی شده است. بدنه دارای منافذ تهویه، دسته‌های ارگونومیک و پلاستیک مقاوم و سبک است و به‌صورت ست خانگی یا کارتن عمده قابل انتخاب است.',
    variants: [
      {
        id: 'plasco-mix-4',
        label: 'کرم و طوسی · ست ۴ تکه خانگی',
        colorName: 'کرم و طوسی',
        colorHex: '#d6d3c9',
        optionGroupLabel: 'نوع سفارش',
        optionValue: 'ست ۴ تکه مصرف خانگی',
        price: 1190000,
        originalPrice: 1380000,
        stock: 14,
        image: plascoBasketsImg,
      },
      {
        id: 'plasco-slate-4',
        label: 'طوسی سنگی · ست ۴ تکه خانگی',
        colorName: 'طوسی سنگی',
        colorHex: '#64748b',
        optionGroupLabel: 'نوع سفارش',
        optionValue: 'ست ۴ تکه مصرف خانگی',
        price: 1190000,
        stock: 7,
        image: plascoBasketsImg,
      },
      {
        id: 'plasco-wholesale-12',
        label: 'رنگ ترکیبی · پک عمده ۱۲ عددی سبد',
        colorName: 'رنگبندی فروشگاهی',
        colorHex: '#475569',
        optionGroupLabel: 'نوع سفارش',
        optionValue: 'پک عمده همکاران (۱۲ عدد)',
        price: 3150000,
        stock: 5,
        image: plascoBasketsImg,
      },
    ],
    specs: [
      { label: 'وضعیت اطلاعات', value: 'کالا و مشخصات نمونه نمایشی' },
      { label: 'جنس محصول', value: 'پلی‌پروپیلن مقاوم و قابل شست‌وشو' },
      { label: 'اقلام ست ۴ تکه', value: '۱ سبد رخت بلند درب‌دار + ۳ سبد نظم‌دهنده در سایزهای مختلف' },
      { label: 'ویژگی بدنه', value: 'طراحی مشبک جهت جریان هوا و جلوگیری از رطوبت ماندگار' },
    ],
    faqs: [
      {
        question: 'آیا برای سفارش عمده مغازه‌داران امکان انتخاب رنگ ترکیبی وجود دارد؟',
        answer: 'در حالت نمونه پک عمده ۱۲ عددی، رنگ‌های پرفروش کرم و طوسی به‌صورت ترکیبی در نظر گرفته شده‌اند.',
      },
    ],
  },
  {
    id: 'sarina-colander-bowl',
    title: 'ست آبکش و لگن دوتایی آشپزخانه دسته‌دار (نمونه)',
    englishModel: 'Dual Colander & Mixing Bowl',
    brandName: 'سارینا پلاسکو',
    categoryId: 'kitchenware',
    categoryLabel: 'لوازم آشپزخانه',
    image: colanderBowlSvg,
    gallery: [colanderBowlSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'آبکش و لگن هم‌سایز برای شست‌وشوی برنج، میوه و سبزیجات با دسته‌های پهن ضدلغزش.',
    fullDescription:
      'ست آبکش و لگن دوتایی از اقلام ضروری هر آشپزخانه و پک‌های جهیزیه است. طراحی تودرتو باعث اشغال کمترین فضای کابینت می‌شود و لبه‌های پهن گرفتن ظرف را هنگام آبکشی راحت‌تر می‌کند.',
    variants: [
      {
        id: 'colander-gray-m',
        label: 'طوسی نقره‌ای · سایز متوسط (۲۶ سانتی‌متر)',
        colorName: 'طوسی نقره‌ای',
        colorHex: '#94a3b8',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز متوسط (۲۶ سانتی‌متر)',
        price: 385000,
        originalPrice: 440000,
        stock: 26,
        image: colanderBowlSvg,
      },
      {
        id: 'colander-cream-l',
        label: 'کرم روشن · سایز بزرگ (۳۲ سانتی‌متر)',
        colorName: 'کرم روشن',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز بزرگ (۳۲ سانتی‌متر)',
        price: 465000,
        stock: 15,
        image: colanderBowlSvg,
      },
    ],
    specs: [
      { label: 'وضعیت اطلاعات', value: 'کالا و مشخصات نمونه نمایشی' },
      { label: 'اجزا', value: '۱ عدد آبکش + ۱ عدد لگن هم‌اندازه' },
      { label: 'جنس', value: 'پلیمر بهداشتی سبک و مقاوم' },
    ],
    faqs: [
      {
        question: 'آیا این ست در چند سایز مختلف عرضه می‌شود؟',
        answer: 'در پیش‌نمایش فعلی دو سایز متوسط (۲۶ سانتی‌متر) و بزرگ (۳۲ سانتی‌متر) قابل انتخاب است.',
      },
    ],
  },
  {
    id: 'sarina-pedal-bin',
    title: 'سطل زباله پدالی پلاسکو دوجداره ۲۰ لیتری (نمونه)',
    englishModel: '20L Pedal Waste Bin',
    brandName: 'سارینا پلاسکو',
    categoryId: 'plasco',
    categoryLabel: 'محصولات پلاسکو',
    image: pedalBinSvg,
    gallery: [pedalBinSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'سطل پدالی با سطل داخلی جداشونده، درب آرام‌بند و بدنه شیاردار مقاوم مناسب آشپزخانه.',
    fullDescription:
      'این سطل پدالی نمونه دارای محفظه داخلی دسته‌دار است که تخلیه و شست‌وشوی آن را آسان می‌کند. پدال مقاوم و درب کیپ، از انتشار بو در محیط آشپزخانه جلوگیری می‌کند.',
    variants: [
      {
        id: 'bin-white-20',
        label: 'سفید و طوسی · ظرفیت ۲۰ لیتر',
        colorName: 'سفید و طوسی',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۲۰ لیتر آشپزخانه‌ای',
        price: 640000,
        originalPrice: 730000,
        stock: 19,
        image: pedalBinSvg,
      },
      {
        id: 'bin-slate-12',
        label: 'نوک‌مدادی · ظرفیت ۱۲ لیتر',
        colorName: 'نوک‌مدادی',
        colorHex: '#475569',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۱۲ لیتر سرویس و اتاق',
        price: 495000,
        stock: 0,
        image: pedalBinSvg,
      },
    ],
    specs: [
      { label: 'وضعیت اطلاعات', value: 'کالا و مشخصات نمونه نمایشی' },
      { label: 'ظرفیت', value: '۲۰ لیتر (مدل آشپزخانه) / ۱۲ لیتر (اتاق و سرویس)' },
      { label: 'مکانیزم', value: 'پدال پایی با سطل داخلی قابل خروج' },
    ],
    faqs: [
      {
        question: 'آیا سطل داخلی برای شست‌وشو جدا می‌شود؟',
        answer: 'بله، سطل داخلی دارای دسته است و به‌راحتی خارج و شسته می‌شود.',
      },
    ],
  },
  {
    id: 'sarina-pitcher-set',
    title: 'سرویس پارچ و ۶ لیوان پذیرایی شیشه‌ای راه‌راه درب بامبو (نمونه)',
    englishModel: 'Ribbed Glass Pitcher Set',
    brandName: 'سارینا پلاسکو',
    categoryId: 'serving',
    categoryLabel: 'ظروف پذیرایی',
    image: servingPitcherSvg,
    gallery: [servingPitcherSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'پارچ ۱.۵ لیتری درب‌دار همراه با شش لیوان هم‌طرح، مناسب سرو شربت و نوشیدنی سرد.',
    fullDescription:
      'سرویس پارچ و لیوان شیاردار نمونه با طراحی شفاف و درب چوبی واشر‌دار، جلوه‌ای مرتب به میز پذیرایی می‌بخشد و گزینه‌ای مناسب برای استفاده روزمره یا ست جهیزیه است.',
    variants: [
      {
        id: 'pitcher-clear-7pc',
        label: 'شیشه شفاف · سرویس ۷ پارچه (پارچ + ۶ لیوان)',
        colorName: 'شفاف و بامبو',
        colorHex: '#bae6fd',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۷ پارچه (۱ پارچ + ۶ لیوان)',
        price: 840000,
        originalPrice: 960000,
        stock: 13,
        image: servingPitcherSvg,
      },
    ],
    specs: [
      { label: 'وضعیت اطلاعات', value: 'کالا و مشخصات نمونه نمایشی' },
      { label: 'حجم پارچ', value: '۱.۵ لیتر' },
      { label: 'تعداد اقلام', value: '۷ پارچه کامل' },
    ],
    faqs: [],
  },
  {
    id: 'sarina-drawer-tray',
    title: 'نظم‌دهنده کشو قاشق و چنگال ۶ خانه‌ای قابل تنظیم (نمونه)',
    englishModel: 'Adjustable Cutlery Drawer Tray',
    brandName: 'سارینا پلاسکو',
    categoryId: 'kitchenware',
    categoryLabel: 'لوازم آشپزخانه',
    image: drawerOrganizerSvg,
    gallery: [drawerOrganizerSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'جا‌قاشقی داخل کشو با بخش‌های مجزا برای قاشق، چنگال، کارد و ابزارهای کوچک آشپزخانه.',
    fullDescription:
      'با نظم‌دهنده کشو قاشق و چنگال، دسترسی به ابزارهای سرو غذا بسیار سریع و مرتب می‌شود. کف تقسیم‌کننده قابل شست‌وشو بوده و لبه‌های تمیز آن با ابعاد استاندارد کشوی کابینت هماهنگ است.',
    variants: [
      {
        id: 'drawer-white-gray',
        label: 'سفید و طوسی · سایز استاندارد ۶ خانه',
        colorName: 'سفید و طوسی',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'ابعاد',
        optionValue: '۴۰ × ۳۲ سانتی‌متر',
        price: 320000,
        stock: 32,
        image: drawerOrganizerSvg,
      },
    ],
    specs: [
      { label: 'وضعیت اطلاعات', value: 'کالا و مشخصات نمونه نمایشی' },
      { label: 'تعداد خانه', value: '۶ محفظه مجزا' },
      { label: 'جنس', value: 'پلیمر سخت قابل شست‌وشو' },
    ],
    faqs: [],
  },
  {
    id: 'sarina-thermal-flask',
    title: 'ست فلاسک دوجداره و بطری سفری ۱ لیتری (نمونه)',
    englishModel: 'Insulated Flask & Bottle Duo',
    brandName: 'سارینا پلاسکو',
    categoryId: 'home-essentials',
    categoryLabel: 'ابزار آشپزی و منزل',
    image: vacuumFlaskSvg,
    gallery: [vacuumFlaskSvg],
    hasVariants: true,
    shortDescription:
      'فلاسک دوجداره دسته‌دار همراه با بطری استیل مناسب منزل، پیک‌نیک، سفر و جهیزیه.',
    fullDescription:
      'ست فلاسک و بطری نمونه برای نگهداری نوشیدنی‌های گرم و سرد در سفر، محل کار و دورهمی‌های خانوادگی طراحی شده است. دهانه استاندارد شست‌وشوی داخل ظرف را آسان می‌کند.',
    variants: [
      {
        id: 'flask-navy-duo',
        label: 'سرمه‌ای و استیل · ست دوتایی',
        colorName: 'سرمه‌ای و نقره‌ای',
        colorHex: '#1e293b',
        optionGroupLabel: 'حجم',
        optionValue: 'فلاسک ۱ لیتر + بطری ۵۰۰ میل',
        price: 1120000,
        originalPrice: 1290000,
        stock: 11,
        image: vacuumFlaskSvg,
      },
      {
        id: 'flask-silver-single',
        label: 'نقره‌ای مات · فقط فلاسک ۱ لیتری',
        colorName: 'نقره‌ای مات',
        colorHex: '#94a3b8',
        optionGroupLabel: 'حجم',
        optionValue: 'فلاسک تک ۱ لیتری',
        price: 780000,
        stock: 16,
        image: vacuumFlaskSvg,
      },
    ],
    specs: [
      { label: 'وضعیت اطلاعات', value: 'کالا و مشخصات نمونه نمایشی' },
      { label: 'ساختار بدنه', value: 'دوجداره عایق حرارت' },
      { label: 'کاربری', value: 'سفر، پیک‌نیک، منزل و جهیزیه' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
