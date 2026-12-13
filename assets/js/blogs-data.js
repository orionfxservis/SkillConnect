/* ============================================================================
   SkillConnect Editorial Blog Articles — Shared Schema, Defaults & Helpers
   Used by index.html (3 Landing Cards), /pages/blogs.html, and Admin Console
   ============================================================================ */

import { KARACHI_PRIORITY_BLOGS } from './blogs-karachi-guides.js';

export function escBlogHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export const BLOG_CATEGORIES = [
  'All',
  'Solar & Electrical',
  'Customer Safety',
  'Legal Insights',
  'For Skilled Pros',
  'Home Maintenance',
  'Printing & Business'
];

export const BLOG_CATEGORY_LABELS_UR = {
  All: 'سب',
  'Solar & Electrical': 'سولر اور الیکٹریکل',
  'Customer Safety': 'صارف کی حفاظت',
  'Legal Insights': 'قانونی رہنمائی',
  'For Skilled Pros': 'ماہرین کے لیے',
  'Home Maintenance': 'گھریلو مرمت',
  'Printing & Business': 'پرنٹنگ اور کاروبار'
};

export function slugifyBlogTitle(raw) {
  return String(raw || '')
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
}

export function estimateReadingTime(text) {
  const words = String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const mins = Math.max(2, Math.ceil(words / 180));
  return `${mins} min read`;
}

export function estimateUrduReadingTime(text) {
  const words = String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const mins = Math.max(2, Math.ceil(words / 160));
  return `${mins} منٹ مطالعہ`;
}

