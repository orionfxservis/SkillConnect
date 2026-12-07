/* ============================================================================
   SkillConnect Dedicated Blog Directory & Full Article Reader (/pages/blogs.html)
   Syncs live published blogs from shared Firestore with rich SEO metadata.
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
  escBlogHtml,
  normalizeBlogRecord
} from './blogs-data.js';

const FIRESTORE_DATABASE_ID = 'ai-studio-android-fixnear-1e2833ef-438f-432a-bea1-b8878edb9181';
const FIREBASE_CONFIG = {
  apiKey: ['AIzaSyA3zNX52L', 'BpQet-dUO44PWUa9J5rDjRM9g'].join(''),
  authDomain: 'gen-lang-client-0658779700.firebaseapp.com',
  projectId: 'gen-lang-client-0658779700',
  storageBucket: 'gen-lang-client-0658779700.firebasestorage.app',
  messagingSenderId: '507428043401',
  appId: '1:507428043401:android:4e78827ed0ad239ca6a458'
};

let allArticles = [...BLOG_ARTICLES];
let selectedCategory = 'All';
let searchTerm = '';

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
    document.title = 'SkillConnect Blog & Guides | Orion Fx';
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

  document.title = article.seoTitle || `${article.title} | SkillConnect Blog`;
  setHeadMeta('meta', 'name', 'description', article.metaDescription || article.excerpt || article.title);
  setHeadMeta(
    'meta',
    'name',
    'keywords',
    [article.focusKeywords, ...(article.tags || [])].filter(Boolean).join(', ')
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
        ${escBlogHtml(cat)}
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

function renderBlogCardHtml(post, isFeatured = false) {
  const slugOrId = post.slug || post.id;
  return `
    <article class="blog-card ${isFeatured ? 'blog-card-featured' : ''}">
      <div class="blog-card-thumb">
        <img src="${escBlogHtml(assetUrl(post.image))}" alt="${escBlogHtml(post.imageAlt || post.title)}" loading="lazy" />
        <span class="blog-cat-pill">${escBlogHtml(post.category)}</span>
      </div>
      <div class="blog-card-body">
        <div class="blog-meta-row">
          <span>${escBlogHtml(post.date)}</span>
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
            Read Full Article &rarr;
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
    const haystack = [
      post.title,
      post.excerpt,
      post.category,
      post.author,
      post.focusKeywords,
      ...(post.tags || []),
      ...(post.highlights || [])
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

function renderArticleReaderView(article) {
  const dirView = document.getElementById('blogDirectoryView');
  const readerView = document.getElementById('blogArticleReaderView');
  const readerInner = document.getElementById('articleReaderInner');
  if (!dirView || !readerView || !readerInner) return;

  dirView.classList.add('hidden');
  readerView.classList.remove('hidden');
  applySeoHead(article);

  const otherArticles = allArticles.filter((p) => p.status === 'PUBLISHED' && p.id !== article.id);

  readerInner.innerHTML = `
    <div class="article-top-bar">
      <button type="button" class="btn btn-outline btn-sm" id="backToAllBlogsBtn">
        &larr; All Blog Articles
      </button>
      <a href="../index.html#blogs" class="btn btn-outline btn-sm">Back to Main Page</a>
    </div>

    <article class="article-reader">
      <div class="article-reader-header">
        <span class="eyebrow-pill">${escBlogHtml(article.category)}</span>
        <h1>${escBlogHtml(article.title)}</h1>
        <div class="article-meta-bar">
          <span><strong>By:</strong> ${escBlogHtml(article.author)}</span>
          <span>&bull;</span>
          <span>${escBlogHtml(article.date)}</span>
          <span>&bull;</span>
          <span>${escBlogHtml(article.readTime)}</span>
        </div>
      </div>

      <div class="article-hero-img">
        <img src="${escBlogHtml(assetUrl(article.image))}" alt="${escBlogHtml(article.imageAlt || article.title)}" />
      </div>

      <p class="article-lead-copy">${escBlogHtml(article.excerpt)}</p>

      ${
        Array.isArray(article.highlights) && article.highlights.length
          ? `
        <div class="article-takeaways">
          <h3>Key Takeaways</h3>
          <ul>
            ${article.highlights.map((item) => `<li>${escBlogHtml(item)}</li>`).join('')}
          </ul>
        </div>
      `
          : ''
      }

      <div class="article-body-sections">
        ${article.sections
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
          <span class="article-tags-label">Tags:</span>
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
          <span class="eyebrow-pill">Ready to Get Started?</span>
          <h3>Find Verified Professionals or Register Your Skills</h3>
          <p>Download SkillConnect for Android to browse local technicians, service providers, and independent Advocates near you.</p>
        </div>
        <div class="article-cta-actions">
          <a href="../index.html#download" class="btn btn-bright">Get SkillConnect App</a>
          <a href="../index.html#services" class="btn btn-ghost-light">Explore Services</a>
        </div>
      </div>
    </article>

    <section class="more-articles-wrap">
      <div class="more-articles-head">
        <h2>More SkillConnect Articles</h2>
        <button type="button" class="btn btn-outline btn-sm" id="viewAllArticlesInlineBtn">View All Articles</button>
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

  renderBlogPage();
  syncPublishedBlogsFromFirebase();
});
