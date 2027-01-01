'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  hasSensitiveContext,
  isMetaPixelEligiblePath,
  isOfficialProductionHost,
  isValidMetaPixelId,
  META_PIXEL_CONSENT_EVENT,
  META_PIXEL_CONSENT_KEY,
} from './metaPixelPolicy';

type ConsentState = 'unset' | 'granted' | 'denied';

type FbqFn = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  push?: (...args: unknown[]) => void;
  loaded?: boolean;
  version?: string;
  disablePushState?: boolean;
};

declare global {
  interface Window {
    fbq?: FbqFn;
    _fbq?: FbqFn;
  }
}

const SDK_SCRIPT_ID = 'meta-pixel-sdk';
const SDK_URL = 'https://connect.facebook.net/en_US/fbevents.js';

function readStoredConsent(): ConsentState {
  if (typeof window === 'undefined') return 'unset';
  try {
    const value = window.localStorage.getItem(META_PIXEL_CONSENT_KEY);
    if (value === 'granted' || value === 'denied') return value;
  } catch {}
  return 'unset';
}

function isSdkPresent(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.fbq || window._fbq || document.getElementById(SDK_SCRIPT_ID));
}

function teardownMetaSdk() {
  if (typeof window === 'undefined') return;
  try {
    delete window.fbq;
    delete window._fbq;
  } catch {
    window.fbq = undefined;
    window._fbq = undefined;
  }
  document.getElementById(SDK_SCRIPT_ID)?.remove();
}

export function revokeMetaPixelConsent() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(META_PIXEL_CONSENT_KEY, 'denied');
  } catch {}
  const hadSdk = isSdkPresent();
  teardownMetaSdk();
  window.dispatchEvent(new CustomEvent(META_PIXEL_CONSENT_EVENT, { detail: 'denied' }));
  if (hadSdk) {
    window.location.replace(window.location.href);
  }
}

function ensurePixelInitialized(pixelId: string) {
  if (typeof window === 'undefined') return;
  if (!window.fbq) {
    const fbq: FbqFn = function (...args: unknown[]) {
      if (fbq.callMethod) {
        fbq.callMethod(...args);
      } else {
        fbq.queue?.push(args);
      }
    };
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.push = fbq;
    // Prevent fbevents.js from hooking history.pushState on SPA transitions.
    fbq.disablePushState = true;
    window.fbq = fbq;
    if (!window._fbq) window._fbq = fbq;

    window.fbq('set', 'autoConfig', false, pixelId);
    window.fbq('init', pixelId);
  }

  if (!document.getElementById(SDK_SCRIPT_ID)) {
    const script = document.createElement('script');
    script.id = SDK_SCRIPT_ID;
    script.async = true;
    script.src = SDK_URL;
    script.referrerPolicy = 'origin';
    document.head.appendChild(script);
  }
}

