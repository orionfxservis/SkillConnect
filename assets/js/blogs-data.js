/* ============================================================================
   SkillConnect Editorial Blog Articles — Shared Schema, Defaults & Helpers
   Used by index.html (3 Landing Cards), /pages/blogs.html, and Admin Console
   ============================================================================ */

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

export function normalizeBlogRecord(raw = {}) {
  const title = String(raw.title || 'Untitled Article').trim();
  const slug = slugifyBlogTitle(raw.slug || raw.blogId || raw.id || title) || `blog-${Date.now()}`;
  const blogId = String(raw.blogId || raw.id || slug)
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 80);
  const content = String(raw.content || sectionsToArticleContent(raw.sections || [])).trim();
  const image = String(raw.imageData || raw.image || 'assets/images/blogs/blog_solar_tech.jpg').trim();
  const tags = Array.isArray(raw.tags)
    ? raw.tags.map((t) => String(t || '').trim()).filter(Boolean)
    : String(raw.tags || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

  return {
    id: blogId,
    blogId,
    title,
    category: String(raw.category || 'Home Maintenance').trim(),
    excerpt: String(raw.excerpt || '').trim(),
    image,
    imageData: image,
    imageAlt: String(raw.imageAlt || title).trim(),
    content,
    sections: parseArticleContentToSections(content, raw.sections || []),
    highlights: Array.isArray(raw.highlights) ? raw.highlights.filter(Boolean) : [],
    seoTitle: String(raw.seoTitle || `${title} | SkillConnect Blog`).trim(),
    metaDescription: String(raw.metaDescription || raw.excerpt || '').trim(),
    slug,
    focusKeywords: String(raw.focusKeywords || '').trim(),
    canonicalUrl: String(raw.canonicalUrl || `https://orionfxservis.github.io/SkillConnect/pages/blogs.html?article=${slug}`).trim(),
    tags,
    author: String(raw.author || 'SkillConnect Editorial Team').trim(),
    date: String(raw.date || raw.publishDate || '2026-12-03').trim(),
    readTime: String(raw.readTime || estimateReadingTime(content)).trim(),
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
      'Practical guide on solar panel cleaning, DC breakers, earthing, and booking verified solar & UPS technicians in Karachi via SkillConnect.',
    focusKeywords: 'solar installer Karachi, solar panel installation Karachi, inverter repair Karachi, SkillConnect solar',
    canonicalUrl: 'https://orionfxservis.github.io/SkillConnect/pages/blogs.html?article=solar-ups-guide',
    tags: ['Solar Panels', 'Hybrid Inverter', 'UPS Backup', 'Home Safety'],
    author: 'Tariq Mahmood • SkillConnect Technical Desk',
    date: '2026-12-01',
    readTime: '5 min read',
    status: 'PUBLISHED',
    featuredOnHome: true,
    allowIndexing: true,
    sortOrder: 1,
    highlights: [
      'Calculate real running wattage (fans, inverter ACs, fridge, lights) before upgrading panels or batteries.',
      'Always use properly rated DC circuit breakers, SPD surge protection, and dedicated earthing rods.',
      'Schedule a pre-summer inspection with a verified Solar & Electrical Specialist via SkillConnect.'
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
        heading: '3. Book a Verified Solar or UPS Specialist Nearby',
        paragraphs: [
          'Through SkillConnect’s Solar & Electrical Systems category, you can filter verified Solar Installers, Hybrid Inverter Engineers, and UPS Technicians by city and live GPS distance, check visit fees upfront, and track booking updates right from your phone.'
        ]
      }
    ]
  },
  {
    blogId: 'hire-verified-technician-safely',
    slug: 'hire-verified-technician-safely',
    title: '5 Things to Check Before Booking a Home Repair Technician Near You',
    category: 'Customer Safety',
    excerpt:
      'Learn how households in Karachi verify technician badges, compare upfront visit rates, and track doorstep arrival safely with SkillConnect.',
    image: 'assets/images/blogs/blog_home_repair.jpg',
    imageAlt: 'Karachi homeowner greeting a verified home repair technician at her doorstep',
    seoTitle: '5 Safety Checks Before Hiring a Home Repair Technician in Karachi | SkillConnect',
    metaDescription:
      'Protect your family and budget with 5 quick checks for hiring verified electricians, plumbers, and AC technicians in Karachi.',
    focusKeywords: 'electrician in Karachi, plumber in Karachi, AC technician Karachi, verified technician Karachi',
    canonicalUrl: 'https://orionfxservis.github.io/SkillConnect/pages/blogs.html?article=hire-verified-technician-safely',
    tags: ['Home Safety', 'Verified Pros', 'Customer Guide', 'Plumbing & AC'],
    author: 'Ayesha Siddiqui • SkillConnect Trust & Safety',
    date: '2026-12-02',
    readTime: '4 min read',
    status: 'PUBLISHED',
    featuredOnHome: true,
    allowIndexing: true,
    sortOrder: 2,
    highlights: [
      'Look for the Admin-approved Verified Badge on provider profiles before confirming.',
      'Confirm the standard inspection visit fee separately from replacement parts or full job estimates.',
      'Keep booking status updates inside SkillConnect from Pending to Completed.'
    ],
    sections: [
      {
        heading: '1. Check the Verified Badge & Specialties',
        paragraphs: [
          'SkillConnect runs a multi-stage verification process where technicians submit CNIC identity details and trade certificates confidentially for Admin review. While customers never see private ID documents, approved profiles display a clear Verified Badge alongside their core specialties and years of experience.'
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
          'Once submitted, your booking moves cleanly through Pending, Accepted, On the Way, and Completed stages. If you ever need help with an issue or report, SkillConnect’s in-app Support tab lets you send messages, screenshots, voice notes, or documents directly to Orion Fx Support.'
        ]
      }
    ]
  },
  {
    blogId: 'finding-the-right-advocate',
    slug: 'finding-the-right-advocate',
    title: 'Civil, Family & Property Legal Help: Choosing an Independent Advocate Wisely',
    category: 'Legal Insights',
    excerpt:
      'Understand what Bar Council credentials to review, how to organize paperwork before consultation, and how to connect with local Advocates.',
    image: 'assets/images/blogs/blog_advocate.jpg',
    imageAlt: 'Pakistani female Advocate lawyer seated at her law chamber desk with legal reference books',
    seoTitle: 'How to Choose an Independent Advocate in Karachi | SkillConnect',
    metaDescription:
      'Checklist for checking Bar Council enrolment, organizing property or family case documents, and booking independent Advocates in Karachi through SkillConnect.',
    focusKeywords: 'lawyer in Karachi, family lawyer Karachi, property lawyer Karachi, bar council verified',
    canonicalUrl: 'https://orionfxservis.github.io/SkillConnect/pages/blogs.html?article=finding-the-right-advocate',
    tags: ['Legal Advocates', 'Family Law', 'Property Registry', 'Bar Council'],
    author: 'Hina Khan • SkillConnect Legal Directory Desk',
    date: '2026-12-03',
    readTime: '5 min read',
    status: 'PUBLISHED',
    featuredOnHome: true,
    allowIndexing: true,
    sortOrder: 3,
    highlights: [
      'Confirm the Advocate’s practice area (Civil, Criminal, Family, Property, Tax, or Corporate) matches your matter.',
      'Check Provincial Bar Council enrolment details and chamber address on verified profiles.',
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
        heading: '2. Verify Bar Credentials & Consultation Terms',
        paragraphs: [
          'Advocates listed on SkillConnect submit their Provincial Bar Council enrolment details for Admin review during onboarding. Before scheduling an in-chamber or phone consultation, review the stated consultation fee, chamber location, and court jurisdictions they practice in.'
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
          'SkillConnect and Orion Fx act solely as a technology directory and booking bridge. Independent Advocates manage their own professional licensing, advice, fees, and client representation.'
        ]
      }
    ]
  },
  {
    blogId: 'grow-your-trade-business',
    slug: 'grow-your-trade-business',
    title: 'How Electricians, Mechanics & Printers Get More Daily Bookings on SkillConnect',
    category: 'For Skilled Pros',
    excerpt:
      'A practical growth guide for Karachi workshops, technicians, and printing presses to boost visibility, earn trust badges, and convert nearby searches.',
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
    readTime: '6 min read',
    status: 'PUBLISHED',
    featuredOnHome: false,
    allowIndexing: true,
    sortOrder: 4,
    highlights: [
      'Complete profiles with clear local photos, accurate GPS pins, and full specialty tags convert up to 3x better.',
      'Keeping your Availability toggle accurate improves customer trust and repeat bookings.',
      'Local shops and service centers can run Home & Category spotlight banners for instant neighborhood reach.'
    ],
    sections: [
      {
        heading: '1. Build a Complete, Credible Pro Profile',
        paragraphs: [
          'Customers comparing two technicians nearby almost always choose the one with a clear profile photo, detailed skill list, realistic visit fee, and completed verification. Take five minutes in Profile → Pro Hub to describe what tools you bring, neighborhoods you cover, and years on the job.'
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
    ]
  }
];

export const BLOG_ARTICLES = RAW_DEFAULT_BLOG_ARTICLES.map(normalizeBlogRecord);
