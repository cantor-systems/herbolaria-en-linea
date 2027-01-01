import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { StorefrontDraftsProvider } from '@/context/StorefrontDraftsContext';
import { STORE_CONFIG } from '@/config/store';
import { metadataBase, SITE_NAME, SITE_URL } from '@/lib/site';
import { StoreAnalytics } from '@/components/analytics/StoreAnalytics';
import { MetaPixel } from '@/components/analytics/MetaPixel';

const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const clarityProjectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const websiteStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
};
const organizationStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: STORE_CONFIG.storeName,
  url: SITE_URL,
};

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: {
    default: 'Herbolaria en Línea | Productos herbolarios en México',
    template: `%s | ${SITE_NAME}`,
  },
  description: 'Compra productos herbolarios en línea y encuentra distintas marcas, categorías y presentaciones con envío en México.',
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    siteName: SITE_NAME,
    title: 'Herbolaria en Línea | Productos herbolarios en México',
    description: 'Compra productos herbolarios en línea de distintas marcas y categorías, con envío en México.',
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData) }}
        />
      </head>
      <body className="bg-[#FAF7E8] text-[#23312C] antialiased min-h-screen flex flex-col justify-between selection:bg-[#285F50] selection:text-[#FAF7E8]">
        <StorefrontDraftsProvider>
          <CartProvider>{children}</CartProvider>
        </StorefrontDraftsProvider>
        {(googleAnalyticsId || clarityProjectId) && (
          <StoreAnalytics googleAnalyticsId={googleAnalyticsId} clarityProjectId={clarityProjectId} />
        )}
        {metaPixelId && <MetaPixel pixelId={metaPixelId} />}
      </body>
    </html>
  );
}
