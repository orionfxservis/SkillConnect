/* ============================================================================
   SkillConnect Public Landing Page — Shared Firebase Read-Sync & Interactions
   Repository: https://github.com/orionfxservis/SkillConnect
   Developer: Orion Fx / Orion Fx Services (support@skillconnect.orionfx.net)
   ============================================================================ */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  where
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';
import { renderQrSvg } from './qr-svg.js';
import {
  BLOG_ARTICLES,
  getLocalizedBlogRecord,
  mergePublishedBlogs,
  normalizeBlogRecord,
  pickLandingBlogs
} from './blogs-data.js';
import { DEFAULT_BUSINESS_PARTNERS, normalizePartnerRecord } from './partners-data.js';
import { DEFAULT_TEAM_MEMBERS, getTeamInitials, normalizeTeamMemberRecord } from './team-data.js';
import { DEFAULT_PROMO_VIDEOS, normalizeVideoRecord, parseVideoSource } from './videos-data.js';
import { ABOUT_US_CONTENT } from './about-data.js';
import { installMediaFallbackListener, resolveMediaSource } from './media-fallback.js';
import {
  CATEGORY_TRANSLATIONS_EN,
  CATEGORY_TRANSLATIONS_UR,
  HOW_IT_WORKS_I18N,
  getSavedLanguage,
  saveLanguage,
  translateKey
} from './landing-i18n.js';

const APK_RELATIVE_PATH = 'assets/Android_APK/SkillConnect.apk';
const LIVE_PUBLIC_APK_URL = 'https://www.skillconnect.orionfx.net/assets/Android_APK/SkillConnect.apk';
const DIRECT_RELEASE_APK_URL =
  'https://github.com/orionfxservis/SkillConnect/releases/latest/download/SkillConnect.apk';
const GITHUB_RELEASES_API = 'https://api.github.com/repos/orionfxservis/SkillConnect/releases?per_page=8';
const SUPPORT_EMAIL = 'support@skillconnect.orionfx.net';
const FIRESTORE_DATABASE_ID = 'ai-studio-android-fixnear-1e2833ef-438f-432a-bea1-b8878edb9181';
const PWA_INSTALLED_STORAGE_KEY = 'sc_pwa_installed_v1';
const LIVE_PWA_INSTALL_URL = 'https://www.skillconnect.orionfx.net/?install=1#download';

let deferredInstallPrompt = null;
let isPwaInstalled = false;

function isStandalonePwa() {
  return Boolean(
    window.matchMedia?.('(display-mode: standalone)')?.matches ||
      window.navigator.standalone === true ||
      document.referrer.startsWith('android-app://')
  );
}

function isIosDevice() {
  const ua = window.navigator.userAgent || '';
  return (
    /iPhone|iPad|iPod/i.test(ua) ||
    (window.navigator.platform === 'MacIntel' && Number(window.navigator.maxTouchPoints || 0) > 1)
  );
}

function readStoredPwaInstalled() {
  try {
    return window.localStorage.getItem(PWA_INSTALLED_STORAGE_KEY) === '1';
  } catch (_) {
    return false;
  }
}

function writeStoredPwaInstalled(installed) {
  try {
    if (installed) {
      window.localStorage.setItem(PWA_INSTALLED_STORAGE_KEY, '1');
    } else {
      window.localStorage.removeItem(PWA_INSTALLED_STORAGE_KEY);
    }
  } catch (_) {}
}

function syncPwaInstallUi() {
  const installBtn = document.getElementById('installPwaBtn');
  const qrCard = document.getElementById('downloadQrCard');
  const qrBox = document.getElementById('downloadQrBox');
  const qrSub = document.getElementById('downloadQrSub');

  if (installBtn) {
    installBtn.disabled = isPwaInstalled;
    installBtn.setAttribute('aria-disabled', String(isPwaInstalled));
    installBtn.classList.toggle('is-installed-disabled', isPwaInstalled);
    installBtn.textContent = isPwaInstalled
      ? t('download.installedBtn')
      : t('download.installBtn');
  }

  if (qrCard) {
    qrCard.classList.toggle('is-installed-disabled', isPwaInstalled);
    qrCard.setAttribute('aria-disabled', String(isPwaInstalled));
  }

  if (qrBox) {
    qrBox.setAttribute('aria-disabled', String(isPwaInstalled));
    qrBox.setAttribute('tabindex', isPwaInstalled ? '-1' : '0');
    qrBox.setAttribute(
      'aria-label',
      isPwaInstalled ? t('download.qrInstalledSub') : t('download.qrSub')
    );
  }

  if (qrSub) {
    qrSub.textContent = isPwaInstalled
      ? t('download.qrInstalledSub')
      : t('download.qrSub');
  }
}

function markPwaInstalled(announce = false) {
  isPwaInstalled = true;
  deferredInstallPrompt = null;
  writeStoredPwaInstalled(true);
  syncPwaInstallUi();
  if (announce) {
    showToast(t('toast.pwaInstalled'));
  }
}

isPwaInstalled = isStandalonePwa() || readStoredPwaInstalled();
if (isStandalonePwa()) {
  writeStoredPwaInstalled(true);
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  isPwaInstalled = false;
  writeStoredPwaInstalled(false);
  syncPwaInstallUi();
});

window.addEventListener('appinstalled', () => {
  markPwaInstalled(true);
});

try {
  window.matchMedia?.('(display-mode: standalone)')?.addEventListener('change', (ev) => {
    if (ev.matches) {
      markPwaInstalled(false);
    }
  });
} catch (_) {}

const FIREBASE_CONFIG = {
  apiKey: ['AIzaSyA3zNX52L', 'BpQet-dUO44PWUa9J5rDjRM9g'].join(''),
  authDomain: 'gen-lang-client-0658779700.firebaseapp.com',
  projectId: 'gen-lang-client-0658779700',
  storageBucket: 'gen-lang-client-0658779700.firebasestorage.app',
  messagingSenderId: '507428043401',
  appId: '1:507428043401:android:4e78827ed0ad239ca6a458'
};

/* ==================== 11 SERVICE GROUPS (KARACHI SEO + FALLBACK) ==================== */
const CATEGORY_PAGE_URLS = {
  home_technical: 'karachi/home-technical-services/',
  solar_electrical: 'karachi/solar-electrical-systems/',
  it_security: 'karachi/it-security-services/',
  construction_engineering: 'karachi/construction-engineering/',
  education_tutors: 'karachi/education-tutors/',
  gardening_outdoor: 'karachi/gardening-outdoor-services/',
  shops_suppliers: 'karachi/shops-local-suppliers/',
  automotive_services: 'karachi/automotive-services/',
  printing_advertising: 'karachi/printing-advertising-services/',
  'printing-advertising-services': 'karachi/printing-advertising-services/',
  legal_advocates: 'karachi/legal-advocate-services/',
  'legal-advocate-services': 'karachi/legal-advocate-services/',
  doctors_healthcare: 'karachi/doctors-healthcare-services/',
  'doctors-healthcare': 'karachi/doctors-healthcare-services/'
};

const PRIORITY_HOME_SERVICES = [
  {
    id: 'electrician',
    categoryId: 'home_technical',
    subcategory: 'Electrician',
    labelEn: 'Electrician',
    labelUr: 'الیکٹریشن',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg>'
  },
  {
    id: 'plumber',
    categoryId: 'home_technical',
    subcategory: 'Plumber',
    labelEn: 'Plumber',
    labelUr: 'پلمبر',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>'
  },
  {
    id: 'ac_technician',
    categoryId: 'home_technical',
    subcategory: 'AC Technician',
    labelEn: 'AC Technician',
    labelUr: 'اے سی ٹیکنیشن',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>'
  },
  {
    id: 'carpenter',
    categoryId: 'home_technical',
    subcategory: 'Carpenter',
    labelEn: 'Carpenter',
    labelUr: 'کارپینٹر',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/></svg>'
  },
  {
    id: 'painter',
    categoryId: 'home_technical',
    subcategory: 'Painter',
    labelEn: 'Home Painter',
    labelUr: 'ہوم پینٹر',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="6" x="2" y="2" rx="2"/><path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect width="4" height="6" x="8" y="16" rx="1"/></svg>'
  },
  {
    id: 'welder',
    categoryId: 'home_technical',
    subcategory: 'Welder',
    labelEn: 'Welder',
    labelUr: 'ویلڈر',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>'
  },
  {
    id: 'generator',
    categoryId: 'home_technical',
    subcategory: 'Generator Technician',
    labelEn: 'Generator Expert',
    labelUr: 'جنریٹر ماہر',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
  }
];

const MORE_SERVICES_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>';

