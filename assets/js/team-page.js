/* ============================================================================
   SkillConnect Dedicated Team Directory Page (/pages/team.html)
   Live Firestore sync from team_members, split into Executive & Incharge + Staff
   ============================================================================ */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import {
  getFirestore,
  collection,
  getDocs,
  query,
  where
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';
import {
  DEFAULT_TEAM_MEMBERS,
  TEAM_GROUPS,
  getTeamInitials,
  normalizeTeamMemberRecord
} from './team-data.js';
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

const TEAM_PAGE_COPY = {
  en: {
    metaTitle: 'Team Members | SkillConnect – Executive, Incharge & Staff',
    metaDesc:
      'Meet the Executive, Incharge, and Staff team members powering SkillConnect across Karachi and Pakistan.',
    brandTag: 'Find • Hire • Get It Done',
    navServices: 'Services',
    navPros: 'For Professionals',
    navHow: 'How It Works',
    navDownload: 'Download',
    navBlog: 'Blog',
    navAbout: 'About Us',
    navFaqs: 'FAQs',
    navPartners: 'Partners',
    navContact: 'Contact Us',
    backHome: '← Main Page',
    downloadApp: 'Download App',
    heroEyebrow: 'THE PEOPLE BEHIND OUR PLATFORM',
    heroH1: 'Meet the team behind SkillConnect',
    heroLead:
      'Our leadership, department incharges, and dedicated staff work together every day to connect households and businesses with skilled professionals across Pakistan.',
    execEyebrow: 'Leadership & Supervision',
    execHeading: 'Executive & Incharge Team Members',
    execSub:
      'Founders, directors, and operational incharges guiding SkillConnect’s platform vision, quality standards, and partner network.',
    staffEyebrow: 'Operations & Support',
    staffHeading: 'Staff',
    staffSub:
      'Specialists, coordinators, and support personnel keeping onboarding, customer care, and daily operations running smoothly.',
    execEmpty:
      'Executive & Incharge team members published from the Admin Console will appear here.',
    staffEmpty:
      'Staff team members published from the Admin Console will appear here.',
    memberSingular: 'Member',
    memberPlural: 'Members',
    socialWebsite: 'Social / Website',
    footerPlatform: 'Platform',
    footerCompany: 'Company & Help',
    footerTeam: 'Team Members',
    footerLegal: 'Legal & Policies',
    footerDesc:
      'Platform connecting customers in Karachi with local technicians, skilled tradespeople, printing services, and independent Advocates. Developed by Orion Fx / Orion Fx Services.',
    btnWhatsapp: 'Whatsapp',
    btnGotoTop: 'Goto Top',
    btnOnlineSupport: 'Online Support',
    footerEndTitle: 'End of Meet Our Team',
    footerCopyright: '© 2026 SkillConnect – Orion Fx. All rights reserved.',
    toastLang: 'Language switched to English'
  },
  ur: {
    metaTitle: 'ٹیم ممبرز | SkillConnect – ایگزیکٹو، انچارج اور اسٹاف',
    metaDesc:
      'کراچی اور پاکستان بھر میں SkillConnect چلانے والے ایگزیکٹو، انچارج اور اسٹاف ٹیم ممبرز سے ملیں۔',
    brandTag: 'تلاش کریں • بک کریں • کام کروائیں',
    navServices: 'خدمات',
    navPros: 'ماہرین کے لیے',
    navHow: 'طریقہ کار',
    navDownload: 'ڈاؤن لوڈ',
    navBlog: 'بلاگ',
    navAbout: 'ہمارے بارے میں',
    navFaqs: 'سوالات',
    navPartners: 'پارٹنرز',
    navContact: 'رابطہ کریں',
    backHome: '← مرکزی صفحہ',
    downloadApp: 'ایپ ڈاؤن لوڈ',
    heroEyebrow: 'ہمارے پلیٹ فارم کے معمار',
    heroH1: 'SkillConnect کی ٹیم سے ملیں',
    heroLead:
      'ہماری قیادت، شعبہ جاتی انچارجز اور سرشار اسٹاف روزانہ گھرانوں اور کاروباروں کو ہنر مند ماہرین سے جوڑنے کے لیے مل کر کام کرتے ہیں۔',
    execEyebrow: 'قیادت اور نگرانی',
    execHeading: 'ایگزیکٹو اور انچارج ٹیم ممبرز',
    execSub:
      'بانیان، ڈائریکٹرز اور آپریشنل انچارجز جو SkillConnect کے وژن، معیار اور پارٹنر نیٹ ورک کی رہنمائی کرتے ہیں۔',
    staffEyebrow: 'آپریشنز اور سپورٹ',
    staffHeading: 'اسٹاف',
    staffSub:
      'ماہرین، کوآرڈینیٹرز اور سپورٹ اسٹاف جو آن بورڈنگ، کسٹمر کیئر اور روزمرہ امور کو خوش اسلوبی سے چلاتے ہیں۔',
    execEmpty: 'ایڈمن کنسول سے شائع کیے گئے ایگزیکٹو اور انچارج ٹیم ممبرز یہاں نظر آئیں گے۔',
    staffEmpty: 'ایڈمن کنسول سے شائع کیے گئے اسٹاف ممبرز یہاں نظر آئیں گے۔',
    memberSingular: 'ممبر',
    memberPlural: 'ممبرز',
    socialWebsite: 'سوشل / ویب سائٹ',
    footerPlatform: 'پلیٹ فارم',
    footerCompany: 'کمپنی اور مدد',
    footerTeam: 'ٹیم ممبرز',
    footerLegal: 'قانونی اور پالیسیاں',
    footerDesc:
      'کراچی میں صارفین اور مقامی ٹیکنیشنز، ہنر مند افراد، پرنٹنگ سروسز اور آزاد وکلاء کو جوڑنے والا پلیٹ فارم۔ Orion Fx / Orion Fx Services کی پیشکش۔',
    btnWhatsapp: 'واٹس ایپ',
    btnGotoTop: 'اوپر جائیں',
    btnOnlineSupport: 'آن لائن سپورٹ',
    footerEndTitle: 'ہماری ٹیم کے تعارف کا اختتام',
    footerCopyright: '© 2026 SkillConnect – Orion Fx۔ جملہ حقوق محفوظ ہیں۔',
    toastLang: 'زبان اردو میں تبدیل ہو گئی ہے'
  }
};

let currentLang = getSavedLanguage();
let teamMembersList = DEFAULT_TEAM_MEMBERS.map((m) => normalizeTeamMemberRecord(m));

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

function showToast(msg) {
  const el = document.getElementById('teamToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function openTeamProfileModal(member) {
  const modalBackdrop = document.getElementById('teamProfileModalBackdrop');
  const modalBody = document.getElementById('teamProfileModalBody');
  if (!modalBackdrop || !modalBody || !member) return;

  const copy = TEAM_PAGE_COPY[currentLang] || TEAM_PAGE_COPY.en;
  const roleText =
    currentLang === 'ur' && member.designationUr ? member.designationUr : member.designation;
  const bioText = currentLang === 'ur' && member.bioUr ? member.bioUr : member.bio;
  const photoMedia = resolveMediaSource(member.photoData, { prefix: '../' });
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
      ? `<a href="${esc(member.otherSocialUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${esc(copy.socialWebsite)}</a>`
      : ''
  ]
    .filter(Boolean)
    .join('');

  const mobileNo = String(member.mobileNo || '').trim();
  const telHref = mobileNo ? `tel:${mobileNo.replace(/[^0-9+]/g, '')}` : '';
  const mobileHtml = mobileNo
    ? `<div style="margin:0 0 12px;"><a href="${esc(telHref)}" class="team-member-mobile" dir="ltr"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg><span>${esc(mobileNo)}</span></a></div>`
    : '';

  modalBody.innerHTML = `
    <div style="display:flex;justify-content:flex-end;">
      <button type="button" class="btn btn-outline btn-sm" id="closeTeamPageModalBtn">&times;</button>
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
  document.getElementById('closeTeamPageModalBtn')?.addEventListener('click', () => {
    modalBackdrop.classList.add('hidden');
  });
}

function renderTeamGroupGrid(gridEl, members, emptyMessage, options = {}) {
  if (!gridEl) return;
  const copy = TEAM_PAGE_COPY[currentLang] || TEAM_PAGE_COPY.en;
  const showBio = options.showBio !== false;

  if (!members.length) {
    gridEl.innerHTML = `<div class="team-empty-note">${esc(emptyMessage)}</div>`;
    return;
  }

  const linkedinIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v5"/><path d="M8 8v.01"/><path d="M12 16v-5"/><path d="M16 16v-3a2 2 0 0 0-4 0"/></svg>';
  const facebookIcon =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.2H7.5V14h2.7v8h3.3z"/></svg>';
  const globeIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 0 0 18"/><path d="M12 3a13.5 13.5 0 0 1 0 18"/></svg>';

  const phoneIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';

  gridEl.innerHTML = members
    .map((member) => {
      const roleText =
        currentLang === 'ur' && member.designationUr ? member.designationUr : member.designation;
      const bioText = currentLang === 'ur' && member.bioUr ? member.bioUr : member.bio;
      const mobileNo = String(member.mobileNo || '').trim();
      const telHref = mobileNo ? `tel:${mobileNo.replace(/[^0-9+]/g, '')}` : '';
      const photoMedia = resolveMediaSource(member.photoData, { prefix: '../' });
      const photoMarkup = photoMedia.primary
        ? `<img src="${esc(photoMedia.primary)}"${photoMedia.fallback ? ` data-gh-fallback="${esc(photoMedia.fallback)}"` : ''} data-monogram="${esc(getTeamInitials(member.name))}" data-monogram-class="team-directory-monogram" alt="${esc(member.name)}" loading="lazy" />`
        : `<span class="team-directory-monogram" aria-hidden="true">${esc(getTeamInitials(member.name))}</span>`;

      const socialIcons = [
        member.otherSocialUrl
          ? `<a href="${esc(member.otherSocialUrl)}" target="_blank" rel="noopener noreferrer" class="team-directory-social-link" aria-label="${esc(member.name)} ${esc(copy.socialWebsite)}" title="${esc(copy.socialWebsite)}">${globeIcon}</a>`
          : '',
        member.facebookUrl
          ? `<a href="${esc(member.facebookUrl)}" target="_blank" rel="noopener noreferrer" class="team-directory-social-link" aria-label="${esc(member.name)} Facebook" title="Facebook">${facebookIcon}</a>`
          : '',
        member.linkedinUrl
          ? `<a href="${esc(member.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="team-directory-social-link" aria-label="${esc(member.name)} LinkedIn" title="LinkedIn">${linkedinIcon}</a>`
          : ''
      ]
        .filter(Boolean)
        .join('');

      return `
        <article class="team-directory-card">
          <div class="team-directory-photo" role="button" tabindex="0" data-open-member="${esc(member.memberId)}" aria-label="${esc(member.name)}">
            ${photoMarkup}
          </div>
          <div class="team-directory-meta-row">
            <div class="team-directory-title-col">
              <h3 class="team-directory-name" data-open-member="${esc(member.memberId)}">${esc(member.name)}</h3>
              <p class="team-directory-role">${esc(roleText)}</p>
              ${mobileNo ? `<a href="${esc(telHref)}" class="team-directory-mobile" dir="ltr">${phoneIcon}<span>${esc(mobileNo)}</span></a>` : ''}
            </div>
            ${socialIcons ? `<div class="team-directory-socials">${socialIcons}</div>` : ''}
          </div>
          ${showBio && bioText ? `<p class="team-directory-bio">${esc(bioText)}</p>` : ''}
        </article>
      `;
    })
    .join('');

  gridEl.querySelectorAll('[data-open-member]').forEach((el) => {
    const open = () => {
      const target = members.find((m) => m.memberId === el.dataset.openMember);
      if (target) openTeamProfileModal(target);
    };
    el.addEventListener('click', open);
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    }
  });
}

