/* ============================================================================
   SkillConnect Dedicated Blog Directory & Full Article Reader (/pages/blogs.html)
   ============================================================================ */

import { BLOG_ARTICLES, BLOG_CATEGORIES, escBlogHtml } from './blogs-data.js';

let selectedCategory = 'All';
let searchTerm = '';

function assetUrl(rootRelativePath) {
  return `../${String(rootRelativePath || '').replace(/^\/+/, '')}`;
}

function getArticleIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return (params.get('article') || '').trim();
}

function navigateToArticle(articleId, push = true) {
  const url = articleId
    ? `${window.location.pathname}?article=${encodeURIComponent(articleId)}`
    : window.location.pathname;
  if (push) {
    window.history.pushState({ articleId: articleId || '' }, '', url);
  }
  renderBlogPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderFilterChips() {
  const chipsEl = document.getElementById('blogCategoryChips');
  if (!chipsEl) return;

  chipsEl.innerHTML = BLOG_CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="blog-filter-chip ${selectedCategory === cat ? 'active' : ''}"
        data-blog-cat="${escBlogHtml(cat)}"
      >
        ${escBlogHtml(cat)}
      </button>
    `
  ).join('');

  chipsEl.querySelectorAll('[data-blog-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCategory = btn.dataset.blogCat || 'All';
      renderDirectoryView();
    });
  });
}

function renderBlogCardHtml(post, isFeatured = false) {
  return `
    <article class="blog-card ${isFeatured ? 'blog-card-featured' : ''}">
      <div class="blog-card-thumb">
        <img src="${escBlogHtml(assetUrl(post.image))}" alt="${escBlogHtml(post.title)}" loading="lazy" />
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
            href="?article=${encodeURIComponent(post.id)}"
            class="btn btn-primary btn-sm blog-read-btn"
            data-open-article="${escBlogHtml(post.id)}"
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
  document.title = 'SkillConnect Blog & Guides | Orion Fx';

  renderFilterChips();

  const q = searchTerm.trim().toLowerCase();
  const filtered = BLOG_ARTICLES.filter((post) => {
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    if (!matchesCat) return false;
    if (!q) return true;
    const haystack = [post.title, post.excerpt, post.category, post.author, ...(post.highlights || [])]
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
  gridEl.innerHTML = filtered.map((post, idx) => renderBlogCardHtml(post, idx === 0 && !q && selectedCategory === 'All')).join('');
  bindArticleOpenLinks(gridEl);
}

function renderArticleReaderView(article) {
  const dirView = document.getElementById('blogDirectoryView');
  const readerView = document.getElementById('blogArticleReaderView');
  const readerInner = document.getElementById('articleReaderInner');
  if (!dirView || !readerView || !readerInner) return;

  dirView.classList.add('hidden');
  readerView.classList.remove('hidden');
  document.title = `${article.title} | SkillConnect Blog`;

  const otherArticles = BLOG_ARTICLES.filter((p) => p.id !== article.id);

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
        <img src="${escBlogHtml(assetUrl(article.image))}" alt="${escBlogHtml(article.title)}" />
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
            <h2>${escBlogHtml(sec.heading)}</h2>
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
        ${otherArticles.map((post) => renderBlogCardHtml(post, false)).join('')}
      </div>
    </section>
  `;

  document.getElementById('backToAllBlogsBtn')?.addEventListener('click', () => navigateToArticle(''));
  document.getElementById('viewAllArticlesInlineBtn')?.addEventListener('click', () => navigateToArticle(''));
  bindArticleOpenLinks(readerInner);
}

function renderBlogPage() {
  const articleId = getArticleIdFromUrl();
  if (articleId) {
    const found = BLOG_ARTICLES.find((a) => a.id === articleId);
    if (found) {
      renderArticleReaderView(found);
      return;
    }
  }
  renderDirectoryView();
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

  renderBlogPage();
});