const BASE_SERVICE_GROUPS = [
  {
    id: 'home_technical',
    name: 'Home & Technical Services',
    subtitle: 'Electrician in Karachi, Plumber in Karachi, AC Technician Karachi, Carpenter Karachi, Home Painter Karachi, Welder & Generator',
    iconPath: 'assets/icons/cat-electrician.svg',
    emoji: '🛠️',
    bg: '#fef3c7',
    sortOrder: 1,
    subcategories: [
      'Electrician',
      'Plumber',
      'Carpenter',
      'Painter',
      'AC Technician',
      'Appliance Repair Technician',
      'Welder',
      'Generator Technician',
      'Lift Technician'
    ]
  },
  {
    id: 'solar_electrical',
    name: 'Solar & Electrical Systems',
    subtitle: 'Solar Installer Karachi, Solar Panel Installation Karachi, Inverter Repair Karachi, UPS & Hybrid Systems',
    iconPath: '',
    emoji: '☀️',
    bg: '#fef9c3',
    sortOrder: 2,
    subcategories: [
      'Solar Technician',
      'Solar Installer',
      'UPS Technician',
      'Inverter Technician',
      'Electrical Systems Specialist'
    ]
  },
  {
    id: 'it_security',
    name: 'IT & Security Services',
    subtitle: 'CCTV Installation Karachi, Laptop Repair at Home Karachi, WiFi Technician Karachi, Computer & Mobile Repair',
    iconPath: 'assets/icons/cat-cctv.svg',
    emoji: '💻',
    bg: '#ede9fe',
    sortOrder: 3,
    subcategories: [
      'IT Support Expert',
      'Network Technician',
      'CCTV Expert & Installer',
      'Computer Repair Technician',
      'Mobile Repair Technician',
      'Software / Application Support'
    ]
  },
  {
    id: 'construction_engineering',
    name: 'Construction & Engineering',
    subtitle: 'Civil Engineer Karachi, Architect, Construction Contractor Karachi, Mason, Tile & Steel Fixer',
    iconPath: 'assets/icons/cat-carpenter.svg',
    emoji: '🧱',
    bg: '#fee2e2',
    sortOrder: 4,
    subcategories: [
      'Civil Engineer',
      'Architect',
      'Construction Contractor',
      'Mason / Bricklayer',
      'Tile Fixer',
      'Steel Fixer',
      'General Labour',
      'Construction Worker'
    ]
  },
  {
    id: 'education_tutors',
    name: 'Education & Tutors',
    subtitle: 'Home Tutor Karachi, O Level Tutor Karachi, Matric Tutor Karachi, Quran, English & Online Tuition',
    iconPath: '',
    emoji: '📚',
    bg: '#fae8ff',
    sortOrder: 5,
    subcategories: [
      'Home Tutor',
      'School Teacher',
      'Quran Teacher',
      'English Language Tutor',
      'Computer Teacher',
      'Online Tutor',
      'Academy / Coaching Teacher'
    ]
  },
  {
    id: 'gardening_outdoor',
    name: 'Gardening & Outdoor Services',
    subtitle: 'Gardener & Mali Karachi, Landscaping Expert Karachi, Plant Care, Lawn & Tree Trimming',
    iconPath: '',
    emoji: '🌿',
    bg: '#dcfce7',
    sortOrder: 6,
    subcategories: [
      'Gardener',
      'Landscaping Expert',
      'Plant Care Specialist',
      'Lawn Maintenance',
      'Tree Trimming'
    ]
  },
  {
    id: 'shops_suppliers',
    name: 'Mineral Water Shops & Local Suppliers',
    subtitle: 'Mineral Water Delivery Karachi, Drinking Water Supplier Karachi, Water Tank Cleaning Karachi & RO Technician',
    iconPath: 'assets/icons/cat-plumber.svg',
    emoji: '💧',
    bg: '#e0f2fe',
    sortOrder: 7,
    subcategories: [
      'Mineral Water Shop',
      'Mineral Water Delivery',
      'Drinking Water Supplier',
      'Water Tank Cleaning',
      'Water Filter / RO Technician'
    ]
  },
  {
    id: 'automotive_services',
    name: 'Automotive Services',
    subtitle: 'Car Mechanic Karachi, Home Mechanic Service Karachi, Car AC Repair Karachi, Auto Electrician & Motorcycle',
    iconPath: 'assets/icons/cat-mechanic.svg',
    emoji: '🚗',
    bg: '#ffedd5',
    sortOrder: 8,
    subcategories: [
      'Car Mechanic',
      'Motorcycle Mechanic',
      'Auto Electrician',
      'Car AC Technician',
      'Vehicle Diagnostic Expert'
    ]
  },
  {
    id: 'printing_advertising',
    name: 'Printing & Advertising Services',
    subtitle: 'Printing Press Karachi, Banner Printing Karachi, Visiting Card Printing Karachi, Panaflex, Neon Signs & Design',
    iconPath: '',
    emoji: '🖨️',
    bg: '#fce7f3',
    sortOrder: 9,
    subcategories: [
      'Visiting Cards',
      'Brochures & Pamphlets',
      'Panaflex & Flex Printing',
      'Neon Signs',
      'Receipt Books & Letterheads',
      'Stickers & Labels',
      'Invitation Cards & Posters',
      'Graphic Designing',
      'Digital & Screen Printing'
    ]
  },
  {
    id: 'legal_advocates',
    name: 'Legal Advocate Services',
    subtitle: 'Lawyer in Karachi, Family Lawyer Karachi, Property Lawyer Karachi, Civil, Criminal, Corporate & Tax Advocates',
    iconPath: '',
    emoji: '⚖️',
    bg: '#e2e8f0',
    sortOrder: 10,
    subcategories: [
      'Civil & Criminal Law',
      'Family Law, Divorce & Khula',
      'Property, Rent & Tenancy Law',
      'Corporate & Tax Law',
      'Labour & Banking Law',
      'Consumer & Cyber Crime Law',
      'Immigration & Intellectual Property',
      'Legal Documentation & Court Representation'
    ]
  },
  {
    id: 'doctors_healthcare',
    name: 'Doctors & Healthcare Services',
    subtitle: 'General Physicians Karachi, Dentists, Paediatricians, Physiotherapists, Home Nursing & Lab Sample Collection',
    iconPath: '',
    emoji: '🩺',
    bg: '#fce7f3',
    sortOrder: 11,
    subcategories: [
      'General Physicians & Family Doctors',
      'Specialists by Field',
      'Dentists',
      'Paediatricians',
      'Physiotherapists',
      'Home Nursing & Care',
      'Home Lab Sample Collection'
    ]
  }
];

const FALLBACK_HOME_BANNERS = [
  {
    eyebrow: 'Skilled Local Pros',
    headline: 'Skilled Help. Just a Tap Away!',
    description: 'Find independent professionals near your location.',
    ctaLabel: 'Explore Now',
    imageData: 'assets/images/mobile/img_hero_technician.jpg',
    imageAlt: 'Electrician repairing residential electrical wiring in a Karachi home',
    placement: 'HOME'
  },
  {
    eyebrow: 'Are You a Skilled Pro?',
    headline: 'Grow Your Local Bookings!',
    description: 'Enroll free & connect with nearby customers.',
    ctaLabel: 'Join Pro Hub',
    imageData: 'assets/images/mobile/img_welcome_connect.jpg',
    imageAlt: 'Karachi customer greeting a SkillConnect technician at the doorstep',
    placement: 'HOME'
  },
  {
    eyebrow: 'Fast On-Time Dispatch',
    headline: 'Compare Rates & Live GPS',
    description: 'Track available pros near you with live distance.',
    ctaLabel: 'Open Map',
    imageData: 'assets/images/mobile/img_hero_dispatch.jpg',
    imageAlt: 'Technician travelling with tools to a scheduled Karachi service visit',
    placement: 'HOME'
  }
];

const HOW_IT_WORKS_DATA = {
  customer: [
    {
      step: 'Step 01',
      title: 'Pick Category or Live GPS',
      desc: 'Browse 11 service groups in Karachi or tap Current Location to find nearby professionals on the Radar Map. Expanding to more cities soon.'
    },
    {
      step: 'Step 02',
      title: 'Compare Provider Profiles',
      desc: 'Review years of experience, transparent visit charges, service areas, and customer ratings before booking.'
    },
    {
      step: 'Step 03',
      title: 'Submit a Booking Request',
      desc: 'Enter your job description, area, and preferred time slot. Your request goes straight to the chosen professional or Advocate.'
    },
    {
      step: 'Step 04',
      title: 'Track Progress & Review',
      desc: 'Follow live statuses (Pending → Accepted → On the Way → In Progress → Completed), chat or call safely, and leave an honest review.'
    }
  ],
  provider: [
    {
      step: 'Step 01',
      title: 'Sign up in two minutes',
      desc: 'Confirm your email and phone number with a code.'
    },
    {
      step: 'Step 02',
      title: 'Build your profile',
      desc: 'Add your skills, experience, area, rates and a photo.'
    },
    {
      step: 'Step 03',
      title: 'Complete your listing',
      desc: 'Review your category, area, and visit fee so local customers can find you directly.'
    },
    {
      step: 'Step 04',
      title: 'Start getting jobs',
      desc: "Show up in nearby searches and on the map when you're available."
    }
  ]
};

let activeGroups = [...BASE_SERVICE_GROUPS];
let activeHomeBanners = [...FALLBACK_HOME_BANNERS];
let currentBannerIndex = 0;
let currentLang = getSavedLanguage();
let currentHowRole = 'customer';
let firebaseSyncState = 'connecting';
let liveTechCount = 0;
let liveListedTechs = [];
let authPillIdx = 0;

function t(key) {
  return translateKey(currentLang, key);
}

function getLocalizedGroup(group) {
  const canonicalId = canonicalCategoryAlias(group.name, group.id);
  if (currentLang === 'ur') {
    const tr = CATEGORY_TRANSLATIONS_UR[group.id] || CATEGORY_TRANSLATIONS_UR[canonicalId];
    if (!tr) return group;
    return {
      ...group,
      displayName: tr.name || group.name,
      displaySubtitle: tr.subtitle || group.subtitle
    };
  }
  const enTr = CATEGORY_TRANSLATIONS_EN[group.id] || CATEGORY_TRANSLATIONS_EN[canonicalId];
  if (!enTr) return group;
  return {
    ...group,
    displayName: enTr.name || group.name
  };
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  const el = document.getElementById('landingToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add('hidden'), 2800);
}

function updateFirebaseSyncBadge() {
  const statusEl = document.getElementById('firebaseSyncBadge');
  if (!statusEl) return;
  if (firebaseSyncState === 'live') {
    statusEl.innerHTML = `<span class="sync-dot"></span> ${esc(t('services.syncLive'))}`;
  } else if (firebaseSyncState === 'ready') {
    statusEl.innerHTML = `<span class="sync-dot" style="background:#f59e0b;"></span> ${esc(t('services.syncReady'))}`;
  } else {
    statusEl.innerHTML = `<span class="sync-dot"></span> ${esc(t('services.syncConnecting'))}`;
  }
}

function updatePhoneAuthButton() {
  const authPillStates = [
    { key: 'preview.authRegister', cls: 'state-register' },
    { key: 'preview.authLogin', cls: 'state-login' },
    { key: 'preview.authConnected', cls: 'state-connected' }
  ];
  const authPillBtn = document.getElementById('phoneAuthStateBtn');
  if (!authPillBtn) return;
  const active = authPillStates[authPillIdx % authPillStates.length];
  authPillBtn.textContent = t(active.key);
  authPillBtn.classList.remove('state-register', 'state-login', 'state-connected');
  authPillBtn.classList.add(active.cls);
}

function applyLanguage(lang, announce = false) {
  currentLang = lang === 'ur' ? 'ur' : 'en';
  saveLanguage(currentLang);

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ur' ? 'rtl' : 'ltr';
  document.title = t('meta.title');

  document.querySelectorAll('.lang-toggle-btn[data-lang]').forEach((btn) => {
    const isActive = btn.dataset.lang === currentLang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (val) el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    const val = t(key);
    if (val) el.innerHTML = val;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    const val = t(key);
    if (val) el.setAttribute('placeholder', val);
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.dataset.i18nAlt;
    const val = t(key);
    if (val) el.setAttribute('alt', val);
  });

  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.dataset.i18nTitle;
    const val = t(key);
    if (val) {
      el.setAttribute('title', val);
      el.setAttribute('aria-label', val);
    }
  });

  document.querySelectorAll('a[data-en-href][data-ur-href]').forEach((el) => {
    const nextHref = currentLang === 'ur' ? el.dataset.urHref : el.dataset.enHref;
    if (nextHref) el.setAttribute('href', nextHref);
  });

  if (liveTechCount > 0) {
    const heroStatEl = document.getElementById('heroProsStatValue');
    const phoneProsEl = document.getElementById('phoneLiveProsCount');
    if (heroStatEl) heroStatEl.textContent = `${liveTechCount}+`;
    if (phoneProsEl) phoneProsEl.textContent = String(liveTechCount);
  }

  updatePhoneAuthButton();
  updateFirebaseSyncBadge();
  syncPwaInstallUi();
  renderPriorityServices();
  renderServiceGroups(document.getElementById('serviceSearchInput')?.value || '');
  renderHowItWorks(currentHowRole);
  renderHeroBanner();
  renderAdvertisingShowcase();
  renderLandingVideos();
  renderLandingBlogs();
  renderLandingTeam();
  renderLandingAbout();
  renderLandingPartners();

  if (announce) {
    showToast(t('toast.langSwitched'));
  }
}

