export type CategoryId =
  | 'all'
  | 'kitchenware'
  | 'plasco'
  | 'serving'
  | 'organizers'
  | 'home-essentials';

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
    description: 'نمایش تمام کالاهای نمونه فروشگاه سارینا پلاسکو در اصفهان',
  },
  {
    id: 'kitchenware',
    title: 'لوازم آشپزخانه',
    shortTitle: 'آشپزخانه',
    description: 'ست آبکش و لگن، بانکه حبوبات، ابزار آماده‌سازی و ملزومات روزمره آشپزخانه',
  },
  {
    id: 'plasco',
    title: 'محصولات پلاسکو',
    shortTitle: 'پلاسکو',
    description: 'سبد رخت و نظم‌دهی، سطل پدالی و ظروف پلیمری بادوام خانگی و فروشگاهی',
  },
  {
    id: 'serving',
    title: 'ظروف پذیرایی',
    shortTitle: 'پذیرایی',
    description: 'اردوخوری سرامیکی و چوبی، سرویس پارچ و لیوان و ظروف میزبانی',
  },
  {
    id: 'organizers',
    title: 'نظم‌دهنده و چیدمان',
    shortTitle: 'نظم‌دهنده',
    description: 'نظم‌دهنده یخچال، شلف جاادویه و تقسیم‌کننده کشو و کابینت',
  },
  {
    id: 'home-essentials',
    title: 'ابزار آشپزی و منزل',
    shortTitle: 'ابزار منزل',
    description: 'ست کفگیر و ملاقه سیلیکونی، فلاسک و ملزومات کاربردی جهیزیه',
  },
];
