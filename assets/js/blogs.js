/* ============================================================================
   SkillConnect Dedicated Blog Directory & Full Article Reader (/pages/blogs.html)
   Syncs live published blogs from shared Firestore with rich SEO metadata
   and bilingual English / Urdu switching.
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
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  BLOG_CATEGORY_LABELS_UR,
  escBlogHtml,
  getLocalizedBlogRecord,
  normalizeBlogRecord
} from './blogs-data.js';
import { getSavedLanguage, saveLanguage } from './landing-i18n.js';

const FIRESTORE_DATABASE_ID = 'ai-studio-android-fixnear-1e2833ef-438f-432a-bea1-b8878edb9181';
const FIREBASE_CONFIG = {
  apiKey: ['AIzaSyA3zNX52L', 'BpQet-dUO44PWUa9J5rDjRM9g'].join(''),
  authDomain: 'gen-lang-client-0658779700.firebaseapp.com',
  projectId: 'gen-lang-client-0658779700',
  storageBucket: 'gen-lang-client-0658779700.firebasestorage.app',
  messagingSenderId: '507428043401',
  appId: '1:507428043401:android:4e78827ed0ad239ca6a458'
};

const BLOG_PAGE_COPY = {
  en: {
    heroEyebrow: 'SkillConnect Editorial & Guides',
    heroH1: 'Insights for Customers, Skilled Pros & Advocates',
    heroLead:
      'Practical maintenance checklists, solar & electrical tips, provider growth guides, and safety advice built for households and businesses in Karachi. Expanding to more cities soon.',
    searchPh: 'Search articles...',
    emptyTitle: 'No matching articles found',
    emptyDesc: 'Try clearing your search or choosing another topic category.',
    emptyReset: 'Show All Articles',
    readMore: 'Read Full Article →',
    backAll: '← All Blog Articles',
    backMain: 'Back to Main Page',
    byPrefix: 'By:',
    keyTakeaways: 'Key Takeaways',
    tagsLabel: 'Tags:',
    ctaEyebrow: 'Ready to Get Started?',
    ctaHeading: 'Find Local Professionals or Register Your Skills',
    ctaDesc:
      'Download SkillConnect for Android to browse local technicians, service providers, and independent Advocates near you.',
    ctaDownload: 'Get SkillConnect App',
    ctaExplore: 'Explore Services',
    moreHeading: 'More SkillConnect Articles',
    viewAll: 'View All Articles',
    footerPlatform: 'Platform',
    footerCompany: 'Company & Help',
    footerLegal: 'Legal & Policies',
    footerDesc:
      'Platform connecting customers with local technicians, skilled tradespeople, printing services, and independent Advocates. Developed by Orion Fx / Orion Fx Services.',
    btnWhatsapp: 'Whatsapp',
    btnGotoTop: 'Goto Top',
    btnOnlineSupport: 'Online Support',
    footerEndTitle: 'End of Blogs & Guides',
    footerCopyright: '© 2026 SkillConnect – Orion Fx. All rights reserved.',
    toastLang: 'Language switched to English'
  },
  ur: {
    heroEyebrow: 'SkillConnect اداریہ اور رہنما تحریریں',
    heroH1: 'صارفین، ہنر مند ماہرین اور وکلاء کے لیے مفید رہنمائی',
    heroLead:
      'کراچی کے گھرانوں اور کاروباروں کے لیے عملی مینٹیننس چیک لسٹس، سولر اور الیکٹریکل مشورے، پرووائیڈرز کی ترقی اور حفاظتی رہنمائی۔ جلد مزید شہروں میں توسیع۔',
    searchPh: 'مضامین تلاش کریں...',
    emptyTitle: 'کوئی مماثل مضمون نہیں ملا',
    emptyDesc: 'تلاش صاف کریں یا کوئی دوسری کیٹیگری منتخب کریں۔',
    emptyReset: 'تمام مضامین دکھائیں',
    readMore: 'مکمل مضمون پڑھیں ←',
    backAll: '← تمام مضامین دیکھیں',
    backMain: 'مرکزی صفحے پر واپس',
    byPrefix: 'مصنف:',
    keyTakeaways: 'اہم نکات',
    tagsLabel: 'ٹیگز:',
    ctaEyebrow: 'شروع کرنے کے لیے تیار ہیں؟',
    ctaHeading: 'مقامی ماہرین تلاش کریں یا اپنی مہارت رجسٹر کروائیں',
    ctaDesc:
      'اپنے قریبی مقامی ٹیکنیشنز، سروس فراہم کرنے والوں اور آزاد وکلاء کو دیکھنے کے لیے اینڈرائیڈ کے لیے SkillConnect ایپ ڈاؤن لوڈ کریں۔',
    ctaDownload: 'SkillConnect ایپ حاصل کریں',
    ctaExplore: 'خدمات دیکھیں',
    moreHeading: 'SkillConnect کے مزید مضامین',
    viewAll: 'تمام مضامین دیکھیں',
    footerPlatform: 'پلیٹ فارم',
    footerCompany: 'کمپنی اور مدد',
    footerLegal: 'قانونی اور پالیسیاں',
    footerDesc:
      'صارفین اور مقامی ٹیکنیشنز، ہنر مند افراد، پرنٹنگ سروسز اور آزاد وکلاء کو جوڑنے والا پلیٹ فارم۔ Orion Fx / Orion Fx Services کی پیشکش۔',
    btnWhatsapp: 'واٹس ایپ',
    btnGotoTop: 'اوپر جائیں',
    btnOnlineSupport: 'آن لائن سپورٹ',
    footerEndTitle: 'بلاگز اور گائیڈز کا اختتام',
    footerCopyright: '© 2026 SkillConnect – Orion Fx۔ جملہ حقوق محفوظ ہیں۔',
    toastLang: 'زبان اردو میں تبدیل ہو گئی ہے'
  }
};

let allArticles = [...BLOG_ARTICLES];
let selectedCategory = 'All';
let searchTerm = '';
let currentLang = getSavedLanguage();

function assetUrl(rawPath) {
  const val = String(rawPath || '').trim();
  if (!val) return '../assets/images/blogs/blog_solar_tech.jpg';
  if (
    val.startsWith('http://') ||
    val.startsWith('https://') ||
    val.startsWith('data:') ||
    val.startsWith('blob:') ||
    val.startsWith('../') ||
    val.startsWith('/')
  ) {
    return val;
  }
  return `../${val}`;
}

function getLocalizedArticle(article) {
  return getLocalizedBlogRecord(article, currentLang);
}

function getArticleKeyFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return (params.get('article') || '').trim();
}

function setHeadMeta(nameOrRel, attrName, attrVal, content) {
  let el = document.head.querySelector(`${nameOrRel}[${attrName}="${attrVal}"]`);
  if (!el) {
    el = document.createElement(nameOrRel);
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  if (nameOrRel === 'link') {
    el.setAttribute('href', content);
  } else {
    el.setAttribute('content', content);
  }
}

function applySeoHead(article = null) {
  if (!article) {
    document.title =
      currentLang === 'ur'
        ? 'SkillConnect بلاگ اور رہنما مضامین | Orion Fx'
        : 'SkillConnect Blog & Guides | Orion Fx';
    setHeadMeta(
      'meta',
      'name',
      'description',
      'Practical home repair checklists, solar & UPS tips, provider growth guides, and legal consultation insights from SkillConnect.'
    );
    setHeadMeta('meta', 'name', 'keywords', 'SkillConnect blog, technician safety Pakistan, solar checklist, Advocate guide');
    setHeadMeta('meta', 'name', 'robots', 'index, follow');
    setHeadMeta('link', 'rel', 'canonical', 'https://orionfxservis.github.io/SkillConnect/pages/blogs.html');
    return;
  }

  const loc = getLocalizedArticle(article);
  document.title = loc.seoTitle || `${loc.title} | SkillConnect Blog`;
  setHeadMeta('meta', 'name', 'description', loc.metaDescription || loc.excerpt || loc.title);
  setHeadMeta(
    'meta',
    'name',
    'keywords',
    [loc.focusKeywords, ...(loc.tags || [])].filter(Boolean).join(', ')
  );
  setHeadMeta('meta', 'name', 'robots', article.allowIndexing === false ? 'noindex, nofollow' : 'index, follow');
  setHeadMeta(
    'link',
    'rel',
    'canonical',
    article.canonicalUrl || `https://orionfxservis.github.io/SkillConnect/pages/blogs.html?article=${encodeURIComponent(article.slug || article.id)}`
  );
}

function navigateToArticle(articleKey, push = true) {
  const url = articleKey
    ? `${window.location.pathname}?article=${encodeURIComponent(articleKey)}`
    : window.location.pathname;
  if (push) {
    window.history.pushState({ articleKey: articleKey || '' }, '', url);
  }
  renderBlogPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getDynamicCategories() {
  const fromArticles = allArticles.map((a) => a.category).filter(Boolean);
  const merged = new Set([...BLOG_CATEGORIES, ...fromArticles]);
  return ['All', ...[...merged].filter((c) => c !== 'All')];
}

function getCategoryDisplay(cat) {
  if (currentLang === 'ur') {
    const matched = allArticles.find((a) => a.category === cat && a.categoryUr);
    if (matched?.categoryUr) return matched.categoryUr;
    if (BLOG_CATEGORY_LABELS_UR[cat]) return BLOG_CATEGORY_LABELS_UR[cat];
  }
  return cat;
}

function renderFilterChips() {
  const chipsEl = document.getElementById('blogCategoryChips');
  if (!chipsEl) return;
  const cats = getDynamicCategories();

  chipsEl.innerHTML = cats
    .map(
      (cat) => `
      <button
        type="button"
        class="blog-filter-chip ${selectedCategory === cat ? 'active' : ''}"
        data-blog-cat="${escBlogHtml(cat)}"
      >
        ${escBlogHtml(getCategoryDisplay(cat))}
      </button>
    `
    )
    .join('');

  chipsEl.querySelectorAll('[data-blog-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCategory = btn.dataset.blogCat || 'All';
      renderDirectoryView();
    });
  });
}

function renderBlogCardHtml(rawPost, isFeatured = false) {
  const post = getLocalizedArticle(rawPost);
  const copy = BLOG_PAGE_COPY[currentLang] || BLOG_PAGE_COPY.en;
  const slugOrId = rawPost.slug || rawPost.id;
  return `
    <article class="blog-card ${isFeatured ? 'blog-card-featured' : ''}">
      <div class="blog-card-thumb">
        <img src="${escBlogHtml(assetUrl(rawPost.image))}" alt="${escBlogHtml(post.imageAlt || post.title)}" loading="lazy" />
        <span class="blog-cat-pill">${escBlogHtml(post.categoryDisplay || post.category)}</span>
      </div>
      <div class="blog-card-body">
        <div class="blog-meta-row">
          <span>${escBlogHtml(rawPost.date)}</span>
          <span>&bull;</span>
          <span>${escBlogHtml(post.readTime)}</span>
        </div>
        <h3>${escBlogHtml(post.title)}</h3>
        <p>${escBlogHtml(post.excerpt)}</p>
        <div class="blog-card-footer">
          <span class="blog-author-label">${escBlogHtml(post.author)}</span>
          <a
            href="?article=${encodeURIComponent(slugOrId)}"
            class="btn btn-primary btn-sm blog-read-btn"
            data-open-article="${escBlogHtml(slugOrId)}"
          >
            ${escBlogHtml(copy.readMore)}
          </a>
        </div>
      </div>
    </article>
  `;
}

function bindArticleOpenLinks(container) {
  container?.querySelectorAll('[data-open-article]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateToArticle(link.dataset.openArticle || '');
    });
  });
}

function renderDirectoryView() {
  const dirView = document.getElementById('blogDirectoryView');
  const readerView = document.getElementById('blogArticleReaderView');
  const gridEl = document.getElementById('blogsDirectoryGrid');
  const emptyEl = document.getElementById('blogsEmptyState');
  if (!dirView || !readerView || !gridEl) return;

  dirView.classList.remove('hidden');
  readerView.classList.add('hidden');
  applySeoHead(null);

  renderFilterChips();

  const q = searchTerm.trim().toLowerCase();
  const filtered = allArticles.filter((post) => {
    if (post.status !== 'PUBLISHED') return false;
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    if (!matchesCat) return false;
    if (!q) return true;
    const loc = getLocalizedArticle(post);
    const haystack = [
      post.title,
      loc.title,
      post.excerpt,
      loc.excerpt,
      post.category,
      post.categoryUr,
      loc.categoryDisplay,
      post.author,
      loc.author,
      post.focusKeywords,
      loc.focusKeywords,
      ...(post.tags || []),
      ...(loc.tags || []),
      ...(post.highlights || []),
      ...(loc.highlights || [])
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  if (!filtered.length) {
    gridEl.innerHTML = '';
    emptyEl?.classList.remove('hidden');
    return;
  }

  emptyEl?.classList.add('hidden');
  gridEl.innerHTML = filtered
    .map((post, idx) => renderBlogCardHtml(post, idx === 0 && !q && selectedCategory === 'All'))
    .join('');
  bindArticleOpenLinks(gridEl);
}

function renderArticleReaderView(rawArticle) {
  const dirView = document.getElementById('blogDirectoryView');
  const readerView = document.getElementById('blogArticleReaderView');
  const readerInner = document.getElementById('articleReaderInner');
  if (!dirView || !readerView || !readerInner) return;

  const copy = BLOG_PAGE_COPY[currentLang] || BLOG_PAGE_COPY.en;
  const article = getLocalizedArticle(rawArticle);

  dirView.classList.add('hidden');
  readerView.classList.remove('hidden');
  applySeoHead(rawArticle);

  const otherArticles = allArticles.filter((p) => p.status === 'PUBLISHED' && p.id !== rawArticle.id);

  readerInner.innerHTML = `
    <div class="article-top-bar">
      <button type="button" class="btn btn-outline btn-sm" id="backToAllBlogsBtn">
        ${escBlogHtml(copy.backAll)}
      </button>
      <a href="../index.html#blogs" class="btn btn-outline btn-sm">${escBlogHtml(copy.backMain)}</a>
    </div>

    <article class="article-reader">
      <div class="article-reader-header">
        <span class="eyebrow-pill">${escBlogHtml(article.categoryDisplay || article.category)}</span>
        <h1>${escBlogHtml(article.title)}</h1>
        <div class="article-meta-bar">
          <span><strong>${escBlogHtml(copy.byPrefix)}</strong> ${escBlogHtml(article.author)}</span>
          <span>&bull;</span>
          <span>${escBlogHtml(rawArticle.date)}</span>
          <span>&bull;</span>
          <span>${escBlogHtml(article.readTime)}</span>
        </div>
      </div>

      <div class="article-hero-img">
        <img src="${escBlogHtml(assetUrl(rawArticle.image))}" alt="${escBlogHtml(article.imageAlt || article.title)}" />
      </div>

      <p class="article-lead-copy">${escBlogHtml(article.excerpt)}</p>

      ${
        Array.isArray(article.highlights) && article.highlights.length
          ? `
        <div class="article-takeaways">
          <h3>${escBlogHtml(copy.keyTakeaways)}</h3>
          <ul>
            ${article.highlights.map((item) => `<li>${escBlogHtml(item)}</li>`).join('')}
          </ul>
        </div>
      `
          : ''
      }

      <div class="article-body-sections">
        ${(article.sections || [])
          .map(
            (sec) => `
          <section class="article-section-block">
            ${sec.heading ? `<h2>${escBlogHtml(sec.heading)}</h2>` : ''}
            ${(sec.paragraphs || []).map((p) => `<p>${escBlogHtml(p)}</p>`).join('')}
            ${
              Array.isArray(sec.bullets) && sec.bullets.length
                ? `<ul>${sec.bullets.map((b) => `<li>${escBlogHtml(b)}</li>`).join('')}</ul>`
                : ''
            }
          </section>
        `
          )
          .join('')}
      </div>

      ${
        Array.isArray(article.tags) && article.tags.length
          ? `
        <div class="article-tags-row" aria-label="Article Tags">
          <span class="article-tags-label">${escBlogHtml(copy.tagsLabel)}</span>
          ${article.tags
            .map(
              (tag) =>
                `<button type="button" class="article-tag-chip" data-filter-tag="${escBlogHtml(tag)}">#${escBlogHtml(tag)}</button>`
            )
            .join('')}
        </div>
      `
          : ''
      }

      <div class="article-cta-box">
        <div>
          <span class="eyebrow-pill">${escBlogHtml(copy.ctaEyebrow)}</span>
          <h3>${escBlogHtml(copy.ctaHeading)}</h3>
          <p>${escBlogHtml(copy.ctaDesc)}</p>
        </div>
        <div class="article-cta-actions">
          <a href="../index.html#download" class="btn btn-bright">${escBlogHtml(copy.ctaDownload)}</a>
          <a href="../index.html#services" class="btn btn-ghost-light">${escBlogHtml(copy.ctaExplore)}</a>
        </div>
      </div>
    </article>

    <section class="more-articles-wrap">
      <div class="more-articles-head">
        <h2>${escBlogHtml(copy.moreHeading)}</h2>
        <button type="button" class="btn btn-outline btn-sm" id="viewAllArticlesInlineBtn">${escBlogHtml(copy.viewAll)}</button>
      </div>
      <div class="more-articles-grid">
        ${otherArticles.slice(0, 3).map((post) => renderBlogCardHtml(post, false)).join('')}
      </div>
    </section>
  `;

  document.getElementById('backToAllBlogsBtn')?.addEventListener('click', () => navigateToArticle(''));
  document.getElementById('viewAllArticlesInlineBtn')?.addEventListener('click', () => navigateToArticle(''));
  readerInner.querySelectorAll('[data-filter-tag]').forEach((btn) => {
    btn.addEventListener('click', () => {
      searchTerm = btn.dataset.filterTag || '';
      selectedCategory = 'All';
      const input = document.getElementById('blogSearchInput');
      if (input) input.value = searchTerm;
      navigateToArticle('');
    });
  });
  bindArticleOpenLinks(readerInner);
}

function renderBlogPage() {
  const key = getArticleKeyFromUrl();
  if (key) {
    const found = allArticles.find(
      (a) => (a.slug === key || a.id === key || a.blogId === key) && a.status === 'PUBLISHED'
    );
    if (found) {
      renderArticleReaderView(found);
      return;
    }
  }
  renderDirectoryView();
}

function showToast(msg) {
  const el = document.getElementById('blogsToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function applyLanguage(lang, announce = false) {
  currentLang = lang === 'ur' ? 'ur' : 'en';
  saveLanguage(currentLang);
  const copy = BLOG_PAGE_COPY[currentLang] || BLOG_PAGE_COPY.en;

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ur' ? 'rtl' : 'ltr';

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

  const searchInput = document.getElementById('blogSearchInput');
  if (searchInput) searchInput.setAttribute('placeholder', copy.searchPh);

  renderBlogPage();
  if (announce) showToast(copy.toastLang);
}

async function syncPublishedBlogsFromFirebase() {
  try {
    const app = initializeApp(FIREBASE_CONFIG, 'skillconnect-public-blogs');
    const db = getFirestore(app, FIRESTORE_DATABASE_ID);
    const snap = await getDocs(query(collection(db, 'blogs'), where('status', '==', 'PUBLISHED')));
    if (!snap.empty) {
      const liveBlogs = snap.docs
        .map((docSnap) => normalizeBlogRecord({ id: docSnap.id, ...docSnap.data() }))
        .filter((b) => b.status === 'PUBLISHED')
        .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));
      if (liveBlogs.length) {
        allArticles = liveBlogs;
        renderBlogPage();
      }
    }
  } catch (_) {
    // Keep default local editorial posts cleanly when offline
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

  document.getElementById('blogSearchInput')?.addEventListener('input', (e) => {
    searchTerm = e.target.value || '';
    renderDirectoryView();
  });

  document.getElementById('resetBlogFilterBtn')?.addEventListener('click', () => {
    selectedCategory = 'All';
    searchTerm = '';
    const input = document.getElementById('blogSearchInput');
    if (input) input.value = '';
    renderDirectoryView();
  });

  window.addEventListener('popstate', () => {
    renderBlogPage();
  });

  document.getElementById('footerGotoTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  applyLanguage(currentLang, false);
  syncPublishedBlogsFromFirebase();
});