/* ==================== RENDER 7 PRIORITY SERVICES + MORE SERVICES ==================== */
function getPriorityLabel(item) {
  return currentLang === 'ur' ? item.labelUr : item.labelEn;
}

function renderPriorityServices() {
  const grid = document.getElementById('priorityServicesGrid');
  if (!grid) return;

  const cardsHtml = PRIORITY_HOME_SERVICES.map(
    (item) => `
      <button
        type="button"
        class="priority-service-card"
        data-priority-cat="${esc(item.categoryId)}"
        data-priority-sub="${esc(item.subcategory)}"
        aria-label="${esc(getPriorityLabel(item))}"
      >
        <span class="priority-service-icon" aria-hidden="true">${item.iconSvg}</span>
        <span class="priority-service-label">${esc(getPriorityLabel(item))}</span>
      </button>
    `
  ).join('');

  const moreCardHtml = `
    <button
      type="button"
      class="priority-service-card priority-service-card-more"
      data-priority-action="more"
      aria-label="${esc(t('services.priorityMore'))}"
    >
      <span class="priority-service-icon" aria-hidden="true">${MORE_SERVICES_ICON_SVG}</span>
      <span class="priority-service-label">${esc(t('services.priorityMore'))}</span>
    </button>
  `;

  grid.innerHTML = cardsHtml + moreCardHtml;

  grid.querySelectorAll('[data-priority-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openGroupModal(btn.dataset.priorityCat, btn.dataset.prioritySub);
    });
  });

  grid.querySelector('[data-priority-action="more"]')?.addEventListener('click', () => {
    const searchInput = document.getElementById('serviceSearchInput');
    if (searchInput && searchInput.value) {
      searchInput.value = '';
      renderServiceGroups('');
    }
    const anchor = document.getElementById('servicesGrid');
    anchor?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

/* ==================== RENDER 11 SERVICE GROUPS ==================== */
function renderServiceGroups(filterText = '') {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;

  const q = String(filterText || '').trim().toLowerCase();
  const filtered = activeGroups.filter((g) => {
    if (!q) return true;
    const loc = getLocalizedGroup(g);
    const hay = [
      g.name,
      g.subtitle,
      loc.displayName || '',
      loc.displaySubtitle || '',
      ...(g.subcategories || [])
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });

  if (!filtered.length) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:28px;background:#fff;border:1px solid #e2e8f0;border-radius:16px;">
        <strong style="display:block;margin-bottom:6px;">${esc(t('services.emptyTitle'))} "${esc(filterText)}"</strong>
        <span style="font-size:13px;color:#64748b;">${esc(t('services.emptyHint'))}</span>
      </div>`;
    return;
  }

  const isOddWide = filtered.length > 1 && filtered.length % 2 === 1;

  grid.innerHTML = filtered
    .map((group, idx) => {
      const loc = getLocalizedGroup(group);
      const groupName = loc.displayName || group.name;
      const numLabel = String(idx + 1).padStart(2, '0');
      const isLastWide = isOddWide && idx === filtered.length - 1;
      const subs = Array.isArray(group.subcategories) ? group.subcategories : [];
      const specLabel =
        subs.length === 1 ? t('services.specialtiesSingular') : t('services.specialtiesPlural');
      return `
        <article
          class="service-card${isLastWide ? ' service-card-wide' : ''}"
          tabindex="0"
          data-group-id="${esc(group.id)}"
          aria-label="${esc(groupName)}"
          title="${esc(groupName)} (${subs.length} ${esc(specLabel)})"
        >
          <span class="service-num-badge" aria-hidden="true">${numLabel}</span>
          <div class="service-card-body">
            <h3>${esc(groupName)}</h3>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-group-id]').forEach((card) => {
    const open = () => openGroupModal(card.dataset.groupId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  renderPhoneCategoryGrids();
}

function renderPhoneCategoryGrids() {
  const homeGrid = document.getElementById('phoneHomeCatGrid');
  const allGrid = document.getElementById('phoneAllCatGrid');

  const syncedFromFirestore = activeGroups.some((g) => g._fromFirestore);
  const displayGroupCount = syncedFromFirestore ? activeGroups.length : 11;
  const countText = `${displayGroupCount} ${
    displayGroupCount === 1 ? t('services.groupSingular') : t('services.groupPlural')
  }`;
  const heroGroupStat = document.getElementById('heroGroupsStatValue');
  const homeBadge = document.getElementById('phoneGroupsCountBadge');
  const allBadge = document.getElementById('phoneAllGroupsBadge');
  if (heroGroupStat) heroGroupStat.textContent = String(displayGroupCount);
  if (homeBadge) homeBadge.textContent = countText;
  if (allBadge) allBadge.textContent = `${displayGroupCount} ${t('services.groupsLabel')}`;

  if (homeGrid) {
    homeGrid.innerHTML = activeGroups
      .map((group, idx) => {
        const loc = getLocalizedGroup(group);
        const groupName = loc.displayName || group.name;
        const numLabel = String(idx + 1).padStart(2, '0');
        return `
          <button type="button" class="phone-cat-row-card" data-phone-group-id="${esc(group.id)}">
            <span class="phone-cat-num" aria-hidden="true">${numLabel}</span>
            <strong>${esc(groupName)}</strong>
          </button>
        `;
      })
      .join('');

    homeGrid.querySelectorAll('[data-phone-group-id]').forEach((tile) => {
      tile.addEventListener('click', () => openGroupModal(tile.dataset.phoneGroupId));
    });
  }

  if (allGrid) {
    allGrid.innerHTML = activeGroups
      .map((group) => {
        const loc = getLocalizedGroup(group);
        const groupName = loc.displayName || group.name;
        const iconHtml = group.iconData
          ? `<img src="${esc(group.iconData)}" alt="${esc(groupName)}" />`
          : group.iconPath
            ? `<img src="${esc(group.iconPath)}" alt="${esc(groupName)}" />`
            : `<span>${esc(group.emoji || '🛠️')}</span>`;
        const subs = Array.isArray(group.subcategories) ? group.subcategories : [];
        const specLabel =
          subs.length === 1 ? t('services.specialtiesSingular') : t('services.specialtiesPlural');
        return `
          <button type="button" class="phone-cat-tile" data-phone-group-id="${esc(group.id)}">
            <div class="phone-cat-icon" style="background:${esc(group.bg || '#dcfce7')};">${iconHtml}</div>
            <div style="min-width:0;">
              <strong>${esc(groupName)}</strong>
              <small>${subs.length} ${esc(specLabel)}</small>
            </div>
          </button>
        `;
      })
      .join('');

    allGrid.querySelectorAll('[data-phone-group-id]').forEach((tile) => {
      tile.addEventListener('click', () => openGroupModal(tile.dataset.phoneGroupId));
    });
  }

  const phonePriorityEl = document.getElementById('phonePriorityGrid');
  if (phonePriorityEl) {
    const phoneCards = PRIORITY_HOME_SERVICES.map(
      (item) => `
        <button
          type="button"
          class="phone-priority-tile"
          data-phone-priority-cat="${esc(item.categoryId)}"
          data-phone-priority-sub="${esc(item.subcategory)}"
        >
          <span class="phone-priority-icon" aria-hidden="true">${item.iconSvg}</span>
          <span>${esc(item.labelUr)}</span>
        </button>
      `
    ).join('');
    const phoneMore = `
      <button type="button" class="phone-priority-tile" data-phone-priority-more="true">
        <span class="phone-priority-icon" aria-hidden="true">${MORE_SERVICES_ICON_SVG}</span>
        <span>مزید سروسز</span>
      </button>
    `;
    phonePriorityEl.innerHTML = phoneCards + phoneMore;
    phonePriorityEl.querySelectorAll('[data-phone-priority-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openGroupModal(btn.dataset.phonePriorityCat, btn.dataset.phonePrioritySub);
      });
    });
    phonePriorityEl.querySelector('[data-phone-priority-more]')?.addEventListener('click', () => {
      document.querySelector('[data-preview-screen="categories"]')?.click();
    });
  }
}

function countMatchingListedPros(groupId, subcategory) {
  if (!Array.isArray(liveListedTechs) || !liveListedTechs.length) return 0;
  const subLower = String(subcategory || '').trim().toLowerCase();
  return liveListedTechs.filter((tech) => {
    const cat = String(tech.categoryId || '').trim().toLowerCase();
    const extra = Array.isArray(tech.additionalCategoryIds)
      ? tech.additionalCategoryIds.map((x) => String(x || '').trim().toLowerCase())
      : [];
    const catMatch =
      cat === groupId ||
      extra.includes(groupId) ||
      (groupId === 'home_technical' &&
        [
          'electrician',
          'electrical',
          'plumber',
          'plumbing',
          'ac_technician',
          'ac_tech',
          'carpenter',
          'painter',
          'welder',
          'generator_technician'
        ].includes(cat));
    if (!catMatch) return false;
    if (!subLower) return true;
    return (
      String(tech.subcategory || '').trim().toLowerCase() === subLower ||
      String(tech.expertise || '').toLowerCase().includes(subLower) ||
      String(tech.professionalTitle || '').toLowerCase().includes(subLower)
    );
  }).length;
}

