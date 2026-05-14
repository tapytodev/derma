export type Locale = 'tr_TR' | 'en_US';

export interface SeoOrganization {
  name: string;
  logo: string;
  description?: string;
  sameAs?: string[];
  contact?: {
    email?: string;
    telephone?: string;
    address?: string;
  };
}

export interface SeoData {
  siteName: string;
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  siteUrl: string;
  locale: Locale;
  author: string;
  themeColor: string;
  twitter?: {
    handle?: string;
    card?: 'summary' | 'summary_large_image';
  };
  organization?: SeoOrganization;
  routes?: string[];
}

export const seoData: SeoData = {
  siteName: 'Derma Studio',
  title: 'Derma Studio — Cilt Bakımı ve Medikal Estetik Kliniği',
  titleTemplate: '%s · Derma Studio',
  description:
    'Suadiye’de cilt bakımı, lazer, leke ve akne tedavisi, botoks ve dolgu. Sertifikalı cihazlar, uzman doktor kadrosu ve ücretsiz cilt analizi randevusu.',
  keywords: [
    'cilt bakımı suadiye',
    'medikal estetik istanbul',
    'hydrafacial',
    'lazer epilasyon',
    'leke tedavisi',
    'botoks dolgu',
    'dermatoloji kliniği',
  ],
  siteUrl: 'https://derma-studio.tapy.dev',
  locale: 'tr_TR',
  author: 'Derma Studio',
  themeColor: '#7a8f7a',
  twitter: {
    card: 'summary_large_image',
  },
  organization: {
    name: 'Derma Studio',
    logo: '/icon',
    description: 'Suadiye’de premium cilt bakım ve medikal estetik kliniği.',
    sameAs: ['https://instagram.com/dermastudio'],
    contact: {
      email: 'info@dermastudio.com',
      telephone: '+905553334455',
      address: 'Bağdat Caddesi No:212, Suadiye / İstanbul',
    },
  },
  routes: ['/', '/hakkimizda', '/iletisim'],
};