function renderTeamDirectory() {
  const copy = TEAM_PAGE_COPY[currentLang] || TEAM_PAGE_COPY.en;
  const activeMembers = teamMembersList
    .filter((m) => m.active !== false)
    .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));

  const executiveMembers = activeMembers.filter((m) => m.teamGroup !== TEAM_GROUPS.STAFF);
  const staffMembers = activeMembers.filter((m) => m.teamGroup === TEAM_GROUPS.STAFF);

  const execCountEl = document.getElementById('executiveCountPill');
  const staffCountEl = document.getElementById('staffCountPill');
  if (execCountEl) {
    execCountEl.textContent = `${executiveMembers.length} ${
      executiveMembers.length === 1 ? copy.memberSingular : copy.memberPlural
    }`;
  }
  if (staffCountEl) {
    staffCountEl.textContent = `${staffMembers.length} ${
      staffMembers.length === 1 ? copy.memberSingular : copy.memberPlural
    }`;
  }

  renderTeamGroupGrid(
    document.getElementById('executiveTeamGrid'),
    executiveMembers,
    copy.execEmpty,
    { showBio: true }
  );
  renderTeamGroupGrid(
    document.getElementById('staffTeamGrid'),
    staffMembers,
    copy.staffEmpty,
    { showBio: false }
  );
}