function openGroupModal(groupId, highlightedSub = null) {
  const group = activeGroups.find((g) => g.id === groupId);
  const backdrop = document.getElementById('serviceModalBackdrop');
  const body = document.getElementById('serviceModalBody');
  if (!group || !backdrop || !body) return;

  const canonicalId = canonicalCategoryAlias(group.name, group.id);
  const categoryPageUrl = CATEGORY_PAGE_URLS[group.id] || CATEGORY_PAGE_URLS[canonicalId] || '';

  const loc = getLocalizedGroup(group);
  const groupName = loc.displayName || group.name;
  const groupSubtitle = loc.displaySubtitle || group.subtitle;
  const subs = Array.isArray(group.subcategories) ? group.subcategories : [];
  const subLower = String(highlightedSub || '').trim().toLowerCase();
  const priorityEntry = PRIORITY_HOME_SERVICES.find(
    (p) => p.subcategory.toLowerCase() === subLower
  );
  const selectedLabel = priorityEntry
    ? currentLang === 'ur'
      ? priorityEntry.labelUr
      : priorityEntry.labelEn
    : highlightedSub;

  let availabilityNoticeHtml = '';
  if (highlightedSub) {
    const matchingCount = countMatchingListedPros(group.id, highlightedSub);
    if (matchingCount > 0) {
      const countText =
        matchingCount === 1
          ? t('services.modalAvailableProsSingular')
          : t('services.modalAvailableProsPlural');
      availabilityNoticeHtml = `
        <div class="modal-availability-notice available">
          <strong>${esc(selectedLabel)}</strong> &bull; ${matchingCount} ${esc(countText)}
        </div>
      `;
    } else {
      availabilityNoticeHtml = `
        <div class="modal-availability-notice empty">
          <strong>${esc(selectedLabel)}</strong> &mdash; ${esc(t('services.modalEmptyService'))}
        </div>
      `;
    }
  }

  body.innerHTML = `
    <div class="modal-head">
      <div>
        <span class="eyebrow-pill" style="margin-bottom:8px;">${esc(
          highlightedSub ? `${t('services.modalSelectedBadge')}: ${selectedLabel}` : t('services.modalGroupEyebrow')
        )}</span>
        <h3>${esc(groupName)}</h3>
      </div>
      <button type="button" class="modal-close" id="closeServiceModalBtn" aria-label="Close">&times;</button>
    </div>
    <p style="margin:0;color:#475569;font-size:14px;">${esc(groupSubtitle)}</p>
    ${availabilityNoticeHtml}
    <div class="modal-sub-chips">
      ${subs
        .map((s) => {
          const isActive = subLower && s.toLowerCase() === subLower;
          return `<span class="modal-sub-chip${isActive ? ' active' : ''}">${esc(s)}</span>`;
        })
        .join('')}
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end;border-top:1px solid #e2e8f0;padding-top:14px;">
      ${categoryPageUrl ? `<a href="${esc(categoryPageUrl)}" class="btn btn-outline btn-sm">${esc(t('services.modalGuideBtn'))}</a>` : ''}
      <a href="#professionals" class="btn btn-outline btn-sm" id="modalJoinProLink">${esc(t('services.modalRegisterBtn'))}</a>
      <a href="#download" class="btn btn-primary btn-sm" id="modalDownloadLink">${esc(t('services.modalFindBtn'))}</a>
    </div>
  `;

  backdrop.classList.remove('hidden');
  document.getElementById('closeServiceModalBtn')?.addEventListener('click', () => backdrop.classList.add('hidden'));
  document.getElementById('modalJoinProLink')?.addEventListener('click', () => backdrop.classList.add('hidden'));
  document.getElementById('modalDownloadLink')?.addEventListener('click', () => backdrop.classList.add('hidden'));
}

/* ==================== HERO PHONE PREVIEW & HOME-ONLY BANNER ROTATION ==================== */
function renderHeroBanner() {
  const card = document.getElementById('heroPhoneBannerCard');
  const dots = document.getElementById('heroPhoneDots');
  if (!card || !dots || !activeHomeBanners.length) return;

  const idx = ((currentBannerIndex % activeHomeBanners.length) + activeHomeBanners.length) % activeHomeBanners.length;
  currentBannerIndex = idx;
  const slide = activeHomeBanners[idx];

  card.innerHTML = `
    ${slide.imageData ? `<img src="${esc(slide.imageData)}" alt="${esc(slide.imageAlt || slide.headline)}" class="promo-banner-img" />` : ''}
    <div class="promo-banner-content">
      ${slide.eyebrow ? `<div class="promo-eyebrow">${esc(slide.eyebrow)}</div>` : ''}
      <h4 class="promo-title">${esc(slide.headline)}</h4>
      <p class="promo-desc">${esc(slide.description)}</p>
    </div>
    <span class="promo-cta-pill">${esc(slide.ctaLabel || 'Explore Now')} &rarr;</span>
  `;

  dots.innerHTML = activeHomeBanners
    .map(
      (_, i) =>
        `<button type="button" class="phone-dot ${i === idx ? 'active' : ''}" data-hero-dot="${i}" aria-label="Banner ${i + 1}"></button>`
    )
    .join('');

  dots.querySelectorAll('[data-hero-dot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentBannerIndex = Number(btn.dataset.heroDot) || 0;
      renderHeroBanner();
    });
  });
}

function renderAdvertisingShowcase() {
  const wrap = document.getElementById('adShowcaseContainer');
  if (!wrap) return;
  const featured = activeHomeBanners[0] || FALLBACK_HOME_BANNERS[0];
  wrap.innerHTML = `
    <div class="promo-banner-card large">
      <img src="${esc(featured.imageData || 'assets/images/mobile/img_hero_technician.jpg')}" alt="${esc(featured.imageAlt || featured.headline)}" class="promo-banner-img" />
      <div class="promo-banner-content">
        <div class="promo-eyebrow">${esc(featured.eyebrow || 'Featured Local Business')}</div>
        <h3 class="promo-title">${esc(featured.headline)}</h3>
        <p class="promo-desc">${esc(featured.description)}</p>
      </div>
      <a href="#contact" class="promo-cta-pill" style="text-decoration:none;">${esc(featured.ctaLabel || 'Explore Now')} &rarr;</a>
    </div>
  `;
}

function openIntroGuidePreviewModal() {
  const backdrop = document.getElementById('serviceModalBackdrop');
  const body = document.getElementById('serviceModalBody');
  if (!backdrop || !body) return;
  body.innerHTML = `
    <div class="modal-head">
      <div>
        <span class="eyebrow-pill" style="margin-bottom:8px;">Bilingual Guide inside Android App</span>
        <h3>SkillConnect – Complete Introductory Guide</h3>
      </div>
      <button type="button" class="modal-close" id="closeGuideModalBtn" aria-label="Close">&times;</button>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;margin-bottom:12px;">
      <strong style="display:block;color:#027245;margin-bottom:4px;">English Edition (27 Sections)</strong>
      <p style="margin:0;font-size:13.5px;color:#475569;">
        Step-by-step instructions covering Register Now &amp; OTP verification, all 11 service groups in Karachi, Advocate credentials, service bookings, live status tracking, Help &amp; Support, Privacy Policy, and Delete Account.
      </p>
    </div>
    <div dir="rtl" style="background:#fffbeb;border:1px solid rgba(245,158,11,0.45);border-radius:14px;padding:14px;margin-bottom:14px;text-align:right;">
      <strong style="display:block;color:#78350f;margin-bottom:4px;">SkillConnect – مکمل تعارفی رہنما (اردو)</strong>
      <p style="margin:0;font-size:13.5px;color:#78350f;line-height:1.7;">
        اس ایپ کا مقصد صارفین اور ہنر مند افراد کے درمیان رابطہ آسان بنانا ہے تاکہ لوگ اپنے علاقے میں مقامی ماہرین سے براہِ راست رابطہ کر سکیں۔
      </p>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:10px;">
      <a href="#download" class="btn btn-primary btn-sm" id="guideDownloadBtn">Open Full Guide in Android App</a>
    </div>
  `;
  backdrop.classList.remove('hidden');
  document.getElementById('closeGuideModalBtn')?.addEventListener('click', () => backdrop.classList.add('hidden'));
  document.getElementById('guideDownloadBtn')?.addEventListener('click', () => backdrop.classList.add('hidden'));
}

function setupHeroPreviewTabs() {
  const tabButtons = document.querySelectorAll('[data-preview-screen]');
  const navTabs = document.querySelectorAll('.phone-nav-tab[data-preview-jump]');
  const views = document.querySelectorAll('.phone-screen-view');

  const activateScreen = (target) => {
    tabButtons.forEach((b) => b.classList.toggle('active', b.dataset.previewScreen === target));
    navTabs.forEach((n) => n.classList.toggle('active', n.dataset.previewJump === target));
    views.forEach((v) => v.classList.toggle('active', v.id === `phoneView-${target}`));
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => activateScreen(btn.dataset.previewScreen));
  });

  navTabs.forEach((navBtn) => {
    navBtn.addEventListener('click', () => activateScreen(navBtn.dataset.previewJump));
  });
}

/* ==================== HOW IT WORKS SWITCHER ==================== */
function renderHowItWorks(role = 'customer') {
  currentHowRole = role === 'provider' ? 'provider' : 'customer';
  const grid = document.getElementById('howStepsGrid');
  if (!grid) return;
  const langMap = HOW_IT_WORKS_I18N[currentLang] || HOW_IT_WORKS_I18N.en;
  const list = langMap[currentHowRole] || HOW_IT_WORKS_DATA[currentHowRole] || HOW_IT_WORKS_DATA.customer;
  grid.innerHTML = list
    .map(
      (item) => `
      <article class="how-card">
        <span class="how-step-label">${esc(item.step)}</span>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.desc)}</p>
      </article>
    `
    )
    .join('');
}

/* ==================== BLOGS PREVIEW (3 CARDS ON MAIN PAGE) ==================== */
let activeBlogs = [...BLOG_ARTICLES];

function renderLandingBlogs() {
  const grid = document.getElementById('landingBlogsGrid');
  if (!grid) return;
  const featuredThree = pickLandingBlogs(activeBlogs, 3);
  const readMoreLabel = t('blogs.readMore');
  grid.innerHTML = featuredThree
    .map((rawPost) => {
      const post = getLocalizedBlogRecord(rawPost, currentLang);
      const blogMedia = resolveMediaSource(rawPost.image);
      const ghAttr = blogMedia.fallback ? ` data-gh-fallback="${esc(blogMedia.fallback)}"` : '';
      return `
      <article class="blog-card">
        <div class="blog-card-thumb">
          <img src="${esc(blogMedia.primary)}"${ghAttr} data-final-fallback="assets/images/blogs/blog_electrician_karachi.jpg" alt="${esc(post.imageAlt || post.title)}" loading="lazy" />
          <span class="blog-cat-pill">${esc(post.categoryDisplay || post.category)}</span>
        </div>
        <div class="blog-card-body">
          <div class="blog-meta-row">
            <span>${esc(rawPost.date)}</span>
            <span>&bull;</span>
            <span>${esc(post.readTime)}</span>
          </div>
          <h3>${esc(post.title)}</h3>
          <p>${esc(post.excerpt)}</p>
          <div class="blog-card-footer">
            <a
              href="pages/blogs.html?article=${encodeURIComponent(rawPost.slug || rawPost.id)}"
              class="btn btn-primary btn-sm blog-read-btn"
            >
              ${esc(readMoreLabel)}
            </a>
          </div>
        </div>
      </article>
    `;
    })
    .join('');
}

