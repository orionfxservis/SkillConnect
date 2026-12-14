/* ============================================================================
   SkillConnect Shared Media Resolver & GitHub Fallback
   Tries local subdomain paths first and transparently falls back to the
   GitHub repository raw CDN when media/data files are stored on GitHub.
   ============================================================================ */

export const GITHUB_RAW_BASE =
  'https://raw.githubusercontent.com/orionfxservis/SkillConnect/main/';
const LEGACY_GITHUB_PAGES_PREFIX = 'https://orionfxservis.github.io/SkillConnect/';
const SUBDOMAIN_ORIGIN_PREFIX = 'https://www.skillconnect.orionfx.net/';

export function toGitHubRawUrl(assetRelPath) {
  const clean = String(assetRelPath || '')
    .trim()
    .replace(/^(\.\.\/)+/, '')
    .replace(/^\/+/, '');
  if (!clean) return '';
  const encoded = clean
    .split('/')
    .map((seg) => encodeURIComponent(decodeSafe(seg)))
    .join('/');
  return GITHUB_RAW_BASE + encoded;
}

function decodeSafe(seg) {
  try {
    return decodeURIComponent(seg);
  } catch (_) {
    return seg;
  }
}

export function resolveMediaSource(rawPath, options = {}) {
  const prefix = String(options.prefix || '');
  const val = String(rawPath || '').trim();
  if (!val) return { primary: '', fallback: '' };
  if (val.startsWith('data:')) return { primary: val, fallback: '' };

  let relAsset = '';
  if (val.startsWith(LEGACY_GITHUB_PAGES_PREFIX)) {
    relAsset = val.slice(LEGACY_GITHUB_PAGES_PREFIX.length).replace(/^\/+/, '');
  } else if (val.startsWith(SUBDOMAIN_ORIGIN_PREFIX)) {
    relAsset = val.slice(SUBDOMAIN_ORIGIN_PREFIX.length).replace(/^\/+/, '');
  } else if (/^https?:\/\//i.test(val)) {
    return { primary: val, fallback: '' };
  } else {
    relAsset = val.replace(/^(\.\.\/)+/, '').replace(/^\/+/, '');
  }

  const githubRaw = relAsset ? toGitHubRawUrl(relAsset) : '';
  const localUrl = relAsset ? prefix + relAsset : val;

  // Heavy promotional videos/posters remain hosted on GitHub unless running on github.io
  const host =
    typeof window !== 'undefined' ? String(window.location.hostname || '').toLowerCase() : '';
  const isGitHubPages = host.endsWith('github.io');
  if (!isGitHubPages && /^assets\/Videos\//i.test(relAsset) && githubRaw) {
    return { primary: githubRaw, fallback: localUrl };
  }

  return {
    primary: localUrl,
    fallback: githubRaw && githubRaw !== localUrl ? githubRaw : ''
  };
}

let listenerInstalled = false;

export function installMediaFallbackListener() {
  if (listenerInstalled || typeof document === 'undefined') return;
  listenerInstalled = true;

  document.addEventListener(
    'error',
    (event) => {
      const el = event.target;
      if (!(el instanceof HTMLImageElement || el instanceof HTMLVideoElement)) return;

      const ghFallback = el.dataset?.ghFallback || '';
      if (ghFallback && !el.dataset.ghTried) {
        el.dataset.ghTried = '1';
        el.src = ghFallback;
        return;
      }

      if (el instanceof HTMLImageElement) {
        const finalFallback = el.dataset?.finalFallback || '';
        if (finalFallback && !el.dataset.finalTried) {
          el.dataset.finalTried = '1';
          el.src = finalFallback;
          return;
        }

        const monogram = el.dataset?.monogram || '';
        if (monogram && el.parentElement) {
          const span = document.createElement('span');
          span.className = el.dataset?.monogramClass || 'team-avatar-monogram';
          span.setAttribute('aria-hidden', 'true');
          span.textContent = monogram;
          el.replaceWith(span);
        }
      }
    },
    true
  );
}
