/* ============================================================================
   SkillConnect Shared Team Members Store & Normalizer
   Used by landing page (/index.html), /pages/team.html, and Admin Console.
   ============================================================================ */

export const DEFAULT_TEAM_MEMBERS = [];

export const TEAM_GROUPS = {
  EXECUTIVE: 'EXECUTIVE',
  STAFF: 'STAFF'
};

export function normalizeTeamGroup(rawGroup) {
  const clean = String(rawGroup || '').trim().toUpperCase();
  if (clean === 'STAFF') return TEAM_GROUPS.STAFF;
  return TEAM_GROUPS.EXECUTIVE;
}

export function sanitizeTeamUrl(rawUrl) {
  const val = String(rawUrl || '').trim().slice(0, 320);
  if (!val) return '';
  if (/^https?:\/\/[^\s]+$/i.test(val)) return val;
  return '';
}

export function sanitizeTeamMobileNo(rawMobile) {
  return String(rawMobile || '')
    .trim()
    .replace(/[^0-9+\-()\s]/g, '')
    .slice(0, 24);
}

export function sanitizeTeamPhotoUrl(rawPhoto) {
  const val = String(rawPhoto || '').trim();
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

export function getTeamInitials(name) {
  const words = String(name || 'TM').trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return String(name || 'TM').slice(0, 2).toUpperCase();
}

export function normalizeTeamMemberRecord(raw = {}) {
  const cleanId =
    String(raw.memberId || raw.id || `member_${Date.now()}`)
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 80) || `member_${Date.now()}`;

  return {
    id: cleanId,
    memberId: cleanId,
    teamGroup: normalizeTeamGroup(raw.teamGroup || raw.group || raw.category),
    name: String(raw.name || 'Team Member').trim().slice(0, 100),
    designation: String(raw.designation || 'Team Member').trim().slice(0, 100),
    designationUr: String(raw.designationUr || '').trim().slice(0, 100),
    mobileNo: sanitizeTeamMobileNo(raw.mobileNo || raw.mobile || raw.phone || ''),
    bio: String(raw.bio || '').trim().slice(0, 280),
    bioUr: String(raw.bioUr || '').trim().slice(0, 280),
    photoData: sanitizeTeamPhotoUrl(raw.photoData || raw.photo || raw.imageData || ''),
    linkedinUrl: sanitizeTeamUrl(raw.linkedinUrl || ''),
    facebookUrl: sanitizeTeamUrl(raw.facebookUrl || ''),
    otherSocialUrl: sanitizeTeamUrl(raw.otherSocialUrl || raw.websiteUrl || ''),
    sortOrder: Math.max(1, Math.min(1000, Number(raw.sortOrder) || 1)),
    active: raw.active !== false,
    featured: raw.featured !== false,
    createdAt: raw.createdAt || null,
    updatedAt: raw.updatedAt || null
  };
}