/* ==================== ABOUT US SECTION ==================== */
let aboutOpenIds = new Set(['our-mission', 'mission']);

function renderAboutBlockHtml(block) {
  if (!block) return '';
  if (block.type === 'subhead') {
    return `<h4>${esc(block.text)}</h4>`;
  }
  if (block.type === 'lead') {
    return `<p class="about-charter-lead">${esc(block.text)}</p>`;
  }
  if (block.type === 'tagline') {
    return `<p class="about-charter-tagline">${esc(block.text)}</p>`;
  }
  if (block.type === 'kv') {
    const rows = (block.items || [])
      .map((item) => {
        const val = item.href
          ? `<a href="${esc(item.href)}" target="_blank" rel="noopener noreferrer" dir="ltr">${esc(item.value)}</a>`
          : `<span dir="ltr">${esc(item.value)}</span>`;
        return `<div class="about-charter-kv-row"><strong>${esc(item.label)}</strong> ${val}</div>`;
      })
      .join('');
    return `<div class="about-charter-kv">${rows}</div>`;
  }
  if (block.type === 'ul') {
    const itemsHtml = (block.items || [])
      .map((item) => {
        if (item && typeof item === 'object') {
          return `<li><strong>${esc(item.label || '')}</strong> ${esc(item.text || '')}</li>`;
        }
        return `<li>${esc(item)}</li>`;
      })
      .join('');
    return `<ul>${itemsHtml}</ul>`;
  }
  if (block.linkHref && block.linkText && block.text.includes(block.linkText)) {
    const idx = block.text.indexOf(block.linkText);
    const before = block.text.slice(0, idx);
    const after = block.text.slice(idx + block.linkText.length);
    return `<p>${esc(before)}<a href="${esc(block.linkHref)}">${esc(block.linkText)}</a>${esc(after)}</p>`;
  }
  return `<p>${esc(block.text)}</p>`;
}

function renderLandingAbout() {
  const root = document.getElementById('aboutCharterRoot');
  if (!root) return;
  const content = ABOUT_US_CONTENT[currentLang] || ABOUT_US_CONTENT.en;
  const sections = Array.isArray(content.sections) ? content.sections : [];
  const allOpen = sections.length > 0 && sections.every((s) => aboutOpenIds.has(s.id));

  const charterCards = sections
    .map((sec, idx) => {
      const isOpen = aboutOpenIds.has(sec.id);
      const numLabel = String(idx + 1).padStart(2, '0');
      const bodyHtml = (sec.blocks || []).map(renderAboutBlockHtml).join('');
      return `
        <article class="about-charter-item ${isOpen ? 'open' : ''}" data-about-sec="${esc(sec.id)}">
          <button
            type="button"
            class="about-charter-trigger"
            aria-expanded="${isOpen ? 'true' : 'false'}"
            data-about-toggle="${esc(sec.id)}"
          >
            <span class="about-charter-trigger-left">
              <span class="about-charter-num" aria-hidden="true">${numLabel}</span>
              <span>${esc(sec.title)}</span>
            </span>
            <span class="about-charter-chevron" aria-hidden="true">+</span>
          </button>
          <div class="about-charter-body">
            ${bodyHtml}
          </div>
        </article>
      `;
    })
    .join('');

  const hasClosingCards = Boolean(content.commitment && content.vision);
  const commitmentParagraphs = (content.commitment?.paragraphs || [])
    .map((p) => `<p>${esc(p)}</p>`)
    .join('');
  const visionParagraphs = (content.vision?.paragraphs || [])
    .map((p) => `<p>${esc(p)}</p>`)
    .join('');

  const closingHtml = hasClosingCards
    ? `
      <div class="about-closing-grid" style="margin-top:20px;">
        <article class="about-closing-card">
          <h3>${esc(content.commitment?.title || '')}</h3>
          ${commitmentParagraphs}
        </article>
        <article class="about-closing-card vision">
          <h3>${esc(content.vision?.title || '')}</h3>
          ${visionParagraphs}
          <p class="about-vision-tagline">${esc(content.tagline || '')}</p>
          <div class="about-vision-site">
            <span>${esc(content.websiteLabel || '')}</span>
            <a href="${esc(content.websiteUrl || '#')}" target="_blank" rel="noopener noreferrer" dir="ltr">${esc(content.websiteUrl || '')}</a>
          </div>
        </article>
      </div>
    `
    : content.tagline
      ? `
        <div class="about-closing-grid single-banner" style="margin-top:20px;">
          <article class="about-closing-card vision">
            <p class="about-vision-tagline" style="border-top:none;padding-top:0;margin-top:0 !important;">${esc(content.tagline)}</p>
            <div class="about-vision-site">
              <span>${esc(content.websiteLabel || '')}</span>
              <a href="${esc(content.websiteUrl || '#')}" target="_blank" rel="noopener noreferrer" dir="ltr">${esc(content.websiteUrl || '')}</a>
            </div>
          </article>
        </div>
      `
      : '';

  const toolbarHeading =
    content.toolbarHeading ||
    (currentLang === 'ur' ? 'مکمل تفصیلات اور اصول' : 'About SkillConnect');

  root.innerHTML = `
    <div class="about-charter-toolbar" style="margin-bottom:12px;">
      <h3 class="about-charter-toolbar-title">${esc(toolbarHeading)}</h3>
      <button type="button" class="about-expand-btn" id="aboutToggleAllBtn">
        ${esc(allOpen ? content.collapseAllLabel : content.expandAllLabel)}
      </button>
    </div>

    <div class="about-charter-list">
      ${charterCards}
    </div>

    ${closingHtml}
  `;

  root.querySelectorAll('[data-about-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.aboutToggle;
      if (!id) return;
      if (aboutOpenIds.has(id)) {
        aboutOpenIds.delete(id);
      } else {
        aboutOpenIds.add(id);
      }
      renderLandingAbout();
    });
  });

  document.getElementById('aboutToggleAllBtn')?.addEventListener('click', () => {
    const allCurrentlyOpen = sections.every((s) => aboutOpenIds.has(s.id));
    if (allCurrentlyOpen) {
      aboutOpenIds = new Set(['our-mission', 'mission']);
    } else {
      aboutOpenIds = new Set(sections.map((s) => s.id));
    }
    renderLandingAbout();
  });
}

/* ==================== MEET OUR TEAM SECTION ==================== */
let activeTeamMembers = DEFAULT_TEAM_MEMBERS.map((m) => normalizeTeamMemberRecord(m));
let teamFadeObserver = null;

function setupTeamFadeObserver(cards) {
  if (!cards || !cards.length) return;
  if (typeof IntersectionObserver !== 'function') {
    cards.forEach((c) => c.classList.add('is-visible'));
    return;
  }
  if (teamFadeObserver) {
    teamFadeObserver.disconnect();
  }
  teamFadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          teamFadeObserver?.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
  );
  cards.forEach((card) => teamFadeObserver.observe(card));
}

