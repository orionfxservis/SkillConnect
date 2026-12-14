/* ============================================================================
   SkillConnect Dedicated /business-partners/ Page — Bilingual & Live Sync
   Repository: https://github.com/orionfxservis/SkillConnect
   Developer: Orion Fx / Orion Fx Services (support@skillconnect.orionfx.net)
   ============================================================================ */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import {
  getFirestore,
  collection,
  getDocs,
  query,
  where
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';
import { DEFAULT_BUSINESS_PARTNERS, normalizePartnerRecord } from './partners-data.js';
import { getSavedLanguage, saveLanguage } from './landing-i18n.js';
import { installMediaFallbackListener, resolveMediaSource } from './media-fallback.js';

installMediaFallbackListener();

const FIRESTORE_DATABASE_ID = 'ai-studio-android-fixnear-1e2833ef-438f-432a-bea1-b8878edb9181';
const FIREBASE_CONFIG = {
  apiKey: ['AIzaSyA3zNX52L', 'BpQet-dUO44PWUa9J5rDjRM9g'].join(''),
  authDomain: 'gen-lang-client-0658779700.firebaseapp.com',
  projectId: 'gen-lang-client-0658779700',
  storageBucket: 'gen-lang-client-0658779700.firebasestorage.app',
  messagingSenderId: '507428043401',
  appId: '1:507428043401:android:4e78827ed0ad239ca6a458'
};

const PAGE_COPY = {
  en: {
    metaTitle: 'SkillConnect Official Business Partners in Karachi, Pakistan',
    metaDesc:
      'Explore SkillConnect’s official business partners in Karachi, including trusted local suppliers, technical distributors, service providers, and leading brands.',
    brandTag: 'Find • Hire • Get It Done',
    navServices: 'Services',
    navPros: 'For Professionals',
    navHow: 'How It Works',
    navBlog: 'Blog',
    backHome: '← Main Page',
    downloadApp: 'Download App',
    heroEyebrow: 'Karachi Partner Network • Orion Fx Services',
    heroH1: 'Official Business Partners',
    heroLead:
      'Discover SkillConnect’s official business partners in Karachi, Pakistan. We collaborate with trusted local suppliers, technical distributors, service providers, and established brands to connect customers with reliable products and professional services.',
    seoH2: 'Official Business Partners in Karachi',
    seoSub:
      'Every partner below is approved and maintained from the SkillConnect Admin Console with official branding, logo, and business description.',
    searchPh: 'Search partners by name or specialty...',
    emptyMsg: 'No matching official business partners found.',
    visitSite: 'Visit Website →',
    ctaHeading: 'Become an Official SkillConnect Partner',
    ctaDesc:
      'Supply electrical gear, solar hardware, HVAC spares, plumbing tools, printing, or local services in Karachi? Feature your brand logo and description here.',
    ctaBtn: 'Contact Partner Team',
    footerDesc:
      'Platform connecting customers in Karachi with local technicians, skilled tradespeople, printing services, and independent Advocates. Developed by Orion Fx / Orion Fx Services.',
    btnWhatsapp: 'Whatsapp',
    btnGotoTop: 'Goto Top',
    btnOnlineSupport: 'Online Support',
    footerEndTitle: 'End of Official Business Partners',
    footerCopyright: '© 2026 SkillConnect – Orion Fx. All rights reserved.',
    toastLang: 'Language switched to English'
  },
  ur: {
    metaTitle: 'کراچی، پاکستان میں SkillConnect کے کاروباری شراکت دار',
    metaDesc:
      'کراچی میں SkillConnect کے آفیشل کاروباری شراکت داروں کو دیکھیں، جن میں قابلِ اعتماد مقامی سپلائرز، ٹیکنیکل ڈسٹری بیوٹرز، سروس فراہم کرنے والے ادارے اور معروف برانڈز شامل ہیں۔',
    brandTag: 'تلاش کریں • بک کریں • کام کروائیں',
    navServices: 'خدمات',
    navPros: 'ماہرین کے لیے',
    navHow: 'طریقہ کار',
    navBlog: 'بلاگ',
    backHome: '← مرکزی صفحہ',
    downloadApp: 'ایپ ڈاؤن لوڈ',
    heroEyebrow: 'کراچی پارٹنر نیٹ ورک • Orion Fx Services',
    heroH1: 'آفیشل کاروباری شراکت دار',
    heroLead:
      'کراچی، پاکستان میں SkillConnect کے آفیشل کاروباری شراکت داروں کو دریافت کریں۔ ہم قابلِ اعتماد مقامی سپلائرز، ٹیکنیکل ڈسٹری بیوٹرز، سروس فراہم کرنے والے اداروں اور معروف برانڈز کے ساتھ اشتراک کرتے ہیں تاکہ صارفین کو معیاری مصنوعات اور قابلِ اعتماد پیشہ ورانہ خدمات تک رسائی فراہم کی جا سکے۔',
    seoH2: 'کراچی میں SkillConnect کے آفیشل کاروباری شراکت دار',
    seoSub:
      'ذیل میں موجود ہر پارٹنر کو SkillConnect ایڈمن کنسول سے کمپنی کے لوگو، نام اور مختصر تفصیل کے ساتھ شامل اور منظم کیا جاتا ہے۔',
    searchPh: 'پارٹنر کا نام یا شعبہ تلاش کریں...',
    emptyMsg: 'کوئی مماثل آفیشل کاروباری شراکت دار نہیں ملا۔',
    visitSite: 'ویب سائٹ دیکھیں ←',
    ctaHeading: 'SkillConnect کے آفیشل کاروباری پارٹنر بنیں',
    ctaDesc:
      'اگر آپ کراچی میں الیکٹریکل، سولر، اے سی، پلمبنگ، پرنٹنگ یا مقامی سروسز فراہم کرتے ہیں تو اپنا برانڈ لوگو اور تعارف یہاں شامل کروائیں۔',
    ctaBtn: 'پارٹنر ٹیم سے رابطہ کریں',
    footerDesc:
      'کراچی میں صارفین اور مقامی ٹیکنیشنز، ہنر مند افراد، پرنٹنگ سروسز اور آزاد وکلاء کو جوڑنے والا پلیٹ فارم۔ Orion Fx / Orion Fx Services کی پیشکش۔',
    btnWhatsapp: 'واٹس ایپ',
    btnGotoTop: 'اوپر جائیں',
    btnOnlineSupport: 'آن لائن سپورٹ',
    footerEndTitle: 'آفیشل بزنس پارٹنرز کا اختتام',
    footerCopyright: '© 2026 SkillConnect – Orion Fx۔ جملہ حقوق محفوظ ہیں۔',
    toastLang: 'زبان اردو میں تبدیل ہو گئی ہے'
  }
};

let currentLang = getSavedLanguage();
let partnersList = DEFAULT_BUSINESS_PARTNERS.map((p) => normalizePartnerRecord(p));

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolvePageAsset(rawPath) {
  const val = String(rawPath || '').trim();
  if (!val) return '';
  if (val.startsWith('assets/')) return '../' + val;
  return val;
}

function partnerMonogram(name) {
  const words = String(name || 'BP').trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return String(name || 'BP').slice(0, 2).toUpperCase();
}

function showToast(msg) {
  const el = document.getElementById('partnersToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function renderPartnersGrid() {
  const grid = document.getElementById('partnersDirectoryGrid');
  if (!grid) return;
  const copy = PAGE_COPY[currentLang] || PAGE_COPY.en;
  const q = String(document.getElementById('partnerSearchInput')?.value || '').trim().toLowerCase();

  const filtered = partnersList
    .filter((p) => p.active !== false)
    .filter((p) => {
      if (!q) return true;
      return [p.name, p.tagline, p.taglineUr].join(' ').toLowerCase().includes(q);
    })
    .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));

  if (!filtered.length) {
    grid.innerHTML = `<div class="partners-empty-note">${esc(copy.emptyMsg)}</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((partner) => {
      const tagline =
        currentLang === 'ur' && partner.taglineUr ? partner.taglineUr : partner.tagline;
      const logoMedia = resolveMediaSource(partner.logoData, { prefix: '../' });
      const logoMarkup = logoMedia.primary
        ? `<img src="${esc(logoMedia.primary)}"${logoMedia.fallback ? ` data-gh-fallback="${esc(logoMedia.fallback)}"` : ''} alt="${esc(partner.name)} logo" loading="lazy" />`
        : `<span class="partner-logo-monogram" aria-hidden="true">${esc(partnerMonogram(partner.name))}</span>`;
      const inner = `
        <div class="partner-logo-frame">${logoMarkup}</div>
        <div class="partner-card-body">
          <h3 class="partner-name">${esc(partner.name)}</h3>
          ${tagline ? `<p class="partner-tagline">${esc(tagline)}</p>` : ''}
          ${
            partner.websiteUrl
              ? `<span style="margin-top:4px;font-size:12px;font-weight:700;color:var(--sc-emerald-700);">${esc(copy.visitSite)}</span>`
              : ''
          }
        </div>
      `;
      if (partner.websiteUrl) {
        return `<a href="${esc(partner.websiteUrl)}" target="_blank" rel="noopener noreferrer" class="partner-card">${inner}</a>`;
      }
      return `<article class="partner-card">${inner}</article>`;
    })
    .join('');
}

function applyPageLanguage(lang, announce = false) {
  currentLang = lang === 'ur' ? 'ur' : 'en';
  saveLanguage(currentLang);
  const copy = PAGE_COPY[currentLang];

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ur' ? 'rtl' : 'ltr';
  document.title = copy.metaTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', copy.metaDesc);

  document.querySelectorAll('.lang-toggle-btn[data-lang]').forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  document.querySelectorAll('[data-page-i18n]').forEach((el) => {
    const key = el.dataset.pageI18n;
    if (copy[key]) el.textContent = copy[key];
  });

  document.querySelectorAll('[data-page-i18n-title]').forEach((el) => {
    const key = el.dataset.pageI18nTitle;
    if (copy[key]) {
      el.setAttribute('title', copy[key]);
      el.setAttribute('aria-label', copy[key]);
    }
  });

  const searchInput = document.getElementById('partnerSearchInput');
  if (searchInput) searchInput.setAttribute('placeholder', copy.searchPh);

  renderPartnersGrid();
  if (announce) showToast(copy.toastLang);
}

async function syncPartnersFromFirestore() {
  try {
    const app = initializeApp(FIREBASE_CONFIG, 'skillconnect-partners-page');
    const db = getFirestore(app, FIRESTORE_DATABASE_ID);
    const snap = await getDocs(query(collection(db, 'business_partners'), where('active', '==', true)));
    if (!snap.empty) {
      const live = snap.docs
        .map((d) => normalizePartnerRecord({ id: d.id, ...d.data() }))
        .filter((p) => p.active !== false)
        .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));
      if (live.length) {
        partnersList = live;
        renderPartnersGrid();
      }
    }
  } catch (_) {
    // Keep default fallback list cleanly if offline
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggleBtn');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  navToggle?.addEventListener('click', () => {
    const open = mobileDrawer?.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  document.querySelectorAll('.lang-toggle-btn[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang === 'ur' ? 'ur' : 'en';
      if (next !== currentLang) applyPageLanguage(next, true);
    });
  });

  document.getElementById('partnerSearchInput')?.addEventListener('input', renderPartnersGrid);
  document.getElementById('footerGotoTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  applyPageLanguage(currentLang, false);
  syncPartnersFromFirestore();
});
