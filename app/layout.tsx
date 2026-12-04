import type { Metadata, Viewport } from 'next';
import {
  Cormorant_Garamond,
  Montserrat,
  Inter,
  Cairo,
} from 'next/font/google';
import {
  SITE_URL,
  SITE_NAME,
  SITE_NAME_AR,
  DEFAULT_OG_IMAGE,
  GOOGLE_VERIFICATION,
  SOCIAL_LINKS,
} from './lib/seo';
import './globals.css';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { LanguageProvider } from './context/LanguageContext';
import CartDrawer from './components/CartDrawer';
import MetaPixelTracker from './components/MetaPixelTracker';
import { SpeedInsights } from '@vercel/speed-insights/next';

// ── next/font: optimized font weights and swap display ──
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal'],
  variable: '--font-cormorant',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-inter',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cairo',
  display: 'swap',
});

// ── Viewport ─────────────────────────────────
export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

// ── Global Metadata ───────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    // Home page: "Verde Perfumes"
    default: SITE_NAME,
    // Product pages: "Fortis Rex | Verde Perfumes"
    template: `%s | ${SITE_NAME}`,
  },

  description:
    'VERDE Perfumes — متجر عطور فاخرة ونيش في مصر. تشكيلة Extrait de Parfum بتركيبات حصرية للرجال والنساء. توصيل سريع لجميع محافظات مصر من verdepefumes.com',

  keywords: [
    // Primary brand name searches and common typos/variations
    'VERDE Perfumes',
    'VERDE Perfume',
    'VERDE',
    'Verde Parfums',
    'Verde Parfum',
    'verde perfumes egypt',
    'verdepefumes',
    'verde pefumes',
    'verd perfumes',
    'verde parfume',
    'verdi perfumes',
    'virdy perfumes',
    'verdeegypt',
    // Arabic brand searches & variations
    'فيردي',
    'فيردى',
    'عطور فيردي',
    'عطور فيردى',
    'فيردي عطور',
    'فيردى عطور',
    'عطر فيردي',
    'عطر فيردى',
    'براند فيردي',
    'براند فيردى',
    'برفانات فيردي',
    'برفان فيردي',
    'برفانات فيردى',
    'برفان فيردى',
    'عطورات فيردي',
    'موقع فيردي',
    'موقع عطور فيردي',
    'متجر فيردي',
    'متجر فيردي للعطور',
    'عطور فيردي مصر',
    'براند عطور فيردي',
    'شركة فيردي للعطور',
    'عطور مستوحاة فيردي',
    'بوكس استكشاف فيردي',
    'ديسكفري بوكس فيردي',
    'VERDE عطور',
    'عطور VERDE',
    'براند عطور مصر',
    'عطور فاخرة مصر',
    // Category searches
    'عطور نيش مصر',
    'بدائل عطور نيش مصر',
    'عطور مستوحاة مصر',
    'Extrait de Parfum مصر',
    'Perfumes Egypt',
    'متجر عطور اونلاين مصر',
    'عطور فاخرة',
    'عطور مصر',
    'برفانات رجالي مصر',
    'برفانات نسائية مصر',
    'عطور للجنسين مصر',
    'شراء عطور أونلاين مصر',
  ],

  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  // Canonical always points to the new domain
  alternates: {
    canonical: SITE_URL,
  },

  verification: {
    google: GOOGLE_VERIFICATION,
    other: {
      'facebook-domain-verification': '6ehl53cjmzka0aq8o8bf7xtfdl50j7',
    },
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  openGraph: {
    title: SITE_NAME,
    description:
      'VERDE Perfumes — عطور Extrait de Parfum فاخرة بتركيبات حصرية للرجال والنساء. توصيل لجميع محافظات مصر.',
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'ar_EG',
    alternateLocale: ['en_US'],
    type: 'website',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1086,
        height: 1448,
        alt: SITE_NAME,
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description:
      'VERDE Perfumes — عطور Extrait de Parfum فاخرة بتركيبات حصرية للرجال والنساء في مصر.',
    images: [DEFAULT_OG_IMAGE],
  },

  // Icons are auto-detected by Next.js App Router from files placed directly
  // in the app/ directory: favicon.ico, icon.png, apple-icon.png
  // No manual icons config needed — that would override the app/ files.
};