function openTeamProfileModal(member) {
  const modalBackdrop = document.getElementById('serviceModalBackdrop');
  const modalBody = document.getElementById('serviceModalBody');
  if (!modalBackdrop || !modalBody || !member) return;

  const roleText = currentLang === 'ur' && member.designationUr ? member.designationUr : member.designation;
  const bioText = currentLang === 'ur' && member.bioUr ? member.bioUr : member.bio;

  const photoMedia = resolveMediaSource(member.photoData);
  const avatarHtml = photoMedia.primary
    ? `<img src="${esc(photoMedia.primary)}"${photoMedia.fallback ? ` data-gh-fallback="${esc(photoMedia.fallback)}"` : ''} data-monogram="${esc(getTeamInitials(member.name))}" alt="${esc(member.name)}" />`
    : `<span class="team-avatar-monogram" aria-hidden="true">${esc(getTeamInitials(member.name))}</span>`;

  const socialButtons = [
    member.linkedinUrl
      ? `<a href="${esc(member.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">LinkedIn</a>`
      : '',
    member.facebookUrl
      ? `<a href="${esc(member.facebookUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Facebook</a>`
      : '',
    member.otherSocialUrl
      ? `<a href="${esc(member.otherSocialUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${esc(t('team.socialLabel'))}</a>`
      : ''
  ]
    .filter(Boolean)
    .join('');

  const cleanPhoneHref = member.mobileNo ? `tel:${member.mobileNo.replace(/[^0-9+]/g, '')}` : '';
  const mobileHtml = member.mobileNo
    ? `<div style="margin:0 0 12px;"><a href="${esc(cleanPhoneHref)}" class="team-member-mobile" dir="ltr"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg><span>${esc(member.mobileNo)}</span></a></div>`
    : '';

  modalBody.innerHTML = `
    <div style="display:flex;justify-content:flex-end;">
      <button type="button" class="btn btn-outline btn-sm" id="closeTeamModalBtn">&times;</button>
    </div>
    <div class="team-modal-profile">
      <div class="team-avatar-ring team-avatar-ring-lg">${avatarHtml}</div>
      <h3 style="margin:12px 0 4px;font-size:21px;font-weight:800;color:var(--sc-slate-900);">${esc(member.name)}</h3>
      <p class="team-member-role" style="margin:0 0 10px;">${esc(roleText)}</p>
      ${mobileHtml}
      ${bioText ? `<p style="margin:0 0 16px;font-size:14.5px;color:var(--sc-slate-600);line-height:1.7;">${esc(bioText)}</p>` : ''}
      ${socialButtons ? `<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">${socialButtons}</div>` : ''}
    </div>
  `;

  modalBackdrop.classList.remove('hidden');
  document.getElementById('closeTeamModalBtn')?.addEventListener('click', () => {
    modalBackdrop.classList.add('hidden');
  });
}

function renderLandingTeam() {
  const grid = document.getElementById('landingTeamGrid');
  if (!grid) return;

  const visible = activeTeamMembers
    .filter((m) => m.active !== false && m.featured !== false)
    .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));

  if (!visible.length) {
    grid.classList.remove('team-grid-single-mobile');
    grid.innerHTML = `<div class="team-empty-note">${esc(t('team.empty'))}</div>`;
    return;
  }

  const hasLongBio = visible.some((m) => {
    const bioText = currentLang === 'ur' && m.bioUr ? m.bioUr : m.bio;
    return String(bioText || '').trim().length > 95;
  });
  grid.classList.toggle('team-grid-single-mobile', hasLongBio);

  const linkedinIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v5"/><path d="M8 8v.01"/><path d="M12 16v-5"/><path d="M16 16v-3a2 2 0 0 0-4 0"/></svg>';
  const facebookIcon =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.2H7.5V14h2.7v8h3.3z"/></svg>';
  const globeIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 0 0 18"/><path d="M12 3a13.5 13.5 0 0 1 0 18"/></svg>';

  const phoneIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';

  grid.innerHTML = visible
    .map((member, index) => {
      const roleText =
        currentLang === 'ur' && member.designationUr ? member.designationUr : member.designation;
      const bioText = currentLang === 'ur' && member.bioUr ? member.bioUr : member.bio;
      const mobileNo = String(member.mobileNo || '').trim();
      const telHref = mobileNo ? `tel:${mobileNo.replace(/[^0-9+]/g, '')}` : '';
      const photoMedia = resolveMediaSource(member.photoData);
      const avatarMarkup = photoMedia.primary
        ? `<img src="${esc(photoMedia.primary)}"${photoMedia.fallback ? ` data-gh-fallback="${esc(photoMedia.fallback)}"` : ''} data-monogram="${esc(getTeamInitials(member.name))}" alt="${esc(member.name)}" loading="lazy" />`
        : `<span class="team-avatar-monogram" aria-hidden="true">${esc(getTeamInitials(member.name))}</span>`;

      const socialIcons = [
        member.linkedinUrl
          ? `<a href="${esc(member.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="team-social-btn team-social-linkedin" aria-label="${esc(member.name)} ${esc(t('team.linkedinLabel'))}" title="LinkedIn">${linkedinIcon}</a>`
          : '',
        member.facebookUrl
          ? `<a href="${esc(member.facebookUrl)}" target="_blank" rel="noopener noreferrer" class="team-social-btn team-social-facebook" aria-label="${esc(member.name)} ${esc(t('team.facebookLabel'))}" title="Facebook">${facebookIcon}</a>`
          : '',
        member.otherSocialUrl
          ? `<a href="${esc(member.otherSocialUrl)}" target="_blank" rel="noopener noreferrer" class="team-social-btn team-social-globe" aria-label="${esc(member.name)} ${esc(t('team.socialLabel'))}" title="${esc(t('team.socialLabel'))}">${globeIcon}</a>`
          : ''
      ]
        .filter(Boolean)
        .join('');

      return `
        <article class="team-card team-card-fade" style="transition-delay:${Math.min(index * 70, 280)}ms;">
          <div class="team-avatar-ring">${avatarMarkup}</div>
          <h3 class="team-member-name">${esc(member.name)}</h3>
          <p class="team-member-role">${esc(roleText)}</p>
          ${mobileNo ? `<a href="${esc(telHref)}" class="team-member-mobile" dir="ltr">${phoneIcon}<span>${esc(mobileNo)}</span></a>` : ''}
          ${bioText ? `<p class="team-member-bio">${esc(bioText)}</p>` : ''}
          ${socialIcons ? `<div class="team-social-row">${socialIcons}</div>` : ''}
          <div class="team-card-actions">
            <button type="button" class="team-profile-btn" data-team-profile="${esc(member.memberId)}">
              ${esc(t('team.viewProfile'))}
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-team-profile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = visible.find((m) => m.memberId === btn.dataset.teamProfile);
      if (target) openTeamProfileModal(target);
    });
  });

  setupTeamFadeObserver(grid.querySelectorAll('.team-card-fade'));
}

/* ==================== BUSINESS PARTNERS SHOWCASE ==================== */
let activePartners = DEFAULT_BUSINESS_PARTNERS.map((p) => normalizePartnerRecord(p));

function partnerMonogram(name) {
  const words = String(name || 'BP').trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return String(name || 'BP').slice(0, 2).toUpperCase();
}

function renderLandingPartners() {
  const grid = document.getElementById('landingPartnersGrid');
  if (!grid) return;
  const visible = activePartners
    .filter((p) => p.active !== false)
    .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));

  if (!visible.length) {
    grid.innerHTML = `<div class="partners-empty-note">${esc(t('partners.empty'))}</div>`;
    return;
  }

  grid.innerHTML = visible
    .map((partner) => {
      const tagline =
        currentLang === 'ur' && partner.taglineUr ? partner.taglineUr : partner.tagline;
      const logoMedia = resolveMediaSource(partner.logoData);
      const logoMarkup = logoMedia.primary
        ? `<img src="${esc(logoMedia.primary)}"${logoMedia.fallback ? ` data-gh-fallback="${esc(logoMedia.fallback)}"` : ''} alt="${esc(partner.name)} logo" loading="lazy" />`
        : `<span class="partner-logo-monogram" aria-hidden="true">${esc(partnerMonogram(partner.name))}</span>`;
      const inner = `
        <div class="partner-logo-frame">${logoMarkup}</div>
        <div class="partner-card-body">
          <h3 class="partner-name">${esc(partner.name)}</h3>
          ${tagline ? `<p class="partner-tagline">${esc(tagline)}</p>` : ''}
        </div>
      `;
      if (partner.websiteUrl) {
        return `<a href="${esc(partner.websiteUrl)}" target="_blank" rel="noopener noreferrer" class="partner-card">${inner}</a>`;
      }
      return `<article class="partner-card">${inner}</article>`;
    })
    .join('');
}

/* ==================== PROMOTIONAL VIDEOS (3 IN A ROW, 16:9 720p) ==================== */
let activePromoVideos = DEFAULT_PROMO_VIDEOS.map((v) => normalizeVideoRecord(v));

function renderLandingVideos() {
  const grid = document.getElementById('landingVideosGrid');
  if (!grid) return;

  const visible = activePromoVideos
    .filter((v) => v.active !== false)
    .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));

  if (!visible.length) {
    grid.innerHTML = `<div class="videos-empty-note">${esc(t('videos.empty'))}</div>`;
    return;
  }

  grid.innerHTML = visible
    .map((video) => {
      const title = currentLang === 'ur' && video.titleUr ? video.titleUr : video.title;
      const desc = currentLang === 'ur' && video.descriptionUr ? video.descriptionUr : video.description;
      const parsed = parseVideoSource(video.videoUrl);
      const posterMedia = resolveMediaSource(
        video.posterData || 'assets/images/mobile/img_hero_technician.jpg'
      );
      const posterAttr = posterMedia.primary;

      let mediaMarkup = '';
      if (parsed.type === 'direct') {
        const videoMedia = resolveMediaSource(parsed.src);
        mediaMarkup = `<video controls preload="metadata" playsinline poster="${esc(posterAttr)}" src="${esc(videoMedia.primary)}"${videoMedia.fallback ? ` data-gh-fallback="${esc(videoMedia.fallback)}"` : ''}></video>`;
      } else if (parsed.type === 'youtube' || parsed.type === 'vimeo') {
        mediaMarkup = `<iframe src="${esc(parsed.embedUrl)}" title="${esc(title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      } else {
        mediaMarkup = `
          <button type="button" class="video-poster-trigger" data-video-awaiting="${esc(video.videoId)}" aria-label="${esc(title)}">
            <img src="${esc(posterMedia.primary)}"${posterMedia.fallback ? ` data-gh-fallback="${esc(posterMedia.fallback)}"` : ''} alt="${esc(title)}" loading="lazy" />
            <div class="video-poster-overlay">
              <span class="video-play-circle" aria-hidden="true">&#9654;</span>
              <span class="video-poster-hint">${esc(t('videos.awaitingUpload'))}</span>
            </div>
          </button>
        `;
      }

      const specText = [video.resolutionLabel || '720p HD • 16:9', video.durationLabel].filter(Boolean).join(' • ');

      return `
        <article class="video-card">
          <div class="video-frame-16x9">
            ${mediaMarkup}
          </div>
          <div class="video-card-body">
            <div class="video-badge-row">
              <span class="video-cat-pill">${esc(video.categoryLabel || 'Promo')}</span>
              <span class="video-spec-pill">${esc(specText)}</span>
            </div>
            <h3>${esc(title)}</h3>
            ${desc ? `<p>${esc(desc)}</p>` : ''}
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-video-awaiting]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast(t('videos.awaitingToast'));
    });
  });
}

function normalizeCategoryName(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function canonicalCategoryAlias(name, id) {
  const n = normalizeCategoryName(name);
  const rawId = normalizeCategoryName(id);
  if (rawId === 'shops suppliers' || n.includes('mineral water') || n.includes('local suppliers')) {
    return 'shops_suppliers';
  }
  if (n.includes('printing') || rawId.includes('printing')) return 'printing_advertising';
  if (n.includes('legal') || n.includes('advocate') || rawId.includes('legal') || rawId.includes('advocate')) {
    return 'legal_advocates';
  }
  if (
    n.includes('doctor') ||
    n.includes('healthcare') ||
    n.includes('medical') ||
    rawId.includes('doctor') ||
    rawId.includes('healthcare') ||
    rawId.includes('medical')
  ) {
    return 'doctors_healthcare';
  }
  return n || rawId;
}

/* ==================== SHARED FIREBASE READ-ONLY SYNC & REAL-TIME VISITOR COUNTER ==================== */
function applyCategoriesSnapshot(catSnapshot) {
  if (!catSnapshot || catSnapshot.empty) return;
  const merged = new Map(BASE_SERVICE_GROUPS.map((g) => [g.id, { ...g, _fromFirestore: false }]));
  catSnapshot.forEach((docSnap) => {
    const d = docSnap.data();
    const id = d.categoryId || docSnap.id;
    const incomingAlias = canonicalCategoryAlias(d.name, id);

    let matchedKey = merged.has(id) ? id : null;
    if (!matchedKey) {
      for (const [k, v] of merged.entries()) {
        if (
          normalizeCategoryName(v.name) === normalizeCategoryName(d.name) ||
          canonicalCategoryAlias(v.name, v.id) === incomingAlias
        ) {
          matchedKey = k;
          break;
        }
      }
    }

    const existing = (matchedKey ? merged.get(matchedKey) : null) || {};
    if (matchedKey && matchedKey !== id) {
      merged.delete(matchedKey);
    }

    merged.set(id, {
      ...existing,
      id,
      name: d.name || existing.name || id,
      subtitle: d.subtitle || existing.subtitle || '',
      iconData: d.iconData || existing.iconData || '',
      iconPath: d.iconData ? '' : existing.iconPath || '',
      emoji: existing.emoji || '🛠️',
      bg: existing.bg || '#dcfce7',
      sortOrder: Number(d.sortOrder ?? existing.sortOrder ?? 99),
      subcategories:
        Array.isArray(d.subcategories) && d.subcategories.length
          ? d.subcategories
          : existing.subcategories || [],
      _fromFirestore: true
    });
  });

  // Final safeguard: collapse any duplicate entries sharing the same normalized name or alias
  const dedupedByAlias = new Map();
  for (const group of merged.values()) {
    const key = canonicalCategoryAlias(group.name, group.id);
    const prev = dedupedByAlias.get(key);
    if (!prev) {
      dedupedByAlias.set(key, group);
    } else {
      const score = (g) =>
        (g._fromFirestore ? 100 : 0) +
        (g.iconData ? 50 : 0) +
        (Array.isArray(g.subcategories) ? g.subcategories.length : 0);
      if (score(group) >= score(prev)) {
        dedupedByAlias.set(key, group);
      }
    }
  }

  activeGroups = [...dedupedByAlias.values()].sort((a, b) => a.sortOrder - b.sortOrder);
  renderServiceGroups(document.getElementById('serviceSearchInput')?.value || '');
}

function formatKarachiDateKey(offsetDays = 0) {
  const utcMs = Date.now() + offsetDays * 86400000;
  const pkt = new Date(utcMs + 5 * 3600000);
  const y = pkt.getUTCFullYear();
  const m = String(pkt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(pkt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function initRealTimeVisitorCounter(db) {
  const todayEl = document.getElementById('visitorTodayCount');
  const yesterdayEl = document.getElementById('visitorYesterdayCount');
  const lastWeekEl = document.getElementById('visitorLastWeekCount');
  const liveDot = document.getElementById('visitorLiveDot');
  if (!todayEl || !yesterdayEl || !lastWeekEl) return;

  const todayKey = formatKarachiDateKey(0);
  const yesterdayKey = formatKarachiDateKey(-1);
  const pastWeekKeys = Array.from({ length: 7 }, (_, i) => formatKarachiDateKey(-(i + 1)));
  const queryKeys = [todayKey, ...pastWeekKeys];

  const updateDomCounts = (countsByKey) => {
    const todayVal = countsByKey.get(todayKey) || 0;
    const yesterdayVal = countsByKey.get(yesterdayKey) || 0;
    const lastWeekVal = pastWeekKeys.reduce((sum, key) => sum + (countsByKey.get(key) || 0), 0);
    todayEl.textContent = todayVal.toLocaleString();
    yesterdayEl.textContent = yesterdayVal.toLocaleString();
    lastWeekEl.textContent = lastWeekVal.toLocaleString();
    liveDot?.classList.add('is-live');
  };

  try {
    const visitsQuery = query(collection(db, 'site_visits'), where('dateKey', 'in', queryKeys));
    onSnapshot(
      visitsQuery,
      (snap) => {
        const countsByKey = new Map();
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          const key = d?.dateKey || docSnap.id;
          const count = Math.max(0, Number(d?.count || 0));
          countsByKey.set(key, count);
        });
        updateDomCounts(countsByKey);
      },
      () => {
        // Fallback if snapshot fails: leave existing or 0
      }
    );
  } catch (_) {}

  const VISIT_SESSION_KEY = 'skillconnect_visit_recorded_date';
  let alreadyRecorded = false;
  try {
    alreadyRecorded = window.sessionStorage?.getItem(VISIT_SESSION_KEY) === todayKey;
  } catch (_) {}

  if (!alreadyRecorded) {
    const todayRef = doc(db, 'site_visits', todayKey);
    runTransaction(db, async (tx) => {
      const snap = await tx.get(todayRef);
      if (!snap.exists()) {
        tx.set(todayRef, {
          dateKey: todayKey,
          count: 1,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      } else {
        const prevCount = Math.max(0, Number(snap.data()?.count || 0));
        tx.update(todayRef, {
          count: prevCount + 1,
          updatedAt: serverTimestamp()
        });
      }
    })
      .then(() => {
        try {
          window.sessionStorage?.setItem(VISIT_SESSION_KEY, todayKey);
        } catch (_) {}
      })
      .catch(() => {});
  }
}

async function syncFromSharedFirebase() {
  try {
    const app = initializeApp(FIREBASE_CONFIG, 'skillconnect-public-landing');
    const db = getFirestore(app, FIRESTORE_DATABASE_ID);

    initRealTimeVisitorCounter(db);

    const [catSnap, bannerSnap, techSnap, blogSnap, partnerSnap, videoSnap, teamSnap] = await Promise.allSettled([
      getDocs(query(collection(db, 'categories'), where('active', '==', true))),
      getDocs(query(collection(db, 'banners'), where('active', '==', true))),
      getDocs(query(collection(db, 'technicians'), where('listed', '==', true))),
      getDocs(query(collection(db, 'blogs'), where('status', '==', 'PUBLISHED'))),
      getDocs(query(collection(db, 'business_partners'), where('active', '==', true))),
      getDocs(query(collection(db, 'promo_videos'), where('active', '==', true))),
      getDocs(query(collection(db, 'team_members'), where('active', '==', true)))
    ]);

    if (catSnap.status === 'fulfilled' && !catSnap.value.empty) {
      applyCategoriesSnapshot(catSnap.value);
    }

    if (bannerSnap.status === 'fulfilled' && !bannerSnap.value.empty) {
      // STRICT: Mobile main page preview ONLY shows active banners with placement === 'HOME'
      const liveHomeBanners = [];
      bannerSnap.value.forEach((docSnap) => {
        const d = docSnap.data();
        const placement = String(d.placement || '').trim().toUpperCase();
        if (d.active && placement === 'HOME') {
          liveHomeBanners.push({
            eyebrow: d.eyebrow || '',
            headline: d.headline || 'Skilled Local Professionals',
            description: d.description || '',
            ctaLabel: d.ctaLabel || 'Explore Now',
            imageData: d.imageData || 'assets/images/mobile/img_hero_technician.jpg',
            sortOrder: Number(d.sortOrder || 1),
            placement: 'HOME'
          });
        }
      });
      if (liveHomeBanners.length) {
        liveHomeBanners.sort((a, b) => a.sortOrder - b.sortOrder);
        activeHomeBanners = liveHomeBanners;
        currentBannerIndex = 0;
        renderHeroBanner();
        renderAdvertisingShowcase();
      }
    }

    if (techSnap.status === 'fulfilled') {
      liveListedTechs = techSnap.value.docs.map((d) => ({ id: d.id, ...d.data() }));
      const count = techSnap.value.size;
      const heroStatEl = document.getElementById('heroProsStatValue');
      const phoneProsEl = document.getElementById('phoneLiveProsCount');
      if (count > 0) {
        liveTechCount = count;
        if (heroStatEl) heroStatEl.textContent = `${count}+`;
        if (phoneProsEl) phoneProsEl.textContent = String(count);
      }
    }

    if (blogSnap.status === 'fulfilled' && !blogSnap.value.empty) {
      const liveBlogs = blogSnap.value.docs
        .map((docSnap) => normalizeBlogRecord({ id: docSnap.id, ...docSnap.data() }))
        .filter((b) => b.status === 'PUBLISHED');
      if (liveBlogs.length) {
        activeBlogs = mergePublishedBlogs(BLOG_ARTICLES, liveBlogs);
        renderLandingBlogs();
      }
    }

    if (partnerSnap.status === 'fulfilled' && !partnerSnap.value.empty) {
      const livePartners = partnerSnap.value.docs
        .map((docSnap) => normalizePartnerRecord({ id: docSnap.id, ...docSnap.data() }))
        .filter((p) => p.active !== false)
        .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));
      if (livePartners.length) {
        activePartners = livePartners;
        renderLandingPartners();
      }
    }

    if (videoSnap.status === 'fulfilled' && !videoSnap.value.empty) {
      const liveVideos = videoSnap.value.docs
        .map((docSnap) => normalizeVideoRecord({ id: docSnap.id, ...docSnap.data() }))
        .filter((v) => v.active !== false)
        .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));
      if (liveVideos.length) {
        activePromoVideos = liveVideos;
        renderLandingVideos();
      }
    }

    if (teamSnap.status === 'fulfilled') {
      const liveMembers = teamSnap.value.docs
        .map((docSnap) => normalizeTeamMemberRecord({ id: docSnap.id, ...docSnap.data() }))
        .filter((m) => m.active !== false && m.featured !== false)
        .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));
      if (liveMembers.length) {
        activeTeamMembers = liveMembers;
        renderLandingTeam();
      }
    }

    const anyFulfilled = [catSnap, bannerSnap, techSnap, blogSnap, partnerSnap, videoSnap, teamSnap].some(
      (res) => res.status === 'fulfilled'
    );
    firebaseSyncState = anyFulfilled ? 'live' : 'ready';
    updateFirebaseSyncBadge();

    // Keep Categories live-synced with real-time listener
    onSnapshot(
      query(collection(db, 'categories'), where('active', '==', true)),
      (snap) => {
        if (!snap.empty) {
          applyCategoriesSnapshot(snap);
        }
        firebaseSyncState = 'live';
        updateFirebaseSyncBadge();
      },
      () => {
        // Retain loaded categories if listener disconnects
      }
    );
  } catch (_) {
    firebaseSyncState = 'ready';
    updateFirebaseSyncBadge();
  }
}

/* ==================== INIT ==================== */
installMediaFallbackListener();
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu drawer
  const navToggle = document.getElementById('navToggleBtn');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  navToggle?.addEventListener('click', () => {
    const open = mobileDrawer?.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mobileDrawer?.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => mobileDrawer.classList.remove('open'))
  );

  // Dual Language Switcher (English / Urdu)
  document.querySelectorAll('.lang-toggle-btn[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang === 'ur' ? 'ur' : 'en';
      if (nextLang !== currentLang) {
        applyLanguage(nextLang, true);
      }
    });
  });

  // Apply saved language & render initial sections
  applyLanguage(currentLang, false);

  document.getElementById('serviceSearchInput')?.addEventListener('input', (e) => {
    renderServiceGroups(e.target.value);
  });

  // Service & Guide modal close on backdrop/Escape
  const modalBackdrop = document.getElementById('serviceModalBackdrop');
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) modalBackdrop.classList.add('hidden');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modalBackdrop?.classList.add('hidden');
  });

  // Hero interactive phone preview: header Auth Pill toggle + Guide
  const authPillBtn = document.getElementById('phoneAuthStateBtn');
  authPillBtn?.addEventListener('click', () => {
    authPillIdx = (authPillIdx + 1) % 3;
    updatePhoneAuthButton();
  });
  document.getElementById('phoneIntroGuideBtn')?.addEventListener('click', openIntroGuidePreviewModal);

  // Hero interactive phone preview & auto-scroll HOME-only banner every 4.2s
  setupHeroPreviewTabs();
  setInterval(() => {
    currentBannerIndex = (currentBannerIndex + 1) % Math.max(1, activeHomeBanners.length);
    renderHeroBanner();
  }, 4200);

  // How SkillConnect Works toggle
  document.querySelectorAll('[data-how-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-how-role]').forEach((b) => b.classList.toggle('active', b === btn));
      renderHowItWorks(btn.dataset.howRole);
    });
  });

  // Resolve live APK URL for the Android APK badge (#getSkillConnectAppBtn)
  // while keeping the Install SkillConnect button & QR Barcode focused on direct mobile installation
  const qrBox = document.getElementById('downloadQrBox');
  const host = String(window.location.hostname || '').toLowerCase();
  const isLocalOrFile =
    window.location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1';
  const installQrUrl = isLocalOrFile
    ? LIVE_PWA_INSTALL_URL
    : new URL('?install=1#download', window.location.origin).href;

  let resolvedApkHref = DIRECT_RELEASE_APK_URL;
  let apkStatus = 'checking'; // 'checking' | 'found' | 'missing' | 'unknown'

  const updateApkTargets = (hrefUrl, status = 'found') => {
    resolvedApkHref = hrefUrl;
    apkStatus = status;
    document.querySelectorAll('.apk-direct-download').forEach((btn) => {
      btn.setAttribute('href', hrefUrl || '#download');
      btn.setAttribute('download', 'SkillConnect.apk');
    });
  };

  if (qrBox) {
    qrBox.innerHTML = renderQrSvg(installQrUrl, '#000000');
    qrBox.setAttribute('role', 'button');
    qrBox.setAttribute('tabindex', isPwaInstalled ? '-1' : '0');
  }

  const refreshPwaInstalledStatus = async () => {
    if (isStandalonePwa()) {
      markPwaInstalled(false);
      return;
    }
    if (typeof navigator.getInstalledRelatedApps === 'function') {
      try {
        const relatedApps = await navigator.getInstalledRelatedApps();
        if (Array.isArray(relatedApps) && relatedApps.length > 0) {
          markPwaInstalled(false);
          return;
        }
      } catch (_) {}
    }
    isPwaInstalled = readStoredPwaInstalled();
    syncPwaInstallUi();
  };

  const openInstallGuideModal = (iosMode) => {
    const backdrop = document.getElementById('serviceModalBackdrop');
    const body = document.getElementById('serviceModalBody');
    if (!backdrop || !body) return;

    const title = iosMode ? t('installGuide.iosTitle') : t('installGuide.browserTitle');
    const subtitle = iosMode ? t('installGuide.iosSubtitle') : t('installGuide.browserSubtitle');
    const step1 = iosMode ? t('installGuide.iosStep1') : t('installGuide.browserStep1');
    const step2 = iosMode ? t('installGuide.iosStep2') : t('installGuide.browserStep2');
    const step3 = iosMode ? t('installGuide.iosStep3') : t('installGuide.browserStep3');

    body.innerHTML = `
      <div class="modal-head">
        <div>
          <span class="eyebrow-pill" style="margin-bottom:8px;">${esc(t('installGuide.eyebrow'))}</span>
          <h3>${esc(title)}</h3>
        </div>
        <button type="button" class="modal-close" id="closeInstallGuideBtn" aria-label="${esc(t('installGuide.closeBtn'))}">&times;</button>
      </div>
      <p style="margin:0;color:#475569;font-size:14px;">${esc(subtitle)}</p>
      <div class="install-guide-steps">
        <div class="install-guide-step"><span class="install-guide-num">1</span><span>${esc(step1)}</span></div>
        <div class="install-guide-step"><span class="install-guide-num">2</span><span>${esc(step2)}</span></div>
        <div class="install-guide-step"><span class="install-guide-num">3</span><span>${esc(step3)}</span></div>
      </div>
      ${iosMode ? `<p class="install-guide-note">${esc(t('installGuide.iosInAppNote'))}</p>` : ''}
      <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end;border-top:1px solid #e2e8f0;padding-top:14px;">
        <button type="button" class="btn btn-outline btn-sm" id="dismissInstallGuideBtn">${esc(t('installGuide.closeBtn'))}</button>
        <button type="button" class="btn btn-primary btn-sm" id="confirmManualInstallBtn">${esc(t('installGuide.markDoneBtn'))}</button>
      </div>
    `;

    backdrop.classList.remove('hidden');
    const closeGuide = () => backdrop.classList.add('hidden');
    document.getElementById('closeInstallGuideBtn')?.addEventListener('click', closeGuide);
    document.getElementById('dismissInstallGuideBtn')?.addEventListener('click', closeGuide);
    document.getElementById('confirmManualInstallBtn')?.addEventListener('click', () => {
      markPwaInstalled(true);
      closeGuide();
    });
  };

  const triggerPwaInstall = async () => {
    if (isPwaInstalled || isStandalonePwa()) {
      markPwaInstalled(false);
      showToast(t('toast.pwaAlreadyInstalled'));
      return;
    }

    if (deferredInstallPrompt) {
      try {
        await deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        if (choice?.outcome === 'accepted') {
          markPwaInstalled(true);
        } else {
          showToast(t('toast.pwaInstallStarted'));
        }
        return;
      } catch (_) {
        deferredInstallPrompt = null;
      }
    }

    openInstallGuideModal(isIosDevice());
  };

  syncPwaInstallUi();
  refreshPwaInstalledStatus();

  if (new URLSearchParams(window.location.search).get('install') === '1' && !isPwaInstalled) {
    setTimeout(() => {
      document.getElementById('download')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 250);
  }

  document.getElementById('installPwaBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    triggerPwaInstall();
  });

  if (qrBox) {
    qrBox.addEventListener('click', (e) => {
      e.preventDefault();
      if (isPwaInstalled) return;
      triggerPwaInstall();
    });
    qrBox.addEventListener('keydown', (e) => {
      if (isPwaInstalled) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerPwaInstall();
      }
    });
  }

  const pickBestApkAsset = (releases) => {
    if (!Array.isArray(releases)) return null;
    const published = releases.filter((r) => r && !r.draft && Array.isArray(r.assets));
    for (const rel of published) {
      const apks = rel.assets.filter((a) =>
        String(a?.name || '')
          .toLowerCase()
          .endsWith('.apk')
      );
      if (apks.length) {
        const preferred = apks.find((a) => a.name.toLowerCase() === 'skillconnect.apk');
        return preferred || apks[0];
      }
    }
    return null;
  };

  const resolveApkSourcePromise = (async () => {
    try {
      const headRes = await fetch(APK_RELATIVE_PATH, { method: 'HEAD', cache: 'no-store' });
      const ct = String(headRes.headers.get('content-type') || '').toLowerCase();
      if (headRes.ok && !ct.includes('text/html')) {
        updateApkTargets(APK_RELATIVE_PATH, 'found');
        return;
      }
    } catch (_) {
      // Ignore HEAD failures (e.g. file://) and check GitHub Releases API next
    }

    try {
      const apiRes = await fetch(GITHUB_RELEASES_API, {
        headers: { Accept: 'application/vnd.github+json' },
        cache: 'no-store'
      });
      if (apiRes.ok) {
        const releases = await apiRes.json();
        const apkAsset = pickBestApkAsset(releases);
        if (apkAsset?.browser_download_url) {
          updateApkTargets(apkAsset.browser_download_url, 'found');
          return;
        }
        // GitHub API returned 200 with zero .apk releases attached yet
        updateApkTargets(DIRECT_RELEASE_APK_URL, 'missing');
        return;
      }
      if (apiRes.status === 404) {
        updateApkTargets(DIRECT_RELEASE_APK_URL, 'missing');
        return;
      }
    } catch (_) {
      // Offline / blocked API fallback
    }

    updateApkTargets(DIRECT_RELEASE_APK_URL, 'unknown');
  })();

  const executeApkDownload = () => {
    if (apkStatus === 'missing') {
      showToast(t('toast.apkMissing'));
      return;
    }
    showToast(t('toast.downloadingApk'));
    const targetHref = resolvedApkHref || DIRECT_RELEASE_APK_URL;
    let isCrossOrigin = false;
    try {
      isCrossOrigin =
        new URL(targetHref, window.location.href).origin !== window.location.origin;
    } catch (_) {}

    if (isCrossOrigin) {
      window.location.assign(targetHref);
      return;
    }

    const link = document.createElement('a');
    link.href = targetHref;
    link.download = 'SkillConnect.apk';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => link.remove(), 1500);
  };

  const triggerDirectApkDownload = () => {
    if (apkStatus === 'checking') {
      resolveApkSourcePromise.then(executeApkDownload);
      return;
    }
    executeApkDownload();
  };

  document.querySelectorAll('.apk-direct-download').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      triggerDirectApkDownload();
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

  // Copy support email button
  document.getElementById('copySupportEmailBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      showToast(t('toast.copied'));
    } catch (_) {
      showToast(t('toast.supportEmail'));
    }
  });

  // Quick Contact & Ad Inquiry Form -> opens pre-filled mailto cleanly
  document.getElementById('landingContactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName')?.value.trim() || 'SkillConnect Visitor';
    const topic = document.getElementById('cTopic')?.value || 'General Inquiry';
    const message = document.getElementById('cMessage')?.value.trim() || '';
    const subject = encodeURIComponent(`[SkillConnect Website] ${topic} - ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nTopic: ${topic}\n\n${message}`);
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
    showToast(t('toast.openingEmail'));
  });

  // Footer: Goto Top smooth scroll & Online Support focus
  document.getElementById('footerGotoTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('footerOnlineSupportBtn')?.addEventListener('click', (e) => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      e.preventDefault();
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        document.getElementById('cName')?.focus({ preventScroll: true });
      }, 450);
    }
  });

  // Sync live data from Shared Firebase Backend
  syncFromSharedFirebase();
});
