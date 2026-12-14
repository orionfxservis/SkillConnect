/* ============================================================================
   SkillConnect Shared Business Partners Store & Normalizer
   Used by both the public landing page (/index.html) and Laptop Admin Console.
   ============================================================================ */

function makeSvgLogoDataUri(svgMarkup) {
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgMarkup.trim());
}

export const DEFAULT_BUSINESS_PARTNERS = [
  {
    partnerId: 'partner_orionfx',
    name: 'Orion Fx Services',
    tagline: 'Technology & platform operations partner powering SkillConnect.',
    taglineUr: 'اسکل کنیکٹ پلیٹ فارم کا ٹیکنالوجی اور آپریشنز پارٹنر۔',
    logoData: 'assets/images/mobile/skillconnect_logo.png',
    websiteUrl: 'https://www.skillconnect.orionfx.net/',
    active: true,
    sortOrder: 1
  },
  {
    partnerId: 'partner_karachi_solar',
    name: 'Karachi Solar & Power',
    tagline: 'Solar panels, hybrid inverters & electrical distribution partner.',
    taglineUr: 'سولر پینلز، ہائبرڈ انورٹرز اور برقی سامان کا پارٹنر۔',
    logoData: makeSvgLogoDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 56" fill="none">
        <rect x="4" y="8" width="40" height="40" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
        <circle cx="24" cy="28" r="8" fill="#f59e0b"/>
        <path d="M24 14v4M24 38v4M10 28h4M34 28h4M14 18l3 3M31 35l3 3M34 18l-3 3M17 35l-3 3" stroke="#d97706" stroke-width="2" stroke-linecap="round"/>
        <text x="54" y="27" font-family="Inter,Arial,sans-serif" font-size="14" font-weight="800" fill="#0f172a">KARACHI SOLAR</text>
        <text x="54" y="42" font-family="Inter,Arial,sans-serif" font-size="10.5" font-weight="700" fill="#b45309">&amp; POWER SYSTEMS</text>
      </svg>
    `),
    websiteUrl: '',
    active: true,
    sortOrder: 2
  },
  {
    partnerId: 'partner_gulf_hvac',
    name: 'Gulf HVAC & Fittings',
    tagline: 'Authorized AC spares, plumbing pipes & hardware supplies.',
    taglineUr: 'اے سی پرزہ جات، پلمبنگ پائپس اور ہارڈویئر کا مستند سپلائر۔',
    logoData: makeSvgLogoDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 56" fill="none">
        <rect x="4" y="8" width="40" height="40" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <path d="M24 16v24M14 22l20 12M34 22L14 34" stroke="#1d4ed8" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="24" cy="28" r="3.5" fill="#1e40af"/>
        <text x="54" y="27" font-family="Inter,Arial,sans-serif" font-size="14" font-weight="800" fill="#0f172a">GULF HVAC</text>
        <text x="54" y="42" font-family="Inter,Arial,sans-serif" font-size="10.5" font-weight="700" fill="#1d4ed8">&amp; PLUMBING MART</text>
      </svg>
    `),
    websiteUrl: '',
    active: true,
    sortOrder: 3
  },
  {
    partnerId: 'partner_crescent_print',
    name: 'Crescent Print Studio',
    tagline: 'Commercial visiting cards, panaflex banners & shop branding.',
    taglineUr: 'وزٹنگ کارڈز، پینافلیکس بینرز اور کمرشل پرنٹنگ پارٹنر۔',
    logoData: makeSvgLogoDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 56" fill="none">
        <rect x="4" y="8" width="40" height="40" rx="10" fill="#dcfce7" stroke="#027245" stroke-width="2"/>
        <rect x="13" y="15" width="22" height="10" rx="2" fill="#027245"/>
        <rect x="13" y="27" width="22" height="13" rx="2" fill="#ffffff" stroke="#027245" stroke-width="2"/>
        <path d="M18 32h12M18 36h8" stroke="#027245" stroke-width="1.8" stroke-linecap="round"/>
        <text x="54" y="27" font-family="Inter,Arial,sans-serif" font-size="14" font-weight="800" fill="#0f172a">CRESCENT</text>
        <text x="54" y="42" font-family="Inter,Arial,sans-serif" font-size="10.5" font-weight="700" fill="#027245">PRINT &amp; SIGNAGE</text>
      </svg>
    `),
    websiteUrl: '',
    active: true,
    sortOrder: 4
  }
];

export function sanitizePartnerUrl(rawUrl) {
  const val = String(rawUrl || '').trim().slice(0, 320);
  if (!val) return '';
  if (/^https?:\/\/[^\s]+$/i.test(val)) return val;
  return '';
}

export function sanitizePartnerLogoUrl(rawLogo) {
  const val = String(rawLogo || '').trim();
  if (!val) return '';
  if (
    val.startsWith('data:image/') ||
    val.startsWith('https://') ||
    val.startsWith('http://') ||
    val.startsWith('assets/') ||
    val.startsWith('../assets/')
  ) {
    return val;
  }
  return '';
}

export function normalizePartnerRecord(raw = {}) {
  const cleanId = String(raw.partnerId || raw.id || `partner_${Date.now()}`)
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 80) || `partner_${Date.now()}`;

  return {
    id: cleanId,
    partnerId: cleanId,
    name: String(raw.name || 'Business Partner').trim().slice(0, 100),
    tagline: String(raw.tagline || '').trim().slice(0, 160),
    taglineUr: String(raw.taglineUr || '').trim().slice(0, 160),
    logoData: sanitizePartnerLogoUrl(raw.logoData || raw.logo || ''),
    websiteUrl: sanitizePartnerUrl(raw.websiteUrl || ''),
    active: raw.active !== false,
    sortOrder: Math.max(1, Math.min(1000, Number(raw.sortOrder) || 1)),
    createdAt: raw.createdAt || null,
    updatedAt: raw.updatedAt || null
  };
}