// ── JSON-LD Structured Data ───────────────────
const jsonLdSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    // Organization — tells Google exactly who VERDE Perfumes is
    {
      '@type': ['Organization', 'Brand', 'Store'],
      '@id': `${SITE_URL}/#organization`,
      name: 'VERDE Perfumes',
      alternateName: [
        'VERDE',
        'VERDE PARFUMS',
        'Verde Perfume',
        'Verde Parfum',
        'Verde Pefumes',
        'Verde Egypt',
        'فيردي',
        'فيردى',
        'عطور فيردي',
        'عطور فيردى',
        'فيردي عطور',
        'براند فيردي',
        'برفانات فيردي',
        'برفان فيردي',
        'متجر فيردي للعطور',
        'موقع عطور فيردي',
        'عطور فيردي مصر',
      ],
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon-512.png`,
        width: 512,
        height: 512,
      },
      description:
        'VERDE Perfumes هي علامة تجارية مصرية متخصصة في عطور Extrait de Parfum الفاخرة وعطور النيش، مع توصيل لجميع محافظات مصر.',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: '+201112333598',
        areaServed: 'EG',
        availableLanguage: ['Arabic', 'English'],
      },
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'EG',
        addressRegion: 'Cairo',
      },
      sameAs: [
        SOCIAL_LINKS.instagram,
        SOCIAL_LINKS.facebook,
        SOCIAL_LINKS.tiktok,
        SOCIAL_LINKS.whatsapp,
      ],
    },
    // WebSite identifies the official site name. Google chooses sitelinks
    // automatically from the real navigation and crawlable internal links.
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'VERDE Perfumes',
      description:
        'VERDE Perfumes — عطور فاخرة ونيش في مصر. Extrait de Parfum حصري.',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
      inLanguage: ['ar-EG', 'en-US'],
    },
    // SiteNavigationElement — Guides Google for generating Sitelinks
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#navigation`,
      name: 'Main Navigation Menu',
      itemListElement: [
        {
          '@type': 'SiteNavigationElement',
          position: 1,
          name: 'الكتالوج',
          description: 'تشكيلة عطور VERDE الفاخرة Extrait de Parfum',
          url: `${SITE_URL}/catalog`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 2,
          name: 'تواصل معنا',
          description: 'التواصل مع فريق VERDE للعطور',
          url: `${SITE_URL}/contact`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 3,
          name: 'Fortis Rex',
          description: 'العطر الأكثر مبيعاً والأعلى فخامة من فيردي',
          url: `${SITE_URL}/products/fortis-rex`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 4,
          name: 'Sultan Doré',
          description: 'عطر نيش عنبري ودافئ للجنسين',
          url: `${SITE_URL}/products/sultan-dore`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 5,
          name: 'Marin Bleu',
          description: 'عطر أروماتك منعش وبحري',
          url: `${SITE_URL}/products/marin-bleu`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 6,
          name: 'Frost Line',
          description: 'عطر بارد ومنعش للحضور المميز',
          url: `${SITE_URL}/products/frost-line`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 7,
          name: 'Blanc Pur',
          description: 'عطر نقي وأنيق للاستخدام اليومي الراقي',
          url: `${SITE_URL}/products/blanc-pur`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 8,
          name: 'Mangue Épicée',
          description: 'عطر استوائي مبهر وجذاب',
          url: `${SITE_URL}/products/mangue-epicee`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 9,
          name: 'Cavaro',
          description: 'عطر شرقي فاخر مستوحى من لايتون',
          url: `${SITE_URL}/products/cavaro`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 10,
          name: 'Rexon',
          description: 'عطر شرقي دافئ مستوحى من الثائر',
          url: `${SITE_URL}/products/rexon`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 11,
          name: 'Incenso',
          description: 'عطر بخوري مهيب مستوحى من إنترلود 53',
          url: `${SITE_URL}/products/incenso`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 12,
          name: 'Velor',
          description: 'عطر أرستقراطي بودري مستوحى من ديور هوم إنتنس',
          url: `${SITE_URL}/products/velor`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 13,
          name: 'Solvér',
          description: 'تحفة إيطالية فاخرة مستوحاة من ناكسوس',
          url: `${SITE_URL}/products/solver`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 14,
          name: 'Summer Discover Box',
          description: 'مجموعة استكشاف عينات عطور فيردي الصيفية الفاخرة',
          url: `${SITE_URL}/products/discover-box`,
        },
        {
          '@type': 'SiteNavigationElement',
          position: 15,
          name: 'Winter Discover Box',
          description: 'مجموعة استكشاف عينات عطور فيردي الشتوية الفاخرة',
          url: `${SITE_URL}/products/winter-discover-box`,
        },
      ],
    },
  ],
};

