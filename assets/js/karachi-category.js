/* ============================================================================
   SkillConnect Karachi Category Pages Controller
   Handles navigation drawer, FAQ accordion, direct APK download resolution,
   and optional live verified provider count sync from shared Firestore.
   ============================================================================ */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import {
  getFirestore,
  collection,
  getDocs,
  query,
  where
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';
import { getSavedLanguage, saveLanguage } from './landing-i18n.js';
import { KARACHI_SHARED_UR, applyKarachiLanguage } from './karachi-i18n.js';

const APK_RELATIVE_PATH = '../../assets/Android_APK/SkillConnect.apk';
const DIRECT_RELEASE_APK_URL =
  'https://github.com/orionfxservis/SkillConnect/releases/latest/download/SkillConnect.apk';
const GITHUB_RELEASES_API = 'https://api.github.com/repos/orionfxservis/SkillConnect/releases?per_page=8';
const FIRESTORE_DATABASE_ID = 'ai-studio-android-fixnear-1e2833ef-438f-432a-bea1-b8878edb9181';

const FIREBASE_CONFIG = {
  apiKey: ['AIzaSyA3zNX52L', 'BpQet-dUO44PWUa9J5rDjRM9g'].join(''),
  authDomain: 'gen-lang-client-0658779700.firebaseapp.com',
  projectId: 'gen-lang-client-0658779700',
  storageBucket: 'gen-lang-client-0658779700.firebasestorage.app',
  messagingSenderId: '507428043401',
  appId: '1:507428043401:android:4e78827ed0ad239ca6a458'
};

let currentLang = getSavedLanguage();
let liveVerifiedCount = null;

function showToast(msg) {
  const el = document.getElementById('categoryToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add('hidden'), 2800);
}

function pickBestApkAsset(releases) {
  if (!Array.isArray(releases)) return null;
  const published = releases.filter((r) => r && !r.draft && Array.isArray(r.assets));
  for (const rel of published) {
    const apks = rel.assets.filter((a) =>
      String(a?.name || '')
        .toLowerCase()
        .endsWith('.apk')
    );
    if (apks.length) {
      return apks.find((a) => a.name.toLowerCase() === 'skillconnect.apk') || apks[0];
    }
  }
  return null;
}

function renderLiveCountBadge() {
  const textEl = document.getElementById('catLiveSyncText');
  if (!textEl || !(liveVerifiedCount > 0)) return;
  if (currentLang === 'ur') {
    textEl.textContent = `ایپ میں ${liveVerifiedCount} تصدیق شدہ ماہرین دستیاب`;
  } else {
    textEl.textContent = `${liveVerifiedCount} Verified Pro${liveVerifiedCount === 1 ? '' : 's'} Listed in App`;
  }
}

async function syncCategoryProviderStatus(categoryId) {
  const badge = document.getElementById('catLiveSyncBadge');
  const textEl = document.getElementById('catLiveSyncText');
  if (!badge || !textEl || !categoryId) return;

  try {
    const app = initializeApp(FIREBASE_CONFIG, `skillconnect-cat-${categoryId}`);
    const db = getFirestore(app, FIRESTORE_DATABASE_ID);
    const techSnap = await getDocs(
      query(
        collection(db, 'technicians'),
        where('listed', '==', true),
        where('categoryId', '==', categoryId)
      )
    );
    const count = techSnap.size;
    if (count > 0) {
      liveVerifiedCount = count;
      renderLiveCountBadge();
    }
  } catch (_) {
    // Keep default verified label gracefully on offline or blocked network
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const categoryId = document.body.dataset.categoryId || '';

  const navToggle = document.getElementById('navToggleBtn');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  navToggle?.addEventListener('click', () => {
    const open = mobileDrawer?.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mobileDrawer?.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => mobileDrawer.classList.remove('open'))
  );

  // Language toggle in header
  const switchLang = (lang, announce = false) => {
    currentLang = lang === 'ur' ? 'ur' : 'en';
    saveLanguage(currentLang);
    applyKarachiLanguage(currentLang, categoryId, { liveCountLoaded: liveVerifiedCount > 0 });
    renderLiveCountBadge();
    if (announce) {
      showToast(currentLang === 'ur' ? KARACHI_SHARED_UR.toastUr : KARACHI_SHARED_UR.toastEn);
    }
  };

  document.querySelectorAll('.lang-toggle-btn[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang === 'ur' ? 'ur' : 'en';
      if (next !== currentLang) switchLang(next, true);
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const isOpen = item?.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach((el) => el.classList.remove('open'));
      if (item && !isOpen) item.classList.add('open');
    });
  });

  // Resolve direct APK link cleanly without dead 404 navigation
  let resolvedApkHref = DIRECT_RELEASE_APK_URL;
  let apkStatus = 'checking';

  const setApkHref = (url, status) => {
    resolvedApkHref = url;
    apkStatus = status;
    document.querySelectorAll('.apk-direct-download').forEach((btn) => {
      btn.setAttribute('href', url);
      btn.setAttribute('download', 'SkillConnect.apk');
    });
  };

  const resolveApk = (async () => {
    try {
      const headRes = await fetch(APK_RELATIVE_PATH, { method: 'HEAD', cache: 'no-store' });
      const ct = String(headRes.headers.get('content-type') || '').toLowerCase();
      if (headRes.ok && !ct.includes('text/html')) {
        setApkHref(APK_RELATIVE_PATH, 'found');
        return;
      }
    } catch (_) {
      // Ignore HEAD failures and check GitHub Releases next
    }

    try {
      const apiRes = await fetch(GITHUB_RELEASES_API, {
        headers: { Accept: 'application/vnd.github+json' },
        cache: 'no-store'
      });
      if (apiRes.ok) {
        const releases = await apiRes.json();
        const asset = pickBestApkAsset(releases);
        if (asset?.browser_download_url) {
          setApkHref(asset.browser_download_url, 'found');
          return;
        }
        setApkHref('../../index.html#download', 'missing');
        return;
      }
      if (apiRes.status === 404) {
        setApkHref('../../index.html#download', 'missing');
        return;
      }
    } catch (_) {
      // Fallback
    }

    setApkHref(DIRECT_RELEASE_APK_URL, 'unknown');
  })();

  document.querySelectorAll('.apk-direct-download').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      await resolveApk;
      if (apkStatus === 'missing') {
        showToast(
          currentLang === 'ur'
            ? 'APK دستیابی کے لیے ڈاؤن لوڈ سیکشن دیکھیں۔'
            : 'Visit our Download section for APK availability.'
        );
        window.location.href = '../../index.html#download';
        return;
      }
      showToast(
        currentLang === 'ur'
          ? 'SkillConnect.apk ڈاؤن لوڈ شروع ہو رہی ہے...'
          : 'Starting SkillConnect.apk download...'
      );
      const link = document.createElement('a');
      link.href = resolvedApkHref;
      link.download = 'SkillConnect.apk';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      link.remove();
    });
  });

  document.getElementById('footerGotoTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  switchLang(currentLang, false);
  if (categoryId) {
    syncCategoryProviderStatus(categoryId);
  }
});