function applyLanguage(lang, announce = false) {
  currentLang = lang === 'ur' ? 'ur' : 'en';
  saveLanguage(currentLang);
  const copy = TEAM_PAGE_COPY[currentLang] || TEAM_PAGE_COPY.en;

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
    const val = copy[el.dataset.pageI18n];
    if (val) el.textContent = val;
  });

  document.querySelectorAll('[data-page-i18n-title]').forEach((el) => {
    const val = copy[el.dataset.pageI18nTitle];
    if (val) {
      el.setAttribute('title', val);
      el.setAttribute('aria-label', val);
    }
  });

  renderTeamDirectory();
  if (announce) showToast(copy.toastLang);
}

async function syncTeamMembersFromFirebase() {
  try {
    const app = initializeApp(FIREBASE_CONFIG, 'skillconnect-team-directory');
    const db = getFirestore(app, FIRESTORE_DATABASE_ID);
    const snap = await getDocs(
      query(collection(db, 'team_members'), where('active', '==', true))
    );
    if (!snap.empty) {
      const liveMembers = snap.docs
        .map((docSnap) => normalizeTeamMemberRecord({ id: docSnap.id, ...docSnap.data() }))
        .filter((m) => m.active !== false)
        .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));
      if (liveMembers.length) {
        teamMembersList = liveMembers;
        renderTeamDirectory();
      }
    }
  } catch (err) {
    console.warn('Team directory Firestore sync notice:', err?.message || err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggleBtn');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  navToggle?.addEventListener('click', () => {
    const open = mobileDrawer?.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mobileDrawer?.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => mobileDrawer.classList.remove('open'))
  );

  document.querySelectorAll('.lang-toggle-btn[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang === 'ur' ? 'ur' : 'en';
      if (nextLang !== currentLang) applyLanguage(nextLang, true);
    });
  });

  const modalBackdrop = document.getElementById('teamProfileModalBackdrop');
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) modalBackdrop.classList.add('hidden');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modalBackdrop?.classList.add('hidden');
  });

  document.getElementById('footerGotoTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  applyLanguage(currentLang, false);
  syncTeamMembersFromFirebase();
});