// ── Root Layout ───────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // TODO: Old secondary pixel 1775291800408154 removed; using single dataset 2318055825266250
  const pixelId = (process.env.NEXT_PUBLIC_META_PIXEL_ID || '2318055825266250').split(',')[0].trim();
  const metaConsentRequired = process.env.NEXT_PUBLIC_META_REQUIRE_CONSENT === 'true';

  return (
    // Default lang/dir are set here; LanguageContext updates them client-side.
    <html
      lang="ar"
      dir="rtl"
      className={`${cormorant.variable} ${montserrat.variable} ${inter.variable} ${cairo.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
        {/* ── Meta Pixel Base Code (PageView + eventID fired by MetaPixelTracker for CAPI deduplication) ── */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
              if (${metaConsentRequired} && !/(?:^|;\\s*)verde_meta_consent=granted(?:;|$)/.test(document.cookie)) return;
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq.disablePushState = true;
              fbq.allowDuplicatePageViews = true;
              fbq('set', 'smartSetup', false, '${pixelId}');
              fbq('optOut', '${pixelId}', 'ESTRuleEngine');
              fbq('optOut', '${pixelId}', 'InferredEvents');
              fbq('optOut', '${pixelId}', 'SmartSetupSelfSupervisedRule');
              fbq('optOut', '${pixelId}', 'IWLParameters');
              fbq('optOut', '${pixelId}', 'IWLBootstrapper');
              (function(){
                try {
                  var m = document.cookie.match(/(?:^|;\\s*)_verde_eid=([^;]*)/);
                  var eid = m ? decodeURIComponent(m[1]) : '';
                  if (!eid) {
                    eid = (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function')
                      ? crypto.randomUUID()
                      : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c){var r=Math.random()*16|0,v=c==='x'?r:(r&0x3)|0x8;return v.toString(16);});
                    var sec = location.protocol === 'https:' ? '; Secure' : '';
                    document.cookie = '_verde_eid=' + encodeURIComponent(eid) + '; max-age=31536000; path=/; SameSite=Lax' + sec;
                  }
                  var initData = { external_id: eid, country: 'eg' };
                  window.__verdeAmKey = JSON.stringify(initData);
                  fbq('init', '${pixelId}', initData);
                } catch (e) {
                  fbq('init', '${pixelId}');
                }
              })();
              })();
            `,
          }}
        />
        {!metaConsentRequired && <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>}
      </head>
      <body>
        <MetaPixelTracker />
        <AuthProvider>
          <LanguageProvider>
            <CartProvider>
              <FavoritesProvider>
                {children}
                <CartDrawer />
              </FavoritesProvider>
            </CartProvider>
          </LanguageProvider>
        </AuthProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
