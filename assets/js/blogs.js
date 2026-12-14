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
  mergePublishedBlogs,
  normalizeBlogRecord
} from './blogs-data.js';
import { getSavedLanguage, saveLanguage } from './landing-i18n.js';
import { installMediaFallbackListener, resolveMediaSource } from './media-fallback.js';

installMediaFallbackListener();

const SITE_BASE_URL = 'https://www.skillconnect.orionfx.net';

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
    publishedLabel: 'Published:',
    updatedLabel: 'Updated:',
    keyTakeaways: 'Key Takeaways',
    faqHeading: 'Frequently Asked Questions',
    relatedHeading: 'Related Karachi Services & Guides',
    relatedDesc: 'Explore relevant SkillConnect service guides and Karachi trade hubs:',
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
    publishedLabel: 'اشاعت:',
    updatedLabel: 'اپ ڈیٹ:',
    keyTakeaways: 'اہم نکات',
    faqHeading: 'اکثر پوچھے جانے والے سوالات',
    relatedHeading: 'متعلقہ کراچی سروسز اور گائیڈز',
    relatedDesc: 'متعلقہ SkillConnect سروس گائیڈز اور کراچی کیٹیگریز دیکھیں:',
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

function syncArticleJsonLd(rawArticle = null, locArticle = null) {
  const existing = document.getElementById('dynamicArticleSchema');
  if (!rawArticle || !locArticle) {
    existing?.remove();
    return;
  }

  const rawImg = String(rawArticle.image || '').trim();
  const absImage = rawImg.startsWith('http')
    ? rawImg
    : `${SITE_BASE_URL}/${rawImg.replace(/^(\.\.\/|\/)+/, '')}`;
  const articleUrl =
    rawArticle.canonicalUrl ||
    `${SITE_BASE_URL}/pages/blogs.html?article=${encodeURIComponent(rawArticle.slug || rawArticle.id)}`;

  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_BASE_URL}/#organization`,
      name: 'Orion Fx / Orion Fx Services',
      url: `${SITE_BASE_URL}/`,
      email: 'support@skillconnect.orionfx.net',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_BASE_URL}/assets/images/mobile/skillconnect_logo.png`
      }
    },
    {
      '@type': 'WebPage',
      '@id': articleUrl,
      url: articleUrl,
      name: locArticle.seoTitle || locArticle.title,
      description: locArticle.metaDescription || locArticle.excerpt
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog & Guides', item: `${SITE_BASE_URL}/pages/blogs.html` },
        { '@type': 'ListItem', position: 3, name: locArticle.title, item: articleUrl }
      ]
    },
    {
      '@type': 'BlogPosting',
      headline: locArticle.title,
      description: locArticle.metaDescription || locArticle.excerpt,
      image: absImage,
      datePublished: rawArticle.date,
      dateModified: rawArticle.updatedDate || rawArticle.date,
      author: {
        '@type': 'Person',
        name: locArticle.author || rawArticle.author || 'SkillConnect Editorial Desk'
      },
      publisher: {
        '@id': `${SITE_BASE_URL}/#organization`
      },
      mainEntityOfPage: {
        '@id': articleUrl
      }
    }
  ];

  if (Array.isArray(locArticle.faqs) && locArticle.faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: locArticle.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a
        }
      }))
    });
  }

  let el = existing;
  if (!el) {
    el = document.createElement('script');
    el.id = 'dynamicArticleSchema';
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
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
    setHeadMeta('meta', 'name', 'keywords', 'SkillConnect blog, Karachi electricians, Karachi plumbers, solar checklist, Advocate guide');
    setHeadMeta('meta', 'name', 'robots', 'index, follow');
    setHeadMeta('link', 'rel', 'canonical', `${SITE_BASE_URL}/pages/blogs.html`);
    syncArticleJsonLd(null, null);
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
    article.canonicalUrl || `${SITE_BASE_URL}/pages/blogs.html?article=${encodeURIComponent(article.slug || article.id)}`
  );
  syncArticleJsonLd(article, loc);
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
  const updatedStr =
    rawPost.updatedDate && rawPost.updatedDate !== rawPost.date
      ? `<span>&bull;</span><span>${escBlogHtml(copy.updatedLabel)} ${escBlogHtml(rawPost.updatedDate)}</span>`
      : '';
  const blogMedia = resolveMediaSource(rawPost.image, { prefix: '../' });
  const ghAttr = blogMedia.fallback ? ` data-gh-fallback="${escBlogHtml(blogMedia.fallback)}"` : '';
  return `
    <article class="blog-card ${isFeatured ? 'blog-card-featured' : ''}">
      <div class="blog-card-thumb">
        <img src="${escBlogHtml(blogMedia.primary)}"${ghAttr} data-final-fallback="../assets/images/blogs/blog_electrician_karachi.jpg" alt="${escBlogHtml(post.imageAlt || post.title)}" loading="lazy" />
        <span class="blog-cat-pill">${escBlogHtml(post.categoryDisplay || post.category)}</span>
      </div>
      <div class="blog-card-body">
        <div class="blog-meta-row">
          <span>${escBlogHtml(rawPost.date)}</span>
          ${updatedStr}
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
    const copy = BLOG_PAGE_COPY[currentLang] || BLOG_PAGE_COPY.en;
    gridEl.innerHTML = '';
    if (emptyEl) {
      emptyEl.innerHTML = `
        <h3>${escBlogHtml(copy.emptyTitle)}</h3>
        <p>${escBlogHtml(copy.emptyDesc)}</p>
        <button type="button" class="btn btn-primary btn-sm" id="resetBlogFilterBtn">${escBlogHtml(copy.emptyReset)}</button>
      `;
      emptyEl.classList.remove('hidden');
      document.getElementById('resetBlogFilterBtn')?.addEventListener('click', () => {
        selectedCategory = 'All';
        searchTerm = '';
        const input = document.getElementById('blogSearchInput');
        if (input) input.value = '';
        renderDirectoryView();
      });
    }
    return;
  }

  if (emptyEl) {
    emptyEl.classList.add('hidden');
    emptyEl.innerHTML = '';
  }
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
          <span><strong>${escBlogHtml(copy.publishedLabel)}</strong> ${escBlogHtml(rawArticle.date)}</span>
          <span>&bull;</span>
          <span><strong>${escBlogHtml(copy.updatedLabel)}</strong> ${escBlogHtml(rawArticle.updatedDate || rawArticle.date)}</span>
          <span>&bull;</span>
          <span>${escBlogHtml(article.readTime)}</span>
        </div>
      </div>

      <div class="article-hero-img">
        ${(() => {
          const heroMedia = resolveMediaSource(rawArticle.image, { prefix: '../' });
          const ghAttr = heroMedia.fallback
            ? ` data-gh-fallback="${escBlogHtml(heroMedia.fallback)}"`
            : '';
          return `<img src="${escBlogHtml(heroMedia.primary)}"${ghAttr} data-final-fallback="../assets/images/blogs/blog_electrician_karachi.jpg" alt="${escBlogHtml(article.imageAlt || article.title)}" />`;
        })()}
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
        Array.isArray(article.faqs) && article.faqs.length
          ? `
        <section class="article-faq-wrap" aria-label="${escBlogHtml(copy.faqHeading)}">
          <h2>${escBlogHtml(copy.faqHeading)}</h2>
          <div class="faq-list">
            ${article.faqs
              .map(
                (faq, idx) => `
              <div class="faq-item ${idx === 0 ? 'open' : ''}">
                <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
                  <span>${escBlogHtml(faq.q)}</span>
                  <span class="faq-chevron" aria-hidden="true">+</span>
                </button>
                <div class="faq-answer">${escBlogHtml(faq.a)}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `
          : ''
      }

      ${
        Array.isArray(article.relatedLinks) && article.relatedLinks.length
          ? `
        <aside class="geo-related-box article-related-box">
          <h3>${escBlogHtml(copy.relatedHeading)}</h3>
          <p>${escBlogHtml(copy.relatedDesc)}</p>
          <div class="service-guide-links">
            ${article.relatedLinks
              .map((item) => {
                const isInternalBlog = String(item.href || '').startsWith('?article=');
                const slugTarget = isInternalBlog ? decodeURIComponent(item.href.slice('?article='.length)) : '';
                return `<a href="${escBlogHtml(item.href)}" class="service-guide-pill" ${
                  isInternalBlog ? `data-open-article="${escBlogHtml(slugTarget)}"` : ''
                }>${escBlogHtml(item.label)}</a>`;
              })
              .join('')}
          </div>
        </aside>
      `
          : ''
      }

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
  readerInner.querySelectorAll('.article-faq-wrap .faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const parent = trigger.closest('.faq-item');
      if (!parent) return;
      const isOpen = parent.classList.toggle('open');
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });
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
        .filter((b) => b.status === 'PUBLISHED');
      if (liveBlogs.length) {
        allArticles = mergePublishedBlogs(BLOG_ARTICLES, liveBlogs);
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