export function MetaPixel({ pixelId }: { pixelId?: string }) {
  const pathname = usePathname();
  const isProduction = process.env.NODE_ENV === 'production';
  const validPixelId = isValidMetaPixelId(pixelId) ? pixelId.trim() : null;
  const eligible = isMetaPixelEligiblePath(pathname);

  const [consent, setConsent] = useState<ConsentState>('unset');
  const [hydrated, setHydrated] = useState(false);
  const [hostAllowed, setHostAllowed] = useState(false);
  const [contextSafe, setContextSafe] = useState(false);
  const initializedRef = useRef(false);
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    setConsent(readStoredConsent());
    setHostAllowed(isOfficialProductionHost(window.location.hostname));
    setContextSafe(!hasSensitiveContext(window.location.search, document.referrer));
    setHydrated(true);
  }, [pathname]);

  // Listen for consent revocation across tabs or via revokeMetaPixelConsent().
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== META_PIXEL_CONSENT_KEY) return;
      const next = readStoredConsent();
      setConsent(next);
      if (next !== 'granted' && isSdkPresent()) {
        initializedRef.current = false;
        lastTrackedPathRef.current = null;
        teardownMetaSdk();
        window.location.replace(window.location.href);
      }
    };
    const onConsentEvent = (event: Event) => {
      const detail = (event as CustomEvent<ConsentState>).detail;
      const next = detail === 'granted' || detail === 'denied' ? detail : readStoredConsent();
      setConsent(next);
      if (next !== 'granted') {
        initializedRef.current = false;
        lastTrackedPathRef.current = null;
        if (isSdkPresent()) {
          teardownMetaSdk();
          window.location.replace(window.location.href);
        }
      }
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener(META_PIXEL_CONSENT_EVENT, onConsentEvent);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(META_PIXEL_CONSENT_EVENT, onConsentEvent);
    };
  }, []);

  // Guarantee the SDK never remains active in memory on excluded routes, history navigation, or sensitive context.
  useEffect(() => {
    if (!hydrated) return;
    const enforceBoundary = () => {
      const currentEligible =
        isMetaPixelEligiblePath(window.location.pathname) &&
        isOfficialProductionHost(window.location.hostname) &&
        !hasSensitiveContext(window.location.search, document.referrer);
      if (!currentEligible && isSdkPresent()) {
        initializedRef.current = false;
        lastTrackedPathRef.current = null;
        teardownMetaSdk();
        window.location.replace(window.location.href);
      }
    };

    enforceBoundary();
    window.addEventListener('popstate', enforceBoundary);
    return () => window.removeEventListener('popstate', enforceBoundary);
  }, [hydrated, eligible, hostAllowed, contextSafe, pathname]);

  // Force a full document load before entering any excluded route or sensitive query while SDK is active.
  useEffect(() => {
    if (!hydrated || !isProduction || !validPixelId || !hostAllowed || !eligible || !contextSafe || consent !== 'granted') {
      return;
    }

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target as Element | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor || (anchor.target && anchor.target !== '_self')) return;

      let nextUrl: URL;
      try {
        nextUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (nextUrl.origin !== window.location.origin) return;
      if (
        !isMetaPixelEligiblePath(nextUrl.pathname) ||
        hasSensitiveContext(nextUrl.search, window.location.href)
      ) {
        event.preventDefault();
        initializedRef.current = false;
        lastTrackedPathRef.current = null;
        teardownMetaSdk();
        window.location.assign(nextUrl.href);
      }
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [hydrated, isProduction, validPixelId, hostAllowed, eligible, contextSafe, consent]);

  useEffect(() => {
    if (!hydrated || !isProduction || !validPixelId || !hostAllowed || !eligible || !contextSafe || consent !== 'granted') {
      return;
    }

    if (!initializedRef.current) {
      ensurePixelInitialized(validPixelId);
      initializedRef.current = true;
    }

    if (pathname && lastTrackedPathRef.current !== pathname) {
      lastTrackedPathRef.current = pathname;
      window.fbq?.('track', 'PageView');
    }
  }, [hydrated, isProduction, validPixelId, hostAllowed, eligible, contextSafe, consent, pathname]);

  if (!hydrated || !isProduction || !validPixelId || !hostAllowed || !eligible || !contextSafe || consent !== 'unset') {
    return null;
  }

  const choose = (next: 'granted' | 'denied') => {
    try {
      window.localStorage.setItem(META_PIXEL_CONSENT_KEY, next);
    } catch {}
    setConsent(next);
  };

  return (
    <aside
      role="region"
      aria-label="Preferencias de cookies"
      className="fixed bottom-4 left-4 z-40 max-w-sm rounded-xl border border-[#D9D1B9] bg-[#FAF7E8] p-4 text-xs text-[#23312C] shadow-lg"
    >
      <p className="leading-relaxed">
        Usamos cookies de medición comercial solo en páginas generales de la tienda si aceptas.
      </p>
      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => choose('denied')}
          className="rounded-lg border border-[#D9D1B9] px-3 py-1.5 font-semibold text-[#23312C] hover:bg-[#F4EFD6]"
        >
          Rechazar
        </button>
        <button
          type="button"
          onClick={() => choose('granted')}
          className="rounded-lg bg-[#285F50] px-3 py-1.5 font-semibold text-[#FAF7E8] hover:bg-[#23312C]"
        >
          Aceptar
        </button>
      </div>
    </aside>
  );
}
