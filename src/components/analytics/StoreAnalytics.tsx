'use client';

import { GoogleAnalytics } from '@next/third-parties/google';
import { usePathname } from 'next/navigation';
import { Clarity } from './Clarity';

export function StoreAnalytics({ googleAnalyticsId, clarityProjectId }: {
  googleAnalyticsId?: string;
  clarityProjectId?: string;
}) {
  const path = usePathname();
  if (!path || path === '/landing' || path.startsWith('/landing/')) return null;

  return (
    <>
      {googleAnalyticsId && <GoogleAnalytics gaId={googleAnalyticsId} />}
      <Clarity projectId={clarityProjectId} />
    </>
  );
}
