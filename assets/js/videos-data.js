/* ============================================================================
   SkillConnect Shared Promotional Videos Store & Normalizer (16:9 720p)
   Used by both the public landing page (/index.html) and Laptop Admin Console.
   ============================================================================ */

export const DEFAULT_PROMO_VIDEOS = [
  {
    videoId: 'promo_video_1',
    title: 'SkillConnect Karachi — Verified Technicians at Your Doorstep',
    titleUr: 'اسکل کنیکٹ کراچی — آپ کی دہلیز پر تصدیق شدہ ماہرین',
    description:
      'See how Karachi homeowners find ID-checked electricians, plumbers, and AC technicians with upfront visit charges.',
    descriptionUr:
      'دیکھیں کہ کراچی کے شہری واضح وزٹ فیس کے ساتھ تصدیق شدہ الیکٹریشن، پلمبر اور اے سی ٹیکنیشن کیسے تلاش کرتے ہیں۔',
    categoryLabel: 'Platform Intro',
    videoUrl: '',
    storagePath: '',
    posterData: 'assets/images/mobile/img_hero_technician.jpg',
    resolutionLabel: '720p HD • 16:9',
    durationLabel: '0:45',
    active: true,
    sortOrder: 1
  },
  {
    videoId: 'promo_video_2',
    title: 'Live GPS Radar Map & Instant Booking Flow',
    titleUr: 'لائیو GPS ریڈار میپ اور فوری بکنگ کا طریقہ',
    description:
      'A quick 720p walkthrough showing live distance sorting, transparent rates, and step-by-step job tracking.',
    descriptionUr:
      'لائیو فاصلے، واضح نرخ اور مرحلہ وار بکنگ ٹریکنگ دکھانے والی مختصر 720p ویڈیو رہنمائی۔',
    categoryLabel: 'App Walkthrough',
    videoUrl: '',
    storagePath: '',
    posterData: 'assets/images/mobile/img_welcome_connect.jpg',
    resolutionLabel: '720p HD • 16:9',
    durationLabel: '1:00',
    active: true,
    sortOrder: 2
  },
  {
    videoId: 'promo_video_3',
    title: 'Solar, Automotive & Local Business Promotions',
    titleUr: 'سولر، آٹوموٹیو اور مقامی کاروباری پروموشنز',
    description:
      'Grow your skilled trade or shop in Karachi with verified profiles, customer reviews, and spotlight placements.',
    descriptionUr:
      'تصدیق شدہ پروفائل، کسٹمر ریویوز اور اسپاٹ لائٹ پلیسمنٹس کے ذریعے کراچی میں اپنا کاروبار بڑھائیں۔',
    categoryLabel: 'For Professionals',
    videoUrl: '',
    storagePath: '',
    posterData: 'assets/images/mobile/img_hero_dispatch.jpg',
    resolutionLabel: '720p HD • 16:9',
    durationLabel: '0:50',
    active: true,
    sortOrder: 3
  }
];

export function sanitizeVideoUrl(rawUrl) {
  const val = String(rawUrl || '').trim().slice(0, 2000);
  if (!val) return '';
  if (/^https?:\/\/[^\s]+$/i.test(val)) return val;
  if (/^(assets\/|\.\.\/assets\/)[a-zA-Z0-9._/-]+$/i.test(val)) return val;
  return '';
}

export function sanitizePosterUrl(rawPoster) {
  const val = String(rawPoster || '').trim();
  if (!val) return '';
  if (
    val.startsWith('data:image/') ||
    val.startsWith('https://') ||
    val.startsWith('http://') ||
    val.startsWith('assets/') ||
    val.startsWith('../assets/')
  ) {
    return val;
  }
  return '';
}

export function parseVideoSource(rawUrl) {
  const cleanUrl = sanitizeVideoUrl(rawUrl);
  if (!cleanUrl) {
    return { type: 'poster', src: '', embedUrl: '' };
  }

  try {
    if (/^https?:\/\//i.test(cleanUrl)) {
      const u = new URL(cleanUrl);
      const host = u.hostname.replace(/^www\./i, '').toLowerCase();

      // YouTube (watch, youtu.be, shorts, embed)
      let ytId = '';
      if (host === 'youtu.be') {
        ytId = u.pathname.split('/').filter(Boolean)[0] || '';
      } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
        if (u.pathname === '/watch') {
          ytId = u.searchParams.get('v') || '';
        } else if (u.pathname.startsWith('/embed/') || u.pathname.startsWith('/shorts/')) {
          ytId = u.pathname.split('/')[2] || '';
        }
      }
      if (ytId && /^[a-zA-Z0-9_-]{6,20}$/.test(ytId)) {
        return {
          type: 'youtube',
          videoId: ytId,
          src: cleanUrl,
          embedUrl: `https://www.youtube-nocookie.com/embed/${ytId}?rel=0`
        };
      }

      // Vimeo
      let vimeoId = '';
      if (host === 'vimeo.com') {
        vimeoId = u.pathname.split('/').filter(Boolean)[0] || '';
      } else if (host === 'player.vimeo.com' && u.pathname.startsWith('/video/')) {
        vimeoId = u.pathname.split('/')[2] || '';
      }
      if (vimeoId && /^\d{5,15}$/.test(vimeoId)) {
        return {
          type: 'vimeo',
          videoId: vimeoId,
          src: cleanUrl,
          embedUrl: `https://player.vimeo.com/video/${vimeoId}`
        };
      }
    }
  } catch (_) {
    // Fallback to direct video URL
  }

  return { type: 'direct', src: cleanUrl, embedUrl: '' };
}

export function normalizeVideoRecord(raw = {}) {
  const cleanId =
    String(raw.videoId || raw.id || `video_${Date.now()}`)
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 80) || `video_${Date.now()}`;

  return {
    id: cleanId,
    videoId: cleanId,
    title: String(raw.title || 'Promotional Video').trim().slice(0, 140),
    titleUr: String(raw.titleUr || '').trim().slice(0, 140),
    description: String(raw.description || '').trim().slice(0, 300),
    descriptionUr: String(raw.descriptionUr || '').trim().slice(0, 300),
    categoryLabel: String(raw.categoryLabel || 'Promo').trim().slice(0, 60),
    videoUrl: sanitizeVideoUrl(raw.videoUrl || ''),
    storagePath: String(raw.storagePath || '').trim().slice(0, 240),
    posterData: sanitizePosterUrl(raw.posterData || raw.poster || ''),
    resolutionLabel: String(raw.resolutionLabel || '720p HD • 16:9').trim().slice(0, 40),
    durationLabel: String(raw.durationLabel || '').trim().slice(0, 24),
    active: raw.active !== false,
    sortOrder: Math.max(1, Math.min(1000, Number(raw.sortOrder) || 1)),
    createdAt: raw.createdAt || null,
    updatedAt: raw.updatedAt || null
  };
}
