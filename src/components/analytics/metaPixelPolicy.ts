export const META_PIXEL_CONSENT_KEY = 'hel_meta_pixel_consent';
export const META_PIXEL_CONSENT_EVENT = 'hel-meta-consent-change';

const EXACT_ELIGIBLE_PATHS = new Set([
  '/',
  '/tienda',
]);

const OFFICIAL_PRODUCTION_HOSTS = new Set([
  'www.herbolariaenlinea.net',
  'herbolariaenlinea.net',
]);

const SENSITIVE_TERMS_PATTERN =
  /diabetes|glucosa|c[aá]ncer|tumor|quimioterapia|renal|ri[nñ]ones|creatinina|enfermedad|padecimiento|tratamiento|diagn[oó]stico|s[ií]ntoma|medicamento/i;

const SENSITIVE_QUERY_PARAM_PATTERN =
  /(?:^|[?&])(?:q|search|email|correo|tel|phone|telefono|nombre|name|direccion|address|token|order)=/i;

const EXCLUDED_REFERRER_PATH_PATTERN =
  /\/(?:landing|enfermedades|conocer-moronel|blog|operaciones|mi-cuenta|checkout|carrito|pedido|rastrear-pedido|contacto)(?:\/|$|\?|#)/i;

export function isMetaPixelEligiblePath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return EXACT_ELIGIBLE_PATHS.has(normalized);
}

export function isOfficialProductionHost(hostname: string | null | undefined): boolean {
  if (!hostname) return false;
  return OFFICIAL_PRODUCTION_HOSTS.has(hostname.trim().toLowerCase());
}

export function hasSensitiveContext(
  search: string | null | undefined,
  referrer: string | null | undefined,
): boolean {
  const safeSearch = typeof search === 'string' ? search : '';
  const safeReferrer = typeof referrer === 'string' ? referrer : '';

  if (safeSearch) {
    let decodedSearch = safeSearch;
    try {
      decodedSearch = decodeURIComponent(safeSearch);
    } catch {}
    if (
      SENSITIVE_QUERY_PARAM_PATTERN.test(safeSearch) ||
      SENSITIVE_TERMS_PATTERN.test(decodedSearch)
    ) {
      return true;
    }
  }

  if (safeReferrer) {
    let decodedReferrer = safeReferrer;
    try {
      decodedReferrer = decodeURIComponent(safeReferrer);
    } catch {}
    if (
      EXCLUDED_REFERRER_PATH_PATTERN.test(safeReferrer) ||
      SENSITIVE_TERMS_PATTERN.test(decodedReferrer)
    ) {
      return true;
    }
  }

  return false;
}

export function isValidMetaPixelId(pixelId: string | undefined): pixelId is string {
  return typeof pixelId === 'string' && /^\d{5,20}$/.test(pixelId.trim());
}
