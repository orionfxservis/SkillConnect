/* ============================================================================
   SkillConnect Shared Team Members Store & Normalizer
   Used by landing page (/index.html), /pages/team.html, and Admin Console.
   ============================================================================ */

export const TEAM_GROUPS = {
  EXECUTIVE: 'EXECUTIVE',
  STAFF: 'STAFF'
};

export const DEFAULT_TEAM_MEMBERS = [
  {
    memberId: 'tariq_ziad',
    teamGroup: TEAM_GROUPS.EXECUTIVE,
    name: 'Tariq Ziad',
    designation: 'Marketing Incharge',
    designationUr: 'مارکیٹنگ انچارج',
    bio: 'Leads SkillConnect marketing, outreach campaigns, and local service partner engagement across Karachi.',
    bioUr: 'کراچی بھر میں اسکل کنیکٹ کی مارکیٹنگ، عوامی رابطہ مہمات اور مقامی سروس پارٹنرز کے روابط کی قیادت کرتے ہیں۔',
    photoData: '',
    sortOrder: 1,
    active: true,
    featured: true
  },
  {
    memberId: 'jahangir_hussin',
    teamGroup: TEAM_GROUPS.STAFF,
    name: 'Jahangir Hussin',
    designation: 'Social Media Marketer',
    designationUr: 'سوشل میڈیا مارکیٹر',
    bio: 'Manages social media outreach, trade awareness content, and digital community engagement for SkillConnect.',
    bioUr: 'اسکل کنیکٹ کے لیے سوشل میڈیا مہمات، آگاہی مواد اور ڈیجیٹل کمیونٹی رابطے سنبھالتے ہیں۔',
    photoData: '',
    sortOrder: 2,
    active: true,
    featured: true
  },
  {
    memberId: 'hafsah_hussain',
    teamGroup: TEAM_GROUPS.STAFF,
    name: 'Hafsah Hussain',
    designation: 'Social Media Marketer',
    designationUr: 'سوشل میڈیا مارکیٹر',
    bio: 'Coordinates digital campaigns, informative homeowner guides, and brand storytelling across SkillConnect channels.',
    bioUr: 'اسکل کنیکٹ کے پلیٹ فارمز پر ڈیجیٹل مہمات، صارفین کے لیے معلوماتی گائیڈز اور برانڈ آگاہی کو منظم کرتی ہیں۔',
    photoData: '',
    sortOrder: 3,
    active: true,
    featured: true
  }
];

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