export function parseArticleContentToSections(contentText, fallbackSections = []) {
  const raw = String(contentText || '').trim();
  if (!raw) return Array.isArray(fallbackSections) ? fallbackSections : [];

  const lines = raw.split(/\r?\n/);
  const sections = [];
  let current = { heading: '', paragraphs: [], bullets: [] };

  const pushCurrent = () => {
    if (current.heading || current.paragraphs.length || current.bullets.length) {
      sections.push(current);
      current = { heading: '', paragraphs: [], bullets: [] };
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (/^#{1,3}\s+/.test(trimmed)) {
      pushCurrent();
      current.heading = trimmed.replace(/^#{1,3}\s+/, '').trim();
    } else if (/^[-*•]\s+/.test(trimmed)) {
      current.bullets.push(trimmed.replace(/^[-*•]\s+/, '').trim());
    } else {
      current.paragraphs.push(trimmed);
    }
  }
  pushCurrent();

  return sections.length ? sections : Array.isArray(fallbackSections) ? fallbackSections : [];
}

export function sectionsToArticleContent(sections = []) {
  return (sections || [])
    .map((sec) => {
      const parts = [];
      if (sec.heading) parts.push(`## ${sec.heading}`);
      for (const p of sec.paragraphs || []) {
        if (p) parts.push(p);
      }
      for (const b of sec.bullets || []) {
        if (b) parts.push(`- ${b}`);
      }
      return parts.join('\n\n');
    })
    .join('\n\n');
}

function parseTagList(rawTags) {
  if (Array.isArray(rawTags)) {
    return rawTags.map((t) => String(t || '').trim()).filter(Boolean);
  }
  return String(rawTags || '')
    .split(/[,،]/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function normalizeFaqList(rawFaqs) {
  if (!Array.isArray(rawFaqs)) return [];
  return rawFaqs
    .map((item) => ({
      q: String(item?.q || item?.question || '').trim(),
      a: String(item?.a || item?.answer || '').trim()
    }))
    .filter((item) => item.q && item.a);
}

function normalizeRelatedLinks(rawLinks) {
  if (!Array.isArray(rawLinks)) return [];
  return rawLinks
    .map((item) => ({
      label: String(item?.label || '').trim(),
      labelUr: String(item?.labelUr || '').trim(),
      href: String(item?.href || '').trim()
    }))
    .filter((item) => item.label && item.href);
}

export function normalizeBlogRecord(raw = {}) {
  const title = String(raw.title || 'Untitled Article').trim();
  const slug = slugifyBlogTitle(raw.slug || raw.blogId || raw.id || title) || `blog-${Date.now()}`;
  const blogId = String(raw.blogId || raw.id || slug)
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 80);
  const content = String(raw.content || sectionsToArticleContent(raw.sections || [])).trim();
  const contentUr = String(raw.contentUr || sectionsToArticleContent(raw.sectionsUr || [])).trim();
  const image = String(raw.imageData || raw.image || 'assets/images/blogs/blog_solar_tech.jpg').trim();
  const tags = parseTagList(raw.tags);
  const tagsUr = parseTagList(raw.tagsUr);
  const publishedDate = String(raw.date || raw.publishDate || '2026-12-03').trim();
  const updatedDate = String(raw.updatedDate || publishedDate).trim();

  return {
    id: blogId,
    blogId,
    title,
    titleUr: String(raw.titleUr || '').trim(),
    category: String(raw.category || 'Home Maintenance').trim(),
    categoryUr: String(raw.categoryUr || '').trim(),
    excerpt: String(raw.excerpt || '').trim(),
    excerptUr: String(raw.excerptUr || '').trim(),
    image,
    imageData: image,
    imageAlt: String(raw.imageAlt || title).trim(),
    imageAltUr: String(raw.imageAltUr || '').trim(),
    content,
    contentUr,
    sections: parseArticleContentToSections(content, raw.sections || []),
    sectionsUr: parseArticleContentToSections(contentUr, raw.sectionsUr || []),
    highlights: Array.isArray(raw.highlights) ? raw.highlights.map((h) => String(h || '').trim()).filter(Boolean) : [],
    highlightsUr: Array.isArray(raw.highlightsUr)
      ? raw.highlightsUr.map((h) => String(h || '').trim()).filter(Boolean)
      : [],
    faqs: normalizeFaqList(raw.faqs),
    faqsUr: normalizeFaqList(raw.faqsUr),
    relatedLinks: normalizeRelatedLinks(raw.relatedLinks),
    seoTitle: String(raw.seoTitle || `${title} | SkillConnect Blog`).trim(),
    seoTitleUr: String(raw.seoTitleUr || '').trim(),
    metaDescription: String(raw.metaDescription || raw.excerpt || '').trim(),
    metaDescriptionUr: String(raw.metaDescriptionUr || '').trim(),
    slug,
    focusKeywords: String(raw.focusKeywords || '').trim(),
    focusKeywordsUr: String(raw.focusKeywordsUr || '').trim(),
    canonicalUrl: String(raw.canonicalUrl || `https://orionfxservis.github.io/SkillConnect/pages/blogs.html?article=${slug}`).trim(),
    tags,
    tagsUr,
    author: String(raw.author || 'SkillConnect Editorial Team').trim(),
    authorUr: String(raw.authorUr || '').trim(),
    date: publishedDate,
    updatedDate,
    readTime: String(raw.readTime || estimateReadingTime(content)).trim(),
    readTimeUr: String(raw.readTimeUr || '').trim(),
    status: ['PUBLISHED', 'DRAFT', 'SCHEDULED'].includes(String(raw.status || '').toUpperCase())
      ? String(raw.status).toUpperCase()
      : 'PUBLISHED',
    featuredOnHome: raw.featuredOnHome !== false,
    allowIndexing: raw.allowIndexing !== false,
    sortOrder: Math.max(1, Number(raw.sortOrder) || 1)
  };
}

export function pickLandingBlogs(blogs = [], limit = 3) {
  const published = (blogs || [])
    .map(normalizeBlogRecord)
    .filter((b) => b.status === 'PUBLISHED');

  const sorted = [...published].sort((a, b) => {
    if (Boolean(a.featuredOnHome) !== Boolean(b.featuredOnHome)) {
      return a.featuredOnHome ? -1 : 1;
    }
    return (a.sortOrder || 99) - (b.sortOrder || 99);
  });

  return sorted.slice(0, limit);
}

export const DEFAULT_BLOG_URDU_MAP = {
  'solar-ups-guide': {
    titleUr: 'گرمیوں کی لوڈشیڈنگ کی تیاری کیسے کریں: سولر، ہائبرڈ انورٹر اور یو پی ایس چیک لسٹ',
    categoryUr: 'سولر اور الیکٹریکل',
    excerptUr:
      'کراچی میں شدید گرمی شروع ہونے سے پہلے، مستند مقامی سولر ٹیکنیشنز کی مدد سے بیٹری کی حالت، ڈی سی بریکر وائرنگ، ارتھنگ اور انورٹر لوڈ کا معائنہ کروائیں۔',
    imageAltUr: 'کراچی کا سولر اور الیکٹریکل ٹیکنیشن چھت پر سولر پینلز اور ہائبرڈ انورٹر کا معائنہ کرتے ہوئے',
    seoTitleUr: 'کراچی کے گھروں کے لیے سولر اور یو پی ایس چیک لسٹ | SkillConnect',
    metaDescriptionUr:
      'سولر پینل کی صفائی، ڈی سی بریکر، ارتھنگ اور SkillConnect کے ذریعے کراچی میں سولر و یو پی ایس ٹیکنیشن سے رابطے کا عملی رہنما۔',
    focusKeywordsUr: 'سولر انسٹالر کراچی، سولر پینل انسٹالیشن، انورٹر مرمت کراچی، SkillConnect سولر',
    tagsUr: ['سولر پینلز', 'ہائبرڈ انورٹر', 'یو پی ایس بیک اپ', 'گھریلو حفاظت'],
    authorUr: 'طارق محمود • SkillConnect ٹیکنیکل ڈیسک',
    readTimeUr: '5 منٹ مطالعہ',
    highlightsUr: [
      'پینلز یا بیٹریاں اپ گریڈ کرنے سے پہلے پنکھوں، انورٹر اے سی، فریج اور لائٹس کا حقیقی لوڈ حساب لگائیں۔',
      'ہمیشہ معیاری ڈی سی سرکٹ بریکرز، ایس پی ڈی سرج پروٹیکشن اور علیحدہ ارتھنگ راڈ استعمال کریں۔',
      'گرمیوں سے قبل SkillConnect پر مقامی سولر اور الیکٹریکل ماہر سے معائنہ کروائیں۔'
    ],
    sectionsUr: [
      {
        heading: '1۔ سب سے پہلے اپنے پیک اور بیک اپ لوڈ کا جائزہ لیں',
        paragraphs: [
          'بہت سے گھر مالکان اندازے کی بنیاد پر انورٹر یا بیٹری خرید لیتے ہیں، جس کے نتیجے میں واٹر پمپ، فریج اور پنکھے ایک ساتھ چلنے پر سسٹم بار بار ٹرپ کر جاتا ہے۔',
          'بجلی بند ہونے پر چلنے والے ضروری آلات کی فہرست بنائیں اور بھاری آلات (استری، گیزر یا موٹر) کو نان بیک اپ لائن پر علیحدہ رکھیں۔'
        ],
        bullets: [
          'اسٹینڈرڈ ڈی سی انورٹر اے سی (1.5 ٹن): تقریباً 900 سے 1,600 واٹ متغیر لوڈ',
          'چھت کا پنکھا (عام بمقابلہ انورٹر پنکھا): 75 واٹ بمقابلہ 30 تا 35 واٹ',
          'گھریلو فریج اور وائی فائی راؤٹر: تقریباً 180 تا 250 واٹ اوسط لوڈ'
        ]
      },
      {
        heading: '2۔ ڈی سی بریکرز، ارتھنگ اور پینل کی صفائی کا معائنہ کریں',
        paragraphs: [
          'کراچی کے ساحلی ماحول میں نمی اور گردوغبار چند ہفتوں میں سولر پینلز کی کارکردگی کو 15 تا 25 فیصد کم کر سکتا ہے۔ پینلز کو صبح سویرے نرم پانی سے صاف کریں—تپتی دوپہر میں ٹھنڈا پانی ہرگز نہ ڈالیں۔',
          'الیکٹریکل تحفظ بھی اتنا ہی اہم ہے: کسی مستند سولر ٹیکنیشن سے ڈی سی سرج پروٹیکشن ڈیوائسز، ڈھیلے MC4 کنیکٹرز اور اے سی/ڈی سی ارتھنگ چیک کروائیں۔'
        ]
      },
      {
        heading: '3۔ اپنے قریبی سولر یا یو پی ایس ماہر سے رابطہ کریں',
        paragraphs: [
          'SkillConnect کی سولر اور الیکٹریکل سسٹمز کیٹیگری کے ذریعے آپ آزاد سولر انسٹالرز اور انورٹر ٹیکنیشنز کو فاصلے اور وزٹ فیس کے ساتھ دیکھ کر براہِ راست رابطہ کر سکتے ہیں۔'
        ]
      }
    ],
    faqsUr: [
      {
        q: 'کراچی میں سولر پینل کب صاف کرنے چاہئیں؟',
        a: 'ساحلی گردوغبار کی وجہ سے ہر 10 سے 15 دن بعد صبح سویرے ٹھنڈے شیشے پر نرم پانی سے صفائی کریں۔'
      },
      {
        q: 'کیا ہائبرڈ انورٹر کے لیے ارتھنگ ضروری ہے؟',
        a: 'جی ہاں، سولر پینل فریم، ایس پی ڈی اور انورٹر کے لیے علیحدہ ارتھنگ سرج اور کرنٹ سے بچاؤ کے لیے بے حد ضروری ہے۔'
      }
    ]
  },
  'hire-verified-technician-safely': {
    titleUr: 'اپنے قریبی ہوم ریپیئر ٹیکنیشن کو بک کرنے سے پہلے جانچنے کے 5 اہم نکات',
    categoryUr: 'صارف کی حفاظت',
    excerptUr:
      'جانیے کہ کراچی کے گھرانے SkillConnect کے ذریعے ٹیکنیشن کی پروفائل تفصیلات، پیشگی وزٹ ریٹ اور صارفین کے ریویوز کا جائزہ کیسے لیتے ہیں۔',
    imageAltUr: 'گھر کے دروازے پر ہوم ریپیئر ٹیکنیشن کا استقبال کرتے ہوئے صارف',
    seoTitleUr: 'کراچی میں ہوم ریپیئر ٹیکنیشن بک کرنے سے پہلے 5 حفاظتی نکات | SkillConnect',
    metaDescriptionUr:
      'کراچی میں الیکٹریشنز، پلمبرز اور اے سی ٹیکنیشنز سے رابطہ کرتے وقت اپنے خاندان اور بجٹ کو محفوظ رکھنے کے 5 اہم نکات۔',
    focusKeywordsUr: 'الیکٹریشن کراچی، پلمبر کراچی، اے سی ٹیکنیشن کراچی، ہوم ریپیئر کراچی',
    tagsUr: ['گھریلو حفاظت', 'مقامی ماہرین', 'صارف رہنما', 'پلمبنگ اور اے سی'],
    authorUr: 'عائشہ صدیقی • SkillConnect رہنمائی ڈیسک',
    readTimeUr: '4 منٹ مطالعہ',
    highlightsUr: [
      'بکنگ کنفرم کرنے سے پہلے پرووائیڈر پروفائل پر درج مہارتیں، تجربہ اور گزشتہ ریویوز خود چیک کریں۔',
      'معائنہ وزٹ فیس اور پرزوں یا مکمل کام کے تخمینے کو علیحدہ علیحدہ واضح کریں۔',
      'SkillConnect صرف رابطے کا پلیٹ فارم ہے—کام اور قیمت کی تمام شرائط براہِ راست طے کریں۔'
    ],
    sectionsUr: [
      {
        heading: '1۔ پروفائل کی مہارتیں اور تجربہ خود دیکھیں',
        paragraphs: [
          'SkillConnect صارفین اور آزاد ٹیکنیشنز کو آپس میں ملانے کا پلیٹ فارم ہے۔ بکنگ سے پہلے پروفائل پر درج مہارتیں، کام کا تجربہ اور صارفین کی آراء ضرور پڑھیں، اور اپنی تسلی کے مطابق براہِ راست تفصیلات معلوم کریں۔'
        ]
      },
      {
        heading: '2۔ وزٹ فیس اور سروس ایریا دیکھیں',
        paragraphs: [
          'واضح قیمتیں دروازے پر کسی بھی ناخوشگوار بحث سے بچاتی ہیں۔ ہر پرووائیڈر اپنی بنیادی وزٹ یا مشاورتی فیس اور کام کے اوقات درج کرتا ہے۔'
        ],
        bullets: [
          'قریب ترین ٹیکنیشنز دیکھنے کے لیے ریڈار میپ ٹیب استعمال کریں۔',
          'فوری درخواست سے پہلے دستیابی کا اسٹیٹس (دستیاب / مصروف) دیکھیں۔',
          'پابندیِ وقت اور کام کے معیار کے لیے گزشتہ صارفین کی ریٹنگ پڑھیں۔'
        ]
      },
      {
        heading: '3۔ ایپ کے اندر اپنے کام کا اسٹیٹس ٹریک کریں',
        paragraphs: [
          'درخواست جمع ہونے کے بعد بکنگ پینڈنگ، منظور شدہ، راستے میں اور مکمل مراحل سے گزرتی ہے۔ کسی بھی شکایت یا مدد کے لیے ان ایپ سپورٹ ٹیب سے براہِ راست رابطہ کیا جا سکتا ہے۔'
        ]
      }
    ],
    faqsUr: [
      {
        q: 'کیا SkillConnect ٹیکنیشن کے کام کی ضمانت دیتا ہے؟',
        a: 'نہیں۔ SkillConnect صارفین اور آزاد ٹیکنیشنز کو جوڑنے کا پلیٹ فارم ہے؛ کام اور قیمت کی تمام شرائط فریقین اپنی ذمہ داری پر براہِ راست طے کرتے ہیں۔'
      }
    ]
  },
  'finding-the-right-advocate': {
    titleUr: 'دیوانی، خاندانی اور پراپرٹی قانونی مدد: آزاد وکیل کا دانشمندانہ انتخاب',
    categoryUr: 'قانونی رہنمائی',
    excerptUr:
      'جانیے کہ کون سی بار کونسل اسناد دیکھنی چاہئیں، مشاورت سے پہلے کاغذات کیسے ترتیب دیں اور مقامی وکلاء سے رابطہ کیسے کریں۔',
    imageAltUr: 'پاکستانی خاتون وکیل اپنے چیمبر میں قانونی کتب کے ساتھ بیٹھی ہوئی',
    seoTitleUr: 'کراچی میں آزاد وکیل منتخب کرنے کا طریقہ | SkillConnect',
    metaDescriptionUr:
      'بار کونسل اندراج کی جانچ، پراپرٹی یا فیملی کیس کے کاغذات کی تیاری اور SkillConnect کے ذریعے وکیل سے رابطہ کرنے کی مکمل رہنمائی۔',
    focusKeywordsUr: 'وکیل کراچی، فیملی وکیل کراچی، پراپرٹی لائر، آزاد وکیل',
    tagsUr: ['وکلاء', 'فیملی لا', 'پراپرٹی رجسٹری', 'بار کونسل'],
    authorUr: 'حنا خان • SkillConnect لیگل ڈائریکٹری ڈیسک',
    readTimeUr: '5 منٹ مطالعہ',
    highlightsUr: [
      'یقین کر لیں کہ وکیل کا شعبہ (سول، فوجداری، فیملی، پراپرٹی، ٹیکس یا کارپوریٹ) آپ کے کیس سے مطابقت رکھتا ہو۔',
      'صوبائی بار کونسل اندراج اور چیمبر کا پتہ وکیل سے براہِ راست کنفرم کریں۔',
      'SkillConnect صرف ایک ڈسکوری پلیٹ فارم ہے—وکلاء آزادانہ طور پر اپنا قانونی مشورہ فراہم کرتے ہیں۔'
    ],
    sectionsUr: [
      {
        heading: '1۔ اپنے معاملے کے مطابق درست قانونی شعبہ منتخب کریں',
        paragraphs: [
          'پراپرٹی رجسٹری، خاندانی مقدمات (نکاح، خلع، سرپرستی)، کارپوریٹ و ٹیکس اور فوجداری مقدمات کے طریقہ کار مختلف ہوتے ہیں۔ SkillConnect کی لیگل ایڈووکیٹ سروسز کیٹیگری آپ کو متعلقہ ماہر تلاش کرنے میں مدد دیتی ہے۔'
        ]
      },
      {
        heading: '2۔ بار کونسل تفصیلات اور مشاورت کی شرائط چیک کریں',
        paragraphs: [
          'وقت طے کرنے سے پہلے وکیل کی مشاورتی فیس، چیمبر کے اوقات اور صوبائی بار کونسل رجسٹریشن براہِ راست چیک کر لیں۔'
        ],
        bullets: [
          'معاہدوں، نوٹسز یا رجسٹری دستاویزات کی کاپیاں یا واضح پی ڈی ایف پہلے سے تیار رکھیں۔',
          'اہم تاریخوں اور واقعات کی مختصر ترتیب لکھ لیں۔',
          'مشاورتی فیس اور مکمل مقدمے کی فیس کے درمیان فرق پہلے واضح کر لیں۔'
        ]
      },
      {
        heading: '3۔ پلیٹ فارم کی غیر جانبداری کا نوٹس',
        paragraphs: [
          'SkillConnect اور Orion Fx صرف ایک ٹیکنالوجی ڈائریکٹری اور رابطہ پل کے طور پر کام کرتے ہیں۔ ہم صارف یا وکیل کے ذمہ دار نہیں ہیں؛ آزاد وکلاء اپنے پیشہ ورانہ لائسنس، مشورے اور فیس کے خود ذمہ دار ہوتے ہیں۔'
        ]
      }
    ],
    faqsUr: [
      {
        q: 'پہلی قانونی مشاورت میں کون سے کاغذات ساتھ لائیں؟',
        a: 'معاہدے، پراپرٹی رجسٹری یا نوٹس کی کاپیاں اور تاریخوں کی مختصر تحریری ترتیب ساتھ لانا وقت بچاتا ہے۔'
      }
    ]
  },
  'grow-your-trade-business': {
    titleUr: 'الیکٹریشنز، مکینکس اور پرنٹرز SkillConnect پر روزانہ زیادہ بکنگز کیسے حاصل کریں',
    categoryUr: 'ماہرین کے لیے',
    excerptUr:
      'کراچی کی ورکشاپس، ٹیکنیشنز اور پرنٹنگ پریس کے لیے عملی رہنمائی تاکہ وہ اپنی مرئیت بڑھائیں اور قریبی گاہکوں تک پہنچیں۔',
    imageAltUr: 'کراچی کے آٹو مکینک اور ورکشاپ ماہر اوزاروں کے ساتھ مسکراتے ہوئے',
    seoTitleUr: 'کراچی میں اپنی ٹریڈ اور ورکشاپ بکنگز بڑھائیں | SkillConnect',
    metaDescriptionUr:
      'الیکٹریشنز، آٹو مکینکس اور پرنٹنگ پریس کے لیے SkillConnect پر زیادہ گاہک اور روزانہ بکنگز حاصل کرنے کی عملی رہنمائی۔',
    focusKeywordsUr: 'کار مکینک کراچی، پرنٹنگ پریس کراچی، الیکٹریشن بکنگ، SkillConnect ماہرین',
    tagsUr: ['ماہرین کے لیے', 'ورکشاپس', 'پرنٹنگ پریس', 'کاروباری ترقی'],
    authorUr: 'کامران قریشی • Orion Fx پارٹنر سکسس',
    readTimeUr: '6 منٹ مطالعہ',
    highlightsUr: [
      'واضح تصویر، درست GPS پن اور مکمل مہارتوں والے پروفائلز 3 گنا زیادہ بکنگز حاصل کرتے ہیں۔',
      'دستیابی (Available) ٹوگل کو اپ ڈیٹ رکھنے سے گاہکوں کا اعتماد اور بار بار بکنگ بڑھتی ہے۔',
      'مقامی دکانیں اور سروس سینٹرز فوری علاقائی تشہیر کے لیے ہوم اور کیٹیگری بینرز چلا سکتے ہیں۔'
    ],
    sectionsUr: [
      {
        heading: '1۔ مکمل اور واضح پرو پروفائل بنائیں',
        paragraphs: [
          'قریبی دو ٹیکنیشنز کا موازنہ کرتے وقت صارفین عموماً واضح تصویر، تفصیلی مہارتوں اور مناسب وزٹ فیس والے ماہر کو ترجیح دیتے ہیں۔'
        ]
      },
      {
        heading: '2۔ اپنی ریڈار لوکیشن اور دستیابی اپ ڈیٹ رکھیں',
        paragraphs: [
          'SkillConnect کا ریڈار میپ فعال ماہرین کو قریب سے دور کی ترتیب میں دکھاتا ہے۔ دستیاب ہونے پر اسٹیٹس آن رکھنے سے قریبی صارفین فوری رابطہ کر سکتے ہیں۔'
        ],
        bullets: [
          'کسی لمبے کام میں مصروف ہونے پر اسٹیٹس Busy کر دیں تاکہ مس کالز سے بچا جا سکے۔',
          'آنے والی Pending بکنگز پر فوری جواب دیں۔',
          'کام مکمل ہونے پر مطمئن صارفین سے ایماندارانہ ریٹنگ دینے کی درخواست کریں۔'
        ]
      },
      {
        heading: '3۔ SkillConnect بزنس بینرز کے ذریعے رسائی بڑھائیں',
        paragraphs: [
          'اگر آپ پرنٹنگ پریس، آٹو ورکشاپ، منرل واٹر پلانٹ یا سولر شوروم چلاتے ہیں تو ہوم اسکرین اور کیٹیگری بینرز کے ذریعے صارفین براہِ راست آپ کی پیشکش تک پہنچ سکتے ہیں۔'
        ]
      }
    ],
    faqsUr: [
      {
        q: 'زیادہ کسٹمر بکنگز کے لیے سب سے اہم چیز کیا ہے؟',
        a: 'درست GPS لوکیشن، واضح وزٹ فیس، اصل پروفائل تصویر اور دستیاب ہونے پر آن لائن اسٹیٹس رکھنا سب سے مؤثر ہے۔'
      }
    ]
  }
};

export function getLocalizedBlogRecord(article, lang = 'en') {
  const base = normalizeBlogRecord(article || {});
  if (lang !== 'ur') {
    return {
      ...base,
      categoryDisplay: base.category,
      relatedLinks: (base.relatedLinks || []).map((l) => ({
        label: l.label,
        href: l.href
      })),
      isUrduAvailable: Boolean(
        base.titleUr || base.contentUr || base.excerptUr || DEFAULT_BLOG_URDU_MAP[base.blogId] || DEFAULT_BLOG_URDU_MAP[base.slug]
      )
    };
  }
  const urStatic = DEFAULT_BLOG_URDU_MAP[base.blogId] || DEFAULT_BLOG_URDU_MAP[base.slug] || {};
  const urSectionsStatic = urStatic.sectionsUr || [];
  const sectionsUr =
    Array.isArray(base.sectionsUr) && base.sectionsUr.length
      ? base.sectionsUr
      : urSectionsStatic.length
        ? urSectionsStatic
        : base.sections;
  const contentUr = base.contentUr || sectionsToArticleContent(urSectionsStatic);
  const titleUr = base.titleUr || urStatic.titleUr || base.title;
  const categoryDisplay = base.categoryUr || urStatic.categoryUr || BLOG_CATEGORY_LABELS_UR[base.category] || base.category;
  const excerptUr = base.excerptUr || urStatic.excerptUr || base.excerpt;
  const authorUr = base.authorUr || urStatic.authorUr || base.author;
  const readTimeUr =
    base.readTimeUr ||
    urStatic.readTimeUr ||
    (contentUr ? estimateUrduReadingTime(contentUr) : base.readTime);
  const highlightsUr =
    Array.isArray(base.highlightsUr) && base.highlightsUr.length
      ? base.highlightsUr
      : urStatic.highlightsUr || base.highlights;
  const faqsUr =
    Array.isArray(base.faqsUr) && base.faqsUr.length
      ? base.faqsUr
      : Array.isArray(urStatic.faqsUr) && urStatic.faqsUr.length
        ? urStatic.faqsUr
        : base.faqs;
  const relatedLinksUr = (base.relatedLinks || []).map((l) => ({
    label: l.labelUr || l.label,
    href: l.href
  }));
  const imageAltUr = base.imageAltUr || urStatic.imageAltUr || base.imageAlt || titleUr;
  const seoTitleUr = base.seoTitleUr || urStatic.seoTitleUr || (titleUr ? `${titleUr} | SkillConnect بلاگ` : base.seoTitle);
  const metaDescriptionUr = base.metaDescriptionUr || urStatic.metaDescriptionUr || excerptUr || base.metaDescription;
  const focusKeywordsUr = base.focusKeywordsUr || urStatic.focusKeywordsUr || base.focusKeywords;
  const tagsUr =
    Array.isArray(base.tagsUr) && base.tagsUr.length
      ? base.tagsUr
      : Array.isArray(urStatic.tagsUr) && urStatic.tagsUr.length
        ? urStatic.tagsUr
        : base.tags;

  return {
    ...base,
    title: titleUr,
    categoryDisplay,
    excerpt: excerptUr,
    imageAlt: imageAltUr,
    content: contentUr || base.content,
    sections: sectionsUr,
    highlights: highlightsUr,
    faqs: faqsUr,
    relatedLinks: relatedLinksUr,
    seoTitle: seoTitleUr,
    metaDescription: metaDescriptionUr,
    focusKeywords: focusKeywordsUr,
    tags: tagsUr,
    author: authorUr,
    readTime: readTimeUr
  };
}

const RAW_DEFAULT_BLOG_ARTICLES = [
  {
    blogId: 'solar-ups-guide',
    slug: 'solar-ups-guide',
    title: 'How to Prepare Your Home for Summer Load-Shedding: Solar, Hybrid Inverters & UPS Checklist',
    category: 'Solar & Electrical',
    excerpt:
      'Before peak heat arrives in Karachi, inspect battery health, DC breaker wiring, earthing, and inverter load balancing with trusted local solar technicians.',
    image: 'assets/images/blogs/blog_solar_tech.jpg',
    imageAlt: 'Karachi solar and electrical technician inspecting rooftop solar panels and hybrid inverter',
    seoTitle: 'Summer Solar & UPS Checklist for Karachi Homes | SkillConnect',
    metaDescription:
      'Practical guide on solar panel cleaning, DC breakers, earthing, and finding solar & UPS technicians in Karachi via SkillConnect.',
    focusKeywords: 'solar installer Karachi, solar panel installation Karachi, inverter repair Karachi, SkillConnect solar',
    canonicalUrl: 'https://orionfxservis.github.io/SkillConnect/pages/blogs.html?article=solar-ups-guide',
    tags: ['Solar Panels', 'Hybrid Inverter', 'UPS Backup', 'Home Safety'],
    author: 'Tariq Mahmood • SkillConnect Technical Desk',
    date: '2026-12-01',
    updatedDate: '2026-12-12',
    readTime: '5 min read',
    status: 'PUBLISHED',
    featuredOnHome: false,
    allowIndexing: true,
    sortOrder: 11,
    faqs: [
      {
        q: 'How often should solar panels be cleaned in Karachi?',
        a: 'Coastal humidity and dust usually require gentle morning washing every 10–15 days using soft water on cool glass.'
      },
      {
        q: 'Do hybrid inverters require dedicated earthing?',
        a: 'Yes, separate AC/DC earthing and DC surge protection devices (SPDs) help protect panels, inverters, and home appliances.'
      }
    ],
    relatedLinks: [
      { label: 'Solar Services in Karachi', labelUr: 'کراچی سولر سروسز', href: '../solar-services-in-karachi.html' },
      { label: 'Solar & Electrical Hub', labelUr: 'سولر اور الیکٹریکل سروسز', href: '../karachi/solar-electrical-systems/' }
    ],
    highlights: [
      'Calculate real running wattage (fans, inverter ACs, fridge, lights) before upgrading panels or batteries.',
      'Always use properly rated DC circuit breakers, SPD surge protection, and dedicated earthing rods.',
      'Schedule a pre-summer inspection with a local Solar & Electrical Specialist via SkillConnect.'
    ],
    sections: [
      {
        heading: '1. Audit Your Peak & Backup Load First',
        paragraphs: [
          'Many homeowners purchase an inverter or battery bank based only on rough estimates, only to experience frequent overload trips when water pumps, refrigerators, and ceiling fans start together.',
          'Start by listing appliances that must stay powered during outages versus heavy loads (such as iron, geyser, or water motor) that should stay isolated on non-backup lines.'
        ],
        bullets: [
          'Standard DC inverter AC (1.5 ton): 900W – 1,600W fluctuating load',
          'Ceiling fan (AC vs. BLDC/Inverter fan): 75W vs. 30W–35W',
          'Home refrigerator & Wi-Fi router: ~180W–250W combined running average'
        ]
      },
      {
        heading: '2. Inspect DC Breakers, Earthing & Panel Cleaning',
        paragraphs: [
          'Coastal humidity and dust accumulation across rooftops in Karachi—from DHA and Clifton to Gulshan-e-Iqbal and Scheme 33—can cut solar generation efficiency by 15% to 25% in just a few weeks. Clean panels early in the morning with soft water and non-abrasive tools—never cold water on blazing hot glass at midday.',
          'Equally critical is electrical protection: ask a qualified Solar Technician to test DC surge protection devices (SPDs), tighten loose MC4 connectors, and verify dedicated AC and DC earthing resistance.'
        ]
      },
      {
        heading: '3. Connect with a Solar or UPS Specialist Nearby',
        paragraphs: [
          'Through SkillConnect’s Solar & Electrical Systems category, you can browse independent Solar Installers, Hybrid Inverter Technicians, and UPS Specialists by city and live GPS distance, compare visit fees upfront, and coordinate directly from your phone.'
        ]
      }
    ],
    ...DEFAULT_BLOG_URDU_MAP['solar-ups-guide']
  },
  {
    blogId: 'hire-verified-technician-safely',
    slug: 'hire-verified-technician-safely',
    title: '5 Things to Check Before Booking a Home Repair Technician Near You',
    category: 'Customer Safety',
    excerpt:
      'Learn how households in Karachi review technician profiles, compare upfront visit rates, and coordinate safely with local service providers.',
    image: 'assets/images/blogs/blog_home_repair.jpg',
    imageAlt: 'Karachi homeowner greeting a home repair technician at her doorstep',
    seoTitle: '5 Safety Checks Before Hiring a Home Repair Technician in Karachi | SkillConnect',
    metaDescription:
      'Protect your family and budget with 5 quick checks when connecting with electricians, plumbers, and AC technicians in Karachi.',
    focusKeywords: 'electrician in Karachi, plumber in Karachi, AC technician Karachi, home repair technician Karachi',
    canonicalUrl: 'https://orionfxservis.github.io/SkillConnect/pages/blogs.html?article=hire-verified-technician-safely',
    tags: ['Home Safety', 'Local Pros', 'Customer Guide', 'Plumbing & AC'],
    author: 'Ayesha Siddiqui • SkillConnect Guide Desk',
    date: '2026-12-02',
    updatedDate: '2026-12-12',
    readTime: '4 min read',
    status: 'PUBLISHED',
    featuredOnHome: false,
    allowIndexing: true,
    sortOrder: 12,
    faqs: [
      {
        q: 'Does SkillConnect guarantee a technician’s work?',
        a: 'No. SkillConnect provides a discovery and booking platform only and is not responsible for Customers or Technical Persons.'
      }
    ],
    relatedLinks: [
      { label: 'Electricians in Karachi', labelUr: 'کراچی الیکٹریشنز', href: '../electricians-in-karachi.html' },
      { label: 'Plumbers in Karachi', labelUr: 'کراچی پلمبرز', href: '../plumbers-in-karachi.html' },
      { label: 'Compare Providers Guide', labelUr: 'پرووائیڈر موازنہ گائیڈ', href: '?article=how-to-compare-service-providers-before-booking' }
    ],
    highlights: [
      'Review the technician’s stated skills, experience, and customer ratings before confirming a job.',
      'Confirm the standard inspection visit fee separately from replacement parts or full job estimates.',
      'SkillConnect only provides the connection platform—always verify details and agree terms directly.'
    ],
    sections: [
      {
        heading: '1. Review Profile Specialties & Experience',
        paragraphs: [
          'SkillConnect operates as a digital platform connecting Customers and independent Technical Persons. Before booking, review each technician’s listed specialties, years of experience, and past customer feedback, and confirm details directly with the provider.'
        ]
      },
      {
        heading: '2. Review Visit Fees & Service Area Coverage',
        paragraphs: [
          'Transparent pricing avoids awkward surprises at the doorstep. Every listed provider displays their baseline visit or consultation fee and active working hours. Before confirming work, discuss whether materials or spare parts are included or billed separately.'
        ],
        bullets: [
          'Use the Radar Map tab to sort nearby technicians from closest to farthest.',
          'Check live Availability status (Available vs. Busy) before sending urgent requests.',
          'Read recent customer ratings to gauge punctuality and workmanship.'
        ]
      },
      {
        heading: '3. Track Your Job Timeline Inside the App',
        paragraphs: [
          'Once submitted, your booking moves cleanly through Pending, Accepted, On the Way, and Completed stages. Remember that both Customers and Technical Persons deal directly at their own responsibility.'
        ]
      }
    ],
    ...DEFAULT_BLOG_URDU_MAP['hire-verified-technician-safely']
  },
  {
    blogId: 'finding-the-right-advocate',
    slug: 'finding-the-right-advocate',
    title: 'Civil, Family & Property Legal Help: Choosing an Independent Advocate Wisely',
    category: 'Legal Insights',
    excerpt:
      'Understand what Bar Council details to confirm directly, how to organize paperwork before consultation, and how to connect with local Advocates.',
    image: 'assets/images/blogs/blog_advocate.jpg',
    imageAlt: 'Pakistani female Advocate lawyer seated at her law chamber desk with legal reference books',
    seoTitle: 'How to Choose an Independent Advocate in Karachi | SkillConnect',
    metaDescription:
      'Checklist for checking Bar Council enrolment directly, organizing property or family case documents, and connecting with independent Advocates in Karachi.',
    focusKeywords: 'lawyer in Karachi, family lawyer Karachi, property lawyer Karachi, independent advocate Karachi',
    canonicalUrl: 'https://orionfxservis.github.io/SkillConnect/pages/blogs.html?article=finding-the-right-advocate',
    tags: ['Legal Advocates', 'Family Law', 'Property Registry', 'Bar Council'],
    author: 'Hina Khan • SkillConnect Legal Directory Desk',
    date: '2026-12-03',
    updatedDate: '2026-12-12',
    readTime: '5 min read',
    status: 'PUBLISHED',
    featuredOnHome: false,
    allowIndexing: true,
    sortOrder: 13,
    faqs: [
      {
        q: 'What should I bring to an initial Advocate consultation?',
        a: 'Bring copies of property deeds, contracts, notices, and a short chronological list of dates so the Advocate can review facts efficiently.'
      }
    ],
    relatedLinks: [
      { label: 'Legal Advocates in Karachi', labelUr: 'کراچی وکلاء گائیڈ', href: '../advocates-in-karachi.html' },
      { label: 'Legal Services Hub', labelUr: 'قانونی خدمات', href: '../karachi/legal-advocate-services/' }
    ],
    highlights: [
      'Confirm the Advocate’s practice area (Civil, Criminal, Family, Property, Tax, or Corporate) matches your matter.',
      'Confirm Provincial Bar Council enrolment details and chamber address directly with the Advocate.',
      'SkillConnect is a discovery platform—Advocates operate independently and provide their own legal counsel.'
    ],
    sections: [
      {
        heading: '1. Match Your Case to the Right Practice Area',
        paragraphs: [
          'Legal procedures differ substantially between property transfer/registry disputes, family law (nikah, khula, guardianship), corporate compliance, tax filings, and criminal defense. Browsing SkillConnect’s Legal Advocate Services group helps you filter specifically by specialty instead of relying on word-of-mouth alone.'
        ]
      },
      {
        heading: '2. Confirm Bar Details & Consultation Terms Directly',
        paragraphs: [
          'Before scheduling an in-chamber or phone consultation, confirm the Advocate’s Provincial Bar Council enrolment details, consultation fee, chamber location, and court jurisdictions directly with them.'
        ],
        bullets: [
          'Prepare photocopies or clear PDFs of contracts, notices, or registry deeds beforehand.',
          'Write down a short chronological timeline of dates and key events.',
          'Clarify consultation fees vs. full litigation/drafting retainers upfront.'
        ]
      },
      {
        heading: '3. Platform Independence Notice',
        paragraphs: [
          'SkillConnect and Orion Fx act solely as a technology directory and connection platform and are not responsible for Customers or independent Advocates. Advocates manage their own professional licensing, advice, fees, and client representation.'
        ]
      }
    ],
    ...DEFAULT_BLOG_URDU_MAP['finding-the-right-advocate']
  },
  {
    blogId: 'grow-your-trade-business',
    slug: 'grow-your-trade-business',
    title: 'How Electricians, Mechanics & Printers Get More Daily Bookings on SkillConnect',
    category: 'For Skilled Pros',
    excerpt:
      'A practical growth guide for Karachi workshops, technicians, and printing presses to boost visibility and connect with nearby customers.',
    image: 'assets/images/blogs/blog_workshop_pro.jpg',
    imageAlt: 'Karachi automotive and technical workshop specialist smiling beside diagnostic tools',
    seoTitle: 'Grow Your Trade & Workshop Bookings in Karachi | SkillConnect',
    metaDescription:
      'Step-by-step guide for electricians, auto mechanics, and printing presses in Karachi to rank higher and earn consistent bookings on SkillConnect.',
    focusKeywords: 'car mechanic Karachi, printing press Karachi, electrician in Karachi, SkillConnect bookings',
    canonicalUrl: 'https://orionfxservis.github.io/SkillConnect/pages/blogs.html?article=grow-your-trade-business',
    tags: ['For Pros', 'Workshops', 'Printing Press', 'Business Growth'],
    author: 'Kamran Qureshi • Orion Fx Partner Success',
    date: '2026-12-03',
    updatedDate: '2026-12-12',
    readTime: '6 min read',
    status: 'PUBLISHED',
    featuredOnHome: false,
    allowIndexing: true,
    sortOrder: 14,
    faqs: [
      {
        q: 'What helps a local technician rank well on SkillConnect?',
        a: 'Keep your profile photo clear, visit fee transparent, GPS area updated, and availability toggle accurate when ready for nearby jobs.'
      }
    ],
    relatedLinks: [
      { label: 'Mechanics in Karachi', labelUr: 'کراچی مکینکس', href: '../mechanics-in-karachi.html' },
      { label: 'Printing & Business Hub', labelUr: 'پرنٹنگ اور کاروبار', href: '../karachi/printing-advertising-services/' }
    ],
    highlights: [
      'Complete profiles with clear local photos, accurate GPS pins, and full specialty tags convert up to 3x better.',
      'Keeping your Availability toggle accurate improves customer trust and repeat bookings.',
      'Local shops and service centers can run Home & Category spotlight banners for instant neighborhood reach.'
    ],
    sections: [
      {
        heading: '1. Build a Complete, Clear Pro Profile',
        paragraphs: [
          'Customers comparing two technicians nearby almost always choose the one with a clear profile photo, detailed skill list, and realistic visit fee. Take five minutes in Profile → Pro Hub to describe what tools you bring, neighborhoods you cover, and years on the job.'
        ]
      },
      {
        heading: '2. Keep Your Radar Location & Availability Fresh',
        paragraphs: [
          'SkillConnect’s Radar Map ranks active professionals from nearest to farthest. Updating your live status to Available when you are ready for work ensures homeowners, car owners, and offices nearby see you immediately when they need urgent help.'
        ],
        bullets: [
          'Toggle Busy when already on a long job to avoid missed calls or cancellations.',
          'Respond quickly to incoming Pending bookings so customers do not book elsewhere.',
          'Ask satisfied customers to leave an honest star rating after job completion.'
        ]
      },
      {
        heading: '3. Amplify Reach with SkillConnect Business Banners',
        paragraphs: [
          'Running a panaflex printing press, auto workshop, mineral water plant, or solar showroom? Promotional banners on SkillConnect’s Home Screen and Category pages link customers straight to your category or offer—synced live without waiting for an app store update.'
        ]
      }
    ],
    ...DEFAULT_BLOG_URDU_MAP['grow-your-trade-business']
  }
];

export const BLOG_ARTICLES = [
  ...KARACHI_PRIORITY_BLOGS,
  ...RAW_DEFAULT_BLOG_ARTICLES
]
  .map(normalizeBlogRecord)
  .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));

export function mergePublishedBlogs(defaultBlogs = BLOG_ARTICLES, liveBlogs = []) {
  const bySlugOrId = new Map();

  for (const item of defaultBlogs || []) {
    const norm = normalizeBlogRecord(item);
    bySlugOrId.set(norm.slug || norm.blogId || norm.id, norm);
  }

  for (const rawLive of liveBlogs || []) {
    const live = normalizeBlogRecord(rawLive);
    const existing =
      bySlugOrId.get(live.slug) ||
      bySlugOrId.get(live.blogId) ||
      [...bySlugOrId.values()].find((x) => x.blogId === live.blogId || x.id === live.id || x.slug === live.slug);

    if (existing) {
      const key = existing.slug || existing.blogId || existing.id;
      bySlugOrId.set(key, {
        ...existing,
        ...live,
        updatedDate: live.updatedDate || existing.updatedDate || live.date,
        faqs: live.faqs && live.faqs.length ? live.faqs : existing.faqs,
        faqsUr: live.faqsUr && live.faqsUr.length ? live.faqsUr : existing.faqsUr,
        relatedLinks: live.relatedLinks && live.relatedLinks.length ? live.relatedLinks : existing.relatedLinks
      });
    } else {
      bySlugOrId.set(live.slug || live.blogId || live.id, live);
    }
  }

  return [...bySlugOrId.values()]
    .filter((b) => b.status === 'PUBLISHED')
    .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));
}
