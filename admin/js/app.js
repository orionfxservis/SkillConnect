/* ============================================================================
   SkillConnect — Laptop Web Admin Console & Live Current Mobile App Showcase
   Integrates with live Firebase Auth + Firestore via ./firebase-admin.js
   and preserves offline/preview functionality when signed out.
   ============================================================================ */

import {
  ADMIN_EMAIL,
  isAdminUser,
  refreshAdminSession,
  subscribeAuthState,
  signInAdminWithGoogle,
  signInAdminWithEmailPassword,
  sendAdminVerificationEmail,
  signOutAdmin,
  subscribePublicDirectory,
  subscribeAdminWorkspace,
  fetchVerificationDoc,
  reviewTechnicianAccount,
  updateUserAccount,
  savePromoBanner,
  deletePromoBanner,
  createOrUpdatePayment,
  approvePaymentAndRenewal,
  saveRenewalDecision,
  saveCategoryEntity,
  seedCategoriesList,
  updateBookingStatusAdmin,
  resolveComplaintAdmin,
  newSupportConversationId,
  newSupportMessageId,
  subscribeUserSupportConversations,
  subscribeSupportMessages,
  uploadSupportAttachmentWeb,
  createSupportConversationWeb,
  sendSupportMessageWeb,
  markSupportReadWeb,
  updateSupportConversationAdminWeb,
  saveExpenseHeadWeb,
  deleteExpenseHeadWeb,
  saveExpenseWeb,
  deleteExpenseWeb,
  saveBlogPostAdmin,
  deleteBlogPostAdmin,
  seedDefaultBlogsAdmin,
  saveBusinessPartnerAdmin,
  deleteBusinessPartnerAdmin,
  seedDefaultPartnersAdmin,
  saveTeamMemberAdmin,
  deleteTeamMemberAdmin,
  uploadPromoVideoWeb,
  savePromoVideoAdmin,
  deletePromoVideoAdmin,
  seedDefaultVideosAdmin
} from './firebase-admin.js';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  BLOG_CATEGORY_LABELS_UR,
  DEFAULT_BLOG_URDU_MAP,
  normalizeBlogRecord,
  slugifyBlogTitle,
  estimateReadingTime,
  estimateUrduReadingTime,
  sectionsToArticleContent
} from '../../assets/js/blogs-data.js';
import {
  DEFAULT_BUSINESS_PARTNERS,
  normalizePartnerRecord,
  sanitizePartnerUrl,
  sanitizePartnerLogoUrl
} from '../../assets/js/partners-data.js';
import {
  DEFAULT_TEAM_MEMBERS,
  TEAM_GROUPS,
  getTeamInitials,
  normalizeTeamGroup,
  normalizeTeamMemberRecord,
  sanitizeTeamMobileNo,
  sanitizeTeamUrl,
  sanitizeTeamPhotoUrl
} from '../../assets/js/team-data.js';
import {
  DEFAULT_PROMO_VIDEOS,
  normalizeVideoRecord,
  parseVideoSource,
  sanitizeVideoUrl,
  sanitizePosterUrl
} from '../../assets/js/videos-data.js';

const STORAGE_KEY = 'skillconnect_web_admin_v3';
const LOCAL_FOLDER_APK_URL = '../assets/Android_APK/SkillConnect.apk';
let APK_RELEASE_URL =
  'https://github.com/orionfxservis/SkillConnect/releases/latest/download/SkillConnect.apk';
const PRO_PLAN_ENABLED = false;

function resolveAdminAssetUrl(rawPath) {
  const val = String(rawPath || '').trim();
  if (!val) return '';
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
  if (val.startsWith('assets/')) {
    return '../' + val;
  }
  return val;
}

const SUPPORT_CATEGORIES = [
  'Booking Problem',
  'Profile or Account Issue',
  'Provider Verification',
  'Subscription or Payment Issue',
  'Location or GPS Problem',
  'Customer Misconduct',
  'Unsafe Working Conditions',
  'Payment Disputes',
  'Account Appeal / Review',
  'Technical Problem',
  'Other Issue'
];

/* ==================== 8 MAIN SERVICE GROUPS & SUBCATEGORIES ==================== */
const DEFAULT_CATEGORIES = [
  {
    id: 'home_technical',
    name: 'Home & Technical Services',
    subtitle: 'Electrician, Plumber, Carpenter, AC, Welder, Generator & Lift',
    icon: '🛠️',
    bg: '#fef3c7',
    sortOrder: 1,
    subcategories: [
      'Electrician',
      'Plumber',
      'Carpenter',
      'Painter',
      'AC Technician',
      'Appliance Repair Technician',
      'Welder',
      'Generator Technician',
      'Lift Technician'
    ]
  },
  {
    id: 'solar_electrical',
    name: 'Solar & Electrical Systems',
    subtitle: 'Solar Panels, Installation, UPS & Hybrid Inverters',
    icon: '☀️',
    bg: '#fef9c3',
    sortOrder: 2,
    subcategories: [
      'Solar Technician',
      'Solar Installer',
      'UPS Technician',
      'Inverter Technician'
    ]
  },
  {
    id: 'it_security',
    name: 'IT & Security Services',
    subtitle: 'IT Support, Networking, CCTV, Computer & Mobile Repair',
    icon: '💻',
    bg: '#ede9fe',
    sortOrder: 3,
    subcategories: [
      'IT Support Expert',
      'Network Technician',
      'CCTV Technician',
      'Computer Repair Technician',
      'Mobile Repair Technician',
      'Software / Application Support'
    ]
  },
  {
    id: 'construction_engineering',
    name: 'Construction & Engineering',
    subtitle: 'Civil Engineer, Architect, Contractor, Mason, Tile & Steel Fixer',
    icon: '🧱',
    bg: '#fee2e2',
    sortOrder: 4,
    subcategories: [
      'Civil Engineer',
      'Architect',
      'Construction Contractor',
      'Mason / Bricklayer',
      'Tile Fixer',
      'Steel Fixer',
      'General Labour',
      'Construction Worker'
    ]
  },
  {
    id: 'education_tutors',
    name: 'Education & Tutors',
    subtitle: 'Home Tutor, School, Quran, English, Computer & Online Tuition',
    icon: '📚',
    bg: '#fae8ff',
    sortOrder: 5,
    subcategories: [
      'Home Tutor',
      'School Teacher',
      'Quran Teacher',
      'English Language Tutor',
      'Computer Teacher',
      'Online Tutor',
      'Academy / Coaching Teacher'
    ]
  },
  {
    id: 'gardening_outdoor',
    name: 'Gardening & Outdoor Services',
    subtitle: 'Gardener, Landscaping, Plant Care, Lawn & Tree Trimming',
    icon: '🌿',
    bg: '#dcfce7',
    sortOrder: 6,
    subcategories: [
      'Gardener',
      'Landscaping Expert',
      'Plant Care Specialist',
      'Lawn Maintenance',
      'Tree Trimming'
    ]
  },
  {
    id: 'shops_suppliers',
    name: 'Shops & Local Suppliers',
    subtitle: 'Mineral Water Shops, Delivery, Tank Cleaning & RO Filter Tech',
    icon: '💧',
    bg: '#e0f2fe',
    sortOrder: 7,
    subcategories: [
      'Mineral Water Shop',
      'Mineral Water Delivery',
      'Drinking Water Supplier',
      'Water Tank Cleaning',
      'Water Filter / RO Technician'
    ]
  },
  {
    id: 'automotive_services',
    name: 'Automotive Services',
    subtitle: 'Car & Bike Mechanics, Auto Electrician, Car AC & Diagnostics',
    icon: '🚗',
    bg: '#ffedd5',
    sortOrder: 8,
    subcategories: [
      'Car Mechanic',
      'Motorcycle Mechanic',
      'Auto Electrician',
      'Car AC Technician',
      'Vehicle Diagnostic Expert'
    ]
  }
];

const LEGACY_CATEGORY_MAP = {
  electrician: 'home_technical',
  plumber: 'home_technical',
  ac_tech: 'home_technical',
  carpenter: 'home_technical',
  painter: 'home_technical',
  appliance: 'home_technical',
  welder: 'home_technical',
  cleaner: 'home_technical',
  pest: 'home_technical',
  tailor: 'home_technical',
  beauty: 'home_technical',
  photography: 'home_technical',
  solar: 'solar_electrical',
  it_tech: 'it_security',
  cctv: 'it_security',
  mason: 'construction_engineering',
  tutor: 'education_tutors',
  gardener: 'gardening_outdoor',
  water_supplier: 'shops_suppliers',
  mechanic: 'automotive_services',
  driver: 'automotive_services',
  mover: 'automotive_services'
};

function normalizeCategoryGroupId(rawCategoryId) {
  const id = String(rawCategoryId || '').trim().toLowerCase();
  if (DEFAULT_CATEGORIES.some((c) => c.id === id)) return id;
  return LEGACY_CATEGORY_MAP[id] || id || 'home_technical';
}

const BANNER_PRESET_IMAGES = [
  { label: 'Hero Tech', path: 'assets/images/mobile/img_hero_technician.jpg' },
  { label: 'Dispatch', path: 'assets/images/mobile/img_hero_dispatch.jpg' },
  { label: 'Pro Expert', path: 'assets/images/mobile/img_pro_ali_raza.jpg' },
  { label: 'Slide 1', path: 'assets/images/mobile/img_cat_slide_1.jpg' },
  { label: 'Slide 2', path: 'assets/images/mobile/img_cat_slide_2.jpg' },
  { label: 'Slide 3', path: 'assets/images/mobile/img_cat_slide_3.jpg' },
  { label: 'Slide 4', path: 'assets/images/mobile/img_cat_slide_4.jpg' },
  { label: 'Slide 5', path: 'assets/images/mobile/img_cat_slide_5.jpg' }
];

const BLOG_PRESET_IMAGES = [
  { label: 'Solar Tech (Local Male)', path: 'assets/images/blogs/blog_solar_tech.jpg' },
  { label: 'Home Repair (Local Female & Male)', path: 'assets/images/blogs/blog_home_repair.jpg' },
  { label: 'Advocate (Local Female)', path: 'assets/images/blogs/blog_advocate.jpg' },
  { label: 'Workshop Pro (Local Male)', path: 'assets/images/blogs/blog_workshop_pro.jpg' }
];

const CITIES = [
  { name: 'Karachi, Sindh', lat: 24.8607, lng: 67.0011 },
  { name: 'Lahore, Punjab', lat: 31.5204, lng: 74.3587 },
  { name: 'Islamabad, ICT', lat: 33.6844, lng: 73.0479 },
  { name: 'Rawalpindi, Punjab', lat: 33.5651, lng: 73.0169 },
  { name: 'Multan, Punjab', lat: 30.1575, lng: 71.5249 }
];

const DAY_MS = 24 * 60 * 60 * 1000;

function makeInitialSeedData() {
  const now = Date.now();
  return {
    categories: DEFAULT_CATEGORIES.map((c) => ({ ...c, categoryId: c.id, active: true })),
    banners: [
      /* 3 Main Page (HOME) Banners */
      {
        bannerId: 'home_slide_1',
        placement: 'HOME',
        categoryId: 'all',
        eyebrow: 'Verified Local Pros',
        headline: 'Skilled Help. Just a Tap Away!',
        description: 'Find verified professionals near your location.',
        ctaLabel: 'Explore Now',
        ctaAction: 'explore_services',
        imageData: 'assets/images/mobile/img_hero_technician.jpg',
        active: true,
        sortOrder: 1
      },
      {
        bannerId: 'home_slide_2',
        placement: 'HOME',
        categoryId: 'all',
        eyebrow: 'Fast On-Time Dispatch',
        headline: 'Compare Rates & Live GPS',
        description: 'View transparent visit charges & customer ratings.',
        ctaLabel: 'Open Map',
        ctaAction: 'map',
        imageData: 'assets/images/mobile/img_hero_dispatch.jpg',
        active: true,
        sortOrder: 2
      },
      {
        bannerId: 'home_slide_3',
        placement: 'HOME',
        categoryId: 'all',
        eyebrow: PRO_PLAN_ENABLED ? 'SkillConnect Pro' : 'Unlimited Free Bookings',
        headline: PRO_PLAN_ENABLED ? 'Unlimited Bookings & Leads' : 'All Bookings Recorded Free',
        description: 'Grow your skilled services business across your city.',
        ctaLabel: PRO_PLAN_ENABLED ? 'Explore Pro Plan' : 'Explore Services',
        ctaAction: PRO_PLAN_ENABLED ? 'subscription' : 'explore_services',
        imageData: 'assets/images/mobile/img_welcome_connect.jpg',
        active: true,
        sortOrder: 3
      },

      /* 5 Category Page Banners (exact 5 slides across every category page) */
      {
        bannerId: 'cat_slide_1',
        placement: 'CATEGORY',
        categoryId: 'all',
        eyebrow: 'Find Skilled Professionals',
        headline: 'Find the Right Professional!',
        description: 'Discover skilled and experienced professionals near your location.',
        ctaLabel: 'Explore Services',
        ctaAction: 'explore_services',
        imageData: 'assets/images/mobile/img_cat_slide_1.jpg',
        active: true,
        sortOrder: 1
      },
      {
        bannerId: 'cat_slide_2',
        placement: 'CATEGORY',
        categoryId: 'all',
        eyebrow: 'Need a Home Repair?',
        headline: 'Your Home, Our Professionals.',
        description: 'Find electricians, plumbers, carpenters and other home service experts.',
        ctaLabel: 'Find a Professional',
        ctaAction: 'map',
        imageData: 'assets/images/mobile/img_cat_slide_2.jpg',
        active: true,
        sortOrder: 2
      },
      {
        bannerId: 'cat_slide_3',
        placement: 'CATEGORY',
        categoryId: 'all',
        eyebrow: 'Grow Your Business',
        headline: 'Turn Your Skills Into Opportunities!',
        description: 'Register as a service provider and connect with customers in your area.',
        ctaLabel: 'Join SkillConnect',
        ctaAction: 'prohub',
        imageData: 'assets/images/mobile/img_cat_slide_3.jpg',
        active: true,
        sortOrder: 3
      },
      {
        bannerId: 'cat_slide_4',
        placement: 'CATEGORY',
        categoryId: 'all',
        eyebrow: 'Find Services Near You',
        headline: 'Local Services Made Easy.',
        description: 'Search nearby technicians, mechanics, teachers, gardeners and more.',
        ctaLabel: 'Find Nearby Services',
        ctaAction: 'map',
        imageData: 'assets/images/mobile/img_cat_slide_4.jpg',
        active: true,
        sortOrder: 4
      },
      {
        bannerId: 'cat_slide_5',
        placement: 'CATEGORY',
        categoryId: 'all',
        eyebrow: PRO_PLAN_ENABLED ? 'Unlimited Booking Opportunities' : 'Unlimited Free Bookings',
        headline: PRO_PLAN_ENABLED ? 'Ready for More Bookings?' : 'All Bookings Recorded Free!',
        description: PRO_PLAN_ENABLED
          ? 'Explore SkillConnect Pro and enjoy unlimited service bookings.'
          : 'Accept unlimited service bookings on your Free Account with full history.',
        ctaLabel: PRO_PLAN_ENABLED ? 'Explore Pro Plan' : 'Explore Services',
        ctaAction: PRO_PLAN_ENABLED ? 'subscription' : 'explore_services',
        imageData: 'assets/images/mobile/img_cat_slide_5.jpg',
        active: true,
        sortOrder: 5
      }
    ],
    technicians: [
      {
        id: 'tech_ali_raza',
        userId: 'tech_ali_raza',
        fullName: 'Ali Raza',
        categoryId: 'solar_electrical',
        subcategory: 'UPS Technician',
        expertise: 'UPS, Solar Inverter & 3-Phase Wiring Specialist',
        bio: '9 years residential & commercial electrical troubleshooting across Gulshan and Clifton.',
        yearsExperience: 9,
        contactPhone: '+92 300 4128901',
        phoneVerified: true,
        visitCharge: 'Rs. 500',
        availabilityHours: '8:00 AM - 10:00 PM',
        workingArea: 'Gulshan-e-Iqbal, Karachi',
        serviceRadiusKm: 18,
        availableNow: true,
        listed: true,
        verificationStatus: 'APPROVED',
        verifiedBadge: true,
        adminRemarks: 'CNIC & Electrical License verified',
        profilePhotoData: 'assets/images/mobile/img_pro_ali_raza.jpg',
        latitude: 24.918,
        longitude: 67.097,
        averageRating: 4.9,
        reviewCount: 64,
        completedJobs: 142
      },
      {
        id: 'tech_bilal_ahmed',
        userId: 'tech_bilal_ahmed',
        fullName: 'Bilal Ahmed',
        categoryId: 'home_technical',
        subcategory: 'Plumber',
        expertise: 'PPRC Pipe Fitting, Water Motor & Bathroom Renovation',
        bio: 'Fast pressure testing and concealed leak detection without breaking tiles.',
        yearsExperience: 7,
        contactPhone: '+92 321 9845120',
        phoneVerified: true,
        visitCharge: 'Rs. 450',
        availabilityHours: '9:00 AM - 9:00 PM',
        workingArea: 'DHA Phase 6, Karachi',
        serviceRadiusKm: 15,
        availableNow: true,
        listed: true,
        verificationStatus: 'APPROVED',
        verifiedBadge: true,
        adminRemarks: 'Verified senior plumber',
        profilePhotoData: '',
        latitude: 24.806,
        longitude: 67.058,
        averageRating: 4.8,
        reviewCount: 41,
        completedJobs: 89
      },
      {
        id: 'tech_usman_ac',
        userId: 'tech_usman_ac',
        fullName: 'Usman Tariq',
        categoryId: 'home_technical',
        subcategory: 'AC Technician',
        expertise: 'Split AC Master Service, Gas R410A & Inverter PCB',
        bio: 'Same-day cooling restore and coil jet wash with warranty.',
        yearsExperience: 6,
        contactPhone: '+92 333 7710924',
        phoneVerified: true,
        visitCharge: 'Rs. 700',
        availabilityHours: '9:00 AM - 11:00 PM',
        workingArea: 'PECHS Block 2, Karachi',
        serviceRadiusKm: 20,
        availableNow: true,
        listed: true,
        verificationStatus: 'APPROVED',
        verifiedBadge: true,
        adminRemarks: 'Verified HVAC technician',
        profilePhotoData: '',
        latitude: 24.872,
        longitude: 67.059,
        averageRating: 4.7,
        reviewCount: 29,
        completedJobs: 67
      },
      {
        id: 'tech_pending_kamran',
        userId: 'tech_pending_kamran',
        fullName: 'Kamran Siddiqui',
        categoryId: 'solar_electrical',
        subcategory: 'Solar Technician',
        expertise: 'Domestic Wiring, Breaker Panel & Solar Hybrid Inverter',
        bio: 'Newly applied Skill Person awaiting laptop admin approval.',
        yearsExperience: 4,
        contactPhone: '+92 345 2201944',
        phoneVerified: true,
        visitCharge: 'Rs. 400',
        availabilityHours: '9:00 AM - 8:00 PM',
        workingArea: 'North Nazimabad, Karachi',
        serviceRadiusKm: 14,
        availableNow: true,
        listed: false,
        verificationStatus: 'PENDING',
        verifiedBadge: false,
        adminRemarks: '',
        cnicNumber: '42101-8834219-1',
        profilePhotoData: '',
        latitude: 24.94,
        longitude: 67.035,
        averageRating: 0,
        reviewCount: 0,
        completedJobs: 0
      },
      {
        id: 'tech_pending_farhan',
        userId: 'tech_pending_farhan',
        fullName: 'Farhan Mechanic',
        categoryId: 'automotive_services',
        subcategory: 'Car Mechanic',
        expertise: 'EFI Car Scanning, Hybrid Battery & Roadside Rescue',
        bio: 'Mobile car diagnostic specialist.',
        yearsExperience: 8,
        contactPhone: '+92 312 6540192',
        phoneVerified: true,
        visitCharge: 'Rs. 600',
        availabilityHours: '8:00 AM - 10:00 PM',
        workingArea: 'Johar Town, Lahore',
        serviceRadiusKm: 22,
        availableNow: true,
        listed: false,
        verificationStatus: 'PENDING',
        verifiedBadge: false,
        adminRemarks: '',
        cnicNumber: '35202-1940284-3',
        profilePhotoData: '',
        latitude: 31.469,
        longitude: 74.272,
        averageRating: 0,
        reviewCount: 0,
        completedJobs: 0
      }
    ],
    users: [
      { id: 'user_saad', userId: 'user_saad', displayName: 'Saad Mahmood', email: 'saad.m@example.com', phoneNumber: '+92 301 5550112', defaultArea: 'Gulshan, Karachi', role: 'CUSTOMER', enrolledTechnician: false, suspended: false },
      { id: 'tech_ali_raza', userId: 'tech_ali_raza', displayName: 'Ali Raza', email: 'ali.raza@example.com', phoneNumber: '+92 300 4128901', defaultArea: 'Gulshan, Karachi', role: 'PROVIDER', enrolledTechnician: true, suspended: false },
      { id: 'tech_bilal_ahmed', userId: 'tech_bilal_ahmed', displayName: 'Bilal Ahmed', email: 'bilal.p@example.com', phoneNumber: '+92 321 9845120', defaultArea: 'DHA, Karachi', role: 'PROVIDER', enrolledTechnician: true, suspended: false },
      { id: 'tech_pending_kamran', userId: 'tech_pending_kamran', displayName: 'Kamran Siddiqui', email: 'kamran.s@example.com', phoneNumber: '+92 345 2201944', defaultArea: 'North Nazimabad, Karachi', role: 'PROVIDER', enrolledTechnician: true, suspended: false }
    ],
    subscriptions: [
      {
        id: 'tech_ali_raza',
        userId: 'tech_ali_raza',
        providerName: 'Ali Raza',
        providerPhone: '+92 300 4128901',
        tier: 'PRO',
        renewalStatus: 'RENEWAL_PENDING',
        renewalExpiresAtMillis: now - 2 * DAY_MS,
        lastPaymentId: 'pay_ren_101',
        lastPaymentAmount: 499,
        approvedByAdmin: false,
        adminRemarks: 'Old Pro account submitted Rs. 499 JazzCash renewal'
      },
      {
        id: 'tech_bilal_ahmed',
        userId: 'tech_bilal_ahmed',
        providerName: 'Bilal Ahmed',
        providerPhone: '+92 321 9845120',
        tier: 'PRO',
        renewalStatus: 'EXPIRED',
        renewalExpiresAtMillis: now - 5 * DAY_MS,
        lastPaymentId: '',
        lastPaymentAmount: 499,
        approvedByAdmin: false,
        adminRemarks: 'Old account validity expired 5 days ago — needs renewal'
      },
      {
        id: 'tech_usman_ac',
        userId: 'tech_usman_ac',
        providerName: 'Usman Tariq',
        providerPhone: '+92 333 7710924',
        tier: 'PRO',
        renewalStatus: 'ACTIVE',
        renewalExpiresAtMillis: now + 24 * DAY_MS,
        lastPaymentId: 'pay_pro_100',
        lastPaymentAmount: 499,
        approvedByAdmin: true,
        adminRemarks: 'Renewed & approved for 1 month'
      }
    ],
    payments: [
      {
        id: 'pay_ren_101',
        paymentId: 'pay_ren_101',
        userId: 'tech_ali_raza',
        providerName: 'Ali Raza',
        providerPhone: '+92 300 4128901',
        categoryName: 'Electrician',
        planType: 'PRO_RENEWAL',
        amountPkr: 499,
        paymentMethod: 'JazzCash',
        transactionRef: 'JC-88921044',
        billingPeriodMonths: 1,
        receiptNote: 'Monthly Pro renewal sent via JazzCash mobile account',
        receiptImageData: '',
        status: 'PENDING',
        isRenewal: true,
        adminRemarks: '',
        createdAtMillis: now - 3 * 3600 * 1000
      },
      {
        id: 'pay_new_102',
        paymentId: 'pay_new_102',
        userId: 'tech_pending_kamran',
        providerName: 'Kamran Siddiqui',
        providerPhone: '+92 345 2201944',
        categoryName: 'Electrician',
        planType: 'PRO_NEW',
        amountPkr: 499,
        paymentMethod: 'EasyPaisa',
        transactionRef: 'EP-55201983',
        billingPeriodMonths: 1,
        receiptNote: 'New Skill Person Pro onboarding fee paid',
        receiptImageData: '',
        status: 'PENDING',
        isRenewal: false,
        adminRemarks: '',
        createdAtMillis: now - 7 * 3600 * 1000
      },
      {
        id: 'pay_pro_100',
        paymentId: 'pay_pro_100',
        userId: 'tech_usman_ac',
        providerName: 'Usman Tariq',
        providerPhone: '+92 333 7710924',
        categoryName: 'AC & Fridge',
        planType: 'PRO_RENEWAL',
        amountPkr: 499,
        paymentMethod: 'Bank Transfer',
        transactionRef: 'MEEZAN-40129',
        billingPeriodMonths: 1,
        receiptNote: 'Meezan IBFT confirmed',
        receiptImageData: '',
        status: 'APPROVED',
        isRenewal: true,
        adminRemarks: 'Verified in bank statement',
        createdAtMillis: now - 6 * DAY_MS
      },
      {
        id: 'pay_pro_099',
        paymentId: 'pay_pro_099',
        userId: 'tech_ali_raza',
        providerName: 'Ali Raza',
        providerPhone: '+92 300 4128901',
        categoryName: 'Solar & Electrical',
        planType: 'PRO_RENEWAL',
        amountPkr: 998,
        paymentMethod: 'JazzCash',
        transactionRef: 'JC-77120411',
        billingPeriodMonths: 2,
        receiptNote: 'Previous month 2-month Pro package verified',
        receiptImageData: '',
        status: 'APPROVED',
        isRenewal: true,
        adminRemarks: 'Verified last month',
        createdAtMillis: now - 33 * DAY_MS
      }
    ],
    bookings: [
      {
        id: 'bk_901',
        clientName: 'Saad Mahmood',
        clientPhone: '+92 301 5550112',
        technicianId: 'tech_ali_raza',
        technicianName: 'Ali Raza',
        categoryId: 'electrician',
        serviceTitle: 'UPS Wiring & Breaker Check',
        serviceArea: 'Gulshan Block 13-D, Karachi',
        preferredTime: 'Today 4:00 PM',
        status: 'ACCEPTED'
      },
      {
        id: 'bk_902',
        clientName: 'Ayesha Khan',
        clientPhone: '+92 334 8801234',
        technicianId: 'tech_bilal_ahmed',
        technicianName: 'Bilal Ahmed',
        categoryId: 'plumber',
        serviceTitle: 'Kitchen Sink Pipe Leak',
        serviceArea: 'DHA Phase 6, Karachi',
        preferredTime: 'Tomorrow 11:00 AM',
        status: 'COMPLETED'
      }
    ],
    complaints: [
      {
        id: 'cmp_301',
        bookingId: 'bk_901',
        reporterName: 'Saad Mahmood',
        reportedTechId: 'tech_bilal_ahmed',
        reportedTechName: 'Bilal Ahmed',
        reason: 'Delayed Arrival',
        description: 'Arrived 40 minutes after scheduled slot without calling beforehand.',
        status: 'OPEN',
        adminResolution: ''
      }
    ],
    notifications: [
      { id: 'n1', title: 'New Account Pending', body: 'Kamran Siddiqui (Electrician) uploaded CNIC for approval.', time: 'Just now' },
      { id: 'n2', title: 'Old Account Renewal Submitted', body: 'Ali Raza paid Rs. 499 via JazzCash (JC-88921044) for renewal approval.', time: '3h ago' },
      { id: 'n3', title: 'Category Banners Synced', body: '5 promotional slides active at bottom of every category page.', time: 'Today' }
    ],
    expenseHeads: [
      { headId: 'head_office', name: 'Office & Workspace', description: 'Co-working, stationery & desk expenses', active: true },
      { headId: 'head_marketing', name: 'Marketing & Ads', description: 'Social media promotions & print flyers', active: true },
      { headId: 'head_cloud', name: 'Server & Cloud Tools', description: 'Domain, hosting & software subscriptions', active: true },
      { headId: 'head_utilities', name: 'Internet & Utilities', description: 'Broadband internet & office electricity', active: true },
      { headId: 'head_staff', name: 'Staff & Support', description: 'Operations & verification staff payouts', active: true },
      { headId: 'head_misc', name: 'Miscellaneous', description: 'Other operational expenses', active: true }
    ],
    expenses: [
      {
        expenseId: 'exp_seed_curr_1',
        headId: 'head_cloud',
        headName: 'Server & Cloud Tools',
        title: 'Domain & Portal Hosting Renewal',
        notes: 'Monthly infrastructure upkeep',
        amountPkr: 150,
        monthKey: toMonthKey(now),
        expenseDate: new Date(now - 2 * DAY_MS).toISOString().slice(0, 10),
        paymentMethod: 'Bank Transfer'
      },
      {
        expenseId: 'exp_seed_last_1',
        headId: 'head_marketing',
        headName: 'Marketing & Ads',
        title: 'Local Technician Onboarding Flyers',
        notes: 'Karachi market outreach campaign',
        amountPkr: 350,
        monthKey: toMonthKey(now - 33 * DAY_MS),
        expenseDate: new Date(now - 33 * DAY_MS).toISOString().slice(0, 10),
        paymentMethod: 'Cash'
      }
    ],
    blogs: BLOG_ARTICLES.map((b) => ({ ...b })),
    partners: DEFAULT_BUSINESS_PARTNERS.map((p) => normalizePartnerRecord(p)),
    teamMembers: DEFAULT_TEAM_MEMBERS.map((m) => normalizeTeamMemberRecord(m)),
    promoVideos: DEFAULT_PROMO_VIDEOS.map((v) => normalizeVideoRecord(v))
  };
}

function loadLocalData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return makeInitialSeedData();
    const parsed = JSON.parse(raw);
    const fallback = makeInitialSeedData();
    return {
      categories: Array.isArray(parsed.categories) && parsed.categories.length ? parsed.categories : fallback.categories,
      banners: Array.isArray(parsed.banners) ? parsed.banners : fallback.banners,
      technicians: Array.isArray(parsed.technicians) ? parsed.technicians : fallback.technicians,
      users: Array.isArray(parsed.users) ? parsed.users : fallback.users,
      subscriptions: Array.isArray(parsed.subscriptions) ? parsed.subscriptions : fallback.subscriptions,
      payments: Array.isArray(parsed.payments) ? parsed.payments : fallback.payments,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : fallback.bookings,
      complaints: Array.isArray(parsed.complaints) ? parsed.complaints : fallback.complaints,
      notifications: Array.isArray(parsed.notifications) ? parsed.notifications : fallback.notifications,
      expenseHeads: Array.isArray(parsed.expenseHeads) && parsed.expenseHeads.length ? parsed.expenseHeads : fallback.expenseHeads,
      expenses: Array.isArray(parsed.expenses) ? parsed.expenses : fallback.expenses,
      blogs: Array.isArray(parsed.blogs) && parsed.blogs.length ? parsed.blogs.map(normalizeBlogRecord) : fallback.blogs,
      partners: Array.isArray(parsed.partners) ? parsed.partners.map(normalizePartnerRecord) : fallback.partners,
      teamMembers: Array.isArray(parsed.teamMembers) ? parsed.teamMembers.map(normalizeTeamMemberRecord) : fallback.teamMembers,
      promoVideos: Array.isArray(parsed.promoVideos) ? parsed.promoVideos.map(normalizeVideoRecord) : fallback.promoVideos
    };
  } catch {
    return makeInitialSeedData();
  }
}

/* ==================== APPLICATION STATE ==================== */
const state = {
  authChecked: false,
  authUser: null,
  isLiveAdmin: false,
  publicSynced: false,
  liveUnsubPublic: null,
  liveUnsubAdmin: null,

  adminSection: 'overview',
  accountFilter: 'PENDING', // PENDING | APPROVED | REJECTED | ALL_TECH | USERS | SUSPENDED
  accountSearch: '',
  renewalFilter: 'NEEDS_ACTION', // NEEDS_ACTION | RENEWAL_PENDING | EXPIRED | ACTIVE | ALL
  renewalSearch: '',
  bannerPlacementTab: 'ALL', // ALL | HOME | CATEGORY
  bannerCategoryFilter: 'all',
  paymentStatusFilter: 'ALL', // ALL | PENDING | APPROVED | REJECTED | REFUNDED
  paymentMethodFilter: 'ALL',
  paymentSearch: '',
  accountsPeriod: 'CURRENT_MONTH', // CURRENT_MONTH | LAST_MONTH | CUSTOM_MONTH | ALL_TIME
  accountsSelectedMonth: toMonthKey(Date.now()),
  accountsTab: 'SUMMARY', // SUMMARY | INCOME | EXPENSES | HEADS
  accountsHeadFilter: 'ALL',
  editingExpenseHeadId: null,
  blogStatusFilter: 'ALL', // ALL | PUBLISHED | DRAFT | SCHEDULED | FEATURED
  blogCategoryFilter: 'All',
  blogSearch: '',
  partnerStatusFilter: 'ALL', // ALL | ACTIVE | HIDDEN
  partnerSearch: '',
  teamStatusFilter: 'ALL', // ALL | LIVE | ACTIVE | INACTIVE | FEATURED
  teamSearch: '',
  videoStatusFilter: 'ALL', // ALL | ACTIVE | HIDDEN
  videoSearch: '',

  data: loadLocalData(),
  liveCollections: {
    categories: null,
    banners: null,
    technicians: null,
    users: null,
    subscriptions: null,
    payments: null,
    bookings: null,
    complaints: null,
    supportConversations: null,
    expenseHeads: null,
    expenses: null,
    blogs: null,
    partners: null,
    teamMembers: null,
    promoVideos: null
  },
  localBlogSaved: {},
  localBlogDeleted: new Set(),

  /* Support Chat & Admin Support Inbox State */
  userSupportConversations: null,
  activeSupportConvId: null,
  mobileSupportCreatingNew: false,
  newTicketCategory: SUPPORT_CATEGORIES[0],
  newTicketDescription: '',
  newTicketAttachment: null,
  supportMessagesByConv: {},
  pendingSupportFailed: [],
  adminSupportSearch: '',
  adminSupportStatusFilter: 'ALL',
  adminActiveSupportConvId: null,
  unsubUserSupport: null,
  unsubMobileMessages: null,
  unsubAdminMessages: null,
  supportRecorder: {
    target: null, // 'mobile_chat' | 'mobile_new' | 'admin_reply'
    isRecording: false,
    seconds: 0,
    blob: null,
    mime: 'audio/webm',
    previewUrl: null,
    duration: 0,
    mediaRecorder: null,
    stream: null,
    timerId: null
  },

  /* Current Mobile App Showcase State */
  mobileView: 'home', // home | categories | map | bookings | support | profile | subscription | prohub | notifications
  mobileLocation: CITIES[0],
  mobileSearch: '',
  selectedCategoryId: 'home_technical',
  selectedSubcategory: null,
  categorySearch: '',
  selectedMapTechId: 'tech_ali_raza',
  homeBannerIndex: 0,
  categoryBannerIndex: 0,
  bannerAutoPausedUntil: 0,
  mobilePreviewPlan: 'FREE', // FREE | PRO
  mobileMonthlyBookingsUsed: 0
};

function persistLocal() {
  if (state.isLiveAdmin) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
  } catch {
    // Ignore quota warnings for huge base64 previews
  }
}

/* Effective dataset: Live Firestore when available, otherwise clean local cache */
function getCategories() {
  const list = state.liveCollections.categories?.length
    ? state.liveCollections.categories
    : state.data.categories;
  return [...list].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
}

function getBanners() {
  const list = state.liveCollections.banners !== null
    ? state.liveCollections.banners
    : state.data.banners;
  return [...list].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
}

function getBlogs() {
  const baseList = state.liveCollections.blogs !== null
    ? state.liveCollections.blogs
    : (state.data.blogs || BLOG_ARTICLES);
  if (state.isLiveAdmin) {
    return baseList.map(normalizeBlogRecord).sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));
  }
  const mergedMap = new Map();
  baseList.forEach((item) => {
    const norm = normalizeBlogRecord(item);
    if (!state.localBlogDeleted?.has(norm.blogId)) {
      mergedMap.set(norm.blogId, norm);
    }
  });
  Object.values(state.localBlogSaved || {}).forEach((item) => {
    const norm = normalizeBlogRecord(item);
    if (!state.localBlogDeleted?.has(norm.blogId)) {
      mergedMap.set(norm.blogId, norm);
    }
  });
  return Array.from(mergedMap.values()).sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));
}

function getPartners() {
  const rawList = state.liveCollections.partners !== null
    ? state.liveCollections.partners
    : (state.data.partners || DEFAULT_BUSINESS_PARTNERS);
  return rawList.map(normalizePartnerRecord).sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));
}

function getTeamMembers() {
  const rawList = state.liveCollections.teamMembers !== null
    ? state.liveCollections.teamMembers
    : (state.data.teamMembers || DEFAULT_TEAM_MEMBERS);
  return rawList.map(normalizeTeamMemberRecord).sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));
}

function getPromoVideos() {
  const rawList = state.liveCollections.promoVideos !== null
    ? state.liveCollections.promoVideos
    : (state.data.promoVideos || DEFAULT_PROMO_VIDEOS);
  return rawList.map(normalizeVideoRecord).sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));
}

function getTechnicians() {
  return state.liveCollections.technicians !== null
    ? state.liveCollections.technicians
    : state.data.technicians;
}

function getUsers() {
  return state.liveCollections.users !== null
    ? state.liveCollections.users
    : state.data.users;
}

function getSubscriptions() {
  return state.liveCollections.subscriptions !== null
    ? state.liveCollections.subscriptions
    : state.data.subscriptions;
}

function getPayments() {
  const list = state.liveCollections.payments !== null
    ? state.liveCollections.payments
    : state.data.payments;
  return [...list].sort((a, b) => getMillis(b.createdAt || b.createdAtMillis) - getMillis(a.createdAt || a.createdAtMillis));
}

function getBookings() {
  return state.liveCollections.bookings !== null
    ? state.liveCollections.bookings
    : state.data.bookings;
}

function getComplaints() {
  return state.liveCollections.complaints !== null
    ? state.liveCollections.complaints
    : state.data.complaints;
}

function getAdminSupportConversations() {
  const list = state.liveCollections.supportConversations !== null
    ? state.liveCollections.supportConversations
    : state.data.supportConversations || [];
  const rank = { Open: 0, Pending: 1, Resolved: 2 };
  return [...list].sort((a, b) => {
    const rDiff = (rank[a.status] ?? 3) - (rank[b.status] ?? 3);
    if (rDiff !== 0) return rDiff;
    return getMillis(b.lastMessageAt || b.updatedAt) - getMillis(a.lastMessageAt || a.updatedAt);
  });
}

function getUserSupportConversations() {
  const list = state.userSupportConversations !== null
    ? state.userSupportConversations
    : (state.data.supportConversations || []);
  return [...list].sort(
    (a, b) => getMillis(b.lastMessageAt || b.updatedAt) - getMillis(a.lastMessageAt || a.updatedAt)
  );
}

function getExpenseHeads() {
  const list = state.liveCollections.expenseHeads !== null
    ? state.liveCollections.expenseHeads
    : (state.data.expenseHeads || []);
  return [...list].sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
}

function getExpenses() {
  const list = state.liveCollections.expenses !== null
    ? state.liveCollections.expenses
    : (state.data.expenses || []);
  return [...list].sort((a, b) => {
    const da = String(a.expenseDate || '');
    const db = String(b.expenseDate || '');
    if (db !== da) return db.localeCompare(da);
    return getMillis(b.createdAt || b.updatedAt) - getMillis(a.createdAt || a.updatedAt);
  });
}

/* ==================== UTILITIES ==================== */
function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getMillis(ts) {
  if (!ts) return 0;
  if (typeof ts === 'number') return ts;
  if (typeof ts.toMillis === 'function') return ts.toMillis();
  if (ts.seconds) return ts.seconds * 1000;
  return 0;
}

function toMonthKey(val) {
  if (typeof val === 'string' && /^\d{4}-\d{2}/.test(val.trim())) {
    return val.trim().slice(0, 7);
  }
  const ms = getMillis(val) || (val instanceof Date ? val.getTime() : 0);
  if (!ms) return '';
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function getCurrentMonthKey() {
  return toMonthKey(Date.now());
}

function getLastMonthKey() {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function fmtMonthLabel(monthKey) {
  if (!monthKey || !/^\d{4}-\d{2}$/.test(monthKey)) return 'All Months';
  const [y, m] = monthKey.split('-').map((n) => parseInt(n, 10));
  return new Date(y, m - 1, 1).toLocaleDateString('en-PK', { month: 'short', year: 'numeric' });
}

function fmtDate(ms) {
  if (typeof ms === 'string' && /^\d{4}-\d{2}-\d{2}/.test(ms)) {
    const [y, m, d] = ms.slice(0, 10).split('-').map((n) => parseInt(n, 10));
    return new Date(y, m - 1, d).toLocaleDateString('en-PK', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  const n = getMillis(ms);
  if (!n) return '—';
  return new Date(n).toLocaleDateString('en-PK', { day: '2-digit', month: 'short', year: 'numeric' });
}

function fmtRs(num) {
  return `Rs. ${Number(num || 0).toLocaleString('en-PK')}`;
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad((lat2 || 24.86) - lat1);
  const dLng = toRad((lng2 || 67.0) - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2 || 24.86)) * Math.sin(dLng / 2) ** 2;
  return (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1);
}

function statusBadgeClass(status) {
  const s = String(status || '').toUpperCase();
  if (['APPROVED', 'ACTIVE', 'COMPLETED', 'RESOLVED'].includes(s)) return 'badge-green';
  if (['PENDING', 'RENEWAL_PENDING', 'REQUESTED', 'INVESTIGATING', 'IN_PROGRESS', 'EN_ROUTE'].includes(s)) return 'badge-amber';
  if (['REJECTED', 'EXPIRED', 'SUSPENDED', 'CANCELLED', 'REFUNDED', 'OPEN'].includes(s)) return 'badge-red';
  return 'badge-gray';
}

function categoryMeta(categoryId) {
  const normId = normalizeCategoryGroupId(categoryId);
  return (
    getCategories().find((c) => c.id === categoryId || c.categoryId === categoryId) ||
    getCategories().find((c) => c.id === normId || c.categoryId === normId) ||
    DEFAULT_CATEGORIES.find((c) => c.id === normId) || {
      id: categoryId,
      name: categoryId || 'Service',
      icon: '🔧',
      iconData: '',
      bg: '#dcfce7',
      subcategories: []
    }
  );
}

function showToast(message) {
  const el = document.getElementById('scToast');
  if (el) {
    el.textContent = message;
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), 3200);
  }

  let globalEl = document.getElementById('adminGlobalToast');
  if (!globalEl && document.body) {
    globalEl = document.createElement('div');
    globalEl.id = 'adminGlobalToast';
    globalEl.setAttribute('role', 'status');
    globalEl.style.cssText =
      'position:fixed;bottom:22px;right:22px;z-index:9999;max-width:420px;padding:11px 16px;border-radius:12px;background:#0f172a;color:#ffffff;font-size:13px;font-weight:600;box-shadow:0 12px 32px rgba(15,23,42,0.28);transition:opacity 0.2s ease;pointer-events:none;';
    document.body.appendChild(globalEl);
  }
  if (globalEl) {
    globalEl.textContent = message;
    globalEl.style.display = 'block';
    globalEl.style.opacity = '1';
    clearTimeout(showToast._globalT);
    showToast._globalT = setTimeout(() => {
      globalEl.style.opacity = '0';
      setTimeout(() => {
        if (globalEl.style.opacity === '0') globalEl.style.display = 'none';
      }, 220);
    }, 3400);
  }
}

function showNotice(htmlContent, isError = false) {
  const box = document.getElementById('portalNoticeBanner');
  if (!box) return;
  box.innerHTML = htmlContent;
  box.style.background = isError ? '#fef2f2' : '#fffbeb';
  box.style.borderColor = isError ? '#fecaca' : '#fde68a';
  box.style.color = isError ? '#991b1b' : '#78350f';
  box.classList.remove('hidden');
}

function hideNotice() {
  const box = document.getElementById('portalNoticeBanner');
  if (box) box.classList.add('hidden');
}

/* Compress uploaded banner / receipt photos via Canvas so Firestore <= 240,000 char rule always passes */
function compressImageFileToDataUrl(file, maxWidth = 880, maxChars = 155000) {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error('No file selected'));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / (img.width || maxWidth));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);

        let quality = 0.82;
        let out = canvas.toDataURL('image/jpeg', quality);
        while (out.length > maxChars && quality > 0.32) {
          quality -= 0.1;
          out = canvas.toDataURL('image/jpeg', quality);
        }
        if (out.length > 235000) {
          return reject(new Error('Image too large after compression. Please pick a smaller image.'));
        }
        resolve(out);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function renderCategoryIconInnerHtml(cat) {
  const raw = String(cat?.iconData || '').trim();
  if (raw.startsWith('data:image/') || raw.startsWith('https://') || raw.startsWith('http://')) {
    return `<img src="${esc(raw)}" alt="${esc(cat?.name || 'Service icon')}" class="sc-cat-uploaded-icon" />`;
  }
  return esc(cat?.icon || '🔧');
}

function sanitizeSvgToSquareDataUrl(svgText) {
  const parser = new DOMParser();
  const parsed = parser.parseFromString(String(svgText || ''), 'image/svg+xml');
  const parseError = parsed.querySelector('parsererror');
  const svgEl = parsed.documentElement;
  if (parseError || !svgEl || svgEl.tagName.toLowerCase() !== 'svg') {
    throw new Error('Invalid SVG file. Please upload a valid .svg vector.');
  }
  svgEl.querySelectorAll('script, foreignObject, iframe, object, embed').forEach((node) => node.remove());
  svgEl.querySelectorAll('*').forEach((el) => {
    Array.from(el.attributes).forEach((attr) => {
      const attrName = attr.name.toLowerCase();
      const attrVal = String(attr.value || '').trim().toLowerCase();
      if (attrName.startsWith('on') || attrVal.startsWith('javascript:')) {
        el.removeAttribute(attr.name);
      }
    });
  });

  if (!svgEl.getAttribute('viewBox')) {
    const rawW = parseFloat(svgEl.getAttribute('width') || '');
    const rawH = parseFloat(svgEl.getAttribute('height') || '');
    const vbW = Number.isFinite(rawW) && rawW > 0 ? rawW : 24;
    const vbH = Number.isFinite(rawH) && rawH > 0 ? rawH : 24;
    svgEl.setAttribute('viewBox', `0 0 ${vbW} ${vbH}`);
  }
  svgEl.setAttribute('width', '100%');
  svgEl.setAttribute('height', '100%');
  svgEl.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  if (!svgEl.getAttribute('xmlns')) {
    svgEl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  }

  const cleanSvg = new XMLSerializer().serializeToString(svgEl);
  const encoded = btoa(unescape(encodeURIComponent(cleanSvg)));
  const dataUrl = `data:image/svg+xml;base64,${encoded}`;
  if (dataUrl.length > 195000) {
    throw new Error('SVG icon exceeds 195 KB limit. Please simplify the vector paths.');
  }
  return {
    dataUrl,
    formatLabel: 'SVG Vector (Preferred) • Transparent 1:1'
  };
}

async function processCategoryIconFileToDataUrl(file) {
  if (!file) throw new Error('No icon file selected');
  const lowerName = String(file.name || '').toLowerCase();
  const mime = String(file.type || '').toLowerCase();
  const isSvg = mime === 'image/svg+xml' || lowerName.endsWith('.svg');

  if (isSvg) {
    const text = await file.text();
    return sanitizeSvgToSquareDataUrl(text);
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read icon file'));
    reader.onload = () => {
      const rawResult = String(reader.result || '');
      if (rawResult.startsWith('data:image/svg+xml')) {
        try {
          const b64 = rawResult.split('base64,')[1];
          const svgText = b64 ? decodeURIComponent(escape(atob(b64))) : decodeURIComponent(rawResult.split(',')[1] || '');
          return resolve(sanitizeSvgToSquareDataUrl(svgText));
        } catch (err) {
          return reject(err);
        }
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported icon format. Try SVG, PNG, WebP, or JPG.'));
      img.onload = () => {
        const srcW = img.naturalWidth || img.width || 256;
        const srcH = img.naturalHeight || img.height || 256;
        const candidates = [
          { size: 256, mimeOut: 'image/png', quality: undefined, label: 'PNG • 256×256 Transparent 1:1' },
          { size: 192, mimeOut: 'image/png', quality: undefined, label: 'PNG • 192×192 Transparent 1:1' },
          { size: 128, mimeOut: 'image/png', quality: undefined, label: 'PNG • 128×128 Transparent 1:1' },
          { size: 192, mimeOut: 'image/webp', quality: 0.9, label: 'WebP • 192×192 Transparent 1:1' }
        ];

        for (const c of candidates) {
          const canvas = document.createElement('canvas');
          canvas.width = c.size;
          canvas.height = c.size;
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, c.size, c.size);
          const scale = Math.min(c.size / srcW, c.size / srcH);
          const drawW = Math.max(1, Math.round(srcW * scale));
          const drawH = Math.max(1, Math.round(srcH * scale));
          const offsetX = Math.round((c.size - drawW) / 2);
          const offsetY = Math.round((c.size - drawH) / 2);
          ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

          const out = c.quality !== undefined ? canvas.toDataURL(c.mimeOut, c.quality) : canvas.toDataURL(c.mimeOut);
          if (out.length <= 195000) {
            return resolve({ dataUrl: out, formatLabel: c.label });
          }
        }
        reject(new Error('Icon file is too detailed to fit under 195 KB. Use SVG or a simpler PNG icon.'));
      };
      img.src = rawResult;
    };
    reader.readAsDataURL(file);
  });
}

async function processPartnerLogoFileToDataUrl(file) {
  if (!file) throw new Error('No logo file selected');
  const lowerName = String(file.name || '').toLowerCase();
  const mime = String(file.type || '').toLowerCase();
  if (mime === 'image/svg+xml' || lowerName.endsWith('.svg')) {
    const text = await file.text();
    const res = sanitizeSvgToSquareDataUrl(text);
    return res.dataUrl;
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read logo file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid logo image. Try PNG, JPG, WebP, or SVG.'));
      img.onload = () => {
        const srcW = img.naturalWidth || img.width || 400;
        const srcH = img.naturalHeight || img.height || 160;
        const widths = [480, 360, 260];
        for (const maxW of widths) {
          const scale = Math.min(1, maxW / srcW);
          const w = Math.max(1, Math.round(srcW * scale));
          const h = Math.max(1, Math.round(srcH * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);

          const pngOut = canvas.toDataURL('image/png');
          if (pngOut.length <= 195000) return resolve(pngOut);

          const webpOut = canvas.toDataURL('image/webp', 0.88);
          if (webpOut.length <= 195000) return resolve(webpOut);
        }
        const fallbackScale = Math.min(1, 360 / srcW);
        const fw = Math.max(1, Math.round(srcW * fallbackScale));
        const fh = Math.max(1, Math.round(srcH * fallbackScale));
        const canvas = document.createElement('canvas');
        canvas.width = fw;
        canvas.height = fh;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, fw, fh);
        ctx.drawImage(img, 0, 0, fw, fh);
        const jpgOut = canvas.toDataURL('image/jpeg', 0.84);
        if (jpgOut.length <= 210000) return resolve(jpgOut);
        reject(new Error('Logo file is too large after compression. Please choose a smaller logo.'));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function processTeamPhotoFileToDataUrl(file) {
  if (!file) throw new Error('No profile photo selected');
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read profile photo'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file. Try JPG, PNG, or WebP.'));
      img.onload = () => {
        const srcW = img.naturalWidth || img.width || 360;
        const srcH = img.naturalHeight || img.height || 360;
        const side = Math.min(srcW, srcH);
        const sx = Math.max(0, Math.round((srcW - side) / 2));
        const sy = Math.max(0, Math.round((srcH - side) / 2));

        for (const targetSize of [360, 280, 220]) {
          const canvas = document.createElement('canvas');
          canvas.width = targetSize;
          canvas.height = targetSize;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, targetSize, targetSize);
          ctx.drawImage(img, sx, sy, side, side, 0, 0, targetSize, targetSize);

          const webpOut = canvas.toDataURL('image/webp', 0.88);
          if (webpOut.startsWith('data:image/webp') && webpOut.length <= 195000) {
            return resolve(webpOut);
          }
          const jpgOut = canvas.toDataURL('image/jpeg', 0.86);
          if (jpgOut.length <= 195000) {
            return resolve(jpgOut);
          }
        }
        reject(new Error('Profile photo is too large after compression. Please pick a smaller image.'));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ==================== FIREBASE AUTH & REAL-TIME SYNC ==================== */
function showAuthGateNotice(html, isInfo = false) {
  const el = document.getElementById('authGateNotice');
  if (!el) return;
  el.innerHTML = html;
  el.classList.toggle('info', Boolean(isInfo));
  el.classList.remove('hidden');
}

function hideAuthGateNotice() {
  const el = document.getElementById('authGateNotice');
  if (!el) return;
  el.innerHTML = '';
  el.classList.add('hidden');
  el.classList.remove('info');
}

function updateAuthUi() {
  const gateEl = document.getElementById('adminAuthGate');
  const gateLoading = document.getElementById('authGateLoading');
  const gateBody = document.getElementById('authGateBody');
  const gateSignedInActions = document.getElementById('authGateSignedInActions');
  const portalShell = document.getElementById('portalShell');

  const pillDot = document.getElementById('firebaseStatusDot');
  const pillText = document.getElementById('firebaseStatusText');
  const signOutBtn = document.getElementById('adminSignOutBtn');
  const summaryEl = document.getElementById('adminAccountSummary');

  if (!state.authChecked) {
    gateEl?.classList.remove('hidden');
    gateLoading?.classList.remove('hidden');
    gateBody?.classList.add('hidden');
    portalShell?.classList.add('hidden');
    return;
  }

  gateLoading?.classList.add('hidden');

  if (state.isLiveAdmin && state.authUser) {
    gateEl?.classList.add('hidden');
    portalShell?.classList.remove('hidden');
    pillDot?.classList.remove('offline');
    if (pillText) pillText.textContent = `Live Firestore Admin (${state.authUser.email})`;
    signOutBtn?.classList.remove('hidden');
    if (summaryEl) summaryEl.textContent = `${state.authUser.email} • Live`;
    hideNotice();
    hideAuthGateNotice();
  } else {
    gateEl?.classList.remove('hidden');
    gateBody?.classList.remove('hidden');
    portalShell?.classList.add('hidden');
    pillDot?.classList.add('offline');
    signOutBtn?.classList.add('hidden');
    if (state.authUser) {
      gateSignedInActions?.classList.remove('hidden');
    } else {
      gateSignedInActions?.classList.add('hidden');
    }
  }
}

function stopLiveListeners() {
  if (state.liveUnsubPublic) {
    state.liveUnsubPublic();
    state.liveUnsubPublic = null;
  }
  if (state.liveUnsubAdmin) {
    state.liveUnsubAdmin();
    state.liveUnsubAdmin = null;
  }
}

function startPublicListeners() {
  stopLiveListeners();
  state.liveUnsubPublic = subscribePublicDirectory({
    onTechnicians: (docs) => {
      if (docs.length) state.liveCollections.technicians = docs;
      state.publicSynced = true;
      updateAuthUi();
      renderAll();
    },
    onCategories: (docs) => {
      if (docs.length) {
        state.liveCollections.categories = docs.map((d) => ({
          ...d,
          id: d.categoryId || d.id,
          icon: categoryMeta(d.categoryId || d.id).icon,
          iconData: d.iconData || '',
          bg: categoryMeta(d.categoryId || d.id).bg
        }));
      }
      renderAll();
    },
    onBanners: (docs) => {
      if (docs.length) state.liveCollections.banners = docs;
      renderAll();
    },
    onBlogs: (docs) => {
      if (docs.length) state.liveCollections.blogs = docs;
      renderAll();
    },
    onPartners: (docs) => {
      if (docs.length) state.liveCollections.partners = docs;
      renderAll();
    },
    onTeamMembers: (docs) => {
      state.liveCollections.teamMembers = docs;
      renderAll();
    },
    onVideos: (docs) => {
      if (docs.length) state.liveCollections.promoVideos = docs;
      renderAll();
    },
    onError: () => {
      // Keep graceful preview fallback if offline
    }
  });
}

function startAdminListeners() {
  stopLiveListeners();
  const syncErrors = new Set();
  const markSynced = (colName) => {
    if (syncErrors.delete(colName) && syncErrors.size === 0) {
      hideNotice();
    }
  };
  state.liveUnsubAdmin = subscribeAdminWorkspace({
    onUsers: (docs) => {
      markSynced('users');
      state.liveCollections.users = docs;
      renderAll();
    },
    onTechnicians: (docs) => {
      markSynced('technicians');
      state.liveCollections.technicians = docs;
      renderAll();
    },
    onCategories: (docs) => {
      markSynced('categories');
      if (docs.length) {
        state.liveCollections.categories = docs.map((d) => ({
          ...d,
          id: d.categoryId || d.id,
          icon: categoryMeta(d.categoryId || d.id).icon,
          iconData: d.iconData || '',
          bg: categoryMeta(d.categoryId || d.id).bg
        }));
      }
      renderAll();
    },
    onBookings: (docs) => {
      markSynced('bookings');
      state.liveCollections.bookings = docs;
      renderAll();
    },
    onComplaints: (docs) => {
      markSynced('complaints');
      state.liveCollections.complaints = docs;
      renderAll();
    },
    onBanners: (docs) => {
      markSynced('banners');
      state.liveCollections.banners = docs;
      renderAll();
    },
    onPayments: (docs) => {
      markSynced('payments');
      state.liveCollections.payments = docs;
      renderAll();
    },
    onSubscriptions: (docs) => {
      markSynced('provider_subscriptions');
      state.liveCollections.subscriptions = docs;
      renderAll();
    },
    onSupportConversations: (docs) => {
      markSynced('support_conversations');
      const prevUnread = (state.liveCollections.supportConversations || [])
        .reduce((acc, c) => acc + Number(c.unreadCountAdmin || 0), 0);
      const nextUnread = docs.reduce((acc, c) => acc + Number(c.unreadCountAdmin || 0), 0);
      state.liveCollections.supportConversations = docs;
      if (nextUnread > prevUnread && state.adminSection !== 'support_inbox') {
        showToast('New message in Support Inbox');
      }
      renderAll();
    },
    onExpenseHeads: (docs) => {
      markSynced('expense_heads');
      state.liveCollections.expenseHeads = docs;
      renderAll();
    },
    onExpenses: (docs) => {
      markSynced('expenses');
      state.liveCollections.expenses = docs;
      renderAll();
    },
    onBlogs: (docs) => {
      markSynced('blogs');
      state.liveCollections.blogs = docs;
      renderAll();
    },
    onPartners: (docs) => {
      markSynced('business_partners');
      state.liveCollections.partners = docs;
      renderAll();
    },
    onTeamMembers: (docs) => {
      markSynced('team_members');
      state.liveCollections.teamMembers = docs;
      renderAll();
    },
    onVideos: (docs) => {
      markSynced('promo_videos');
      state.liveCollections.promoVideos = docs;
      renderAll();
    },
    onError: (col, err) => {
      syncErrors.add(col);
      const list = Array.from(syncErrors).map((c) => `<strong>${esc(c)}</strong>`).join(', ');
      showNotice(
        `<span>Firestore sync warning on ${list}: ${esc(err.message)}</span>
         <button type="button" class="btn btn-outline btn-sm" id="retryAdminSyncBtn">Refresh Token &amp; Retry</button>`,
        true
      );
      document.getElementById('retryAdminSyncBtn')?.addEventListener('click', async () => {
        const refreshed = await refreshAdminSession();
        state.authUser = refreshed;
        state.isLiveAdmin = isAdminUser(refreshed);
        updateAuthUi();
        if (state.isLiveAdmin) {
          hideNotice();
          startAdminListeners();
          showToast('Admin session refreshed');
        } else {
          showToast('Please verify email or re-sign in with admin-skillconnect@orionfx.net');
        }
      });
    }
  });
}

function startUserSupportListener(user) {
  if (state.unsubUserSupport) {
    state.unsubUserSupport();
    state.unsubUserSupport = null;
  }
  if (!user) {
    state.userSupportConversations = null;
    return;
  }
  state.unsubUserSupport = subscribeUserSupportConversations(
    user.uid,
    (docs) => {
      const prevUnread = (state.userSupportConversations || [])
        .reduce((acc, c) => acc + Number(c.unreadCountUser || 0), 0);
      const nextUnread = docs.reduce((acc, c) => acc + Number(c.unreadCountUser || 0), 0);
      state.userSupportConversations = docs;
      if (nextUnread > prevUnread && state.mobileView !== 'support') {
        showToast('New reply from SkillConnect Support');
      }
      renderAll();
    },
    () => {}
  );
}

function initFirebaseAuth() {
  subscribeAuthState((user) => {
    state.authChecked = true;
    state.authUser = user || null;
    state.isLiveAdmin = isAdminUser(user);

    if (state.isLiveAdmin) {
      state.localBlogSaved = {};
      state.localBlogDeleted = new Set();
      hideNotice();
      hideAuthGateNotice();
      startUserSupportListener(user);
      startAdminListeners();
      updateAuthUi();
      renderAll();
      showToast('Connected as Live Firebase Admin');
      return;
    }

    stopLiveListeners();
    startUserSupportListener(null);
    state.liveCollections = {
      categories: null,
      banners: null,
      technicians: null,
      users: null,
      subscriptions: null,
      payments: null,
      bookings: null,
      complaints: null,
      supportConversations: null,
      expenseHeads: null,
      expenses: null,
      blogs: null,
      partners: null,
      teamMembers: null,
      promoVideos: null
    };

    if (user) {
      const isUnverifiedAdminEmail =
        String(user.email || '').toLowerCase() === ADMIN_EMAIL && !user.emailVerified;
      if (isUnverifiedAdminEmail) {
        showAuthGateNotice(
          `<span>Signed in as <strong>${esc(user.email)}</strong>, but email verification is pending. Verify your email to unlock the Admin Console.</span>
           <div style="display:flex;gap:8px;flex-wrap:wrap;">
             <button type="button" class="btn btn-outline btn-sm" id="sendAdminVerifyBtn">Send Verification Email</button>
             <button type="button" class="btn btn-primary btn-sm" id="refreshVerifyStateBtn">I've Verified — Refresh</button>
           </div>`,
          true
        );
        document.getElementById('sendAdminVerifyBtn')?.addEventListener('click', async () => {
          await sendAdminVerificationEmail(user);
          showToast(`Verification link sent to ${user.email}`);
        });
        document.getElementById('refreshVerifyStateBtn')?.addEventListener('click', async () => {
          const refreshed = await refreshAdminSession();
          state.authUser = refreshed;
          state.isLiveAdmin = isAdminUser(refreshed);
          updateAuthUi();
          if (state.isLiveAdmin) {
            hideAuthGateNotice();
            startAdminListeners();
            renderAll();
            showToast('Connected as Live Firebase Admin');
          } else {
            showToast('Email verification not confirmed yet. Click the link in your inbox first.');
          }
        });
      } else {
        showAuthGateNotice(
          `<span>Signed in as <strong>${esc(user.email)}</strong>, which does not have Admin Console access. Sign out and sign in with an authorized administrator account (such as <strong>${esc(ADMIN_EMAIL)}</strong>).</span>`
        );
      }
    } else {
      hideAuthGateNotice();
    }

    updateAuthUi();
  });
}

async function handleGoogleSignIn() {
  hideAuthGateNotice();
  try {
    await signInAdminWithGoogle();
  } catch (err) {
    const code = err?.code || '';
    if (code === 'auth/unauthorized-domain') {
      const host = window.location.hostname || 'www.skillconnect.orionfx.net';
      showAuthGateNotice(
        `<div><strong>Google Sign-In domain authorization needed:</strong> Add <code>${esc(host)}</code> in <strong>Firebase Console &rarr; Authentication &rarr; Settings &rarr; Authorized domains</strong>, or sign in with your Admin Email &amp; Password above.</div>
         <button type="button" class="btn btn-outline btn-sm" id="copyAuthDomainBtn">Copy ${esc(host)}</button>`,
        true
      );
      document.getElementById('copyAuthDomainBtn')?.addEventListener('click', () => {
        navigator.clipboard?.writeText(host);
        showToast(`Copied ${host}`);
      });
    } else if (code !== 'auth/popup-closed-by-user') {
      showAuthGateNotice(`Google Sign-In failed: ${esc(err.message || code)}`);
    }
  }
}

async function handleGateEmailLoginSubmit(e) {
  e.preventDefault();
  hideAuthGateNotice();
  const submitBtn = document.getElementById('gateEmailSubmitBtn');
  const emailVal = document.getElementById('gateLoginEmail')?.value?.trim() || '';
  const passVal = document.getElementById('gateLoginPassword')?.value || '';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';
  }
  try {
    await signInAdminWithEmailPassword(emailVal, passVal);
    const pwInput = document.getElementById('gateLoginPassword');
    if (pwInput) pwInput.value = '';
  } catch (err) {
    showAuthGateNotice(
      esc(err?.message || 'Sign-in failed. Verify your Admin email and password.')
    );
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sign In to Admin Console';
    }
  }
}

/* ==================== ADMIN MODALS ==================== */
function openAdminModal(html) {
  const backdrop = document.getElementById('adminModalBackdrop');
  const card = document.getElementById('adminModalCard');
  card.innerHTML = html;
  backdrop.classList.remove('hidden');
}

function closeAdminModal() {
  document.getElementById('adminModalBackdrop').classList.add('hidden');
}

/* ==================== ADMIN ACTIONS (LIVE FIRESTORE + LOCAL PREVIEW) ==================== */
async function performReviewAccount(tech, status, verifiedBadge, listed, remarks) {
  if (state.isLiveAdmin) {
    await reviewTechnicianAccount({
      techId: tech.userId || tech.id,
      verificationStatus: status,
      verifiedBadge,
      adminRemarks: remarks,
      listed
    });
  } else {
    const idx = state.data.technicians.findIndex((t) => (t.userId || t.id) === (tech.userId || tech.id));
    if (idx >= 0) {
      state.data.technicians[idx] = {
        ...state.data.technicians[idx],
        verificationStatus: status,
        verifiedBadge,
        listed,
        adminRemarks: remarks
      };
      persistLocal();
    }
  }
  showToast(`${tech.fullName}: ${status}`);
  renderAll();
}

async function performSaveBanner(bannerPayload) {
  if (state.isLiveAdmin) {
    await savePromoBanner(bannerPayload);
  } else {
    const id = bannerPayload.bannerId || `banner_${Date.now()}`;
    const idx = state.data.banners.findIndex((b) => b.bannerId === id);
    const record = { ...bannerPayload, bannerId: id };
    if (idx >= 0) state.data.banners[idx] = record;
    else state.data.banners.push(record);
    persistLocal();
  }
  showToast('Banner saved & synced to Mobile Preview');
  renderAll();
}

async function performDeleteBanner(bannerId) {
  if (state.isLiveAdmin) {
    await deletePromoBanner(bannerId);
  } else {
    state.data.banners = state.data.banners.filter((b) => b.bannerId !== bannerId);
    persistLocal();
  }
  showToast('Banner deleted');
  renderAll();
}

async function performSaveBlogPost(blogPayload) {
  const isNew = blogPayload?.isNew === true;
  const normalized = normalizeBlogRecord(blogPayload);
  if (state.isLiveAdmin) {
    await saveBlogPostAdmin({ ...normalized, isNew });
    showToast(`Blog post "${normalized.title}" saved to Firestore`);
  } else {
    if (!Array.isArray(state.data.blogs)) state.data.blogs = [];
    const idx = state.data.blogs.findIndex((b) => (b.blogId || b.id) === normalized.blogId);
    if (idx >= 0) state.data.blogs[idx] = normalized;
    else state.data.blogs.push(normalized);

    state.localBlogSaved[normalized.blogId] = normalized;
    state.localBlogDeleted?.delete(normalized.blogId);
    if (Array.isArray(state.liveCollections.blogs)) {
      const liveIdx = state.liveCollections.blogs.findIndex((b) => (b.blogId || b.id) === normalized.blogId);
      if (liveIdx >= 0) state.liveCollections.blogs[liveIdx] = normalized;
      else state.liveCollections.blogs.push(normalized);
    }

    persistLocal();
    showToast(`Saved "${normalized.title}" locally (Sign in as Admin to publish live)`);
  }
  renderAll();
}

async function performDeleteBlogPost(blogId) {
  if (state.isLiveAdmin) {
    await deleteBlogPostAdmin(blogId);
  } else {
    state.data.blogs = (state.data.blogs || []).filter((b) => (b.blogId || b.id) !== blogId);
    delete state.localBlogSaved[blogId];
    state.localBlogDeleted?.add(blogId);
    if (Array.isArray(state.liveCollections.blogs)) {
      state.liveCollections.blogs = state.liveCollections.blogs.filter((b) => (b.blogId || b.id) !== blogId);
    }
    persistLocal();
  }
  showToast('Blog post deleted');
  renderAll();
}

async function performSavePartner(partnerPayload) {
  const normalized = normalizePartnerRecord(partnerPayload);
  if (state.isLiveAdmin) {
    await saveBusinessPartnerAdmin(normalized);
  } else {
    if (!Array.isArray(state.data.partners)) state.data.partners = [];
    const idx = state.data.partners.findIndex((p) => (p.partnerId || p.id) === normalized.partnerId);
    if (idx >= 0) state.data.partners[idx] = normalized;
    else state.data.partners.push(normalized);
    persistLocal();
  }
  showToast(`Partner "${normalized.name}" saved`);
  renderAll();
}

async function performDeletePartner(partnerId) {
  if (state.isLiveAdmin) {
    await deleteBusinessPartnerAdmin(partnerId);
  } else {
    state.data.partners = (state.data.partners || []).filter((p) => (p.partnerId || p.id) !== partnerId);
    persistLocal();
  }
  showToast('Business partner deleted');
  renderAll();
}

async function performSaveTeamMember(memberPayload) {
  const normalized = normalizeTeamMemberRecord(memberPayload);
  if (state.isLiveAdmin) {
    await saveTeamMemberAdmin(normalized);
  } else {
    if (!Array.isArray(state.data.teamMembers)) state.data.teamMembers = [];
    const idx = state.data.teamMembers.findIndex((m) => (m.memberId || m.id) === normalized.memberId);
    if (idx >= 0) state.data.teamMembers[idx] = normalized;
    else state.data.teamMembers.push(normalized);
    persistLocal();
  }
  showToast(`Team member "${normalized.name}" saved`);
  renderAll();
}

async function performDeleteTeamMember(memberId) {
  if (state.isLiveAdmin) {
    await deleteTeamMemberAdmin(memberId);
  } else {
    state.data.teamMembers = (state.data.teamMembers || []).filter((m) => (m.memberId || m.id) !== memberId);
    persistLocal();
  }
  showToast('Team member deleted');
  renderAll();
}

async function performSavePromoVideo(videoPayload) {
  const normalized = normalizeVideoRecord(videoPayload);
  if (state.isLiveAdmin) {
    await savePromoVideoAdmin(normalized);
  } else {
    if (!Array.isArray(state.data.promoVideos)) state.data.promoVideos = [];
    const idx = state.data.promoVideos.findIndex((v) => (v.videoId || v.id) === normalized.videoId);
    if (idx >= 0) state.data.promoVideos[idx] = normalized;
    else state.data.promoVideos.push(normalized);
    persistLocal();
  }
  showToast(`Video "${normalized.title}" saved`);
  renderAll();
}

async function performDeletePromoVideo(videoId, storagePath = '') {
  if (state.isLiveAdmin) {
    await deletePromoVideoAdmin(videoId, storagePath);
  } else {
    state.data.promoVideos = (state.data.promoVideos || []).filter((v) => (v.videoId || v.id) !== videoId);
    persistLocal();
  }
  showToast('Promotional video deleted');
  renderAll();
}

async function performApproveRenewal({
  userId,
  providerName,
  providerPhone,
  months = 1,
  amountPkr = 499,
  paymentMethod = 'JazzCash',
  transactionRef = '',
  adminRemarks = 'Old account renewal approved by Admin'
}) {
  const cleanId = userId;
  if (state.isLiveAdmin) {
    let payId = '';
    const linkedPending = getPayments().find(
      (p) => p.userId === cleanId && p.status === 'PENDING'
    );
    if (linkedPending) {
      await approvePaymentAndRenewal({
        payment: linkedPending,
        monthsToAdd: months,
        adminRemarks,
        alsoApproveTechnician: true
      });
      payId = linkedPending.paymentId || linkedPending.id;
    } else {
      await saveRenewalDecision({
        userId: cleanId,
        providerName,
        providerPhone,
        tier: 'PRO',
        renewalStatus: 'ACTIVE',
        monthsToAdd: months,
        lastPaymentId: payId,
        lastPaymentAmount: amountPkr,
        approvedByAdmin: true,
        adminRemarks,
        alsoReapproveTech: true
      });
    }
  } else {
    const now = Date.now();
    const subs = state.data.subscriptions;
    const idx = subs.findIndex((s) => s.userId === cleanId);
    const prevExpiry = idx >= 0 ? Number(subs[idx].renewalExpiresAtMillis || 0) : 0;
    const newExpiry = Math.max(now, prevExpiry) + Math.max(1, months) * 30 * DAY_MS;

    const linked = state.data.payments.find((p) => p.userId === cleanId && p.status === 'PENDING');
    if (linked) {
      linked.status = 'APPROVED';
      linked.adminRemarks = adminRemarks;
    }

    const updatedSub = {
      id: cleanId,
      userId: cleanId,
      providerName,
      providerPhone,
      tier: 'PRO',
      renewalStatus: 'ACTIVE',
      renewalExpiresAtMillis: newExpiry,
      lastPaymentId: linked?.paymentId || transactionRef || `ren_${Date.now()}`,
      lastPaymentAmount: Number(amountPkr) || 499,
      approvedByAdmin: true,
      adminRemarks
    };

    if (idx >= 0) subs[idx] = updatedSub;
    else subs.unshift(updatedSub);

    const techIdx = state.data.technicians.findIndex((t) => (t.userId || t.id) === cleanId);
    if (techIdx >= 0) {
      state.data.technicians[techIdx].verificationStatus = 'APPROVED';
      state.data.technicians[techIdx].verifiedBadge = true;
      state.data.technicians[techIdx].listed = true;
      state.data.technicians[techIdx].adminRemarks = adminRemarks;
    }
    persistLocal();
  }
  showToast(`Renewal approved for ${providerName} (+${months} mo)`);
  renderAll();
}

async function performRejectRenewal(sub, adminRemarks) {
  const cleanId = sub.userId || sub.id;
  if (state.isLiveAdmin) {
    await saveRenewalDecision({
      userId: cleanId,
      providerName: sub.providerName,
      providerPhone: sub.providerPhone,
      tier: sub.tier || 'FREE',
      renewalStatus: 'EXPIRED',
      monthsToAdd: 0,
      lastPaymentId: sub.lastPaymentId || '',
      lastPaymentAmount: sub.lastPaymentAmount || 0,
      approvedByAdmin: false,
      adminRemarks,
      alsoReapproveTech: false
    });
  } else {
    const idx = state.data.subscriptions.findIndex((s) => s.userId === cleanId);
    if (idx >= 0) {
      state.data.subscriptions[idx].renewalStatus = 'EXPIRED';
      state.data.subscriptions[idx].approvedByAdmin = false;
      state.data.subscriptions[idx].adminRemarks = adminRemarks;
      persistLocal();
    }
  }
  showToast(`Renewal marked expired for ${sub.providerName}`);
  renderAll();
}

async function performRecordPayment(payload, approveImmediately) {
  if (state.isLiveAdmin) {
    const paymentId = await createOrUpdatePayment({
      ...payload,
      status: approveImmediately ? 'APPROVED' : 'PENDING'
    });
    if (approveImmediately) {
      await approvePaymentAndRenewal({
        payment: { ...payload, paymentId, id: paymentId },
        monthsToAdd: Number(payload.billingPeriodMonths) || 1,
        adminRemarks: payload.adminRemarks || 'Payment verified & activated by Admin',
        alsoApproveTechnician: true
      });
    }
  } else {
    const paymentId = payload.paymentId || `pay_${Date.now()}`;
    const record = {
      ...payload,
      id: paymentId,
      paymentId,
      status: approveImmediately ? 'APPROVED' : 'PENDING',
      createdAtMillis: Date.now()
    };
    state.data.payments.unshift(record);
    if (approveImmediately) {
      await performApproveRenewal({
        userId: payload.userId,
        providerName: payload.providerName,
        providerPhone: payload.providerPhone,
        months: Number(payload.billingPeriodMonths) || 1,
        amountPkr: Number(payload.amountPkr) || 499,
        transactionRef: payload.transactionRef,
        adminRemarks: payload.adminRemarks || 'Payment verified & Pro activated'
      });
      return;
    }
    persistLocal();
  }
  showToast(approveImmediately ? 'Payment approved & account activated' : 'Payment logged as Pending');
  renderAll();
}

async function performPaymentDecision(payment, newStatus, remarks) {
  const months = Math.max(1, Number(payment.billingPeriodMonths) || 1);
  if (newStatus === 'APPROVED') {
    if (state.isLiveAdmin) {
      await approvePaymentAndRenewal({
        payment,
        monthsToAdd: months,
        adminRemarks: remarks || 'Payment verified & approved by Admin',
        alsoApproveTechnician: true
      });
    } else {
      const idx = state.data.payments.findIndex((p) => (p.paymentId || p.id) === (payment.paymentId || payment.id));
      if (idx >= 0) {
        state.data.payments[idx].status = 'APPROVED';
        state.data.payments[idx].adminRemarks = remarks;
      }
      await performApproveRenewal({
        userId: payment.userId,
        providerName: payment.providerName,
        providerPhone: payment.providerPhone,
        months,
        amountPkr: payment.amountPkr,
        transactionRef: payment.transactionRef,
        adminRemarks: remarks || 'Payment verified & renewal approved'
      });
      return;
    }
    showToast(`Approved Rs. ${payment.amountPkr} from ${payment.providerName}`);
  } else {
    if (state.isLiveAdmin) {
      await createOrUpdatePayment({
        ...payment,
        status: newStatus,
        adminRemarks: remarks
      });
    } else {
      const idx = state.data.payments.findIndex((p) => (p.paymentId || p.id) === (payment.paymentId || payment.id));
      if (idx >= 0) {
        state.data.payments[idx].status = newStatus;
        state.data.payments[idx].adminRemarks = remarks;
        persistLocal();
      }
    }
    showToast(`Payment marked ${newStatus}`);
  }
  renderAll();
}

/* ==================== ADMIN CONSOLE MODAL FORMS ==================== */
async function openInspectAccountModal(techId) {
  const tech = getTechnicians().find((t) => (t.userId || t.id) === techId);
  if (!tech) return;

  openAdminModal(`
    <div class="modal-header">
      <h3>Inspect Skill Person Account</h3>
      <button type="button" class="modal-close-btn" id="closeAdminModalBtn">&times;</button>
    </div>
    <p style="margin:0;color:#64748b;font-size:13px;">Loading verification records...</p>
  `);
  document.getElementById('closeAdminModalBtn')?.addEventListener('click', closeAdminModal);

  let verifDoc = null;
  if (state.isLiveAdmin) {
    try {
      verifDoc = await fetchVerificationDoc(tech.userId || tech.id);
    } catch {
      verifDoc = null;
    }
  }

  const cnic = verifDoc?.cnicNumber || tech.cnicNumber || 'Provided in app enrollment';
  const cat = categoryMeta(tech.categoryId);

  openAdminModal(`
    <div class="modal-header">
      <div>
        <h3 style="margin:0;">${esc(tech.fullName)}</h3>
        <span class="badge ${statusBadgeClass(tech.verificationStatus)}" style="margin-top:4px;">${esc(tech.verificationStatus)}</span>
      </div>
      <button type="button" class="modal-close-btn" id="closeAdminModalBtn">&times;</button>
    </div>

    <div class="form-grid-2" style="background:#f8fafc;padding:12px;border-radius:12px;border:1px solid #e2e8f0;font-size:12.5px;">
      <div><strong>Category:</strong> ${esc(cat.name)} (${esc(tech.subcategory || 'General')})</div>
      <div><strong>Phone:</strong> ${esc(tech.contactPhone)}</div>
      <div><strong>Working Area:</strong> ${esc(tech.workingArea)} (${esc(tech.serviceRadiusKm || 15)} km)</div>
      <div><strong>Visit Charge:</strong> ${esc(tech.visitCharge)}</div>
      <div><strong>CNIC Number:</strong> ${esc(cnic)}</div>
      <div><strong>Experience:</strong> ${esc(tech.yearsExperience || 0)} years</div>
    </div>

    <div style="font-size:12.5px;color:#334155;">
      <strong>Expertise &amp; Bio:</strong> ${esc(tech.expertise)} — ${esc(tech.bio || '')}
    </div>

    ${
      verifDoc?.cnicPhotoData || verifDoc?.cnicBackPhotoData || verifDoc?.certificatePhotoData
        ? `<div class="form-grid-2">
            ${verifDoc.cnicPhotoData ? `<div><div style="font-size:11px;font-weight:700;margin-bottom:4px;">CNIC Front</div><img src="${esc(verifDoc.cnicPhotoData)}" class="doc-preview-img" alt="CNIC Front"/></div>` : ''}
            ${verifDoc.cnicBackPhotoData ? `<div><div style="font-size:11px;font-weight:700;margin-bottom:4px;">CNIC Back</div><img src="${esc(verifDoc.cnicBackPhotoData)}" class="doc-preview-img" alt="CNIC Back"/></div>` : ''}
            ${verifDoc.certificatePhotoData ? `<div><div style="font-size:11px;font-weight:700;margin-bottom:4px;">Trade Certificate</div><img src="${esc(verifDoc.certificatePhotoData)}" class="doc-preview-img" alt="Certificate"/></div>` : ''}
          </div>`
        : `<div style="padding:10px;border-radius:10px;background:#f8fafc;border:1px dashed #cbd5e1;font-size:12px;color:#64748b;">
             ${state.isLiveAdmin ? 'No uploaded CNIC image attachment on this record.' : 'CNIC front/back & certificate images load directly from Firestore when signed in as Admin.'}
           </div>`
    }

    <label class="field-label">
      Admin Verification Remarks
      <input type="text" id="inspectRemarksInput" class="field-input" value="${esc(tech.adminRemarks || '')}" placeholder="e.g., CNIC & phone verified by Admin"/>
    </label>

    <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;">
      <button type="button" class="btn btn-danger" id="modalRejectAccBtn">Reject Account</button>
      <button type="button" class="btn btn-outline" id="modalApproveBasicBtn">Approve (Listed)</button>
      <button type="button" class="btn btn-success" id="modalApproveVerifyBtn">Approve &amp; Verified Badge</button>
    </div>
  `);

  document.getElementById('closeAdminModalBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('modalApproveVerifyBtn')?.addEventListener('click', async () => {
    const remarks = document.getElementById('inspectRemarksInput').value.trim() || 'Verified & approved by Admin';
    await performReviewAccount(tech, 'APPROVED', true, true, remarks);
    closeAdminModal();
  });
  document.getElementById('modalApproveBasicBtn')?.addEventListener('click', async () => {
    const remarks = document.getElementById('inspectRemarksInput').value.trim() || 'Approved by Admin';
    await performReviewAccount(tech, 'APPROVED', false, true, remarks);
    closeAdminModal();
  });
  document.getElementById('modalRejectAccBtn')?.addEventListener('click', async () => {
    const remarks = document.getElementById('inspectRemarksInput').value.trim() || 'Incomplete CNIC or details';
    await performReviewAccount(tech, 'REJECTED', false, false, remarks);
    closeAdminModal();
  });
}

function openBannerEditorModal(existingBanner = null) {
  const b = existingBanner || {
    bannerId: '',
    placement: state.bannerPlacementTab === 'CATEGORY' ? 'CATEGORY' : 'HOME',
    categoryId: state.bannerPlacementTab === 'CATEGORY' ? state.bannerCategoryFilter : 'all',
    eyebrow: 'SkillConnect Special',
    headline: '',
    description: '',
    ctaLabel: 'Explore Now',
    ctaAction: 'explore_services',
    imageData: 'assets/images/mobile/img_hero_technician.jpg',
    active: true,
    sortOrder: getBanners().length + 1
  };

  let currentImg = b.imageData || 'assets/images/mobile/img_hero_technician.jpg';
  const catOptions = [
    '<option value="all">All Categories (Every Category Page)</option>',
    ...getCategories().map(
      (c) => `<option value="${esc(c.id)}" ${b.categoryId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`
    )
  ].join('');

  openAdminModal(`
    <div class="modal-header">
      <h3>${existingBanner ? 'Edit Promotional Banner' : 'Add Banner (Main Page or Category Page)'}</h3>
      <button type="button" class="modal-close-btn" id="closeAdminModalBtn">&times;</button>
    </div>

    <div class="banner-mini-preview" id="modalBannerLivePreview">
      <img src="${esc(resolveAdminAssetUrl(currentImg))}" alt="Banner Preview" class="banner-mini-img" id="modalBannerImgTag"/>
      <div class="banner-mini-text">
        <div class="banner-mini-eyebrow" id="modalPrevEyebrow">${esc(b.eyebrow)}</div>
        <div class="banner-mini-title" id="modalPrevHeadline">${esc(b.headline || 'Your Banner Headline')}</div>
        <div class="banner-mini-desc" id="modalPrevDesc">${esc(b.description || 'Short promotional description appears here.')}</div>
      </div>
      <span class="banner-mini-cta" id="modalPrevCta">${esc(b.ctaLabel || 'Explore Now')} &rarr;</span>
    </div>

    <form id="bannerEditorForm" style="display:flex;flex-direction:column;gap:10px;">
      <div class="form-grid-2">
        <label class="field-label">
          Placement
          <select id="bPlacement" class="field-input">
            <option value="HOME" ${b.placement === 'HOME' ? 'selected' : ''}>Main Page (Home Bottom Banner)</option>
            <option value="CATEGORY" ${b.placement === 'CATEGORY' ? 'selected' : ''}>Category Pages (Bottom Slider)</option>
          </select>
        </label>
        <label class="field-label" id="bCategoryWrap">
          Target Category
          <select id="bCategoryId" class="field-input">${catOptions}</select>
        </label>
      </div>

      <div class="form-grid-2">
        <label class="field-label">
          Eyebrow Label (Gold text)
          <input type="text" id="bEyebrow" class="field-input" value="${esc(b.eyebrow)}" maxlength="80" placeholder="e.g., Find Skilled Professionals" />
        </label>
        <label class="field-label">
          CTA Button Text
          <input type="text" id="bCtaLabel" class="field-input" value="${esc(b.ctaLabel)}" maxlength="40" required placeholder="e.g., Explore Services" />
        </label>
      </div>

      <label class="field-label">
        Headline *
        <input type="text" id="bHeadline" class="field-input" value="${esc(b.headline)}" maxlength="120" required placeholder="e.g., Need an Emergency Electrician?" />
      </label>

      <label class="field-label">
        Description
        <textarea id="bDescription" class="field-input" rows="2" maxlength="240" placeholder="Short description shown on banner...">${esc(b.description)}</textarea>
      </label>

      <div class="form-grid-2">
        <label class="field-label">
          CTA Navigation Target
          <select id="bCtaAction" class="field-input">
            <option value="explore_services" ${b.ctaAction === 'explore_services' ? 'selected' : ''}>Explore Services / Categories</option>
            <option value="map" ${b.ctaAction === 'map' ? 'selected' : ''}>Nearby Radar Map</option>
            <option value="subscription" ${b.ctaAction === 'subscription' ? 'selected' : ''}>My Subscription (Pro Rs. 499)</option>
            <option value="prohub" ${b.ctaAction === 'prohub' ? 'selected' : ''}>Pro Hub (Join SkillConnect)</option>
          </select>
        </label>
        <label class="field-label">
          Sort Order &amp; Visibility
          <div style="display:flex;gap:8px;align-items:center;">
            <input type="number" id="bSortOrder" class="field-input" min="1" max="999" value="${Number(b.sortOrder) || 1}" style="width:86px;" />
            <label style="display:flex;align-items:center;gap:6px;font-size:12.5px;">
              <input type="checkbox" id="bActive" ${b.active !== false ? 'checked' : ''} /> Active
            </label>
          </div>
        </label>
      </div>

      <div>
        <div style="font-size:12px;font-weight:600;color:#334155;margin-bottom:6px;">Choose Mobile Artwork Preset or Upload Custom Banner Photo</div>
        <div class="preset-thumb-row" id="bannerPresetsRow">
          ${BANNER_PRESET_IMAGES.map(
            (p) => `<button type="button" class="preset-thumb-btn ${currentImg === p.path ? 'active' : ''}" data-preset="${esc(p.path)}" title="${esc(p.label)}">
                      <img src="${esc(resolveAdminAssetUrl(p.path))}" alt="${esc(p.label)}"/>
                    </button>`
          ).join('')}
        </div>
        <input type="file" id="bImageUpload" accept="image/*" style="margin-top:8px;font-size:12px;" />
      </div>

      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:6px;">
        <button type="button" class="btn btn-outline" id="cancelBannerModalBtn">Cancel</button>
        <button type="submit" class="btn btn-primary">${existingBanner ? 'Save Banner Changes' : 'Publish Banner'}</button>
      </div>
    </form>
  `);

  const syncPreview = () => {
    const placement = document.getElementById('bPlacement').value;
    document.getElementById('bCategoryWrap').style.opacity = placement === 'HOME' ? '0.45' : '1';
    document.getElementById('bCategoryId').disabled = placement === 'HOME';
    document.getElementById('modalPrevEyebrow').textContent = document.getElementById('bEyebrow').value || '';
    document.getElementById('modalPrevHeadline').textContent = document.getElementById('bHeadline').value || 'Your Banner Headline';
    document.getElementById('modalPrevDesc').textContent = document.getElementById('bDescription').value || '';
    document.getElementById('modalPrevCta').textContent = `${document.getElementById('bCtaLabel').value || 'Explore'} →`;
    document.getElementById('modalBannerImgTag').src = resolveAdminAssetUrl(currentImg);
  };

  syncPreview();
  ['bPlacement', 'bEyebrow', 'bHeadline', 'bDescription', 'bCtaLabel'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', syncPreview);
    document.getElementById(id)?.addEventListener('change', syncPreview);
  });

  document.querySelectorAll('#bannerPresetsRow .preset-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentImg = btn.dataset.preset;
      document.querySelectorAll('#bannerPresetsRow .preset-thumb-btn').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      syncPreview();
    });
  });

  document.getElementById('bImageUpload')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      currentImg = await compressImageFileToDataUrl(file);
      document.querySelectorAll('#bannerPresetsRow .preset-thumb-btn').forEach((x) => x.classList.remove('active'));
      syncPreview();
      showToast('Custom image compressed & loaded');
    } catch (err) {
      showToast(err.message);
    }
  });

  document.getElementById('closeAdminModalBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('cancelBannerModalBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('bannerEditorForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const placement = document.getElementById('bPlacement').value;
    await performSaveBanner({
      bannerId: b.bannerId || `banner_${Date.now()}`,
      placement,
      categoryId: placement === 'HOME' ? 'all' : document.getElementById('bCategoryId').value,
      eyebrow: document.getElementById('bEyebrow').value.trim(),
      headline: document.getElementById('bHeadline').value.trim(),
      description: document.getElementById('bDescription').value.trim(),
      ctaLabel: document.getElementById('bCtaLabel').value.trim(),
      ctaAction: document.getElementById('bCtaAction').value,
      imageData: currentImg,
      active: document.getElementById('bActive').checked,
      sortOrder: Math.max(1, Number(document.getElementById('bSortOrder').value) || 1)
    });
    closeAdminModal();
  });
}

function openBlogEditorModal(existingBlog = null) {
  const rawNormalized = existingBlog
    ? normalizeBlogRecord(existingBlog)
    : normalizeBlogRecord({
        blogId: `blog_${Date.now()}`,
        title: '',
        titleUr: '',
        category: 'Solar & Electrical',
        categoryUr: BLOG_CATEGORY_LABELS_UR['Solar & Electrical'] || '',
        excerpt: '',
        excerptUr: '',
        imageData: BLOG_PRESET_IMAGES[0].path,
        imageAlt: '',
        imageAltUr: '',
        content: '## Introduction\n\nWrite helpful insights for SkillConnect readers here.\n\n## Key Steps\n\n- Practical point 1\n- Practical point 2',
        contentUr: '',
        highlightsUr: [],
        seoTitle: '',
        seoTitleUr: '',
        metaDescription: '',
        metaDescriptionUr: '',
        slug: '',
        focusKeywords: '',
        focusKeywordsUr: '',
        canonicalUrl: '',
        tags: [],
        tagsUr: [],
        author: 'SkillConnect Editorial Team',
        authorUr: '',
        date: new Date().toISOString().slice(0, 10),
        readTime: '4 min read',
        readTimeUr: '',
        status: 'PUBLISHED',
        featuredOnHome: true,
        allowIndexing: true,
        sortOrder: getBlogs().length + 1
      });

  const staticUrFallback = existingBlog
    ? DEFAULT_BLOG_URDU_MAP[rawNormalized.blogId] || DEFAULT_BLOG_URDU_MAP[rawNormalized.slug] || {}
    : {};
  const b = {
    ...rawNormalized,
    titleUr: rawNormalized.titleUr || staticUrFallback.titleUr || '',
    categoryUr:
      rawNormalized.categoryUr ||
      staticUrFallback.categoryUr ||
      BLOG_CATEGORY_LABELS_UR[rawNormalized.category] ||
      '',
    excerptUr: rawNormalized.excerptUr || staticUrFallback.excerptUr || '',
    imageAltUr: rawNormalized.imageAltUr || staticUrFallback.imageAltUr || '',
    contentUr: rawNormalized.contentUr || sectionsToArticleContent(staticUrFallback.sectionsUr || []),
    highlightsUr:
      Array.isArray(rawNormalized.highlightsUr) && rawNormalized.highlightsUr.length
        ? rawNormalized.highlightsUr
        : staticUrFallback.highlightsUr || [],
    seoTitleUr: rawNormalized.seoTitleUr || staticUrFallback.seoTitleUr || '',
    metaDescriptionUr: rawNormalized.metaDescriptionUr || staticUrFallback.metaDescriptionUr || '',
    focusKeywordsUr: rawNormalized.focusKeywordsUr || staticUrFallback.focusKeywordsUr || '',
    tagsUr:
      Array.isArray(rawNormalized.tagsUr) && rawNormalized.tagsUr.length
        ? rawNormalized.tagsUr
        : staticUrFallback.tagsUr || [],
    authorUr: rawNormalized.authorUr || staticUrFallback.authorUr || '',
    readTimeUr: rawNormalized.readTimeUr || staticUrFallback.readTimeUr || ''
  };

  let currentImg = b.imageData || BLOG_PRESET_IMAGES[0].path;
  let slugEditedManually = Boolean(existingBlog);
  let seoTitleEditedManually = Boolean(existingBlog && existingBlog.seoTitle);
  let seoTitleUrEditedManually = Boolean(b.seoTitleUr);
  let categoryUrEditedManually = Boolean(
    b.categoryUr && b.categoryUr !== (BLOG_CATEGORY_LABELS_UR[b.category] || '')
  );
  let serpPreviewLang = 'en';

  const CUSTOM_BLOG_CAT_KEY = 'skillconnect_custom_blog_categories';
  const readSavedCustomCats = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(CUSTOM_BLOG_CAT_KEY) || '[]');
      return Array.isArray(parsed) ? parsed.map((x) => String(x || '').trim()).filter(Boolean) : [];
    } catch (_) {
      return [];
    }
  };
  const saveCustomCat = (catName) => {
    const clean = String(catName || '').trim().slice(0, 60);
    if (clean.length < 2) return '';
    try {
      const existing = readSavedCustomCats();
      if (!existing.some((c) => c.toLowerCase() === clean.toLowerCase())) {
        existing.push(clean);
        localStorage.setItem(CUSTOM_BLOG_CAT_KEY, JSON.stringify(existing));
      }
    } catch (_) {}
    return clean;
  };

  const categoryChoices = [];
  const pushUniqueCategory = (cat) => {
    const clean = String(cat || '').trim();
    if (!clean || clean === 'All') return;
    if (!categoryChoices.some((c) => c.toLowerCase() === clean.toLowerCase())) {
      categoryChoices.push(clean);
    }
  };
  BLOG_CATEGORIES.forEach(pushUniqueCategory);
  readSavedCustomCats().forEach(pushUniqueCategory);
  getBlogs().forEach((item) => pushUniqueCategory(item.category));
  pushUniqueCategory(b.category);

  openAdminModal(`
    <div class="modal-header">
      <h3>${existingBlog ? 'Edit Blog Article &amp; SEO (EN + اردو)' : 'Create New Blog Article (EN + اردو)'}</h3>
      <button type="button" class="modal-close-btn" id="closeAdminModalBtn">&times;</button>
    </div>

    <form id="blogEditorForm" novalidate style="display:flex;flex-direction:column;gap:14px;">
      ${
        state.isLiveAdmin
          ? ''
          : `<div style="background:#fffbeb;border:1px solid #fde68a;color:#78350f;padding:10px 12px;border-radius:10px;font-size:12px;font-weight:600;">
              Preview Mode active: New blogs will save to your browser preview only until you sign in with <strong>admin-skillconnect@orionfx.net</strong>.
            </div>`
      }
      <!-- A. CORE BLOG FIELDS (ENGLISH + URDU) -->
      <div class="admin-blog-fieldset">
        <div class="admin-blog-fieldset-title">1. Blog Content &amp; Featured Media (English + اردو)</div>

        <div class="form-grid-2">
          <label class="field-label">
            <span>Blog Title (English) *</span>
            <input type="text" id="blogTitleInput" class="field-input" value="${esc(b.title)}" minlength="2" maxlength="180" required placeholder="e.g., 5 Checks Before Booking an Electrician" />
          </label>
          <label class="field-label">
            <span>Blog Title (Urdu — اردو عنوان)</span>
            <input type="text" id="blogTitleUrInput" class="field-input" dir="rtl" value="${esc(b.titleUr)}" maxlength="200" placeholder="مثلاً: الیکٹریشن بک کرنے سے پہلے 5 اہم نکات" />
          </label>
        </div>

        <div class="form-grid-2">
          <div class="field-label">
            <label for="blogCategorySelect">Blog Category (English) *</label>
            <div class="blog-cat-select-row">
              <select id="blogCategorySelect" class="field-input">
                ${categoryChoices
                  .map((cat) => `<option value="${esc(cat)}" ${b.category === cat ? 'selected' : ''}>${esc(cat)}</option>`)
                  .join('')}
                <option value="__ADD_NEW__">+ Add New Category...</option>
              </select>
              <button type="button" class="btn btn-outline btn-sm" id="toggleNewBlogCatBtn" title="Add New Blog Category">+ New</button>
            </div>
            <div id="newBlogCatRow" class="blog-cat-new-row hidden">
              <input type="text" id="newBlogCatInput" class="field-input" maxlength="60" placeholder="New category (e.g., AC &amp; HVAC Tips)" />
              <button type="button" class="btn btn-primary btn-sm" id="confirmNewBlogCatBtn">Add</button>
              <button type="button" class="btn btn-outline btn-sm" id="cancelNewBlogCatBtn" aria-label="Cancel new category">&times;</button>
            </div>
          </div>
          <label class="field-label">
            <span>Blog Category (Urdu — اردو کیٹیگری)</span>
            <input type="text" id="blogCategoryUrInput" class="field-input" dir="rtl" value="${esc(b.categoryUr)}" maxlength="80" placeholder="مثلاً: سولر اور الیکٹریکل" />
          </label>
        </div>

        <div class="form-grid-2">
          <label class="field-label">
            <span>Short Description / Excerpt (English) *</span>
            <textarea id="blogExcerptInput" class="field-input" rows="2" maxlength="500" required placeholder="Short 1–2 sentence summary shown on landing page &amp; blog cards...">${esc(b.excerpt)}</textarea>
          </label>
          <label class="field-label">
            <span>Short Description / Excerpt (Urdu — مختصر خلاصہ)</span>
            <textarea id="blogExcerptUrInput" class="field-input" dir="rtl" rows="2" maxlength="600" placeholder="لینڈنگ پیج اور بلاگ کارڈ کے لیے 1 تا 2 جملوں کا اردو خلاصہ...">${esc(b.excerptUr)}</textarea>
          </label>
        </div>

        <div class="form-grid-2" style="align-items:start;">
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:12px;font-weight:600;color:#334155;">
              Featured Image (Local Faces Presets or Upload)
            </div>
            <img src="${esc(resolveAdminAssetUrl(currentImg))}" alt="${esc(b.imageAlt || b.title)}" class="blog-admin-thumb" id="blogImgPreviewTag" />
            <div class="preset-thumb-row" id="blogPresetsRow">
              ${BLOG_PRESET_IMAGES.map(
                (p) => `<button type="button" class="preset-thumb-btn ${currentImg === p.path ? 'active' : ''}" data-blog-preset="${esc(p.path)}" title="${esc(p.label)}">
                          <img src="${esc(resolveAdminAssetUrl(p.path))}" alt="${esc(p.label)}"/>
                        </button>`
              ).join('')}
            </div>
            <input type="file" id="blogImageUpload" accept="image/*" style="font-size:12px;" />
            <label class="field-label">
              Featured Image Path / URL
              <input type="text" id="blogImageUrlInput" class="field-input" value="${esc(currentImg)}" placeholder="assets/images/blogs/blog_solar_tech.jpg or https://..." />
            </label>
          </div>

          <div style="display:flex;flex-direction:column;gap:10px;">
            <label class="field-label">
              Image Alt Text (English, optional — defaults to Title)
              <input type="text" id="blogImageAltInput" class="field-input" value="${esc(b.imageAlt)}" maxlength="200" placeholder="Describe the photo shown in English for SEO &amp; accessibility" />
            </label>
            <label class="field-label">
              Image Alt Text (Urdu — تصویر کی تفصیل)
              <input type="text" id="blogImageAltUrInput" class="field-input" dir="rtl" value="${esc(b.imageAltUr)}" maxlength="220" placeholder="تصویر کی مختصر اردو تفصیل..." />
            </label>
            <label class="field-label">
              Key Takeaways (English, 1 per line, optional)
              <textarea id="blogHighlightsInput" class="field-input" rows="2" placeholder="Highlight 1&#10;Highlight 2">${esc((b.highlights || []).join('\n'))}</textarea>
            </label>
            <label class="field-label">
              Key Takeaways (Urdu — اہم نکات، ہر سطر میں ایک)
              <textarea id="blogHighlightsUrInput" class="field-input" dir="rtl" rows="2" placeholder="اہم نکتہ 1&#10;اہم نکتہ 2">${esc((b.highlightsUr || []).join('\n'))}</textarea>
            </label>
          </div>
        </div>

        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:5px;">
            <span style="font-size:12px;font-weight:600;color:#334155;">Article Content (English) * (Supports <code>## Heading</code> &amp; <code>- Bullet</code>)</span>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-outline btn-sm" id="insertHeadingBtn">+ ## Heading</button>
              <button type="button" class="btn btn-outline btn-sm" id="insertBulletBtn">+ Bullet</button>
            </div>
          </div>
          <textarea id="blogContentInput" class="field-input" rows="7" required placeholder="## Section Heading&#10;&#10;Write full English article paragraphs...">${esc(b.content)}</textarea>
          <div style="font-size:11px;color:#64748b;margin-top:4px;" id="blogContentStats">0 words</div>
        </div>

        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:5px;">
            <span style="font-size:12px;font-weight:600;color:#334155;">Article Content (Urdu — مضمون کا اردو متن) (Supports <code>## سرخی</code> &amp; <code>- نکتہ</code>)</span>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-outline btn-sm" id="insertHeadingUrBtn">+ ## سرخی</button>
              <button type="button" class="btn btn-outline btn-sm" id="insertBulletUrBtn">+ نکتہ</button>
            </div>
          </div>
          <textarea id="blogContentUrInput" class="field-input" dir="rtl" rows="7" placeholder="## سیکشن کی سرخی&#10;&#10;مضمون کے مکمل اردو پیراگراف یہاں لکھیں...">${esc(b.contentUr)}</textarea>
          <div style="font-size:11px;color:#64748b;margin-top:4px;" id="blogContentUrStats">0 words</div>
        </div>
      </div>

      <!-- B. SEO & METADATA (ENGLISH + URDU) -->
      <div class="admin-blog-fieldset">
        <div class="admin-blog-fieldset-title">2. SEO &amp; Search Discovery (English + اردو)</div>

        <div class="form-grid-2">
          <label class="field-label">
            <span class="field-label-inline">SEO Page Title (<span id="seoTitleCount">0</span>/60)</span>
            <input type="text" id="blogSeoTitleInput" class="field-input" value="${esc(b.seoTitle)}" maxlength="160" placeholder="Optimized title for Google Search..." />
          </label>
          <label class="field-label">
            <span class="field-label-inline">Urdu SEO Title (<span id="seoTitleUrCount">0</span>/60)</span>
            <input type="text" id="blogSeoTitleUrInput" class="field-input" dir="rtl" value="${esc(b.seoTitleUr)}" maxlength="180" placeholder="گوگل سرچ کے لیے اردو عنوان..." />
          </label>
        </div>

        <div class="form-grid-2">
          <label class="field-label">
            <span class="field-label-inline">Meta Description (<span id="metaDescCount">0</span>/160)</span>
            <textarea id="blogMetaDescInput" class="field-input" rows="2" maxlength="320" placeholder="Compelling 140–160 character search snippet...">${esc(b.metaDescription)}</textarea>
          </label>
          <label class="field-label">
            <span class="field-label-inline">Urdu Meta Description (<span id="metaDescUrCount">0</span>/160)</span>
            <textarea id="blogMetaDescUrInput" class="field-input" dir="rtl" rows="2" maxlength="340" placeholder="اردو سرچ کے لیے مختصر اور مؤثر تفصیل...">${esc(b.metaDescriptionUr)}</textarea>
          </label>
        </div>

        <div class="form-grid-2">
          <label class="field-label">
            URL Slug *
            <div style="display:flex;gap:6px;">
              <input type="text" id="blogSlugInput" class="field-input" value="${esc(b.slug)}" maxlength="120" required placeholder="url-friendly-slug" />
              <button type="button" class="btn btn-outline btn-sm" id="regenSlugBtn">Auto</button>
            </div>
          </label>
          <label class="field-label">
            Canonical URL
            <input type="text" id="blogCanonicalUrlInput" class="field-input" value="${esc(b.canonicalUrl)}" maxlength="320" placeholder="https://www.skillconnect.orionfx.net/pages/blogs.html?article=..." />
          </label>
        </div>

        <div class="form-grid-2">
          <label class="field-label">
            Focus Keywords (English, comma separated)
            <input type="text" id="blogFocusKeywordsInput" class="field-input" value="${esc(b.focusKeywords)}" maxlength="240" placeholder="e.g., solar technician pakistan, hybrid inverter" />
          </label>
          <label class="field-label">
            Focus Keywords (Urdu — اردو کلیدی الفاظ)
            <input type="text" id="blogFocusKeywordsUrInput" class="field-input" dir="rtl" value="${esc(b.focusKeywordsUr)}" maxlength="260" placeholder="مثلاً: سولر ٹیکنیشن کراچی، انورٹر مرمت" />
          </label>
        </div>

        <div class="form-grid-2">
          <label class="field-label">
            Tags (English, comma separated)
            <input type="text" id="blogTagsInput" class="field-input" value="${esc((b.tags || []).join(', '))}" maxlength="240" placeholder="e.g., Solar Panels, Safety, Karachi" />
          </label>
          <label class="field-label">
            Tags (Urdu — اردو ٹیگز)
            <input type="text" id="blogTagsUrInput" class="field-input" dir="rtl" value="${esc((b.tagsUr || []).join(', '))}" maxlength="260" placeholder="مثلاً: سولر پینلز، گھریلو حفاظت، کراچی" />
          </label>
        </div>

        <div class="seo-serp-preview">
          <div class="seo-serp-preview-head">
            <span style="font-size:11px;font-weight:700;color:#475569;text-transform:uppercase;letter-spacing:0.04em;">Google Search Preview</span>
            <div class="seo-serp-toggle-group">
              <button type="button" class="seo-serp-toggle-btn active" id="serpLangEnBtn">English</button>
              <button type="button" class="seo-serp-toggle-btn" id="serpLangUrBtn">اردو</button>
            </div>
          </div>
          <div class="seo-serp-url" id="serpPreviewUrl"></div>
          <div class="seo-serp-title" id="serpPreviewTitle"></div>
          <div class="seo-serp-desc" id="serpPreviewDesc"></div>
        </div>
      </div>

      <!-- C. AUTHOR & PUBLISHING SETTINGS -->
      <div class="admin-blog-fieldset">
        <div class="admin-blog-fieldset-title">3. Author, Date, Reading Time &amp; Publishing Settings</div>

        <div class="form-grid-2">
          <label class="field-label">
            Author Name (English) *
            <input type="text" id="blogAuthorInput" class="field-input" value="${esc(b.author)}" maxlength="100" required />
          </label>
          <label class="field-label">
            Author Name (Urdu — مصنف کا نام)
            <input type="text" id="blogAuthorUrInput" class="field-input" dir="rtl" value="${esc(b.authorUr)}" maxlength="120" placeholder="مثلاً: طارق محمود • SkillConnect ڈیسک" />
          </label>
        </div>

        <div class="form-grid-2">
          <label class="field-label">
            Publish Date *
            <input type="date" id="blogDateInput" class="field-input" value="${esc(/^\d{4}-\d{2}-\d{2}$/.test(b.date) ? b.date : new Date().toISOString().slice(0, 10))}" required />
          </label>
          <div class="form-grid-2">
            <label class="field-label">
              Reading Time (EN)
              <div style="display:flex;gap:6px;">
                <input type="text" id="blogReadTimeInput" class="field-input" value="${esc(b.readTime)}" maxlength="40" required />
                <button type="button" class="btn btn-outline btn-sm" id="autoReadTimeBtn">Auto</button>
              </div>
            </label>
            <label class="field-label">
              Reading Time (اردو)
              <div style="display:flex;gap:6px;">
                <input type="text" id="blogReadTimeUrInput" class="field-input" dir="rtl" value="${esc(b.readTimeUr)}" maxlength="40" placeholder="4 منٹ مطالعہ" />
                <button type="button" class="btn btn-outline btn-sm" id="autoReadTimeUrBtn">Auto</button>
              </div>
            </label>
          </div>
        </div>

        <div class="form-grid-2">
          <label class="field-label">
            Publishing Status
            <select id="blogStatusSelect" class="field-input">
              <option value="PUBLISHED" ${b.status === 'PUBLISHED' ? 'selected' : ''}>Published (Visible Publicly)</option>
              <option value="DRAFT" ${b.status === 'DRAFT' ? 'selected' : ''}>Draft (Hidden from Public)</option>
              <option value="SCHEDULED" ${b.status === 'SCHEDULED' ? 'selected' : ''}>Scheduled / Upcoming</option>
            </select>
          </label>
          <label class="field-label">
            Sort Priority Order
            <input type="number" id="blogSortOrderInput" class="field-input" min="1" max="999" value="${Number(b.sortOrder) || 1}" />
          </label>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:18px;padding-top:4px;">
          <label style="display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:#0f172a;">
            <input type="checkbox" id="blogFeaturedCheck" ${b.featuredOnHome ? 'checked' : ''} />
            Feature on Main Landing Page (up to 3 cards shown)
          </label>
          <label style="display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:#0f172a;">
            <input type="checkbox" id="blogAllowIndexCheck" ${b.allowIndexing !== false ? 'checked' : ''} />
            Allow Search Engines to Index (SEO <code>index, follow</code>)
          </label>
        </div>
      </div>

      <div id="blogEditorErrorBox" class="hidden" style="background:#fef2f2;border:1px solid #fecaca;color:#991b1b;padding:10px 12px;border-radius:10px;font-size:12.5px;font-weight:600;"></div>

      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;">
        <button type="button" class="btn btn-outline" id="cancelBlogModalBtn">Cancel</button>
        <button type="submit" class="btn btn-primary" id="saveBlogSubmitBtn">${existingBlog ? 'Save Blog Changes' : 'Save &amp; Publish Blog'}</button>
      </div>
    </form>
  `);

  document.getElementById('adminModalCard')?.classList.add('admin-modal-wide');

  const titleEl = document.getElementById('blogTitleInput');
  const titleUrEl = document.getElementById('blogTitleUrInput');
  const categoryUrEl = document.getElementById('blogCategoryUrInput');
  const slugEl = document.getElementById('blogSlugInput');
  const seoTitleEl = document.getElementById('blogSeoTitleInput');
  const seoTitleUrEl = document.getElementById('blogSeoTitleUrInput');
  const metaDescEl = document.getElementById('blogMetaDescInput');
  const metaDescUrEl = document.getElementById('blogMetaDescUrInput');
  const canonicalEl = document.getElementById('blogCanonicalUrlInput');
  const excerptEl = document.getElementById('blogExcerptInput');
  const excerptUrEl = document.getElementById('blogExcerptUrInput');
  const contentEl = document.getElementById('blogContentInput');
  const contentUrEl = document.getElementById('blogContentUrInput');
  const imgUrlEl = document.getElementById('blogImageUrlInput');
  const imgPrevEl = document.getElementById('blogImgPreviewTag');
  const serpTitleEl = document.getElementById('serpPreviewTitle');
  const serpDescEl = document.getElementById('serpPreviewDesc');

  const syncBlogHelpers = () => {
    const slugVal = slugifyBlogTitle(slugEl.value || titleEl.value || 'article');
    const canonicalVal =
      canonicalEl.value.trim() ||
      `https://www.skillconnect.orionfx.net/pages/blogs.html?article=${slugVal}`;
    const seoTitleVal = seoTitleEl.value.trim() || `${titleEl.value.trim() || 'SkillConnect Blog'} | SkillConnect`;
    const metaVal = metaDescEl.value.trim() || excerptEl.value.trim() || 'SkillConnect guide for customers and skilled professionals.';

    const urTitleRaw = titleUrEl.value.trim();
    const seoTitleUrVal =
      seoTitleUrEl.value.trim() || (urTitleRaw ? `${urTitleRaw} | SkillConnect بلاگ` : '');
    const metaUrVal = metaDescUrEl.value.trim() || excerptUrEl.value.trim();

    document.getElementById('seoTitleCount').textContent = String(seoTitleVal.length);
    document.getElementById('metaDescCount').textContent = String(metaVal.length);
    document.getElementById('seoTitleUrCount').textContent = String(seoTitleUrVal.length);
    document.getElementById('metaDescUrCount').textContent = String(metaUrVal.length);
    document.getElementById('serpPreviewUrl').textContent = canonicalVal;

    if (serpPreviewLang === 'ur') {
      serpTitleEl.dir = 'rtl';
      serpDescEl.dir = 'rtl';
      serpTitleEl.textContent = seoTitleUrVal || seoTitleVal;
      serpDescEl.textContent = metaUrVal || metaVal;
    } else {
      serpTitleEl.dir = 'ltr';
      serpDescEl.dir = 'ltr';
      serpTitleEl.textContent = seoTitleVal;
      serpDescEl.textContent = metaVal;
    }

    const words = (contentEl.value || '').trim().split(/\s+/).filter(Boolean).length;
    document.getElementById('blogContentStats').textContent = `${words} words • Est. ${estimateReadingTime(contentEl.value)}`;

    const wordsUr = (contentUrEl.value || '').trim().split(/\s+/).filter(Boolean).length;
    document.getElementById('blogContentUrStats').textContent = wordsUr
      ? `${wordsUr} words • اندازاً ${estimateUrduReadingTime(contentUrEl.value)}`
      : '0 words (اختیاری اردو مضمون)';
  };

  syncBlogHelpers();

  document.getElementById('serpLangEnBtn')?.addEventListener('click', () => {
    serpPreviewLang = 'en';
    document.getElementById('serpLangEnBtn')?.classList.add('active');
    document.getElementById('serpLangUrBtn')?.classList.remove('active');
    syncBlogHelpers();
  });

  document.getElementById('serpLangUrBtn')?.addEventListener('click', () => {
    serpPreviewLang = 'ur';
    document.getElementById('serpLangUrBtn')?.classList.add('active');
    document.getElementById('serpLangEnBtn')?.classList.remove('active');
    syncBlogHelpers();
  });

  titleEl?.addEventListener('input', () => {
    if (!slugEditedManually) {
      const nextSlug = slugifyBlogTitle(titleEl.value) || (titleEl.value.trim() ? `article-${Date.now().toString(36)}` : '');
      slugEl.value = nextSlug;
      canonicalEl.value = nextSlug
        ? `https://www.skillconnect.orionfx.net/pages/blogs.html?article=${nextSlug}`
        : '';
    }
    if (!seoTitleEditedManually) {
      seoTitleEl.value = titleEl.value.trim() ? `${titleEl.value.trim()} | SkillConnect Blog` : '';
    }
    syncBlogHelpers();
  });

  titleUrEl?.addEventListener('input', () => {
    if (!seoTitleUrEditedManually) {
      seoTitleUrEl.value = titleUrEl.value.trim() ? `${titleUrEl.value.trim()} | SkillConnect بلاگ` : '';
    }
    syncBlogHelpers();
  });

  categoryUrEl?.addEventListener('input', () => {
    categoryUrEditedManually = Boolean(categoryUrEl.value.trim());
  });

  slugEl?.addEventListener('input', () => {
    slugEditedManually = true;
    syncBlogHelpers();
  });

  seoTitleEl?.addEventListener('input', () => {
    seoTitleEditedManually = true;
    syncBlogHelpers();
  });

  seoTitleUrEl?.addEventListener('input', () => {
    seoTitleUrEditedManually = Boolean(seoTitleUrEl.value.trim());
    syncBlogHelpers();
  });

  [metaDescEl, metaDescUrEl, canonicalEl, excerptEl, excerptUrEl, contentEl, contentUrEl].forEach((el) =>
    el?.addEventListener('input', syncBlogHelpers)
  );

  document.getElementById('regenSlugBtn')?.addEventListener('click', () => {
    slugEditedManually = false;
    slugEl.value = slugifyBlogTitle(titleEl.value);
    canonicalEl.value = `https://www.skillconnect.orionfx.net/pages/blogs.html?article=${slugEl.value}`;
    syncBlogHelpers();
  });

  document.getElementById('autoReadTimeBtn')?.addEventListener('click', () => {
    document.getElementById('blogReadTimeInput').value = estimateReadingTime(contentEl.value);
  });

  document.getElementById('autoReadTimeUrBtn')?.addEventListener('click', () => {
    document.getElementById('blogReadTimeUrInput').value = estimateUrduReadingTime(contentUrEl.value);
  });

  document.getElementById('insertHeadingBtn')?.addEventListener('click', () => {
    contentEl.value = `${contentEl.value.trim()}\n\n## New Section Heading\n\n`;
    contentEl.focus();
    syncBlogHelpers();
  });

  document.getElementById('insertBulletBtn')?.addEventListener('click', () => {
    contentEl.value = `${contentEl.value.trim()}\n- Bullet item`;
    contentEl.focus();
    syncBlogHelpers();
  });

  document.getElementById('insertHeadingUrBtn')?.addEventListener('click', () => {
    contentUrEl.value = `${contentUrEl.value.trim() ? `${contentUrEl.value.trim()}\n\n` : ''}## نئے سیکشن کی سرخی\n\n`;
    contentUrEl.focus();
    syncBlogHelpers();
  });

  document.getElementById('insertBulletUrBtn')?.addEventListener('click', () => {
    contentUrEl.value = `${contentUrEl.value.trim() ? `${contentUrEl.value.trim()}\n` : ''}- اہم نکتہ`;
    contentUrEl.focus();
    syncBlogHelpers();
  });

  document.querySelectorAll('#blogPresetsRow [data-blog-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentImg = btn.dataset.blogPreset;
      imgUrlEl.value = currentImg;
      imgPrevEl.src = resolveAdminAssetUrl(currentImg);
      document.querySelectorAll('#blogPresetsRow .preset-thumb-btn').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  imgUrlEl?.addEventListener('input', () => {
    currentImg = imgUrlEl.value.trim();
    imgPrevEl.src = resolveAdminAssetUrl(currentImg);
  });

  document.getElementById('blogImageUpload')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      currentImg = await compressImageFileToDataUrl(file);
      imgUrlEl.value = currentImg;
      imgPrevEl.src = currentImg;
      document.querySelectorAll('#blogPresetsRow .preset-thumb-btn').forEach((x) => x.classList.remove('active'));
      showToast('Featured image compressed & loaded');
    } catch (err) {
      showToast(err.message || 'Could not load image');
    }
  });

  const blogCatSelectEl = document.getElementById('blogCategorySelect');
  const newBlogCatRowEl = document.getElementById('newBlogCatRow');
  const newBlogCatInputEl = document.getElementById('newBlogCatInput');
  let lastValidBlogCat = blogCatSelectEl?.value && blogCatSelectEl.value !== '__ADD_NEW__' ? blogCatSelectEl.value : categoryChoices[0] || 'Home Maintenance';

  const openNewCategoryInput = () => {
    newBlogCatRowEl?.classList.remove('hidden');
    newBlogCatInputEl?.focus();
  };

  const closeNewCategoryInput = () => {
    newBlogCatRowEl?.classList.add('hidden');
    if (newBlogCatInputEl) newBlogCatInputEl.value = '';
    if (blogCatSelectEl && blogCatSelectEl.value === '__ADD_NEW__') {
      blogCatSelectEl.value = lastValidBlogCat;
    }
  };

  const applyNewCategory = () => {
    const raw = (newBlogCatInputEl?.value || '').trim();
    if (raw.length < 2 || raw.length > 60) {
      showToast('Category name must be between 2 and 60 characters');
      newBlogCatInputEl?.focus();
      return '';
    }
    const existingOpt = Array.from(blogCatSelectEl.options).find(
      (opt) => opt.value !== '__ADD_NEW__' && opt.value.toLowerCase() === raw.toLowerCase()
    );
    let chosenVal = raw;
    if (existingOpt) {
      chosenVal = existingOpt.value;
    } else {
      const opt = document.createElement('option');
      opt.value = raw;
      opt.textContent = raw;
      const addNewOpt = blogCatSelectEl.querySelector('option[value="__ADD_NEW__"]');
      blogCatSelectEl.insertBefore(opt, addNewOpt || null);
      saveCustomCat(raw);
    }
    blogCatSelectEl.value = chosenVal;
    lastValidBlogCat = chosenVal;
    if (!categoryUrEditedManually && categoryUrEl) {
      categoryUrEl.value = BLOG_CATEGORY_LABELS_UR[chosenVal] || '';
    }
    newBlogCatRowEl?.classList.add('hidden');
    if (newBlogCatInputEl) newBlogCatInputEl.value = '';
    showToast(`Category "${chosenVal}" selected`);
    return chosenVal;
  };

  blogCatSelectEl?.addEventListener('change', () => {
    if (blogCatSelectEl.value === '__ADD_NEW__') {
      openNewCategoryInput();
    } else {
      lastValidBlogCat = blogCatSelectEl.value;
      if (!categoryUrEditedManually && categoryUrEl) {
        categoryUrEl.value = BLOG_CATEGORY_LABELS_UR[lastValidBlogCat] || '';
      }
    }
  });
  document.getElementById('toggleNewBlogCatBtn')?.addEventListener('click', () => {
    if (newBlogCatRowEl?.classList.contains('hidden')) {
      openNewCategoryInput();
    } else {
      closeNewCategoryInput();
    }
  });
  document.getElementById('confirmNewBlogCatBtn')?.addEventListener('click', applyNewCategory);
  document.getElementById('cancelNewBlogCatBtn')?.addEventListener('click', closeNewCategoryInput);
  newBlogCatInputEl?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyNewCategory();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeNewCategoryInput();
    }
  });

  const cleanupClose = () => {
    document.getElementById('adminModalCard')?.classList.remove('admin-modal-wide');
    closeAdminModal();
  };

  document.getElementById('closeAdminModalBtn')?.addEventListener('click', cleanupClose);
  document.getElementById('cancelBlogModalBtn')?.addEventListener('click', cleanupClose);

  const blogErrBox = document.getElementById('blogEditorErrorBox');
  const saveBlogBtn = document.getElementById('saveBlogSubmitBtn');
  const defaultSaveLabel = existingBlog ? 'Save Blog Changes' : 'Save & Publish Blog';
  const showBlogModalError = (msg, focusEl = null) => {
    if (blogErrBox) {
      blogErrBox.textContent = msg;
      blogErrBox.classList.remove('hidden');
      blogErrBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    showToast(msg);
    if (focusEl && typeof focusEl.focus === 'function') {
      focusEl.focus();
    }
  };

  document.getElementById('blogEditorForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (blogErrBox) {
      blogErrBox.classList.add('hidden');
      blogErrBox.textContent = '';
    }

    let selectedCategory = blogCatSelectEl?.value || '';
    const typedNewCat = (newBlogCatInputEl?.value || '').trim();
    if (!newBlogCatRowEl?.classList.contains('hidden') && (selectedCategory === '__ADD_NEW__' || typedNewCat)) {
      const addedCat = applyNewCategory();
      if (!addedCat) {
        showBlogModalError('Category name must be between 2 and 60 characters.', newBlogCatInputEl);
        return;
      }
      selectedCategory = addedCat;
    } else if (!selectedCategory || selectedCategory === '__ADD_NEW__') {
      openNewCategoryInput();
      showBlogModalError('Please enter a new category name or choose an existing one.', newBlogCatInputEl);
      return;
    }

    const cleanTitle = titleEl.value.trim();
    if (cleanTitle.length < 2) {
      showBlogModalError('Please enter a Blog Title (English) of at least 2 characters.', titleEl);
      return;
    }

    const cleanExcerpt = excerptEl.value.trim();
    const cleanExcerptUr = excerptUrEl.value.trim();
    const cleanContent = contentEl.value.trim();
    const cleanContentUr = contentUrEl.value.trim();
    if (!cleanExcerpt && !cleanExcerptUr) {
      showBlogModalError('Please enter a Short Description / Excerpt (English or Urdu).', excerptEl);
      return;
    }
    if (!cleanContent && !cleanContentUr) {
      showBlogModalError('Please write the Article Content (English or Urdu).', contentEl);
      return;
    }

    const resolvedImg = (currentImg || imgUrlEl.value.trim() || BLOG_PRESET_IMAGES[0].path).trim();
    if (resolvedImg.length > 240000) {
      showBlogModalError('Featured image is too large (> 240 KB). Please upload it using the file picker so it compresses automatically.', imgUrlEl);
      return;
    }

    const finalSlug = slugifyBlogTitle(slugEl.value || cleanTitle) || `blog-${Date.now()}`;
    let finalCanonical = canonicalEl.value.trim();
    if (finalCanonical && !/^https?:\/\//i.test(finalCanonical)) {
      finalCanonical = `https://${finalCanonical.replace(/^\/+/, '')}`;
    }
    if (!finalCanonical) {
      finalCanonical = `https://www.skillconnect.orionfx.net/pages/blogs.html?article=${finalSlug}`;
    }

    const highlights = (document.getElementById('blogHighlightsInput').value || '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const highlightsUr = (document.getElementById('blogHighlightsUrInput').value || '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const readTimeUrInputVal = document.getElementById('blogReadTimeUrInput').value.trim();

    try {
      if (saveBlogBtn) {
        saveBlogBtn.disabled = true;
        saveBlogBtn.textContent = 'Saving Blog...';
      }
      await performSaveBlogPost({
        isNew: !existingBlog,
        blogId: existingBlog ? (existingBlog.blogId || existingBlog.id) : `blog_${Date.now()}`,
        title: cleanTitle,
        titleUr: titleUrEl.value.trim(),
        category: selectedCategory,
        categoryUr: categoryUrEl.value.trim(),
        excerpt: cleanExcerpt,
        excerptUr: cleanExcerptUr,
        imageData: resolvedImg,
        imageAlt: document.getElementById('blogImageAltInput').value.trim() || cleanTitle,
        imageAltUr: document.getElementById('blogImageAltUrInput').value.trim(),
        content: cleanContent,
        contentUr: cleanContentUr,
        highlights,
        highlightsUr,
        seoTitle: seoTitleEl.value.trim() || `${cleanTitle} | SkillConnect Blog`,
        seoTitleUr: seoTitleUrEl.value.trim(),
        metaDescription: metaDescEl.value.trim() || cleanExcerpt,
        metaDescriptionUr: metaDescUrEl.value.trim() || cleanExcerptUr,
        slug: finalSlug,
        focusKeywords: document.getElementById('blogFocusKeywordsInput').value.trim(),
        focusKeywordsUr: document.getElementById('blogFocusKeywordsUrInput').value.trim(),
        canonicalUrl: finalCanonical,
        tags: (document.getElementById('blogTagsInput').value || '')
          .split(/[,،]/)
          .map((t) => t.trim())
          .filter(Boolean),
        tagsUr: (document.getElementById('blogTagsUrInput').value || '')
          .split(/[,،]/)
          .map((t) => t.trim())
          .filter(Boolean),
        author: document.getElementById('blogAuthorInput').value.trim() || 'SkillConnect Editorial Team',
        authorUr: document.getElementById('blogAuthorUrInput').value.trim(),
        date: document.getElementById('blogDateInput').value || new Date().toISOString().slice(0, 10),
        readTime: document.getElementById('blogReadTimeInput').value.trim() || estimateReadingTime(cleanContent || cleanContentUr),
        readTimeUr: readTimeUrInputVal || (cleanContentUr ? estimateUrduReadingTime(cleanContentUr) : ''),
        status: document.getElementById('blogStatusSelect').value,
        featuredOnHome: document.getElementById('blogFeaturedCheck').checked,
        allowIndexing: document.getElementById('blogAllowIndexCheck').checked,
        sortOrder: Math.max(1, Math.min(1000, Math.round(Number(document.getElementById('blogSortOrderInput').value) || 1)))
      });
      cleanupClose();
    } catch (err) {
      const code = err?.code ? ` (${err.code})` : '';
      const errMsg = `Could not save blog post${code}: ${err?.message || 'Please check your Admin sign-in and connection.'}`;
      showBlogModalError(errMsg);
      showNotice(`<span>${esc(errMsg)}</span>`, true);
    } finally {
      if (saveBlogBtn) {
        saveBlogBtn.disabled = false;
        saveBlogBtn.textContent = defaultSaveLabel;
      }
    }
  });
}

function partnerInitials(name) {
  const words = String(name || 'BP').trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return String(name || 'BP').slice(0, 2).toUpperCase();
}

function openPartnerEditorModal(existingPartner = null) {
  const p = existingPartner
    ? normalizePartnerRecord(existingPartner)
    : normalizePartnerRecord({
        partnerId: `partner_${Date.now()}`,
        name: '',
        tagline: '',
        taglineUr: '',
        logoData: '',
        websiteUrl: '',
        active: true,
        sortOrder: getPartners().length + 1
      });

  let currentLogo = p.logoData || '';

  openAdminModal(`
    <div class="modal-header">
      <h3>${existingPartner ? 'Edit Business Partner' : 'Add Business Partner'}</h3>
      <button type="button" class="modal-close-btn" id="closeAdminModalBtn">&times;</button>
    </div>

    <div class="partner-live-preview-card" id="partnerModalLivePreview"></div>

    <form id="partnerEditorForm" style="display:flex;flex-direction:column;gap:12px;margin-top:12px;">
      <div class="form-grid-2">
        <label class="field-label">
          Partner Business Name *
          <input type="text" id="partnerNameInput" class="field-input" value="${esc(p.name)}" minlength="2" maxlength="100" required placeholder="e.g., Karachi Solar & Power" />
        </label>
        <label class="field-label">
          Display Order (Sort)
          <input type="number" id="partnerSortInput" class="field-input" value="${esc(p.sortOrder)}" min="1" max="1000" />
        </label>
      </div>

      <label class="field-label">
        Text Line About Partner (Shown under Logo) *
        <input type="text" id="partnerTaglineInput" class="field-input" value="${esc(p.tagline)}" maxlength="160" required placeholder="e.g., Official solar panels & hybrid inverter supplier in Karachi." />
      </label>

      <label class="field-label">
        Urdu Text Line (Optional — shown when Urdu language selected)
        <input type="text" id="partnerTaglineUrInput" class="field-input" dir="rtl" value="${esc(p.taglineUr)}" maxlength="160" placeholder="اختیاری اردو تعارفی سطر..." />
      </label>

      <div class="form-grid-2" style="align-items:end;">
        <label class="field-label">
          Upload Partner Logo (PNG / SVG / WebP / JPG)
          <input type="file" id="partnerLogoUpload" accept="image/png,image/jpeg,image/webp,image/svg+xml" />
        </label>
        <label class="field-label">
          Or Logo Image URL / Path
          <div style="display:flex;gap:6px;">
            <input type="text" id="partnerLogoUrlInput" class="field-input" value="${esc(currentLogo)}" placeholder="https://... or assets/..." />
            <button type="button" class="btn btn-outline btn-sm" id="clearPartnerLogoBtn">Clear</button>
          </div>
        </label>
      </div>

      <label class="field-label">
        Partner Website Link (Optional)
        <input type="url" id="partnerWebsiteInput" class="field-input" value="${esc(p.websiteUrl)}" maxlength="320" placeholder="https://partner-website.com" />
      </label>

      <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;cursor:pointer;">
        <input type="checkbox" id="partnerActiveCheck" ${p.active !== false ? 'checked' : ''} />
        Visible on Public Landing Page (under Business Partners)
      </label>

      <div class="modal-actions">
        <button type="button" class="btn btn-outline" id="cancelPartnerModalBtn">Cancel</button>
        <button type="submit" class="btn btn-primary">${existingPartner ? 'Save Partner Changes' : 'Add Business Partner'}</button>
      </div>
    </form>
  `);

  const nameEl = document.getElementById('partnerNameInput');
  const taglineEl = document.getElementById('partnerTaglineInput');
  const logoUrlEl = document.getElementById('partnerLogoUrlInput');
  const prevBox = document.getElementById('partnerModalLivePreview');

  const syncPartnerPreview = () => {
    const cleanName = nameEl.value.trim() || 'Partner Name';
    const cleanTagline = taglineEl.value.trim() || 'Short text line about this partner appears here.';
    const safeLogo = sanitizePartnerLogoUrl(currentLogo);
    prevBox.innerHTML = `
      <div class="partner-admin-logo-wrap">
        ${
          safeLogo
            ? `<img src="${esc(resolveAdminAssetUrl(safeLogo))}" alt="${esc(cleanName)} logo" />`
            : `<span class="partner-admin-monogram">${esc(partnerInitials(cleanName))}</span>`
        }
      </div>
      <strong>${esc(cleanName)}</strong>
      <span>${esc(cleanTagline)}</span>
    `;
  };
  syncPartnerPreview();

  nameEl?.addEventListener('input', syncPartnerPreview);
  taglineEl?.addEventListener('input', syncPartnerPreview);
  logoUrlEl?.addEventListener('input', () => {
    currentLogo = logoUrlEl.value.trim();
    syncPartnerPreview();
  });

  document.getElementById('clearPartnerLogoBtn')?.addEventListener('click', () => {
    currentLogo = '';
    logoUrlEl.value = '';
    const uploadEl = document.getElementById('partnerLogoUpload');
    if (uploadEl) uploadEl.value = '';
    syncPartnerPreview();
  });

  document.getElementById('partnerLogoUpload')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      currentLogo = await processPartnerLogoFileToDataUrl(file);
      logoUrlEl.value = currentLogo;
      syncPartnerPreview();
      showToast('Partner logo loaded & optimized');
    } catch (err) {
      showToast(err.message || 'Could not process partner logo');
    }
  });

  document.getElementById('closeAdminModalBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('cancelPartnerModalBtn')?.addEventListener('click', closeAdminModal);

  document.getElementById('partnerEditorForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const rawSite = document.getElementById('partnerWebsiteInput').value.trim();
    if (rawSite && !sanitizePartnerUrl(rawSite)) {
      showToast('Website URL must start with https:// or http://');
      return;
    }
    await performSavePartner({
      partnerId: existingPartner ? (existingPartner.partnerId || existingPartner.id) : `partner_${Date.now()}`,
      name: nameEl.value.trim(),
      tagline: taglineEl.value.trim(),
      taglineUr: document.getElementById('partnerTaglineUrInput').value.trim(),
      logoData: sanitizePartnerLogoUrl(currentLogo || logoUrlEl.value.trim()),
      websiteUrl: sanitizePartnerUrl(rawSite),
      active: document.getElementById('partnerActiveCheck').checked,
      sortOrder: Math.max(1, Number(document.getElementById('partnerSortInput').value) || 1)
    });
    closeAdminModal();
  });
}

function openTeamMemberEditorModal(existingMember = null) {
  const m = existingMember
    ? normalizeTeamMemberRecord(existingMember)
    : normalizeTeamMemberRecord({
        memberId: `member_${Date.now()}`,
        teamGroup: TEAM_GROUPS.EXECUTIVE,
        name: '',
        designation: '',
        designationUr: '',
        mobileNo: '',
        bio: '',
        bioUr: '',
        photoData: '',
        linkedinUrl: '',
        facebookUrl: '',
        otherSocialUrl: '',
        active: true,
        featured: true,
        sortOrder: getTeamMembers().length + 1
      });

  let currentPhoto = m.photoData || '';

  openAdminModal(`
    <div class="modal-header">
      <h3>${existingMember ? 'Edit Team Member' : 'Add Team Member'}</h3>
      <button type="button" class="modal-close-btn" id="closeAdminModalBtn">&times;</button>
    </div>

    <div class="team-live-preview-card" id="teamModalLivePreview"></div>

    <form id="teamEditorForm" style="display:flex;flex-direction:column;gap:12px;margin-top:12px;">
      <label class="field-label">
        Team Section / Hierarchy *
        <select id="teamGroupSelect" class="field-input">
          <option value="EXECUTIVE" ${m.teamGroup !== TEAM_GROUPS.STAFF ? 'selected' : ''}>Executive &amp; Incharge Team Member (Upper Section)</option>
          <option value="STAFF" ${m.teamGroup === TEAM_GROUPS.STAFF ? 'selected' : ''}>Staff (Lower Section)</option>
        </select>
      </label>

      <div class="form-grid-2">
        <label class="field-label">
          Member Name (Full Name) *
          <input type="text" id="teamNameInput" class="field-input" value="${esc(m.name)}" minlength="2" maxlength="100" required placeholder="e.g., Tariq Ahmed" />
        </label>
        <label class="field-label">
          Designation / Job Title *
          <input type="text" id="teamRoleInput" class="field-input" value="${esc(m.designation)}" minlength="2" maxlength="100" required placeholder="e.g., Founder & Project Director" />
        </label>
      </div>

      <div class="form-grid-2">
        <label class="field-label">
          Urdu Designation (Optional)
          <input type="text" id="teamRoleUrInput" class="field-input" dir="rtl" value="${esc(m.designationUr)}" maxlength="100" placeholder="اختیاری اردو عہدہ..." />
        </label>
        <label class="field-label">
          Display Order (Sort)
          <input type="number" id="teamSortInput" class="field-input" value="${esc(m.sortOrder)}" min="1" max="1000" />
        </label>
      </div>

      <div class="form-grid-2" style="align-items:end;">
        <label class="field-label">
          Upload Profile Image (JPG / PNG / WebP)
          <input type="file" id="teamPhotoUpload" accept="image/png,image/jpeg,image/webp" />
        </label>
        <label class="field-label">
          Or Profile Image URL / Path
          <div style="display:flex;gap:6px;">
            <input type="text" id="teamPhotoUrlInput" class="field-input" value="${esc(currentPhoto)}" placeholder="https://... or assets/..." />
            <button type="button" class="btn btn-outline btn-sm" id="clearTeamPhotoBtn">Clear</button>
          </div>
        </label>
      </div>

      <label class="field-label">
        Short Bio (Brief Introduction)
        <textarea id="teamBioInput" class="field-input" rows="2" maxlength="280" placeholder="e.g., Leading the vision, strategy and development of SkillConnect.">${esc(m.bio)}</textarea>
      </label>

      <label class="field-label">
        Urdu Short Bio (Optional — shown when Urdu language selected)
        <textarea id="teamBioUrInput" class="field-input" dir="rtl" rows="2" maxlength="280" placeholder="اختیاری اردو تعارف...">${esc(m.bioUr)}</textarea>
      </label>

      <div class="form-grid-2">
        <label class="field-label">
          LinkedIn URL (Optional)
          <input type="url" id="teamLinkedinInput" class="field-input" value="${esc(m.linkedinUrl)}" maxlength="320" placeholder="https://www.linkedin.com/in/..." />
        </label>
        <label class="field-label">
          Facebook URL (Optional)
          <input type="url" id="teamFacebookInput" class="field-input" value="${esc(m.facebookUrl)}" maxlength="320" placeholder="https://www.facebook.com/..." />
        </label>
      </div>

      <div class="form-grid-2">
        <label class="field-label">
          Mobile No (Optional)
          <input type="tel" id="teamMobileInput" class="field-input" dir="ltr" value="${esc(m.mobileNo)}" maxlength="24" placeholder="e.g., +92 300 1234567 (Optional)" />
        </label>
        <label class="field-label">
          Other Social / Website URL (Optional)
          <input type="url" id="teamOtherSocialInput" class="field-input" value="${esc(m.otherSocialUrl)}" maxlength="320" placeholder="https://..." />
        </label>
      </div>

      <div class="form-grid-2">
        <label class="field-label">
          Status (Visibility Toggle)
          <select id="teamActiveSelect" class="field-input">
            <option value="true" ${m.active !== false ? 'selected' : ''}>Active (Published)</option>
            <option value="false" ${m.active === false ? 'selected' : ''}>Inactive (Hidden)</option>
          </select>
        </label>
        <label class="field-label">
          Featured on Homepage
          <select id="teamFeaturedSelect" class="field-input">
            <option value="true" ${m.featured !== false ? 'selected' : ''}>Featured (Show on Homepage)</option>
            <option value="false" ${m.featured === false ? 'selected' : ''}>Not Featured (Hide from Homepage)</option>
          </select>
        </label>
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn-outline" id="cancelTeamModalBtn">Cancel</button>
        <button type="submit" class="btn btn-primary">${existingMember ? 'Save Member Changes' : 'Add Team Member'}</button>
      </div>
    </form>
  `);

  const groupEl = document.getElementById('teamGroupSelect');
  const nameEl = document.getElementById('teamNameInput');
  const roleEl = document.getElementById('teamRoleInput');
  const mobileEl = document.getElementById('teamMobileInput');
  const bioEl = document.getElementById('teamBioInput');
  const photoUrlEl = document.getElementById('teamPhotoUrlInput');
  const linkedinEl = document.getElementById('teamLinkedinInput');
  const facebookEl = document.getElementById('teamFacebookInput');
  const otherEl = document.getElementById('teamOtherSocialInput');
  const prevBox = document.getElementById('teamModalLivePreview');

  const syncTeamPreview = () => {
    const cleanGroup = normalizeTeamGroup(groupEl?.value);
    const cleanName = nameEl.value.trim() || 'Team Member Name';
    const cleanRole = roleEl.value.trim() || 'Founder & Project Director';
    const cleanMobile = sanitizeTeamMobileNo(mobileEl?.value);
    const cleanBio = bioEl.value.trim() || 'Leading the vision, strategy and development of SkillConnect.';
    const safePhoto = sanitizeTeamPhotoUrl(currentPhoto);
    const links = [
      linkedinEl.value.trim() ? '<span class="team-admin-social-pill">in</span>' : '',
      facebookEl.value.trim() ? '<span class="team-admin-social-pill">f</span>' : '',
      otherEl.value.trim() ? '<span class="team-admin-social-pill">web</span>' : ''
    ]
      .filter(Boolean)
      .join('');

    prevBox.innerHTML = `
      <div style="margin-bottom:6px;">
        <span class="badge ${cleanGroup === TEAM_GROUPS.STAFF ? 'badge-gray' : 'badge-green'}">
          ${cleanGroup === TEAM_GROUPS.STAFF ? 'Staff' : 'Executive & Incharge'}
        </span>
      </div>
      <div class="team-admin-avatar-wrap">
        ${
          safePhoto
            ? `<img src="${esc(resolveAdminAssetUrl(safePhoto))}" alt="${esc(cleanName)}" />`
            : `<span class="team-admin-monogram">${esc(getTeamInitials(cleanName))}</span>`
        }
      </div>
      <strong>${esc(cleanName)}</strong>
      <div class="team-prev-role">${esc(cleanRole)}</div>
      ${cleanMobile ? `<div style="font-size:12px;color:#475569;margin-top:2px;" dir="ltr">${esc(cleanMobile)}</div>` : ''}
      <div class="team-prev-bio">${esc(cleanBio)}</div>
      ${links ? `<div class="team-admin-social-pills">${links}</div>` : ''}
    `;
  };
  syncTeamPreview();

  [nameEl, roleEl, mobileEl, bioEl, linkedinEl, facebookEl, otherEl].forEach((el) =>
    el?.addEventListener('input', syncTeamPreview)
  );
  groupEl?.addEventListener('change', syncTeamPreview);
  photoUrlEl?.addEventListener('input', () => {
    currentPhoto = photoUrlEl.value.trim();
    syncTeamPreview();
  });

  document.getElementById('clearTeamPhotoBtn')?.addEventListener('click', () => {
    currentPhoto = '';
    photoUrlEl.value = '';
    const uploadEl = document.getElementById('teamPhotoUpload');
    if (uploadEl) uploadEl.value = '';
    syncTeamPreview();
  });

  document.getElementById('teamPhotoUpload')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      currentPhoto = await processTeamPhotoFileToDataUrl(file);
      photoUrlEl.value = currentPhoto;
      syncTeamPreview();
      showToast('Profile photo cropped & optimized');
    } catch (err) {
      showToast(err.message || 'Could not process profile photo');
    }
  });

  document.getElementById('closeAdminModalBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('cancelTeamModalBtn')?.addEventListener('click', closeAdminModal);

  document.getElementById('teamEditorForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const rawLinkedin = linkedinEl.value.trim();
    const rawFacebook = facebookEl.value.trim();
    const rawOther = otherEl.value.trim();
    if ((rawLinkedin && !sanitizeTeamUrl(rawLinkedin)) || (rawFacebook && !sanitizeTeamUrl(rawFacebook)) || (rawOther && !sanitizeTeamUrl(rawOther))) {
      showToast('Social profile URLs must start with https:// or http://');
      return;
    }

    await performSaveTeamMember({
      memberId: existingMember ? (existingMember.memberId || existingMember.id) : `member_${Date.now()}`,
      teamGroup: normalizeTeamGroup(groupEl?.value),
      name: nameEl.value.trim(),
      designation: roleEl.value.trim(),
      designationUr: document.getElementById('teamRoleUrInput').value.trim(),
      mobileNo: sanitizeTeamMobileNo(mobileEl?.value),
      bio: bioEl.value.trim(),
      bioUr: document.getElementById('teamBioUrInput').value.trim(),
      photoData: sanitizeTeamPhotoUrl(currentPhoto || photoUrlEl.value.trim()),
      linkedinUrl: sanitizeTeamUrl(rawLinkedin),
      facebookUrl: sanitizeTeamUrl(rawFacebook),
      otherSocialUrl: sanitizeTeamUrl(rawOther),
      active: document.getElementById('teamActiveSelect').value === 'true',
      featured: document.getElementById('teamFeaturedSelect').value === 'true',
      sortOrder: Math.max(1, Number(document.getElementById('teamSortInput').value) || 1)
    });
    closeAdminModal();
  });
}

function formatDurationSeconds(sec) {
  const total = Math.max(0, Math.round(Number(sec) || 0));
  if (!total) return '';
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

function extractVideoMetadataAndPoster(file) {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error('No video file selected'));
    const objectUrl = URL.createObjectURL(file);
    const videoEl = document.createElement('video');
    videoEl.preload = 'metadata';
    videoEl.muted = true;
    videoEl.playsInline = true;

    let finished = false;
    const cleanup = () => {
      videoEl.removeAttribute('src');
      videoEl.load();
      URL.revokeObjectURL(objectUrl);
    };

    const timeoutId = setTimeout(() => {
      if (finished) return;
      finished = true;
      cleanup();
      resolve({
        width: 1280,
        height: 720,
        is16x9: true,
        is720pOrHigher: true,
        resolutionLabel: '720p HD • 16:9',
        durationLabel: '',
        posterData: ''
      });
    }, 6500);

    videoEl.onerror = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timeoutId);
      cleanup();
      reject(new Error('Could not read video file. Please use MP4 (H.264) or WebM 720p 16:9 format.'));
    };

    videoEl.onloadedmetadata = () => {
      const w = videoEl.videoWidth || 1280;
      const h = videoEl.videoHeight || 720;
      const ratio = h > 0 ? w / h : 16 / 9;
      const is16x9 = Math.abs(ratio - 16 / 9) <= 0.12;
      const is720pOrHigher = h >= 720;
      const durationLabel = formatDurationSeconds(videoEl.duration);
      const resolutionLabel =
        w === 1280 && h === 720
          ? '720p HD • 16:9'
          : `${w}×${h}${is16x9 ? ' • 16:9' : ''}`;

      const seekTarget = Math.min(1.2, Math.max(0.1, (Number(videoEl.duration) || 1) * 0.2));
      try {
        videoEl.currentTime = seekTarget;
      } catch (_) {
        if (!finished) {
          finished = true;
          clearTimeout(timeoutId);
          cleanup();
          resolve({ width: w, height: h, is16x9, is720pOrHigher, resolutionLabel, durationLabel, posterData: '' });
        }
      }

      videoEl.onseeked = () => {
        if (finished) return;
        finished = true;
        clearTimeout(timeoutId);
        let posterData = '';
        try {
          const canvas = document.createElement('canvas');
          canvas.width = 640;
          canvas.height = 360;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#072226';
          ctx.fillRect(0, 0, 640, 360);
          ctx.drawImage(videoEl, 0, 0, 640, 360);
          posterData = canvas.toDataURL('image/jpeg', 0.8);
          if (posterData.length > 220000) posterData = canvas.toDataURL('image/jpeg', 0.65);
        } catch (_) {
          posterData = '';
        }
        cleanup();
        resolve({ width: w, height: h, is16x9, is720pOrHigher, resolutionLabel, durationLabel, posterData });
      };
    };

    videoEl.src = objectUrl;
  });
}

function openVideoEditorModal(existingVideo = null) {
  const v = existingVideo
    ? normalizeVideoRecord(existingVideo)
    : normalizeVideoRecord({
        videoId: `video_${Date.now()}`,
        title: '',
        titleUr: '',
        description: '',
        descriptionUr: '',
        categoryLabel: 'Promo',
        videoUrl: '',
        storagePath: '',
        posterData: 'assets/images/mobile/img_hero_technician.jpg',
        resolutionLabel: '720p HD • 16:9',
        durationLabel: '',
        active: true,
        sortOrder: getPromoVideos().length + 1
      });

  let currentVideoUrl = v.videoUrl || '';
  let currentStoragePath = v.storagePath || '';
  let currentPosterData = v.posterData || '';
  let pendingVideoFile = null;
  let pendingObjectPreviewUrl = '';

  openAdminModal(`
    <div class="modal-header">
      <h3>${existingVideo ? 'Edit Promotional Video' : 'Add Promotional Video (16:9 720p)'}</h3>
      <button type="button" class="modal-close-btn" id="closeAdminModalBtn">&times;</button>
    </div>

    <div class="video-admin-16x9" id="videoModalLivePreview"></div>
    <div id="videoAspectCheckNote" style="font-size:12px;color:#475569;margin-top:6px;">
      Recommended format: <strong>1280×720 (720p HD) • 16:9 widescreen</strong> MP4 / WebM upload (up to 100 MB) or direct MP4/YouTube URL.
    </div>

    <form id="videoEditorForm" style="display:flex;flex-direction:column;gap:12px;margin-top:10px;">
      <div class="form-grid-2">
        <label class="field-label">
          Video Title (English) *
          <input type="text" id="videoTitleInput" class="field-input" value="${esc(v.title)}" minlength="2" maxlength="140" required placeholder="e.g., SkillConnect Karachi Promo" />
        </label>
        <label class="field-label">
          Video Title (Urdu — Optional)
          <input type="text" id="videoTitleUrInput" class="field-input" dir="rtl" value="${esc(v.titleUr)}" maxlength="140" placeholder="اختیاری اردو عنوان..." />
        </label>
      </div>

      <div class="form-grid-2">
        <label class="field-label">
          Description (English)
          <input type="text" id="videoDescInput" class="field-input" value="${esc(v.description)}" maxlength="300" placeholder="Short promotional summary shown below the video..." />
        </label>
        <label class="field-label">
          Description (Urdu — Optional)
          <input type="text" id="videoDescUrInput" class="field-input" dir="rtl" value="${esc(v.descriptionUr)}" maxlength="300" placeholder="اختیاری اردو تفصیل..." />
        </label>
      </div>

      <div class="form-grid-2" style="align-items:end;">
        <label class="field-label">
          Upload 16:9 720p Video File (MP4 / WebM / MOV, max 100 MB)
          <input type="file" id="videoFileUploadInput" accept="video/mp4,video/webm,video/quicktime,video/x-m4v" />
        </label>
        <label class="field-label">
          Or Paste Direct MP4 / YouTube / Vimeo URL
          <div style="display:flex;gap:6px;">
            <input type="text" id="videoUrlInput" class="field-input" value="${esc(currentVideoUrl)}" maxlength="2000" placeholder="https://... or https://youtu.be/..." />
            <button type="button" class="btn btn-outline btn-sm" id="clearVideoUrlBtn">Clear</button>
          </div>
        </label>
      </div>

      <div id="videoUploadProgressWrap" class="hidden" style="display:flex;flex-direction:column;gap:5px;">
        <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;color:#027245;">
          <span id="videoUploadProgressText">Uploading 720p video to Firebase Storage...</span>
          <span id="videoUploadProgressPct">0%</span>
        </div>
        <div class="video-upload-progress">
          <div class="video-upload-progress-bar" id="videoUploadProgressBar"></div>
        </div>
      </div>

      <div class="form-grid-2" style="align-items:end;">
        <label class="field-label">
          Custom 16:9 Thumbnail / Poster Image (Optional)
          <input type="file" id="videoPosterUploadInput" accept="image/png,image/jpeg,image/webp" />
        </label>
        <label class="field-label">
          Or Poster Image Path / URL
          <input type="text" id="videoPosterUrlInput" class="field-input" value="${esc(currentPosterData)}" placeholder="assets/images/mobile/... or https://..." />
        </label>
      </div>

      <div class="form-grid-2" style="grid-template-columns:1.2fr 1fr 0.8fr 0.7fr;">
        <label class="field-label">
          Category / Tag
          <input type="text" id="videoCatInput" class="field-input" value="${esc(v.categoryLabel)}" maxlength="60" placeholder="Platform Intro" />
        </label>
        <label class="field-label">
          Resolution Label
          <input type="text" id="videoResInput" class="field-input" value="${esc(v.resolutionLabel)}" maxlength="40" placeholder="720p HD • 16:9" />
        </label>
        <label class="field-label">
          Duration
          <input type="text" id="videoDurInput" class="field-input" value="${esc(v.durationLabel)}" maxlength="24" placeholder="0:45" />
        </label>
        <label class="field-label">
          Sort #
          <input type="number" id="videoSortInput" class="field-input" value="${esc(v.sortOrder)}" min="1" max="1000" />
        </label>
      </div>

      <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;cursor:pointer;">
        <input type="checkbox" id="videoActiveCheck" ${v.active !== false ? 'checked' : ''} />
        Visible on Public Landing Page (3-in-a-row 16:9 Video Section)
      </label>

      <div class="modal-actions">
        <button type="button" class="btn btn-outline" id="cancelVideoModalBtn">Cancel</button>
        <button type="submit" class="btn btn-primary" id="saveVideoSubmitBtn">${existingVideo ? 'Save Video Changes' : 'Save Promotional Video'}</button>
      </div>
    </form>
  `);

  const titleEl = document.getElementById('videoTitleInput');
  const urlEl = document.getElementById('videoUrlInput');
  const posterUrlEl = document.getElementById('videoPosterUrlInput');
  const resEl = document.getElementById('videoResInput');
  const durEl = document.getElementById('videoDurInput');
  const previewBox = document.getElementById('videoModalLivePreview');
  const aspectNote = document.getElementById('videoAspectCheckNote');

  const cleanupModalPreview = () => {
    if (pendingObjectPreviewUrl) {
      URL.revokeObjectURL(pendingObjectPreviewUrl);
      pendingObjectPreviewUrl = '';
    }
    closeAdminModal();
  };

  const syncVideoPreview = () => {
    const cleanPoster = sanitizePosterUrl(currentPosterData) || '../assets/images/mobile/img_hero_technician.jpg';
    const previewPoster = resolveAdminAssetUrl(cleanPoster);
    const titlePreview = titleEl.value.trim() || '16:9 720p Video Preview';
    const specBadge = [resEl.value.trim() || '720p HD • 16:9', durEl.value.trim()].filter(Boolean).join(' • ');

    if (pendingObjectPreviewUrl) {
      previewBox.innerHTML = `<video controls playsinline poster="${esc(previewPoster)}" src="${esc(pendingObjectPreviewUrl)}"></video>`;
      return;
    }

    const parsed = parseVideoSource(currentVideoUrl);
    if (parsed.type === 'direct') {
      previewBox.innerHTML = `<video controls preload="metadata" playsinline poster="${esc(previewPoster)}" src="${esc(resolveAdminAssetUrl(parsed.src))}"></video>`;
    } else if (parsed.type === 'youtube' || parsed.type === 'vimeo') {
      previewBox.innerHTML = `<iframe src="${esc(parsed.embedUrl)}" title="${esc(titlePreview)}" allowfullscreen></iframe>`;
    } else {
      previewBox.innerHTML = `
        <img src="${esc(previewPoster)}" alt="${esc(titlePreview)}" />
        <span class="video-admin-overlay-pill">${esc(specBadge)} &bull; Ready for Video Upload / URL</span>
      `;
    }
  };
  syncVideoPreview();

  urlEl?.addEventListener('input', () => {
    if (pendingObjectPreviewUrl) {
      URL.revokeObjectURL(pendingObjectPreviewUrl);
      pendingObjectPreviewUrl = '';
    }
    pendingVideoFile = null;
    currentVideoUrl = urlEl.value.trim();
    if (!currentVideoUrl) currentStoragePath = '';
    syncVideoPreview();
  });

  posterUrlEl?.addEventListener('input', () => {
    currentPosterData = posterUrlEl.value.trim();
    syncVideoPreview();
  });

  resEl?.addEventListener('input', syncVideoPreview);
  durEl?.addEventListener('input', syncVideoPreview);

  document.getElementById('clearVideoUrlBtn')?.addEventListener('click', () => {
    if (pendingObjectPreviewUrl) {
      URL.revokeObjectURL(pendingObjectPreviewUrl);
      pendingObjectPreviewUrl = '';
    }
    pendingVideoFile = null;
    currentVideoUrl = '';
    currentStoragePath = '';
    urlEl.value = '';
    const fileInput = document.getElementById('videoFileUploadInput');
    if (fileInput) fileInput.value = '';
    syncVideoPreview();
  });

  document.getElementById('videoFileUploadInput')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 100 * 1024 * 1024) {
      showToast('Video exceeds 100 MB limit. Compress to 720p MP4 before uploading.');
      e.target.value = '';
      return;
    }

    pendingVideoFile = file;
    if (pendingObjectPreviewUrl) URL.revokeObjectURL(pendingObjectPreviewUrl);
    pendingObjectPreviewUrl = URL.createObjectURL(file);

    try {
      const meta = await extractVideoMetadataAndPoster(file);
      resEl.value = meta.resolutionLabel;
      if (meta.durationLabel) durEl.value = meta.durationLabel;
      if (meta.posterData) {
        currentPosterData = meta.posterData;
        posterUrlEl.value = meta.posterData;
      }
      if (!meta.is16x9 || !meta.is720pOrHigher) {
        aspectNote.innerHTML = `<span style="color:#b45309;font-weight:700;">Detected ${meta.width}×${meta.height}. Recommended: 1280×720 (720p HD, 16:9). Video will still fit the 16:9 frame cleanly.</span>`;
      } else {
        aspectNote.innerHTML = `<span style="color:#027245;font-weight:700;">Verified ${meta.width}×${meta.height} (16:9 ${meta.is720pOrHigher ? '720p+' : ''}) &bull; Auto-captured 16:9 poster thumbnail!</span>`;
      }
      if (!titleEl.value.trim()) {
        titleEl.value = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 120);
      }
    } catch (err) {
      aspectNote.innerHTML = `<span style="color:#b45309;">${esc(err.message)}</span>`;
    }
    syncVideoPreview();
  });

  document.getElementById('videoPosterUploadInput')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      currentPosterData = await compressImageFileToDataUrl(file, 960, 180000);
      posterUrlEl.value = currentPosterData;
      syncVideoPreview();
      showToast('16:9 poster thumbnail loaded');
    } catch (err) {
      showToast(err.message || 'Could not process poster image');
    }
  });

  document.getElementById('closeAdminModalBtn')?.addEventListener('click', cleanupModalPreview);
  document.getElementById('cancelVideoModalBtn')?.addEventListener('click', cleanupModalPreview);

  document.getElementById('videoEditorForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const videoId = existingVideo ? (existingVideo.videoId || existingVideo.id) : `video_${Date.now()}`;
    const submitBtn = document.getElementById('saveVideoSubmitBtn');
    const progWrap = document.getElementById('videoUploadProgressWrap');
    const progBar = document.getElementById('videoUploadProgressBar');
    const progPct = document.getElementById('videoUploadProgressPct');
    const progTxt = document.getElementById('videoUploadProgressText');

    let finalVideoUrl = currentVideoUrl || urlEl.value.trim();
    let finalStoragePath = currentStoragePath || '';

    if (pendingVideoFile) {
      if (!state.isLiveAdmin) {
        showToast('Sign in as Live Admin first to upload video files to Firebase Storage, or paste a direct Video/YouTube URL.');
        return;
      }
      try {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Uploading Video...';
        progWrap.classList.remove('hidden');
        const uploaded = await uploadPromoVideoWeb({
          videoId,
          file: pendingVideoFile,
          onProgress: (pct) => {
            progBar.style.width = `${pct}%`;
            progPct.textContent = `${pct}%`;
          }
        });
        finalVideoUrl = uploaded.downloadUrl;
        finalStoragePath = uploaded.storagePath;
        progTxt.textContent = 'Upload complete — saving video record...';
      } catch (err) {
        submitBtn.disabled = false;
        submitBtn.textContent = existingVideo ? 'Save Video Changes' : 'Save Promotional Video';
        showToast(err.message || 'Video upload failed');
        aspectNote.innerHTML = `<span style="color:#b91c1c;font-weight:700;">${esc(err.message || 'Video upload failed')}</span>`;
        return;
      }
    } else if (finalVideoUrl && !sanitizeVideoUrl(finalVideoUrl)) {
      showToast('Video URL must start with https://, http://, or assets/');
      return;
    }

    try {
      submitBtn.disabled = true;
      await performSavePromoVideo({
        videoId,
        title: titleEl.value.trim(),
        titleUr: document.getElementById('videoTitleUrInput').value.trim(),
        description: document.getElementById('videoDescInput').value.trim(),
        descriptionUr: document.getElementById('videoDescUrInput').value.trim(),
        categoryLabel: document.getElementById('videoCatInput').value.trim() || 'Promo',
        videoUrl: sanitizeVideoUrl(finalVideoUrl),
        storagePath: finalStoragePath,
        posterData: sanitizePosterUrl(currentPosterData || posterUrlEl.value.trim()),
        resolutionLabel: resEl.value.trim() || '720p HD • 16:9',
        durationLabel: durEl.value.trim(),
        active: document.getElementById('videoActiveCheck').checked,
        sortOrder: Math.max(1, Number(document.getElementById('videoSortInput').value) || 1)
      });
      cleanupModalPreview();
    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.textContent = existingVideo ? 'Save Video Changes' : 'Save Promotional Video';
      showToast(err.message || 'Failed to save video');
    }
  });
}

function openRecordPaymentModal(preselectTechId = '') {
  const techs = getTechnicians();
  const options = techs
    .map(
      (t) =>
        `<option value="${esc(t.userId || t.id)}" ${
          (t.userId || t.id) === preselectTechId ? 'selected' : ''
        }>${esc(t.fullName)} (${esc(categoryMeta(t.categoryId).name)})</option>`
    )
    .join('');

  let receiptImg = '';

  openAdminModal(`
    <div class="modal-header">
      <h3>Record Payment Received from Skill Person</h3>
      <button type="button" class="modal-close-btn" id="closeAdminModalBtn">&times;</button>
    </div>
    <form id="recordPaymentForm" style="display:flex;flex-direction:column;gap:10px;">
      <label class="field-label">
        Select Skill Person Account
        <select id="pTechSelect" class="field-input">
          ${options}
          <option value="__custom__">+ Enter Custom Skill Person</option>
        </select>
      </label>

      <div class="form-grid-2">
        <label class="field-label">
          Skill Person Name *
          <input type="text" id="pName" class="field-input" required />
        </label>
        <label class="field-label">
          Phone Number *
          <input type="text" id="pPhone" class="field-input" required />
        </label>
      </div>

      <div class="form-grid-2">
        <label class="field-label">
          Payment Purpose / Plan
          <select id="pPlanType" class="field-input">
            <option value="PRO_RENEWAL">Old Account Renewal (Pro)</option>
            <option value="PRO_NEW">New Pro Subscription</option>
            <option value="FEATURED">Featured Category Listing</option>
            <option value="OTHER">Other Service Fee</option>
          </select>
        </label>
        <label class="field-label">
          Payment Method
          <select id="pMethod" class="field-input">
            <option value="JazzCash">JazzCash</option>
            <option value="EasyPaisa">EasyPaisa</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Cash">Cash</option>
            <option value="Google Play">Google Play</option>
          </select>
        </label>
      </div>

      <div class="form-grid-2">
        <label class="field-label">
          Amount Received (PKR Rs.) *
          <input type="number" id="pAmount" class="field-input" value="499" min="0" required />
        </label>
        <label class="field-label">
          Validity Extension (Months)
          <select id="pMonths" class="field-input">
            <option value="1" selected>1 Month</option>
            <option value="3">3 Months</option>
            <option value="6">6 Months</option>
            <option value="12">12 Months</option>
          </select>
        </label>
      </div>

      <div class="form-grid-2">
        <label class="field-label">
          Transaction / Receipt Reference *
          <input type="text" id="pTxRef" class="field-input" placeholder="e.g., JC-8829104" required />
        </label>
        <label class="field-label">
          Upload Receipt Screenshot (Optional)
          <input type="file" id="pReceiptUpload" accept="image/*" style="font-size:12px;" />
        </label>
      </div>

      <label class="field-label">
        Notes / Admin Remarks
        <input type="text" id="pNote" class="field-input" placeholder="Received via JazzCash / confirmed on call" />
      </label>

      <div style="display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-top:6px;">
        <button type="button" class="btn btn-outline" id="cancelPayModalBtn">Cancel</button>
        <button type="submit" data-mode="PENDING" class="btn btn-amber">Save as Pending</button>
        <button type="submit" data-mode="APPROVE" class="btn btn-success">Approve &amp; Activate / Renew Now</button>
      </div>
    </form>
  `);

  const fillFromTech = () => {
    const val = document.getElementById('pTechSelect').value;
    const t = techs.find((x) => (x.userId || x.id) === val);
    if (t) {
      document.getElementById('pName').value = t.fullName || '';
      document.getElementById('pPhone').value = t.contactPhone || '';
    }
  };
  fillFromTech();
  document.getElementById('pTechSelect')?.addEventListener('change', fillFromTech);

  document.getElementById('pReceiptUpload')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      receiptImg = await compressImageFileToDataUrl(file, 720, 140000);
      showToast('Receipt image attached');
    } catch (err) {
      showToast(err.message);
    }
  });

  let submitMode = 'APPROVE';
  document.querySelectorAll('#recordPaymentForm button[type="submit"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      submitMode = btn.dataset.mode || 'APPROVE';
    });
  });

  document.getElementById('closeAdminModalBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('cancelPayModalBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('recordPaymentForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const selVal = document.getElementById('pTechSelect').value;
    const chosenTech = techs.find((x) => (x.userId || x.id) === selVal);
    const planType = document.getElementById('pPlanType').value;

    await performRecordPayment(
      {
        userId: chosenTech ? chosenTech.userId || chosenTech.id : `manual_${Date.now()}`,
        providerName: document.getElementById('pName').value.trim(),
        providerPhone: document.getElementById('pPhone').value.trim(),
        categoryName: chosenTech ? categoryMeta(chosenTech.categoryId).name : 'General',
        planType,
        amountPkr: Number(document.getElementById('pAmount').value) || 499,
        paymentMethod: document.getElementById('pMethod').value,
        transactionRef: document.getElementById('pTxRef').value.trim(),
        billingPeriodMonths: Number(document.getElementById('pMonths').value) || 1,
        receiptNote: document.getElementById('pNote').value.trim(),
        receiptImageData: receiptImg,
        isRenewal: planType === 'PRO_RENEWAL',
        adminRemarks: document.getElementById('pNote').value.trim()
      },
      submitMode === 'APPROVE'
    );
    closeAdminModal();
  });
}

function openRenewalApprovalModal(sub) {
  const cleanId = sub?.userId || sub?.id || '';
  const techs = getTechnicians();
  const techOptions = techs
    .map(
      (t) =>
        `<option value="${esc(t.userId || t.id)}" ${
          (t.userId || t.id) === cleanId ? 'selected' : ''
        }>${esc(t.fullName)} — ${esc(t.contactPhone)}</option>`
    )
    .join('');

  openAdminModal(`
    <div class="modal-header">
      <h3>${sub ? `Approve Old Account Renewal — ${esc(sub.providerName)}` : 'Log & Approve Old Account Renewal'}</h3>
      <button type="button" class="modal-close-btn" id="closeAdminModalBtn">&times;</button>
    </div>
    <form id="renewalApproveForm" style="display:flex;flex-direction:column;gap:10px;">
      ${
        sub
          ? `<div style="background:#f8fafc;padding:10px 12px;border-radius:10px;border:1px solid #e2e8f0;font-size:12.5px;">
               <strong>${esc(sub.providerName)}</strong> (${esc(sub.providerPhone)})<br/>
               Current Status: <strong>${esc(sub.renewalStatus)}</strong> &bull; Expiry: <strong>${fmtDate(sub.renewalExpiresAtMillis)}</strong>
             </div>`
          : `<label class="field-label">
               Select Old Skill Person Account
               <select id="renTechSelect" class="field-input">${techOptions}</select>
             </label>`
      }

      <div class="form-grid-2">
        <label class="field-label">
          Extend Validity By
          <select id="renMonths" class="field-input">
            <option value="1" selected>1 Month (30 Days)</option>
            <option value="3">3 Months (90 Days)</option>
            <option value="6">6 Months (180 Days)</option>
            <option value="12">12 Months (1 Year)</option>
          </select>
        </label>
        <label class="field-label">
          Renewal Amount (Rs.)
          <input type="number" id="renAmount" class="field-input" value="${Number(sub?.lastPaymentAmount) || 499}" min="0" />
        </label>
      </div>

      <label class="field-label">
        Admin Approval Remarks
        <input type="text" id="renRemarks" class="field-input" value="Old account renewed & re-approved by Admin" />
      </label>

      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button type="button" class="btn btn-outline" id="cancelRenModalBtn">Cancel</button>
        <button type="submit" class="btn btn-success">Approve Renewal &amp; Keep Listed</button>
      </div>
    </form>
  `);

  document.getElementById('closeAdminModalBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('cancelRenModalBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('renewalApproveForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const targetId = sub ? cleanId : document.getElementById('renTechSelect').value;
    const tech = techs.find((t) => (t.userId || t.id) === targetId);
    await performApproveRenewal({
      userId: targetId,
      providerName: sub?.providerName || tech?.fullName || 'Skill Person',
      providerPhone: sub?.providerPhone || tech?.contactPhone || '',
      months: Number(document.getElementById('renMonths').value) || 1,
      amountPkr: Number(document.getElementById('renAmount').value) || 499,
      adminRemarks: document.getElementById('renRemarks').value.trim()
    });
    closeAdminModal();
  });
}

function openCategoryEditorModal(cat = null) {
  const c = cat || {
    id: '',
    categoryId: '',
    name: '',
    subtitle: '',
    iconKey: '',
    iconData: '',
    subcategories: [],
    active: true,
    sortOrder: getCategories().length + 1
  };
  let currentIconData = String(c.iconData || '');
  let currentIconFormatNote = currentIconData
    ? currentIconData.startsWith('data:image/svg+xml')
      ? 'SVG Vector • Transparent 1:1'
      : 'Uploaded Icon • Transparent 1:1'
    : 'Default category icon active (upload SVG or PNG to customize)';

  openAdminModal(`
    <div class="modal-header">
      <h3>${cat ? `Edit Category: ${esc(c.name)}` : 'Add Service Category'}</h3>
      <button type="button" class="modal-close-btn" id="closeAdminModalBtn">&times;</button>
    </div>
    <form id="catForm" style="display:flex;flex-direction:column;gap:10px;">
      <div class="form-grid-2">
        <label class="field-label">
          Category ID (slug)
          <input type="text" id="catIdInput" class="field-input" value="${esc(c.categoryId || c.id)}" ${cat ? 'readonly' : 'required'} placeholder="e.g., home_security" />
        </label>
        <label class="field-label">
          Display Name *
          <input type="text" id="catNameInput" class="field-input" value="${esc(c.name)}" required />
        </label>
      </div>
      <label class="field-label">
        Subtitle
        <input type="text" id="catSubInput" class="field-input" value="${esc(c.subtitle || '')}" />
      </label>
      <label class="field-label">
        Subcategories (comma separated)
        <input type="text" id="catSubsInput" class="field-input" value="${esc((c.subcategories || []).join(', '))}" />
      </label>

      <div class="field-label">
        <span>Service Icon (SVG preferred, PNG &amp; all formats)</span>
        <div class="cat-icon-upload-row" id="catIconDropZone">
          <div class="cat-icon-preview-box" id="catIconPreviewBox" title="Click or drop 1:1 icon (SVG / PNG / all image formats)"></div>
          <div class="cat-icon-upload-meta">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <label for="catIconUploadInput" class="btn btn-outline btn-sm" style="cursor:pointer;">Upload Icon</label>
              <input type="file" id="catIconUploadInput" accept=".svg,image/svg+xml,image/png,image/webp,image/jpeg,image/gif,image/x-icon,image/bmp,image/*" class="hidden" />
              <button type="button" class="btn btn-outline btn-sm ${currentIconData ? '' : 'hidden'}" id="catIconClearBtn">Remove Icon</button>
            </div>
            <div id="catIconStatusText" style="font-size:11.5px;color:#0f766e;font-weight:600;">${esc(currentIconFormatNote)}</div>
            <div class="cat-icon-spec-note">
              Format: <strong>SVG (preferred)</strong> or PNG / all formats &bull; Background: <strong>Transparent</strong> &bull; Style: Simple, modern, flat vector &bull; Shape: <strong>Square, 1:1</strong>
            </div>
          </div>
        </div>
      </div>

      <div class="form-grid-2">
        <label class="field-label">
          Sort Order
          <input type="number" id="catSortInput" class="field-input" value="${Number(c.sortOrder) || 1}" min="1" />
        </label>
        <label class="field-label" style="justify-content:center;">
          <span>Visibility</span>
          <span style="display:flex;align-items:center;gap:6px;"><input type="checkbox" id="catActiveInput" ${c.active !== false ? 'checked' : ''} /> Active on Mobile App</span>
        </label>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button type="button" class="btn btn-outline" id="cancelCatModalBtn">Cancel</button>
        <button type="submit" class="btn btn-primary">Save Category</button>
      </div>
    </form>
  `);

  const syncIconPreview = () => {
    const box = document.getElementById('catIconPreviewBox');
    const clearBtn = document.getElementById('catIconClearBtn');
    const statusEl = document.getElementById('catIconStatusText');
    if (box) {
      if (currentIconData) {
        box.innerHTML = `<img src="${esc(currentIconData)}" alt="Service Icon Preview" class="cat-icon-preview-img" />`;
      } else {
        box.innerHTML = `<span style="font-size:26px;line-height:1;">${esc(c.icon || '🔧')}</span>`;
      }
    }
    if (clearBtn) {
      clearBtn.classList.toggle('hidden', !currentIconData);
    }
    if (statusEl) {
      statusEl.textContent = currentIconFormatNote;
      statusEl.style.color = currentIconData ? '#0f766e' : '#64748b';
    }
  };

  const handleIconFile = async (file) => {
    if (!file) return;
    try {
      const processed = await processCategoryIconFileToDataUrl(file);
      currentIconData = processed.dataUrl;
      currentIconFormatNote = `${file.name} • ${processed.formatLabel}`;
      syncIconPreview();
      showToast('Service icon ready (1:1 transparent)');
    } catch (err) {
      showToast(err?.message || 'Could not process service icon');
    }
  };

  syncIconPreview();

  const fileInput = document.getElementById('catIconUploadInput');
  const previewBox = document.getElementById('catIconPreviewBox');
  const dropZone = document.getElementById('catIconDropZone');

  previewBox?.addEventListener('click', () => fileInput?.click());
  fileInput?.addEventListener('change', async (e) => {
    await handleIconFile(e.target.files?.[0]);
    e.target.value = '';
  });

  dropZone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
  });
  dropZone?.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
  dropZone?.addEventListener('drop', async (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    const dropped = e.dataTransfer?.files?.[0];
    if (dropped) await handleIconFile(dropped);
  });

  document.getElementById('catIconClearBtn')?.addEventListener('click', () => {
    currentIconData = '';
    currentIconFormatNote = 'Default category icon active (upload SVG or PNG to customize)';
    syncIconPreview();
  });

  document.getElementById('closeAdminModalBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('cancelCatModalBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('catForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('catIdInput').value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '_');
    const subs = document
      .getElementById('catSubsInput')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = {
      id,
      categoryId: id,
      name: document.getElementById('catNameInput').value.trim(),
      subtitle: document.getElementById('catSubInput').value.trim(),
      iconKey: id,
      iconData: currentIconData,
      subcategories: subs,
      active: document.getElementById('catActiveInput').checked,
      sortOrder: Number(document.getElementById('catSortInput').value) || 1
    };
    if (state.isLiveAdmin) {
      await saveCategoryEntity(payload);
    } else {
      const idx = state.data.categories.findIndex((x) => x.id === id);
      const merged = { ...payload, icon: categoryMeta(id).icon, bg: categoryMeta(id).bg };
      if (idx >= 0) state.data.categories[idx] = merged;
      else state.data.categories.push(merged);
      persistLocal();
    }
    showToast(`Category ${payload.name} saved`);
    closeAdminModal();
    renderAll();
  });
}

/* ==================== RENDER LAPTOP ADMIN CONSOLE ==================== */
function renderSidebarBadges() {
  const pendingAcc = getTechnicians().filter((t) => t.verificationStatus === 'PENDING').length;
  const pendingRen = getSubscriptions().filter(
    (s) => s.renewalStatus === 'RENEWAL_PENDING' || s.renewalStatus === 'EXPIRED'
  ).length;
  const pendingPay = getPayments().filter((p) => p.status === 'PENDING').length;
  const openComp = getComplaints().filter((c) => c.status !== 'RESOLVED').length;
  const supportUnread = getAdminSupportConversations()
    .reduce((acc, c) => acc + Number(c.unreadCountAdmin || 0), 0);
  const blogsCount = getBlogs().filter((b) => b.status === 'PUBLISHED').length;
  const partnersCount = getPartners().filter((p) => p.active !== false).length;
  const teamCount = getTeamMembers().filter((m) => m.active !== false && m.featured !== false).length;
  const videosCount = getPromoVideos().filter((v) => v.active !== false).length;

  const setBadge = (id, count) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = String(count);
    el.classList.toggle('hidden', count === 0);
  };
  setBadge('badgePendingAccounts', pendingAcc);
  setBadge('badgePendingRenewals', pendingRen);
  setBadge('badgePendingPayments', pendingPay);
  setBadge('badgeOpenComplaints', openComp);
  setBadge('badgeSupportUnread', supportUnread);
  setBadge('badgeBlogsCount', blogsCount);
  setBadge('badgePartnersCount', partnersCount);
  setBadge('badgeTeamCount', teamCount);
  setBadge('badgeVideosCount', videosCount);

  document.querySelectorAll('.admin-nav-btn[data-admin-section]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.adminSection === state.adminSection);
  });
}

function renderAdminPane() {
  renderSidebarBadges();
  const root = document.getElementById('adminMainPane');
  if (!root) return;

  if (state.adminSection === 'overview') return renderAdminOverview(root);
  if (state.adminSection === 'accounts') return renderAdminAccounts(root);
  if (state.adminSection === 'renewals') return renderAdminRenewals(root);
  if (state.adminSection === 'banners') return renderAdminBanners(root);
  if (state.adminSection === 'payments') return renderAdminPayments(root);
  if (state.adminSection === 'accounts_ledger') return renderAdminAccountsLedger(root);
  if (state.adminSection === 'categories') return renderAdminCategories(root);
  if (state.adminSection === 'blogs') return renderAdminBlogs(root);
  if (state.adminSection === 'partners') return renderAdminPartners(root);
  if (state.adminSection === 'team') return renderAdminTeam(root);
  if (state.adminSection === 'videos') return renderAdminVideos(root);
  if (state.adminSection === 'support_inbox') return renderAdminSupportInbox(root);
  return renderAdminOperations(root);
}

function renderAdminOverview(root) {
  const techs = getTechnicians();
  const activeAccounts = techs.filter((t) => t.verificationStatus === 'APPROVED');
  const pendingAccounts = techs.filter((t) => t.verificationStatus === 'PENDING');
  const subs = getSubscriptions();
  const renewalQueue = subs.filter((s) => s.renewalStatus === 'RENEWAL_PENDING' || s.renewalStatus === 'EXPIRED');
  const activeRenewals = subs.filter((s) => s.renewalStatus === 'ACTIVE');
  const payments = getPayments();
  const approvedPayments = payments.filter((p) => p.status === 'APPROVED');
  const pendingPayments = payments.filter((p) => p.status === 'PENDING');
  const paymentReceivedSum = approvedPayments.reduce((acc, p) => acc + (Number(p.amountPkr) || 0), 0);
  const paymentDueSum = pendingPayments.reduce((acc, p) => acc + (Number(p.amountPkr) || 0), 0);
  const banners = getBanners();
  const activeBanners = banners.filter((b) => b.active);

  root.innerHTML = `
    <div class="pane-header">
      <div>
        <h2>Admin Operations Dashboard</h2>
        <p>Approve new accounts, manage Main &amp; Category banners, approve old account renewals, and verify Skill Person payments</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-primary" data-jump-section="banners" data-open-banner-add="1">+ Add Banner</button>
        <button type="button" class="btn btn-outline" data-jump-section="payments" data-open-pay-add="1">+ Record Payment</button>
        <button type="button" class="btn btn-outline" data-jump-section="accounts_ledger">Open Accounts</button>
      </div>
    </div>

    <div class="kpi-grid kpi-grid-corp">
      <div class="kpi-card kpi-corp-emerald">
        <span class="kpi-label">Active Accounts</span>
        <span class="kpi-value">${activeAccounts.length}</span>
        <span class="kpi-sub">${techs.length} Registered Skill Persons</span>
      </div>
      <div class="kpi-card kpi-corp-amber">
        <span class="kpi-label">New Accounts Pending</span>
        <span class="kpi-value">${pendingAccounts.length}</span>
        <span class="kpi-sub">Awaiting CNIC &amp; Trade Review</span>
      </div>
      <div class="kpi-card kpi-corp-blue">
        <span class="kpi-label">Old Renewals Due / Pending</span>
        <span class="kpi-value">${renewalQueue.length}</span>
        <span class="kpi-sub">${activeRenewals.length} Active Pro Renewals</span>
      </div>
      <div class="kpi-card kpi-corp-teal">
        <span class="kpi-label">Payment Received</span>
        <span class="kpi-value">${fmtRs(paymentReceivedSum)}</span>
        <span class="kpi-sub">${approvedPayments.length} Approved Receipts</span>
      </div>
      <div class="kpi-card kpi-corp-rose">
        <span class="kpi-label">Payment Due</span>
        <span class="kpi-value">${fmtRs(paymentDueSum)}</span>
        <span class="kpi-sub">${pendingPayments.length} Pending Verification</span>
      </div>
      <div class="kpi-card kpi-corp-indigo">
        <span class="kpi-label">Total Banners</span>
        <span class="kpi-value">${banners.length}</span>
        <span class="kpi-sub">${banners.filter((b) => b.placement === 'HOME').length} Home &bull; ${banners.filter((b) => b.placement === 'CATEGORY').length} Category Slides</span>
      </div>
      <div class="kpi-card kpi-corp-mint">
        <span class="kpi-label">Active Banners</span>
        <span class="kpi-value">${activeBanners.length}</span>
        <span class="kpi-sub">${activeBanners.filter((b) => b.placement === 'HOME').length} Home &bull; ${activeBanners.filter((b) => b.placement === 'CATEGORY').length} Category Active</span>
      </div>
    </div>
  `;

  bindAdminCommonActions(root);
}

function renderAdminAccounts(root) {
  const techs = getTechnicians();
  const users = getUsers();
  const q = state.accountSearch.trim().toLowerCase();

  const showingUsers = state.accountFilter === 'USERS' || state.accountFilter === 'SUSPENDED';

  const filteredTechs = techs.filter((t) => {
    if (['PENDING', 'APPROVED', 'REJECTED'].includes(state.accountFilter) && t.verificationStatus !== state.accountFilter) {
      return false;
    }
    if (!q) return true;
    return [t.fullName, t.categoryId, t.contactPhone, t.workingArea, t.cnicNumber]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });

  const filteredUsers = users.filter((u) => {
    if (state.accountFilter === 'SUSPENDED' && !u.suspended) return false;
    if (!q) return true;
    return [u.displayName, u.email, u.phoneNumber, u.defaultArea, u.role]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });

  const filterTabs = [
    ['PENDING', `Pending New (${techs.filter((t) => t.verificationStatus === 'PENDING').length})`],
    ['APPROVED', `Approved (${techs.filter((t) => t.verificationStatus === 'APPROVED').length})`],
    ['REJECTED', 'Rejected'],
    ['ALL_TECH', 'All Skill Persons'],
    ['USERS', 'App Users'],
    ['SUSPENDED', 'Suspended']
  ];

  root.innerHTML = `
    <div class="pane-header">
      <div>
        <h2>Approve New Accounts &amp; Directory</h2>
        <p>Inspect CNIC &amp; trade details for new Skill Persons, verify badges, or manage app user roles</p>
      </div>
      ${
        !state.isLiveAdmin
          ? `<button type="button" class="btn btn-outline" id="addDemoTechBtn">+ Add Test New Account</button>`
          : ''
      }
    </div>

    <div class="filter-toolbar">
      <div class="chip-tabs">
        ${filterTabs
          .map(
            ([k, label]) =>
              `<button type="button" class="chip-tab ${state.accountFilter === k ? 'active' : ''}" data-acc-filter="${k}">${esc(label)}</button>`
          )
          .join('')}
      </div>
      <input type="search" id="accSearchInput" class="search-box" value="${esc(state.accountSearch)}" placeholder="Search name, phone, area..." />
    </div>

    <div class="data-table-wrap">
      ${
        showingUsers
          ? `<table class="data-table">
               <thead>
                 <tr>
                   <th>User</th>
                   <th>Contact &amp; Area</th>
                   <th>Role</th>
                   <th>Status</th>
                   <th>Actions</th>
                 </tr>
               </thead>
               <tbody>
                 ${
                   filteredUsers.length
                     ? filteredUsers
                         .map(
                           (u) => `
                           <tr>
                             <td><strong>${esc(u.displayName)}</strong><br/><span style="font-size:11.5px;color:#64748b;">${esc(u.email)}</span></td>
                             <td>${esc(u.phoneNumber || '—')}<br/><span style="font-size:11.5px;color:#64748b;">${esc(u.defaultArea || '')}</span></td>
                             <td>
                               <select class="field-input" style="padding:5px 8px;font-size:12px;width:auto;" data-user-role="${esc(u.userId || u.id)}">
                                 <option value="CUSTOMER" ${u.role === 'CUSTOMER' ? 'selected' : ''}>CUSTOMER</option>
                                 <option value="PROVIDER" ${u.role === 'PROVIDER' ? 'selected' : ''}>PROVIDER</option>
                                 <option value="ADMIN" ${u.role === 'ADMIN' ? 'selected' : ''}>ADMIN</option>
                               </select>
                             </td>
                             <td><span class="badge ${u.suspended ? 'badge-red' : 'badge-green'}">${u.suspended ? 'SUSPENDED' : 'ACTIVE'}</span></td>
                             <td>
                               <button type="button" class="btn btn-sm ${u.suspended ? 'btn-success' : 'btn-danger'}" data-toggle-suspend="${esc(u.userId || u.id)}">
                                 ${u.suspended ? 'Unsuspend' : 'Suspend'}
                               </button>
                             </td>
                           </tr>`
                         )
                         .join('')
                     : '<tr><td colspan="5" style="text-align:center;color:#64748b;">No matching users.</td></tr>'
                 }
               </tbody>
             </table>`
          : `<table class="data-table">
               <thead>
                 <tr>
                   <th>Skill Person</th>
                   <th>Category &amp; Area</th>
                   <th>Charge</th>
                   <th>Verification</th>
                   <th>Actions</th>
                 </tr>
               </thead>
               <tbody>
                 ${
                   filteredTechs.length
                     ? filteredTechs
                         .map((t) => {
                           const cat = categoryMeta(t.categoryId);
                           return `
                             <tr>
                               <td>
                                 <strong>${esc(t.fullName)}</strong> ${t.verifiedBadge ? '<span class="badge badge-green">Verified</span>' : ''}
                                 <div style="font-size:11.5px;color:#64748b;">${esc(t.contactPhone)}</div>
                               </td>
                               <td>
                                 <strong>${esc(cat.name)}</strong> &bull; ${esc(t.subcategory || 'General')}
                                 <div style="font-size:11.5px;color:#64748b;">${esc(t.workingArea)}</div>
                               </td>
                               <td>${esc(t.visitCharge)}</td>
                               <td>
                                 <span class="badge ${statusBadgeClass(t.verificationStatus)}">${esc(t.verificationStatus)}</span>
                                 <div style="font-size:11px;color:#64748b;margin-top:2px;">${t.listed ? 'Listed in App' : 'Hidden'}</div>
                               </td>
                               <td>
                                 <div class="table-actions">
                                   <button type="button" class="btn btn-outline btn-sm" data-inspect-tech="${esc(t.userId || t.id)}">Inspect</button>
                                   ${
                                     t.verificationStatus !== 'APPROVED'
                                       ? `<button type="button" class="btn btn-success btn-sm" data-quick-approve-tech="${esc(t.userId || t.id)}">Approve</button>`
                                       : ''
                                   }
                                   ${
                                     t.verificationStatus !== 'REJECTED'
                                       ? `<button type="button" class="btn btn-danger btn-sm" data-quick-reject-tech="${esc(t.userId || t.id)}">Reject</button>`
                                       : ''
                                   }
                                 </div>
                               </td>
                             </tr>`;
                         })
                         .join('')
                     : '<tr><td colspan="5" style="text-align:center;color:#64748b;">No Skill Person records in this filter.</td></tr>'
                 }
               </tbody>
             </table>`
      }
    </div>
  `;

  root.querySelectorAll('[data-acc-filter]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.accountFilter = btn.dataset.accFilter;
      renderAdminPane();
    })
  );
  document.getElementById('accSearchInput')?.addEventListener('input', (e) => {
    state.accountSearch = e.target.value;
    renderAdminPane();
  });
  document.getElementById('addDemoTechBtn')?.addEventListener('click', () => {
    const num = state.data.technicians.length + 1;
    const id = `tech_demo_${Date.now()}`;
    state.data.technicians.unshift({
      id,
      userId: id,
      fullName: `Nadeem Technician #${num}`,
      categoryId: 'plumber',
      subcategory: 'Water Motor',
      expertise: 'Water Motor Winding & Pipe Fitting',
      bio: 'New demo registration awaiting admin review.',
      yearsExperience: 5,
      contactPhone: '+92 302 9911022',
      phoneVerified: true,
      visitCharge: 'Rs. 450',
      availabilityHours: '9:00 AM - 9:00 PM',
      workingArea: 'Model Town, Lahore',
      serviceRadiusKm: 15,
      availableNow: true,
      listed: false,
      verificationStatus: 'PENDING',
      verifiedBadge: false,
      adminRemarks: '',
      cnicNumber: '35201-4401928-5',
      profilePhotoData: '',
      latitude: 31.483,
      longitude: 74.326,
      averageRating: 0,
      reviewCount: 0,
      completedJobs: 0
    });
    persistLocal();
    showToast('Added new pending demo account');
    renderAll();
  });

  root.querySelectorAll('[data-toggle-suspend]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const uid = btn.dataset.toggleSuspend;
      const u = users.find((x) => (x.userId || x.id) === uid);
      if (!u) return;
      if (state.isLiveAdmin) {
        await updateUserAccount({ userId: uid, suspended: !u.suspended, role: u.role || 'CUSTOMER' });
      } else {
        u.suspended = !u.suspended;
        persistLocal();
      }
      showToast(`${u.displayName}: ${u.suspended ? 'Active' : 'Suspended'}`);
      renderAll();
    })
  );

  root.querySelectorAll('[data-user-role]').forEach((sel) =>
    sel.addEventListener('change', async () => {
      const uid = sel.dataset.userRole;
      const u = users.find((x) => (x.userId || x.id) === uid);
      if (!u) return;
      if (state.isLiveAdmin) {
        await updateUserAccount({ userId: uid, suspended: Boolean(u.suspended), role: sel.value });
      } else {
        u.role = sel.value;
        persistLocal();
      }
      showToast(`Role updated to ${sel.value}`);
      renderAll();
    })
  );

  bindAdminCommonActions(root);
}

function renderAdminRenewals(root) {
  const subs = getSubscriptions();
  const q = state.renewalSearch.trim().toLowerCase();

  const filtered = subs.filter((s) => {
    if (state.renewalFilter === 'NEEDS_ACTION' && !['RENEWAL_PENDING', 'EXPIRED'].includes(s.renewalStatus)) {
      return false;
    }
    if (['RENEWAL_PENDING', 'EXPIRED', 'ACTIVE'].includes(state.renewalFilter) && s.renewalStatus !== state.renewalFilter) {
      return false;
    }
    if (!q) return true;
    return [s.providerName, s.providerPhone, s.tier, s.renewalStatus, s.lastPaymentId]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });

  const tabs = [
    ['NEEDS_ACTION', `Needs Renewal Approval (${subs.filter((s) => ['RENEWAL_PENDING', 'EXPIRED'].includes(s.renewalStatus)).length})`],
    ['RENEWAL_PENDING', 'Renewal Pending'],
    ['EXPIRED', 'Expired Old Accounts'],
    ['ACTIVE', 'Active Renewed'],
    ['ALL', 'All Subscriptions']
  ];

  root.innerHTML = `
    <div class="pane-header">
      <div>
        <h2>Renew Old Accounts &amp; Approve</h2>
        <p>Approve renewal requests from existing Skill Persons, extend Pro validity (+1 to +12 months), and keep them active on the mobile app</p>
      </div>
      <button type="button" class="btn btn-primary" id="openNewRenewalBtn">+ Log Old Account Renewal</button>
    </div>

    <div class="filter-toolbar">
      <div class="chip-tabs">
        ${tabs
          .map(
            ([k, label]) =>
              `<button type="button" class="chip-tab ${state.renewalFilter === k ? 'active' : ''}" data-ren-filter="${k}">${esc(label)}</button>`
          )
          .join('')}
      </div>
      <input type="search" id="renSearchInput" class="search-box" value="${esc(state.renewalSearch)}" placeholder="Search provider, phone, ref..." />
    </div>

    <div class="data-table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Old Skill Person</th>
            <th>Tier &amp; Status</th>
            <th>Valid Until</th>
            <th>Last Payment</th>
            <th>Admin Remarks</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${
            filtered.length
              ? filtered
                  .map(
                    (s) => `
                    <tr>
                      <td>
                        <strong>${esc(s.providerName)}</strong>
                        <div style="font-size:11.5px;color:#64748b;">${esc(s.providerPhone)}</div>
                      </td>
                      <td>
                        <span class="badge ${s.tier === 'PRO' ? 'badge-blue' : 'badge-gray'}">${esc(s.tier)}</span>
                        <span class="badge ${statusBadgeClass(s.renewalStatus)}">${esc(s.renewalStatus)}</span>
                      </td>
                      <td>${fmtDate(s.renewalExpiresAtMillis)}</td>
                      <td>
                        <strong>${fmtRs(s.lastPaymentAmount || 0)}</strong>
                        <div style="font-size:11px;color:#64748b;">${esc(s.lastPaymentId || 'No ref')}</div>
                      </td>
                      <td style="max-width:210px;font-size:12px;color:#475569;">${esc(s.adminRemarks || '—')}</td>
                      <td>
                        <div class="table-actions">
                          <button type="button" class="btn btn-success btn-sm" data-quick-approve-renewal="${esc(s.userId || s.id)}">Approve (+1 Mo)</button>
                          <button type="button" class="btn btn-outline btn-sm" data-custom-renewal="${esc(s.userId || s.id)}">Extend / Edit</button>
                          ${
                            s.renewalStatus !== 'EXPIRED'
                              ? `<button type="button" class="btn btn-danger btn-sm" data-expire-renewal="${esc(s.userId || s.id)}">Mark Expired</button>`
                              : ''
                          }
                        </div>
                      </td>
                    </tr>`
                  )
                  .join('')
              : '<tr><td colspan="6" style="text-align:center;color:#64748b;">No renewal accounts in this filter.</td></tr>'
          }
        </tbody>
      </table>
    </div>
  `;

  root.querySelectorAll('[data-ren-filter]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.renewalFilter = btn.dataset.renFilter;
      renderAdminPane();
    })
  );
  document.getElementById('renSearchInput')?.addEventListener('input', (e) => {
    state.renewalSearch = e.target.value;
    renderAdminPane();
  });
  document.getElementById('openNewRenewalBtn')?.addEventListener('click', () => openRenewalApprovalModal(null));
  root.querySelectorAll('[data-custom-renewal]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const s = subs.find((x) => (x.userId || x.id) === btn.dataset.customRenewal);
      if (s) openRenewalApprovalModal(s);
    })
  );
  root.querySelectorAll('[data-expire-renewal]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const s = subs.find((x) => (x.userId || x.id) === btn.dataset.expireRenewal);
      if (s) await performRejectRenewal(s, 'Marked expired awaiting renewal payment');
    })
  );

  bindAdminCommonActions(root);
}

function renderAdminBanners(root) {
  const banners = getBanners();
  const categories = getCategories();

  const filtered = banners.filter((b) => {
    if (state.bannerPlacementTab === 'HOME' && b.placement !== 'HOME') return false;
    if (state.bannerPlacementTab === 'CATEGORY') {
      if (b.placement !== 'CATEGORY') return false;
      if (state.bannerCategoryFilter !== 'all' && b.categoryId !== state.bannerCategoryFilter && b.categoryId !== 'all') {
        return false;
      }
    }
    return true;
  });

  root.innerHTML = `
    <div class="pane-header">
      <div>
        <h2>Manage Banners (Main Page &amp; Categories)</h2>
        <p>Add, edit, reorder, or toggle banners shown at the bottom of the Main Page and Category Pages in the Mobile App</p>
      </div>
      <button type="button" class="btn btn-primary" id="addBannerBtn">+ Add New Banner</button>
    </div>

    <div class="filter-toolbar">
      <div class="chip-tabs">
        <button type="button" class="chip-tab ${state.bannerPlacementTab === 'ALL' ? 'active' : ''}" data-ban-tab="ALL">All Banners (${banners.length})</button>
        <button type="button" class="chip-tab ${state.bannerPlacementTab === 'HOME' ? 'active' : ''}" data-ban-tab="HOME">Main Page / Home (${banners.filter((b) => b.placement === 'HOME').length})</button>
        <button type="button" class="chip-tab ${state.bannerPlacementTab === 'CATEGORY' ? 'active' : ''}" data-ban-tab="CATEGORY">Category Pages (${banners.filter((b) => b.placement === 'CATEGORY').length})</button>
      </div>
      ${
        state.bannerPlacementTab === 'CATEGORY'
          ? `<select id="banCatFilter" class="field-input" style="width:auto;min-width:190px;">
               <option value="all" ${state.bannerCategoryFilter === 'all' ? 'selected' : ''}>All Categories Filter</option>
               ${categories
                 .map(
                   (c) =>
                     `<option value="${esc(c.id)}" ${state.bannerCategoryFilter === c.id ? 'selected' : ''}>${esc(c.name)}</option>`
                 )
                 .join('')}
             </select>`
          : ''
      }
    </div>

    <div class="admin-card-grid">
      ${
        filtered.length
          ? filtered
              .map((b) => {
                const targetLabel =
                  b.placement === 'HOME'
                    ? 'Main Page (Home)'
                    : b.categoryId === 'all'
                    ? 'All Category Pages'
                    : `Category: ${categoryMeta(b.categoryId).name}`;
                return `
                  <div class="admin-card">
                    <div class="info-card-top">
                      <span class="badge ${b.placement === 'HOME' ? 'badge-blue' : 'badge-green'}">${esc(targetLabel)}</span>
                      <span class="badge ${b.active ? 'badge-green' : 'badge-gray'}">${b.active ? `Active #${b.sortOrder || 1}` : 'Hidden'}</span>
                    </div>

                    <div class="banner-mini-preview">
                      ${b.imageData ? `<img src="${esc(resolveAdminAssetUrl(b.imageData))}" alt="${esc(b.headline)}" class="banner-mini-img" />` : ''}
                      <div class="banner-mini-text">
                        <div class="banner-mini-eyebrow">${esc(b.eyebrow)}</div>
                        <div class="banner-mini-title">${esc(b.headline)}</div>
                        <div class="banner-mini-desc">${esc(b.description)}</div>
                      </div>
                      <span class="banner-mini-cta">${esc(b.ctaLabel)} &rarr;</span>
                    </div>

                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                      <div class="table-actions">
                        <button type="button" class="btn btn-outline btn-sm" data-edit-banner="${esc(b.bannerId || b.id)}">Edit</button>
                        <button type="button" class="btn btn-outline btn-sm" data-toggle-banner="${esc(b.bannerId || b.id)}">${b.active ? 'Disable' : 'Enable'}</button>
                        <button type="button" class="btn btn-outline btn-sm" data-preview-banner="${esc(b.bannerId || b.id)}">Preview in Phone</button>
                      </div>
                      <button type="button" class="btn btn-danger btn-sm" data-delete-banner="${esc(b.bannerId || b.id)}">Delete</button>
                    </div>
                  </div>`;
              })
              .join('')
          : '<div class="admin-card"><p style="margin:0;color:#64748b;">No banners found here. Click "+ Add New Banner" to publish one.</p></div>'
      }
    </div>
  `;

  document.getElementById('addBannerBtn')?.addEventListener('click', () => openBannerEditorModal(null));
  root.querySelectorAll('[data-ban-tab]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.bannerPlacementTab = btn.dataset.banTab;
      renderAdminPane();
    })
  );
  document.getElementById('banCatFilter')?.addEventListener('change', (e) => {
    state.bannerCategoryFilter = e.target.value;
    renderAdminPane();
  });

  root.querySelectorAll('[data-edit-banner]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const b = banners.find((x) => (x.bannerId || x.id) === btn.dataset.editBanner);
      if (b) openBannerEditorModal(b);
    })
  );

  root.querySelectorAll('[data-toggle-banner]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const b = banners.find((x) => (x.bannerId || x.id) === btn.dataset.toggleBanner);
      if (b) await performSaveBanner({ ...b, active: !b.active });
    })
  );

  root.querySelectorAll('[data-delete-banner]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      await performDeleteBanner(btn.dataset.deleteBanner);
    })
  );

  root.querySelectorAll('[data-preview-banner]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const b = banners.find((x) => (x.bannerId || x.id) === btn.dataset.previewBanner);
      if (!b) return;
      document.getElementById('portalWorkspace').dataset.activePane = 'mobile';
      if (b.placement === 'HOME') {
        const homeSlides = getActiveBannersForHome();
        const idx = Math.max(0, homeSlides.findIndex((x) => (x.bannerId || x.id) === (b.bannerId || b.id)));
        state.homeBannerIndex = idx;
        navigateMobile('home');
      } else {
        if (b.categoryId && b.categoryId !== 'all') state.selectedCategoryId = b.categoryId;
        const catSlides = getActiveBannersForCategory(state.selectedCategoryId);
        const idx = Math.max(0, catSlides.findIndex((x) => (x.bannerId || x.id) === (b.bannerId || b.id)));
        state.categoryBannerIndex = idx;
        navigateMobile('categories');
      }
      showToast('Focused banner in Current Mobile App');
    })
  );
}

function renderAdminPayments(root) {
  const payments = getPayments();
  const q = state.paymentSearch.trim().toLowerCase();

  const filtered = payments.filter((p) => {
    if (state.paymentStatusFilter !== 'ALL' && p.status !== state.paymentStatusFilter) return false;
    if (state.paymentMethodFilter !== 'ALL' && p.paymentMethod !== state.paymentMethodFilter) return false;
    if (!q) return true;
    return [p.providerName, p.providerPhone, p.transactionRef, p.categoryName, p.planType]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });

  const approvedSum = payments
    .filter((p) => p.status === 'APPROVED')
    .reduce((acc, p) => acc + (Number(p.amountPkr) || 0), 0);
  const pendingSum = payments
    .filter((p) => p.status === 'PENDING')
    .reduce((acc, p) => acc + (Number(p.amountPkr) || 0), 0);

  root.innerHTML = `
    <div class="pane-header">
      <div>
        <h2>Payments Received from Skill Persons</h2>
        <p>Track JazzCash, EasyPaisa, Bank Transfer &amp; Cash fees; approve payments to activate new or renewed Pro accounts</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-outline" id="exportPaymentsCsvBtn">Export CSV</button>
        <button type="button" class="btn btn-primary" id="recordPaymentBtn">+ Record Payment Received</button>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <span class="kpi-label">Total Verified Revenue</span>
        <span class="kpi-value">${fmtRs(approvedSum)}</span>
        <span class="kpi-sub">${payments.filter((p) => p.status === 'APPROVED').length} Approved Receipts</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Pending Verification</span>
        <span class="kpi-value">${fmtRs(pendingSum)}</span>
        <span class="kpi-sub">${payments.filter((p) => p.status === 'PENDING').length} Awaiting Approval</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Renewal Payments</span>
        <span class="kpi-value">${payments.filter((p) => p.planType === 'PRO_RENEWAL' || p.isRenewal).length}</span>
        <span class="kpi-sub">Old Skill Persons Renewing</span>
      </div>
    </div>

    <div class="filter-toolbar">
      <div class="chip-tabs">
        ${['ALL', 'PENDING', 'APPROVED', 'REJECTED', 'REFUNDED']
          .map(
            (st) =>
              `<button type="button" class="chip-tab ${state.paymentStatusFilter === st ? 'active' : ''}" data-pay-status="${st}">${st}</button>`
          )
          .join('')}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <select id="payMethodFilter" class="field-input" style="width:auto;">
          <option value="ALL" ${state.paymentMethodFilter === 'ALL' ? 'selected' : ''}>All Methods</option>
          <option value="JazzCash" ${state.paymentMethodFilter === 'JazzCash' ? 'selected' : ''}>JazzCash</option>
          <option value="EasyPaisa" ${state.paymentMethodFilter === 'EasyPaisa' ? 'selected' : ''}>EasyPaisa</option>
          <option value="Bank Transfer" ${state.paymentMethodFilter === 'Bank Transfer' ? 'selected' : ''}>Bank Transfer</option>
          <option value="Cash" ${state.paymentMethodFilter === 'Cash' ? 'selected' : ''}>Cash</option>
          <option value="Google Play" ${state.paymentMethodFilter === 'Google Play' ? 'selected' : ''}>Google Play</option>
        </select>
        <input type="search" id="paySearchInput" class="search-box" value="${esc(state.paymentSearch)}" placeholder="Search provider or Tx Ref..." />
      </div>
    </div>

    <div class="data-table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Skill Person</th>
            <th>Plan &amp; Period</th>
            <th>Amount</th>
            <th>Method &amp; Ref</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${
            filtered.length
              ? filtered
                  .map(
                    (p) => `
                    <tr>
                      <td>${fmtDate(p.createdAt || p.createdAtMillis)}</td>
                      <td>
                        <strong>${esc(p.providerName)}</strong>
                        <div style="font-size:11.5px;color:#64748b;">${esc(p.categoryName)} &bull; ${esc(p.providerPhone)}</div>
                      </td>
                      <td>
                        <strong>${esc(p.planType)}</strong>
                        <div style="font-size:11.5px;color:#64748b;">${Number(p.billingPeriodMonths) || 1} month(s)</div>
                      </td>
                      <td><strong>${fmtRs(p.amountPkr)}</strong></td>
                      <td>
                        <strong>${esc(p.paymentMethod)}</strong>
                        <div style="font-size:11.5px;color:#64748b;">${esc(p.transactionRef)}</div>
                      </td>
                      <td><span class="badge ${statusBadgeClass(p.status)}">${esc(p.status)}</span></td>
                      <td>
                        <div class="table-actions">
                          <button type="button" class="btn btn-outline btn-sm" data-view-receipt="${esc(p.paymentId || p.id)}">Receipt</button>
                          ${
                            p.status !== 'APPROVED'
                              ? `<button type="button" class="btn btn-success btn-sm" data-approve-payment="${esc(p.paymentId || p.id)}">Approve</button>`
                              : ''
                          }
                          ${
                            p.status === 'PENDING'
                              ? `<button type="button" class="btn btn-danger btn-sm" data-reject-payment="${esc(p.paymentId || p.id)}">Reject</button>`
                              : ''
                          }
                        </div>
                      </td>
                    </tr>`
                  )
                  .join('')
              : '<tr><td colspan="7" style="text-align:center;color:#64748b;">No payment records match the filter.</td></tr>'
          }
        </tbody>
      </table>
    </div>
  `;

  document.getElementById('recordPaymentBtn')?.addEventListener('click', () => openRecordPaymentModal());
  document.getElementById('exportPaymentsCsvBtn')?.addEventListener('click', () => {
    const header = ['Date', 'Provider', 'Phone', 'Category', 'Plan', 'Months', 'AmountPKR', 'Method', 'TxRef', 'Status'];
    const rows = filtered.map((p) => [
      fmtDate(p.createdAt || p.createdAtMillis),
      p.providerName,
      p.providerPhone,
      p.categoryName,
      p.planType,
      p.billingPeriodMonths || 1,
      p.amountPkr,
      p.paymentMethod,
      p.transactionRef,
      p.status
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skillconnect-payments-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  });

  root.querySelectorAll('[data-pay-status]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.paymentStatusFilter = btn.dataset.payStatus;
      renderAdminPane();
    })
  );
  document.getElementById('payMethodFilter')?.addEventListener('change', (e) => {
    state.paymentMethodFilter = e.target.value;
    renderAdminPane();
  });
  document.getElementById('paySearchInput')?.addEventListener('input', (e) => {
    state.paymentSearch = e.target.value;
    renderAdminPane();
  });

  root.querySelectorAll('[data-view-receipt]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const p = payments.find((x) => (x.paymentId || x.id) === btn.dataset.viewReceipt);
      if (!p) return;
      openAdminModal(`
        <div class="modal-header">
          <h3>Payment Receipt — ${esc(p.providerName)}</h3>
          <button type="button" class="modal-close-btn" id="closeAdminModalBtn">&times;</button>
        </div>
        <div style="font-size:13px;line-height:1.5;">
          <div><strong>Amount:</strong> ${fmtRs(p.amountPkr)} (${Number(p.billingPeriodMonths) || 1} month)</div>
          <div><strong>Method:</strong> ${esc(p.paymentMethod)} &bull; <strong>Ref:</strong> ${esc(p.transactionRef)}</div>
          <div><strong>Plan:</strong> ${esc(p.planType)} &bull; <strong>Status:</strong> ${esc(p.status)}</div>
          <div><strong>Note:</strong> ${esc(p.receiptNote || '—')}</div>
        </div>
        ${
          p.receiptImageData
            ? `<img src="${esc(p.receiptImageData)}" alt="Payment Receipt" class="doc-preview-img" style="max-height:320px;" />`
            : '<div style="padding:12px;background:#f8fafc;border-radius:10px;font-size:12px;color:#64748b;">No receipt image uploaded for this entry.</div>'
        }
        <div style="display:flex;justify-content:flex-end;gap:8px;">
          ${p.status !== 'APPROVED' ? `<button type="button" class="btn btn-success" id="receiptApproveBtn">Approve &amp; Activate</button>` : ''}
          <button type="button" class="btn btn-outline" id="closeAdminModalBtn2">Close</button>
        </div>
      `);
      document.getElementById('closeAdminModalBtn')?.addEventListener('click', closeAdminModal);
      document.getElementById('closeAdminModalBtn2')?.addEventListener('click', closeAdminModal);
      document.getElementById('receiptApproveBtn')?.addEventListener('click', async () => {
        await performPaymentDecision(p, 'APPROVED', 'Receipt verified by Admin');
        closeAdminModal();
      });
    })
  );

  root.querySelectorAll('[data-reject-payment]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const p = payments.find((x) => (x.paymentId || x.id) === btn.dataset.rejectPayment);
      if (p) await performPaymentDecision(p, 'REJECTED', 'Transaction ref could not be verified');
    })
  );

  bindAdminCommonActions(root);
}

function renderAdminAccountsLedger(root) {
  const payments = getPayments();
  const approvedPayments = payments.filter((p) => p.status === 'APPROVED');
  const heads = getExpenseHeads();
  const expenses = getExpenses();

  const currKey = getCurrentMonthKey();
  const lastKey = getLastMonthKey();

  let activeMonthKey = '';
  if (state.accountsPeriod === 'CURRENT_MONTH') activeMonthKey = currKey;
  else if (state.accountsPeriod === 'LAST_MONTH') activeMonthKey = lastKey;
  else if (state.accountsPeriod === 'CUSTOM_MONTH') activeMonthKey = state.accountsSelectedMonth || currKey;

  const paymentMonthKey = (p) => toMonthKey(p.paidAtMillis || p.createdAt || p.createdAtMillis || p.updatedAt);
  const expenseMonthKey = (e) => toMonthKey(e.monthKey || e.expenseDate || e.createdAt);

  const summarizeMonth = (mk) => {
    const incRows = mk ? approvedPayments.filter((p) => paymentMonthKey(p) === mk) : approvedPayments;
    const expRows = mk ? expenses.filter((e) => expenseMonthKey(e) === mk) : expenses;
    const income = incRows.reduce((acc, p) => acc + (Number(p.amountPkr) || 0), 0);
    const expense = expRows.reduce((acc, e) => acc + (Number(e.amountPkr) || 0), 0);
    const profit = income - expense;
    return { incRows, expRows, income, expense, profit };
  };

  const currStats = summarizeMonth(currKey);
  const lastStats = summarizeMonth(lastKey);
  const activeStats = summarizeMonth(activeMonthKey);

  const monthSet = new Set([currKey, lastKey]);
  approvedPayments.forEach((p) => {
    const mk = paymentMonthKey(p);
    if (mk) monthSet.add(mk);
  });
  expenses.forEach((e) => {
    const mk = expenseMonthKey(e);
    if (mk) monthSet.add(mk);
  });
  const allMonths = Array.from(monthSet).filter(Boolean).sort((a, b) => b.localeCompare(a));

  const filteredExpenses = activeStats.expRows.filter(
    (e) => state.accountsHeadFilter === 'ALL' || e.headId === state.accountsHeadFilter
  );

  const periodLabel = activeMonthKey ? fmtMonthLabel(activeMonthKey) : 'All Months';
  const profitClass = activeStats.profit >= 0 ? 'profit-positive' : 'profit-negative';

  const headMap = new Map(heads.map((h) => [h.headId || h.id, h]));
  const editingHead = state.editingExpenseHeadId
    ? heads.find((h) => (h.headId || h.id) === state.editingExpenseHeadId) || null
    : null;

  const headTotals = heads.map((h) => {
    const rows = activeStats.expRows.filter((e) => e.headId === (h.headId || h.id));
    const total = rows.reduce((acc, e) => acc + (Number(e.amountPkr) || 0), 0);
    return { head: h, count: rows.length, total };
  });

  root.innerHTML = `
    <div class="pane-header">
      <div>
        <h2>Accounts — Income, Expenses &amp; Monthly Profit</h2>
        <p>Income syncs automatically from Approved Skill Person Payments. Add Expense Heads &amp; Expenses to track auto-calculated monthly Profit.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-outline" id="accAddHeadBtn">+ Add Expense Head</button>
        <button type="button" class="btn btn-primary" id="accAddExpenseBtn">+ Add Expense</button>
      </div>
    </div>

    <div class="filter-toolbar">
      <div class="chip-tabs">
        <button type="button" class="chip-tab ${state.accountsPeriod === 'CURRENT_MONTH' ? 'active' : ''}" data-acc-period="CURRENT_MONTH">Current Month (${esc(fmtMonthLabel(currKey))})</button>
        <button type="button" class="chip-tab ${state.accountsPeriod === 'LAST_MONTH' ? 'active' : ''}" data-acc-period="LAST_MONTH">Last Month (${esc(fmtMonthLabel(lastKey))})</button>
        <button type="button" class="chip-tab ${state.accountsPeriod === 'ALL_TIME' ? 'active' : ''}" data-acc-period="ALL_TIME">All Months</button>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <label style="font-size:12px;font-weight:600;color:#475569;">Pick Month:</label>
        <input type="month" id="accCustomMonthInput" class="field-input" style="width:auto;padding:6px 10px;" value="${esc(activeMonthKey || state.accountsSelectedMonth || currKey)}" />
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card kpi-corp-teal">
        <span class="kpi-label">Income (${esc(periodLabel)})</span>
        <span class="kpi-value">${fmtRs(activeStats.income)}</span>
        <span class="kpi-sub">${activeStats.incRows.length} Approved Payments Received</span>
      </div>
      <div class="kpi-card kpi-corp-rose">
        <span class="kpi-label">Expenses (${esc(periodLabel)})</span>
        <span class="kpi-value">${fmtRs(activeStats.expense)}</span>
        <span class="kpi-sub">${activeStats.expRows.length} Expense Entries Logged</span>
      </div>
      <div class="kpi-card ${activeStats.profit >= 0 ? 'kpi-corp-emerald' : 'kpi-corp-amber'}">
        <span class="kpi-label">Net Profit (${esc(periodLabel)})</span>
        <span class="kpi-value ${profitClass}">${fmtRs(activeStats.profit)}</span>
        <span class="kpi-sub">Auto-calculated: Income &minus; Expenses</span>
      </div>
    </div>

    <div class="accounts-compare-grid">
      <div class="accounts-month-box current">
        <div class="info-card-top">
          <strong style="font-size:13.5px;">Current Month &bull; ${esc(fmtMonthLabel(currKey))}</strong>
          <button type="button" class="btn btn-outline btn-sm" data-acc-period="CURRENT_MONTH">View Details</button>
        </div>
        <div class="accounts-month-metrics">
          <div class="accounts-metric-cell">
            <div class="accounts-metric-label">Income</div>
            <div class="accounts-metric-val">${fmtRs(currStats.income)}</div>
          </div>
          <div class="accounts-metric-cell">
            <div class="accounts-metric-label">Expenses</div>
            <div class="accounts-metric-val">${fmtRs(currStats.expense)}</div>
          </div>
          <div class="accounts-metric-cell">
            <div class="accounts-metric-label">Profit</div>
            <div class="accounts-metric-val ${currStats.profit >= 0 ? 'profit-positive' : 'profit-negative'}">${fmtRs(currStats.profit)}</div>
          </div>
        </div>
      </div>

      <div class="accounts-month-box">
        <div class="info-card-top">
          <strong style="font-size:13.5px;">Last Month &bull; ${esc(fmtMonthLabel(lastKey))}</strong>
          <button type="button" class="btn btn-outline btn-sm" data-acc-period="LAST_MONTH">View Details</button>
        </div>
        <div class="accounts-month-metrics">
          <div class="accounts-metric-cell">
            <div class="accounts-metric-label">Income</div>
            <div class="accounts-metric-val">${fmtRs(lastStats.income)}</div>
          </div>
          <div class="accounts-metric-cell">
            <div class="accounts-metric-label">Expenses</div>
            <div class="accounts-metric-val">${fmtRs(lastStats.expense)}</div>
          </div>
          <div class="accounts-metric-cell">
            <div class="accounts-metric-label">Profit</div>
            <div class="accounts-metric-val ${lastStats.profit >= 0 ? 'profit-positive' : 'profit-negative'}">${fmtRs(lastStats.profit)}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="chip-tabs">
      <button type="button" class="chip-tab ${state.accountsTab === 'SUMMARY' ? 'active' : ''}" data-acc-tab="SUMMARY">Monthly Profit Ledger (${allMonths.length})</button>
      <button type="button" class="chip-tab ${state.accountsTab === 'INCOME' ? 'active' : ''}" data-acc-tab="INCOME">Income from Payments (${activeStats.incRows.length})</button>
      <button type="button" class="chip-tab ${state.accountsTab === 'EXPENSES' ? 'active' : ''}" data-acc-tab="EXPENSES">Expense Details (${activeStats.expRows.length})</button>
      <button type="button" class="chip-tab ${state.accountsTab === 'HEADS' ? 'active' : ''}" data-acc-tab="HEADS">Expense Heads (${heads.length})</button>
    </div>

    ${
      state.accountsTab === 'SUMMARY'
        ? `
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Approved Payments</th>
                  <th>Total Income</th>
                  <th>Total Expenses</th>
                  <th>Auto Profit</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${
                  allMonths.length
                    ? allMonths
                        .map((mk) => {
                          const s = summarizeMonth(mk);
                          const isCurr = mk === currKey;
                          const isLast = mk === lastKey;
                          const tag = isCurr ? ' <span class="badge badge-green">Current</span>' : isLast ? ' <span class="badge badge-amber">Last Month</span>' : '';
                          return `
                            <tr>
                              <td><strong>${esc(fmtMonthLabel(mk))}</strong>${tag}</td>
                              <td>${s.incRows.length} payment(s)</td>
                              <td style="font-weight:700;color:#0f766e;">${fmtRs(s.income)}</td>
                              <td style="font-weight:700;color:#be123c;">${fmtRs(s.expense)}</td>
                              <td><strong class="${s.profit >= 0 ? 'profit-positive' : 'profit-negative'}">${fmtRs(s.profit)}</strong></td>
                              <td>
                                <button type="button" class="btn btn-outline btn-sm" data-acc-pick-month="${esc(mk)}">Inspect Month</button>
                              </td>
                            </tr>`;
                        })
                        .join('')
                    : '<tr><td colspan="6" style="text-align:center;color:#64748b;">No monthly records yet.</td></tr>'
                }
              </tbody>
            </table>
          </div>
        `
        : state.accountsTab === 'INCOME'
        ? `
          <div class="info-card-top" style="margin-bottom:2px;">
            <strong style="font-size:13.5px;">Approved Payments Received — ${esc(periodLabel)}</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" data-jump-section="payments">Open Payments Section</button>
              <button type="button" class="btn btn-primary btn-sm" data-jump-section="payments" data-open-pay-add="1">+ Record Payment</button>
            </div>
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Skill Person</th>
                  <th>Plan &amp; Category</th>
                  <th>Method &amp; Ref</th>
                  <th>Amount Received</th>
                </tr>
              </thead>
              <tbody>
                ${
                  activeStats.incRows.length
                    ? activeStats.incRows
                        .map(
                          (p) => `
                          <tr>
                            <td>${fmtDate(p.createdAt || p.createdAtMillis)}</td>
                            <td>
                              <strong>${esc(p.providerName)}</strong>
                              <div style="font-size:11.5px;color:#64748b;">${esc(p.providerPhone || '')}</div>
                            </td>
                            <td>${esc(p.planType)} &bull; ${esc(p.categoryName || 'General')}</td>
                            <td>${esc(p.paymentMethod)} (${esc(p.transactionRef)})</td>
                            <td><strong style="color:#0f766e;">${fmtRs(p.amountPkr)}</strong></td>
                          </tr>`
                        )
                        .join('')
                    : `<tr><td colspan="5" style="text-align:center;color:#64748b;">No approved Skill Person payments found for ${esc(periodLabel)}.</td></tr>`
                }
              </tbody>
            </table>
          </div>
        `
        : state.accountsTab === 'EXPENSES'
        ? `
          <div class="filter-toolbar">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <label style="font-size:12px;font-weight:600;color:#475569;">Filter by Expense Head:</label>
              <select id="accHeadFilterSelect" class="field-input" style="width:auto;padding:6px 10px;">
                <option value="ALL" ${state.accountsHeadFilter === 'ALL' ? 'selected' : ''}>All Heads (${activeStats.expRows.length})</option>
                ${heads
                  .map(
                    (h) =>
                      `<option value="${esc(h.headId || h.id)}" ${state.accountsHeadFilter === (h.headId || h.id) ? 'selected' : ''}>${esc(h.name)}</option>`
                  )
                  .join('')}
              </select>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="accAddExpenseInlineBtn">+ Add Expense Entry</button>
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Expense Head</th>
                  <th>Details</th>
                  <th>Method</th>
                  <th>Amount</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${
                  filteredExpenses.length
                    ? filteredExpenses
                        .map(
                          (ex) => `
                          <tr>
                            <td>${fmtDate(ex.expenseDate || ex.createdAt)}</td>
                            <td><span class="badge badge-gray">${esc(headMap.get(ex.headId)?.name || ex.headName || 'Misc')}</span></td>
                            <td>
                              <strong>${esc(ex.title)}</strong>
                              ${ex.notes ? `<div style="font-size:11.5px;color:#64748b;">${esc(ex.notes)}</div>` : ''}
                            </td>
                            <td>${esc(ex.paymentMethod || 'Cash')}</td>
                            <td><strong style="color:#be123c;">${fmtRs(ex.amountPkr)}</strong></td>
                            <td>
                              <div class="table-actions">
                                <button type="button" class="btn btn-outline btn-sm" data-edit-expense="${esc(ex.expenseId || ex.id)}">Edit</button>
                                <button type="button" class="btn btn-danger btn-sm" data-del-expense="${esc(ex.expenseId || ex.id)}">Delete</button>
                              </div>
                            </td>
                          </tr>`
                        )
                        .join('')
                    : `<tr><td colspan="6" style="text-align:center;color:#64748b;">No expenses recorded for ${esc(periodLabel)}. Click "+ Add Expense" to log one.</td></tr>`
                }
              </tbody>
            </table>
          </div>
        `
        : `
          <form id="inlineExpenseHeadForm" class="expense-head-editor-card">
            <div class="info-card-top">
              <strong style="font-size:13.5px;">${editingHead ? `Edit Expense Head — ${esc(editingHead.name)}` : 'Add Expense Head'}</strong>
              ${
                editingHead
                  ? `<label style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:#475569;">
                       <input type="checkbox" id="inlineHeadActiveInput" ${editingHead.active !== false ? 'checked' : ''} />
                       Active
                     </label>`
                  : '<span style="font-size:11.5px;color:#64748b;">Enter Head name &amp; description below</span>'
              }
            </div>
            <div class="expense-head-editor-grid">
              <label class="field-label">
                Head
                <input type="text" id="inlineHeadNameInput" class="field-input" required maxlength="60" placeholder="e.g., Office Rent, Ads, Salaries" value="${esc(editingHead?.name || '')}" />
              </label>
              <label class="field-label">
                Description
                <input type="text" id="inlineHeadDescInput" class="field-input" maxlength="180" placeholder="Short description for this expense head" value="${esc(editingHead?.description || '')}" />
              </label>
              <div style="display:flex;gap:8px;align-items:center;">
                <button type="submit" class="btn btn-primary">${editingHead ? 'Save Changes' : '+ Add Head'}</button>
                ${
                  editingHead
                    ? '<button type="button" class="btn btn-outline" id="cancelInlineEditHeadBtn">Cancel</button>'
                    : ''
                }
              </div>
            </div>
          </form>

          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Head</th>
                  <th>Description</th>
                  <th>Expenses (${esc(periodLabel)})</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${
                  headTotals.length
                    ? headTotals
                        .map(
                          ({ head, count, total }) => `
                          <tr>
                            <td><strong>${esc(head.name)}</strong></td>
                            <td style="color:#475569;font-size:12.5px;">${esc(head.description || '—')}</td>
                            <td>
                              <strong style="color:#be123c;">${fmtRs(total)}</strong>
                              <span style="font-size:11.5px;color:#64748b;">(${count})</span>
                            </td>
                            <td>
                              <span class="badge ${head.active !== false ? 'badge-green' : 'badge-gray'}">${head.active !== false ? 'Active' : 'Archived'}</span>
                            </td>
                            <td>
                              <div class="table-actions">
                                <button type="button" class="btn btn-outline btn-sm" data-edit-head="${esc(head.headId || head.id)}">Edit</button>
                                <button type="button" class="btn btn-danger btn-sm" data-del-head="${esc(head.headId || head.id)}">Delete</button>
                              </div>
                            </td>
                          </tr>`
                        )
                        .join('')
                    : '<tr><td colspan="5" style="text-align:center;color:#64748b;">No expense heads added yet. Use the Head &amp; Description form above to add one.</td></tr>'
                }
              </tbody>
            </table>
          </div>
        `
    }
  `;

  document.getElementById('accAddHeadBtn')?.addEventListener('click', () => openExpenseHeadModal(null));
  document.getElementById('accAddExpenseBtn')?.addEventListener('click', () => openExpenseModal(null));
  document.getElementById('accAddExpenseInlineBtn')?.addEventListener('click', () => openExpenseModal(null));

  root.querySelectorAll('[data-acc-period]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.accountsPeriod = btn.dataset.accPeriod;
      if (state.accountsPeriod === 'CURRENT_MONTH') state.accountsSelectedMonth = currKey;
      if (state.accountsPeriod === 'LAST_MONTH') state.accountsSelectedMonth = lastKey;
      renderAdminPane();
    })
  );

  document.getElementById('accCustomMonthInput')?.addEventListener('change', (e) => {
    const val = e.target.value;
    if (!val) return;
    state.accountsPeriod = 'CUSTOM_MONTH';
    state.accountsSelectedMonth = val.slice(0, 7);
    renderAdminPane();
  });

  root.querySelectorAll('[data-acc-tab]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.accountsTab = btn.dataset.accTab;
      if (state.accountsTab !== 'HEADS') state.editingExpenseHeadId = null;
      renderAdminPane();
    })
  );

  root.querySelectorAll('[data-acc-pick-month]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const mk = btn.dataset.accPickMonth;
      state.accountsSelectedMonth = mk;
      state.accountsPeriod = mk === currKey ? 'CURRENT_MONTH' : mk === lastKey ? 'LAST_MONTH' : 'CUSTOM_MONTH';
      state.accountsTab = 'INCOME';
      renderAdminPane();
    })
  );

  document.getElementById('accHeadFilterSelect')?.addEventListener('change', (e) => {
    state.accountsHeadFilter = e.target.value;
    renderAdminPane();
  });

  document.getElementById('cancelInlineEditHeadBtn')?.addEventListener('click', () => {
    state.editingExpenseHeadId = null;
    renderAdminPane();
  });

  document.getElementById('inlineExpenseHeadForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('inlineHeadNameInput')?.value.trim() || '';
    const description = document.getElementById('inlineHeadDescInput')?.value.trim() || '';
    const activeCheckbox = document.getElementById('inlineHeadActiveInput');
    const active = activeCheckbox ? activeCheckbox.checked : true;
    if (name.length < 2) return showToast('Enter a valid Expense Head name (min 2 chars)');

    const headObj = {
      headId: editingHead?.headId || editingHead?.id || `head_${Date.now()}`,
      name,
      description,
      active
    };

    try {
      if (state.isLiveAdmin) {
        await saveExpenseHeadWeb(headObj);
      } else {
        const list = state.data.expenseHeads || [];
        const idx = list.findIndex((x) => (x.headId || x.id) === headObj.headId);
        if (idx >= 0) list[idx] = { ...list[idx], ...headObj };
        else list.push(headObj);
        state.data.expenseHeads = list;
        persistLocal();
      }
      state.editingExpenseHeadId = null;
      showToast(editingHead ? 'Expense Head updated' : 'Expense Head added');
      renderAll();
    } catch (err) {
      showToast(err?.message || 'Failed to save Expense Head');
    }
  });

  root.querySelectorAll('[data-edit-expense]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const item = expenses.find((x) => (x.expenseId || x.id) === btn.dataset.editExpense);
      if (item) openExpenseModal(item);
    })
  );

  root.querySelectorAll('[data-del-expense]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const id = btn.dataset.delExpense;
      try {
        if (state.isLiveAdmin) {
          await deleteExpenseWeb(id);
        } else {
          state.data.expenses = (state.data.expenses || []).filter((x) => (x.expenseId || x.id) !== id);
          persistLocal();
          renderAll();
        }
        showToast('Expense removed');
      } catch (err) {
        showToast(err?.message || 'Failed to remove Expense');
      }
    })
  );

  root.querySelectorAll('[data-edit-head]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const id = btn.dataset.editHead;
      const h = heads.find((x) => (x.headId || x.id) === id);
      if (!h) return;
      state.editingExpenseHeadId = h.headId || h.id;
      renderAdminPane();
      setTimeout(() => document.getElementById('inlineHeadNameInput')?.focus(), 0);
    })
  );

  root.querySelectorAll('[data-del-head]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const id = btn.dataset.delHead;
      try {
        if (state.isLiveAdmin) {
          await deleteExpenseHeadWeb(id);
        } else {
          state.data.expenseHeads = (state.data.expenseHeads || []).filter((x) => (x.headId || x.id) !== id);
          persistLocal();
        }
        if (state.editingExpenseHeadId === id) state.editingExpenseHeadId = null;
        if (state.accountsHeadFilter === id) state.accountsHeadFilter = 'ALL';
        renderAll();
        showToast('Expense Head deleted');
      } catch (err) {
        showToast(err?.message || 'Failed to delete Expense Head');
      }
    })
  );

  bindAdminCommonActions(root);
}

function openExpenseHeadModal(existingHead) {
  openAdminModal(`
    <div class="modal-header">
      <h3>${existingHead ? 'Edit Expense Head' : 'Add New Expense Head'}</h3>
      <button type="button" class="modal-close-btn" id="closeAdminModalBtn">&times;</button>
    </div>
    <form id="expenseHeadForm" style="display:flex;flex-direction:column;gap:12px;">
      <label class="field-label">
        Expense Head Name
        <input type="text" id="expHeadNameInput" class="field-input" required maxlength="60" placeholder="e.g., Office Rent, Ads, Staff Salaries" value="${esc(existingHead?.name || '')}" />
      </label>
      <label class="field-label">
        Description (Optional)
        <input type="text" id="expHeadDescInput" class="field-input" maxlength="180" placeholder="Short note about this expense category" value="${esc(existingHead?.description || '')}" />
      </label>
      <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;">
        <input type="checkbox" id="expHeadActiveInput" ${existingHead?.active !== false ? 'checked' : ''} />
        Active Expense Head
      </label>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;">
        <button type="button" class="btn btn-outline" id="cancelExpHeadBtn">Cancel</button>
        <button type="submit" class="btn btn-primary">${existingHead ? 'Save Head' : 'Create Head'}</button>
      </div>
    </form>
  `);

  document.getElementById('closeAdminModalBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('cancelExpHeadBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('expenseHeadForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('expHeadNameInput').value.trim();
    const description = document.getElementById('expHeadDescInput').value.trim();
    const active = document.getElementById('expHeadActiveInput').checked;
    if (name.length < 2) return showToast('Enter a valid expense head name');

    const headObj = {
      headId: existingHead?.headId || existingHead?.id || `head_${Date.now()}`,
      name,
      description,
      active
    };

    try {
      if (state.isLiveAdmin) {
        await saveExpenseHeadWeb(headObj);
      } else {
        const list = state.data.expenseHeads || [];
        const idx = list.findIndex((x) => (x.headId || x.id) === headObj.headId);
        if (idx >= 0) list[idx] = { ...list[idx], ...headObj };
        else list.push(headObj);
        state.data.expenseHeads = list;
        persistLocal();
      }
      closeAdminModal();
      showToast(existingHead ? 'Expense Head updated' : 'Expense Head added');
      renderAll();
    } catch (err) {
      showToast(err?.message || 'Failed to save Expense Head');
    }
  });
}

function openExpenseModal(existingExpense) {
  const defaultHeads = [
    { headId: 'head_office', name: 'Office & Workspace', description: 'Co-working, stationery & desk expenses', active: true },
    { headId: 'head_marketing', name: 'Marketing & Ads', description: 'Social media promotions & print flyers', active: true },
    { headId: 'head_cloud', name: 'Server & Cloud Tools', description: 'Domain, hosting & software subscriptions', active: true },
    { headId: 'head_utilities', name: 'Internet & Utilities', description: 'Broadband internet & office electricity', active: true },
    { headId: 'head_staff', name: 'Staff & Support', description: 'Operations & verification staff payouts', active: true },
    { headId: 'head_misc', name: 'Miscellaneous', description: 'Other operational expenses', active: true }
  ];
  const existingHeads = getExpenseHeads();
  const heads = existingHeads.length ? existingHeads : defaultHeads;
  const usingFallbackHeads = existingHeads.length === 0;
  const defaultDate = existingExpense?.expenseDate || new Date().toISOString().slice(0, 10);

  openAdminModal(`
    <div class="modal-header">
      <h3>${existingExpense ? 'Edit Expense Detail' : 'Add New Expense'}</h3>
      <button type="button" class="modal-close-btn" id="closeAdminModalBtn">&times;</button>
    </div>
    <form id="expenseEntryForm" style="display:flex;flex-direction:column;gap:12px;">
      <label class="field-label">
        Expense Head
        <select id="expEntryHeadSelect" class="field-input" required>
          ${heads
            .map(
              (h) =>
                `<option value="${esc(h.headId || h.id)}" ${(existingExpense?.headId || heads[0]?.headId) === (h.headId || h.id) ? 'selected' : ''}>${esc(h.name)}</option>`
            )
            .join('')}
        </select>
      </label>
      <label class="field-label">
        Expense Title / Description
        <input type="text" id="expEntryTitleInput" class="field-input" required maxlength="120" placeholder="e.g., Facebook Boost Campaign or Office Internet" value="${esc(existingExpense?.title || '')}" />
      </label>
      <div class="field-row">
        <label class="field-label">
          Amount (PKR)
          <input type="number" id="expEntryAmountInput" class="field-input" min="0" step="1" required value="${esc(existingExpense?.amountPkr ?? '')}" placeholder="e.g., 1500" />
        </label>
        <label class="field-label">
          Expense Date
          <input type="date" id="expEntryDateInput" class="field-input" required value="${esc(defaultDate)}" />
        </label>
      </div>
      <label class="field-label">
        Payment Method
        <select id="expEntryMethodSelect" class="field-input">
          ${['Cash', 'Bank Transfer', 'JazzCash', 'EasyPaisa', 'Card', 'Other']
            .map((m) => `<option value="${m}" ${(existingExpense?.paymentMethod || 'Cash') === m ? 'selected' : ''}>${m}</option>`)
            .join('')}
        </select>
      </label>
      <label class="field-label">
        Notes / Vendor Details (Optional)
        <textarea id="expEntryNotesInput" class="field-input" rows="2" maxlength="300" placeholder="Invoice #, vendor name, or remarks">${esc(existingExpense?.notes || '')}</textarea>
      </label>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;">
        <button type="button" class="btn btn-outline" id="cancelExpEntryBtn">Cancel</button>
        <button type="submit" class="btn btn-primary">${existingExpense ? 'Update Expense' : 'Save Expense'}</button>
      </div>
    </form>
  `);

  document.getElementById('closeAdminModalBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('cancelExpEntryBtn')?.addEventListener('click', closeAdminModal);
  document.getElementById('expenseEntryForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const headId = document.getElementById('expEntryHeadSelect').value;
    const head = heads.find((h) => (h.headId || h.id) === headId);
    const title = document.getElementById('expEntryTitleInput').value.trim();
    const amountPkr = Math.max(0, Number(document.getElementById('expEntryAmountInput').value) || 0);
    const expenseDate = document.getElementById('expEntryDateInput').value || defaultDate;
    const monthKey = expenseDate.slice(0, 7);
    const paymentMethod = document.getElementById('expEntryMethodSelect').value;
    const notes = document.getElementById('expEntryNotesInput').value.trim();

    if (title.length < 2) return showToast('Enter an expense title');

    const expenseObj = {
      expenseId: existingExpense?.expenseId || existingExpense?.id || `exp_${Date.now()}`,
      headId,
      headName: head?.name || existingExpense?.headName || 'Misc',
      title,
      notes,
      amountPkr,
      monthKey,
      expenseDate,
      paymentMethod
    };

    try {
      if (state.isLiveAdmin) {
        if (usingFallbackHeads && head) {
          await saveExpenseHeadWeb(head);
        }
        await saveExpenseWeb(expenseObj);
      } else {
        if (usingFallbackHeads && head) {
          state.data.expenseHeads = [head];
        }
        const list = state.data.expenses || [];
        const idx = list.findIndex((x) => (x.expenseId || x.id) === expenseObj.expenseId);
        if (idx >= 0) list[idx] = { ...list[idx], ...expenseObj };
        else list.unshift(expenseObj);
        state.data.expenses = list;
        persistLocal();
      }
      state.accountsTab = 'EXPENSES';
      state.accountsSelectedMonth = monthKey;
      state.accountsPeriod = monthKey === getCurrentMonthKey()
        ? 'CURRENT_MONTH'
        : monthKey === getLastMonthKey()
        ? 'LAST_MONTH'
        : 'CUSTOM_MONTH';
      closeAdminModal();
      showToast(existingExpense ? 'Expense updated' : 'Expense saved');
      renderAll();
    } catch (err) {
      showToast(err?.message || 'Failed to save Expense');
    }
  });
}

function renderAdminCategories(root) {
  const categories = getCategories();
  root.innerHTML = `
    <div class="pane-header">
      <div>
        <h2>Main Service Groups &amp; Subcategories (${categories.length})</h2>
        <p>Organized into 8 main groups and subcategories for Pakistan service discovery &amp; Category Page banners</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${
          state.isLiveAdmin
            ? `<button type="button" class="btn btn-outline" id="seedCategoriesBtn">Sync 8 Main Groups to Firestore</button>`
            : ''
        }
        <button type="button" class="btn btn-primary" id="addCategoryBtn">+ Add Service Group</button>
      </div>
    </div>

    <div class="admin-card-grid">
      ${categories
        .map(
          (c) => `
          <div class="admin-card">
            <div class="info-card-top">
              <div style="display:flex;align-items:center;gap:10px;">
                <div class="sc-cat-icon-circle" style="background:${c.iconData ? 'transparent' : esc(c.bg || '#dcfce7')};${c.iconData ? 'border:1px solid #e2e8f0;' : ''}">${renderCategoryIconInnerHtml(c)}</div>
                <div>
                  <strong style="font-size:14px;">${esc(c.name)}</strong>
                  <div style="font-size:11.5px;color:#64748b;">Group #${c.sortOrder || 1} &bull; ${(c.subcategories || []).length} subcategories</div>
                </div>
              </div>
              <span class="badge ${c.active !== false ? 'badge-green' : 'badge-gray'}">${c.active !== false ? 'Active' : 'Hidden'}</span>
            </div>
            <div style="font-size:12px;color:#475569;">${esc(c.subtitle || '')}</div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;">
              ${(c.subcategories || []).map((s) => `<span class="badge badge-gray">${esc(s)}</span>`).join('')}
            </div>
            <div style="display:flex;gap:8px;margin-top:auto;">
              <button type="button" class="btn btn-outline btn-sm" data-edit-cat="${esc(c.id)}">Edit Group</button>
              <button type="button" class="btn btn-outline btn-sm" data-open-cat-phone="${esc(c.id)}">View in Mobile App</button>
            </div>
          </div>`
        )
        .join('')}
    </div>
  `;

  document.getElementById('addCategoryBtn')?.addEventListener('click', () => openCategoryEditorModal(null));
  document.getElementById('seedCategoriesBtn')?.addEventListener('click', async () => {
    const added = await seedCategoriesList(DEFAULT_CATEGORIES);
    showToast(added ? `Synced ${added} Main Service Groups` : 'All 8 Main Service Groups already synced');
  });
  root.querySelectorAll('[data-edit-cat]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const cat = categories.find((x) => x.id === btn.dataset.editCat);
      if (cat) openCategoryEditorModal(cat);
    })
  );
  root.querySelectorAll('[data-open-cat-phone]').forEach((btn) =>
    btn.addEventListener('click', () => {
      document.getElementById('portalWorkspace').dataset.activePane = 'mobile';
      openCategoryInMobile(btn.dataset.openCatPhone);
    })
  );
}

function renderAdminBlogs(root) {
  const blogs = getBlogs();
  const publishedCount = blogs.filter((b) => b.status === 'PUBLISHED').length;
  const draftCount = blogs.filter((b) => b.status === 'DRAFT').length;
  const featuredCount = blogs.filter((b) => b.status === 'PUBLISHED' && b.featuredOnHome).length;

  let savedCustomCats = [];
  try {
    const parsed = JSON.parse(localStorage.getItem('skillconnect_custom_blog_categories') || '[]');
    if (Array.isArray(parsed)) savedCustomCats = parsed.map((x) => String(x || '').trim()).filter(Boolean);
  } catch (_) {}
  const categories = [
    'All',
    ...new Set([
      ...BLOG_CATEGORIES.filter((c) => c !== 'All'),
      ...savedCustomCats,
      ...blogs.map((b) => b.category).filter(Boolean)
    ])
  ];

  const q = state.blogSearch.trim().toLowerCase();
  const filtered = blogs.filter((b) => {
    if (state.blogStatusFilter === 'PUBLISHED' && b.status !== 'PUBLISHED') return false;
    if (state.blogStatusFilter === 'DRAFT' && b.status !== 'DRAFT') return false;
    if (state.blogStatusFilter === 'SCHEDULED' && b.status !== 'SCHEDULED') return false;
    if (state.blogStatusFilter === 'FEATURED' && (!b.featuredOnHome || b.status !== 'PUBLISHED')) return false;
    if (state.blogCategoryFilter !== 'All' && b.category !== state.blogCategoryFilter) return false;
    if (!q) return true;
    const hay = [
      b.title,
      b.titleUr,
      b.category,
      b.categoryUr,
      b.excerpt,
      b.excerptUr,
      b.slug,
      b.author,
      b.authorUr,
      b.focusKeywords,
      b.focusKeywordsUr,
      ...(b.tags || []),
      ...(b.tagsUr || [])
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });

  root.innerHTML = `
    <div class="pane-header">
      <div>
        <h2>Blog &amp; SEO Content Manager</h2>
        <p>Manage bilingual English &amp; Urdu blog posts, featured Pakistani portraits, full SEO metadata, URL slugs, tags &amp; landing page 3-card selection</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${
          state.isLiveAdmin
            ? `<button type="button" class="btn btn-outline" id="seedDefaultBlogsBtn">Sync Default Blogs to Firestore</button>`
            : ''
        }
        <a href="../pages/blogs.html" target="_blank" rel="noopener" class="btn btn-outline">Open /pages/blogs.html</a>
        <button type="button" class="btn btn-primary" id="addBlogPostBtn">+ Add New Blog Post</button>
      </div>
    </div>

    <div class="kpi-grid kpi-grid-corp">
      <div class="kpi-card kpi-corp-emerald">
        <span class="kpi-label">Total Articles</span>
        <span class="kpi-value">${blogs.length}</span>
        <span class="kpi-sub">Public + Draft archive</span>
      </div>
      <div class="kpi-card kpi-corp-blue">
        <span class="kpi-label">Published Live</span>
        <span class="kpi-value">${publishedCount}</span>
        <span class="kpi-sub">Visible on /pages/blogs.html</span>
      </div>
      <div class="kpi-card kpi-corp-mint">
        <span class="kpi-label">Featured on Home</span>
        <span class="kpi-value">${Math.min(3, featuredCount)} / 3</span>
        <span class="kpi-sub">${featuredCount} flagged for landing page</span>
      </div>
      <div class="kpi-card kpi-corp-amber">
        <span class="kpi-label">Drafts</span>
        <span class="kpi-value">${draftCount}</span>
        <span class="kpi-sub">Hidden until published</span>
      </div>
    </div>

    <div class="filter-toolbar">
      <div class="chip-tabs">
        <button type="button" class="chip-tab ${state.blogStatusFilter === 'ALL' ? 'active' : ''}" data-blog-status="ALL">All (${blogs.length})</button>
        <button type="button" class="chip-tab ${state.blogStatusFilter === 'PUBLISHED' ? 'active' : ''}" data-blog-status="PUBLISHED">Published (${publishedCount})</button>
        <button type="button" class="chip-tab ${state.blogStatusFilter === 'FEATURED' ? 'active' : ''}" data-blog-status="FEATURED">Landing 3-Cards (${featuredCount})</button>
        <button type="button" class="chip-tab ${state.blogStatusFilter === 'DRAFT' ? 'active' : ''}" data-blog-status="DRAFT">Drafts (${draftCount})</button>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <select id="adminBlogCategoryFilter" class="field-input" style="width:auto;min-width:170px;">
          ${categories
            .map((cat) => `<option value="${esc(cat)}" ${state.blogCategoryFilter === cat ? 'selected' : ''}>${esc(cat)}</option>`)
            .join('')}
        </select>
        <input type="search" id="adminBlogSearchInput" class="search-box" value="${esc(state.blogSearch)}" placeholder="Search EN/Urdu title, slug, keywords..." />
      </div>
    </div>

    <div class="admin-card-grid">
      ${
        filtered.length
          ? filtered
              .map((b) => {
                const statusBadgeCls =
                  b.status === 'PUBLISHED' ? 'badge-green' : b.status === 'SCHEDULED' ? 'badge-amber' : 'badge-gray';
                const urStatic = DEFAULT_BLOG_URDU_MAP[b.blogId] || DEFAULT_BLOG_URDU_MAP[b.slug] || {};
                const urTitle = b.titleUr || urStatic.titleUr || '';
                const hasUrdu = Boolean(urTitle || b.contentUr || b.excerptUr);
                return `
                  <div class="admin-card">
                    <div class="info-card-top">
                      <span class="badge badge-blue">${esc(b.category)}</span>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${hasUrdu ? 'badge-green' : 'badge-gray'}">${hasUrdu ? 'EN + اردو' : 'EN Only'}</span>
                        ${b.featuredOnHome ? '<span class="badge badge-amber">Home Featured</span>' : ''}
                        <span class="badge ${statusBadgeCls}">${esc(b.status)}</span>
                      </div>
                    </div>

                    <img src="${esc(resolveAdminAssetUrl(b.imageData))}" alt="${esc(b.imageAlt || b.title)}" class="blog-admin-thumb" />

                    <div>
                      <strong style="font-size:14.5px;display:block;line-height:1.35;">${esc(b.title)}</strong>
                      ${
                        urTitle
                          ? `<div class="urdu-rtl-text" dir="rtl" style="font-size:13.5px;font-weight:700;color:#0f766e;margin-top:4px;">${esc(urTitle)}</div>`
                          : ''
                      }
                      <div style="font-size:11.5px;color:#64748b;margin-top:4px;">
                        ${esc(b.author)} &bull; ${esc(b.date)} &bull; ${esc(b.readTime)}
                      </div>
                    </div>

                    <div style="font-size:12px;color:#475569;line-height:1.45;">${esc(b.excerpt)}</div>

                    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;font-size:11.5px;">
                      <div><strong>Slug:</strong> <code>?article=${esc(b.slug)}</code></div>
                      <div><strong>SEO Title:</strong> ${esc(b.seoTitle)}</div>
                      <div><strong>Keywords:</strong> ${esc(b.focusKeywords || 'None')}</div>
                      <div><strong>Alt Text:</strong> ${esc(b.imageAlt || 'Missing')}</div>
                    </div>

                    <div style="display:flex;flex-wrap:wrap;gap:4px;">
                      ${(b.tags || []).map((t) => `<span class="badge badge-gray">#${esc(t)}</span>`).join('')}
                    </div>

                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-top:auto;">
                      <div class="table-actions">
                        <button type="button" class="btn btn-outline btn-sm" data-edit-blog="${esc(b.blogId)}">Edit &amp; SEO</button>
                        <button type="button" class="btn btn-outline btn-sm" data-toggle-blog-status="${esc(b.blogId)}">${b.status === 'PUBLISHED' ? 'Move to Draft' : 'Publish'}</button>
                        <button type="button" class="btn btn-outline btn-sm" data-toggle-blog-home="${esc(b.blogId)}">${b.featuredOnHome ? 'Unpin Home' : 'Pin to Home'}</button>
                        <a href="../pages/blogs.html?article=${encodeURIComponent(b.slug || b.blogId)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Preview</a>
                      </div>
                      <button type="button" class="btn btn-danger btn-sm" data-delete-blog="${esc(b.blogId)}">Delete</button>
                    </div>
                  </div>
                `;
              })
              .join('')
          : '<div class="admin-card"><p style="margin:0;color:#64748b;">No blog posts matched your filter. Click "+ Add New Blog Post" to create one.</p></div>'
      }
    </div>
  `;

  document.getElementById('addBlogPostBtn')?.addEventListener('click', () => openBlogEditorModal(null));

  document.getElementById('seedDefaultBlogsBtn')?.addEventListener('click', async () => {
    try {
      const added = await seedDefaultBlogsAdmin(BLOG_ARTICLES);
      showToast(added ? `Synced ${added} default blog articles to Firestore` : 'All default blog articles already synced');
    } catch (err) {
      showNotice(`<span>Failed to sync default blogs: ${esc(err?.message || 'Permission error')}</span>`, true);
    }
  });

  root.querySelectorAll('[data-blog-status]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.blogStatusFilter = btn.dataset.blogStatus;
      renderAdminPane();
    })
  );

  document.getElementById('adminBlogCategoryFilter')?.addEventListener('change', (e) => {
    state.blogCategoryFilter = e.target.value;
    renderAdminPane();
  });

  document.getElementById('adminBlogSearchInput')?.addEventListener('input', (e) => {
    state.blogSearch = e.target.value;
    renderAdminPane();
  });

  root.querySelectorAll('[data-edit-blog]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const target = blogs.find((x) => x.blogId === btn.dataset.editBlog);
      if (target) openBlogEditorModal(target);
    })
  );

  root.querySelectorAll('[data-toggle-blog-status]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const target = blogs.find((x) => x.blogId === btn.dataset.toggleBlogStatus);
      if (target) {
        try {
          await performSaveBlogPost({
            ...target,
            status: target.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED'
          });
        } catch (err) {
          showNotice(`<span>Could not update blog status: ${esc(err?.message || 'Permission error')}</span>`, true);
        }
      }
    })
  );

  root.querySelectorAll('[data-toggle-blog-home]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const target = blogs.find((x) => x.blogId === btn.dataset.toggleBlogHome);
      if (target) {
        try {
          await performSaveBlogPost({
            ...target,
            featuredOnHome: !target.featuredOnHome
          });
        } catch (err) {
          showNotice(`<span>Could not update landing card pin: ${esc(err?.message || 'Permission error')}</span>`, true);
        }
      }
    })
  );

  root.querySelectorAll('[data-delete-blog]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      try {
        await performDeleteBlogPost(btn.dataset.deleteBlog);
      } catch (err) {
        showNotice(`<span>Could not delete blog: ${esc(err?.message || 'Permission error')}</span>`, true);
      }
    })
  );
}

function renderAdminPartners(root) {
  const partners = getPartners();
  const activeCount = partners.filter((p) => p.active !== false).length;
  const hiddenCount = partners.length - activeCount;
  const q = state.partnerSearch.trim().toLowerCase();

  const filtered = partners.filter((p) => {
    if (state.partnerStatusFilter === 'ACTIVE' && p.active === false) return false;
    if (state.partnerStatusFilter === 'HIDDEN' && p.active !== false) return false;
    if (!q) return true;
    return [p.name, p.tagline, p.taglineUr, p.websiteUrl].join(' ').toLowerCase().includes(q);
  });

  root.innerHTML = `
    <div class="pane-header">
      <div>
        <h2>Official Business Partners</h2>
        <p>Add, edit, reorder, or delete partner company logos, names &amp; descriptions synced to the landing page and /business-partners/</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${
          state.isLiveAdmin
            ? `<button type="button" class="btn btn-outline" id="seedDefaultPartnersBtn">Sync Default Partners to Firestore</button>`
            : ''
        }
        <a href="../index.html#partners" target="_blank" rel="noopener" class="btn btn-outline">Landing Section</a>
        <a href="../business-partners/" target="_blank" rel="noopener" class="btn btn-outline">/business-partners/</a>
        <button type="button" class="btn btn-primary" id="addPartnerBtn">+ Add Business Partner</button>
      </div>
    </div>

    <div class="kpi-grid kpi-grid-corp">
      <div class="kpi-card kpi-corp-emerald">
        <span class="kpi-label">Total Partners</span>
        <span class="kpi-value">${partners.length}</span>
        <span class="kpi-sub">Configured partner cards</span>
      </div>
      <div class="kpi-card kpi-corp-mint">
        <span class="kpi-label">Live on Landing Page</span>
        <span class="kpi-value">${activeCount}</span>
        <span class="kpi-sub">Visible under FAQs section</span>
      </div>
      <div class="kpi-card kpi-corp-amber">
        <span class="kpi-label">Hidden / Inactive</span>
        <span class="kpi-value">${hiddenCount}</span>
        <span class="kpi-sub">Paused from public view</span>
      </div>
    </div>

    <div class="filter-toolbar">
      <div class="chip-tabs">
        <button type="button" class="chip-tab ${state.partnerStatusFilter === 'ALL' ? 'active' : ''}" data-partner-filter="ALL">All (${partners.length})</button>
        <button type="button" class="chip-tab ${state.partnerStatusFilter === 'ACTIVE' ? 'active' : ''}" data-partner-filter="ACTIVE">Visible (${activeCount})</button>
        <button type="button" class="chip-tab ${state.partnerStatusFilter === 'HIDDEN' ? 'active' : ''}" data-partner-filter="HIDDEN">Hidden (${hiddenCount})</button>
      </div>
      <input type="search" id="adminPartnerSearchInput" class="search-box" value="${esc(state.partnerSearch)}" placeholder="Search partner name or tagline..." />
    </div>

    <div class="admin-card-grid">
      ${
        filtered.length
          ? filtered
              .map((p) => {
                const safeLogo = sanitizePartnerLogoUrl(p.logoData);
                return `
                  <div class="admin-card">
                    <div class="info-card-top">
                      <span class="badge badge-blue">Order #${esc(p.sortOrder)}</span>
                      <span class="badge ${p.active !== false ? 'badge-green' : 'badge-gray'}">${p.active !== false ? 'Visible' : 'Hidden'}</span>
                    </div>

                    <div class="partner-admin-logo-wrap">
                      ${
                        safeLogo
                          ? `<img src="${esc(resolveAdminAssetUrl(safeLogo))}" alt="${esc(p.name)} logo" />`
                          : `<span class="partner-admin-monogram">${esc(partnerInitials(p.name))}</span>`
                      }
                    </div>

                    <div>
                      <strong style="font-size:14.5px;display:block;color:#0f172a;">${esc(p.name)}</strong>
                      <div style="font-size:12.5px;color:#475569;margin-top:4px;line-height:1.45;">${esc(p.tagline || 'No description line added yet.')}</div>
                      ${
                        p.taglineUr
                          ? `<div dir="rtl" style="font-size:12px;color:#64748b;margin-top:4px;text-align:right;">${esc(p.taglineUr)}</div>`
                          : ''
                      }
                      ${
                        p.websiteUrl
                          ? `<div style="font-size:11.5px;margin-top:6px;"><a href="${esc(p.websiteUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.websiteUrl)}</a></div>`
                          : ''
                      }
                    </div>

                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-top:auto;">
                      <div class="table-actions">
                        <button type="button" class="btn btn-outline btn-sm" data-edit-partner="${esc(p.partnerId)}">Edit</button>
                        <button type="button" class="btn btn-outline btn-sm" data-toggle-partner="${esc(p.partnerId)}">${p.active !== false ? 'Hide' : 'Show'}</button>
                      </div>
                      <button type="button" class="btn btn-danger btn-sm" data-delete-partner="${esc(p.partnerId)}">Delete</button>
                    </div>
                  </div>
                `;
              })
              .join('')
          : '<div class="admin-card"><p style="margin:0;color:#64748b;">No business partners found. Click "+ Add Business Partner" to add your first partner logo.</p></div>'
      }
    </div>
  `;

  document.getElementById('addPartnerBtn')?.addEventListener('click', () => openPartnerEditorModal(null));

  document.getElementById('seedDefaultPartnersBtn')?.addEventListener('click', async () => {
    const added = await seedDefaultPartnersAdmin(DEFAULT_BUSINESS_PARTNERS);
    showToast(added ? `Synced ${added} default partners to Firestore` : 'All default partners already synced');
  });

  root.querySelectorAll('[data-partner-filter]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.partnerStatusFilter = btn.dataset.partnerFilter;
      renderAdminPane();
    })
  );

  document.getElementById('adminPartnerSearchInput')?.addEventListener('input', (e) => {
    state.partnerSearch = e.target.value;
    renderAdminPane();
  });

  root.querySelectorAll('[data-edit-partner]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const target = partners.find((x) => x.partnerId === btn.dataset.editPartner);
      if (target) openPartnerEditorModal(target);
    })
  );

  root.querySelectorAll('[data-toggle-partner]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const target = partners.find((x) => x.partnerId === btn.dataset.togglePartner);
      if (target) await performSavePartner({ ...target, active: target.active === false });
    })
  );

  root.querySelectorAll('[data-delete-partner]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      await performDeletePartner(btn.dataset.deletePartner);
    })
  );
}

function renderAdminTeam(root) {
  const members = getTeamMembers();
  const executiveCount = members.filter((m) => m.teamGroup !== TEAM_GROUPS.STAFF).length;
  const staffCount = members.filter((m) => m.teamGroup === TEAM_GROUPS.STAFF).length;
  const liveCount = members.filter((m) => m.active !== false && m.featured !== false).length;
  const activeCount = members.filter((m) => m.active !== false).length;
  const inactiveCount = members.length - activeCount;
  const featuredCount = members.filter((m) => m.featured !== false).length;
  const q = state.teamSearch.trim().toLowerCase();

  const filtered = members.filter((m) => {
    if (state.teamStatusFilter === 'EXECUTIVE' && m.teamGroup === TEAM_GROUPS.STAFF) return false;
    if (state.teamStatusFilter === 'STAFF' && m.teamGroup !== TEAM_GROUPS.STAFF) return false;
    if (state.teamStatusFilter === 'LIVE' && (m.active === false || m.featured === false)) return false;
    if (state.teamStatusFilter === 'ACTIVE' && m.active === false) return false;
    if (state.teamStatusFilter === 'INACTIVE' && m.active !== false) return false;
    if (state.teamStatusFilter === 'FEATURED' && m.featured === false) return false;
    if (!q) return true;
    return [m.name, m.designation, m.designationUr, m.mobileNo, m.bio, m.bioUr, m.teamGroup].join(' ').toLowerCase().includes(q);
  });

  root.innerHTML = `
    <div class="pane-header">
      <div>
        <h2>Manage Our Team</h2>
        <p>Manage Executive &amp; Incharge members and Staff profiles synced to the Landing Page and dedicated Team Members page.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a href="../index.html#team" target="_blank" rel="noopener" class="btn btn-outline">Landing Section</a>
        <a href="../pages/team.html" target="_blank" rel="noopener" class="btn btn-outline">Team Page</a>
        <button type="button" class="btn btn-primary" id="addTeamMemberBtn">+ Add Team Member</button>
      </div>
    </div>

    <div class="kpi-grid kpi-grid-corp">
      <div class="kpi-card kpi-corp-emerald">
        <span class="kpi-label">Executive &amp; Incharge</span>
        <span class="kpi-value">${executiveCount}</span>
        <span class="kpi-sub">Upper directory section</span>
      </div>
      <div class="kpi-card kpi-corp-blue">
        <span class="kpi-label">Staff Members</span>
        <span class="kpi-value">${staffCount}</span>
        <span class="kpi-sub">Lower directory section</span>
      </div>
      <div class="kpi-card kpi-corp-mint">
        <span class="kpi-label">Live on Homepage</span>
        <span class="kpi-value">${liveCount}</span>
        <span class="kpi-sub">Active &amp; Featured cards</span>
      </div>
      <div class="kpi-card kpi-corp-amber">
        <span class="kpi-label">Inactive / Hidden</span>
        <span class="kpi-value">${inactiveCount}</span>
        <span class="kpi-sub">Hidden without deleting</span>
      </div>
    </div>

    <div class="filter-toolbar">
      <div class="chip-tabs">
        <button type="button" class="chip-tab ${state.teamStatusFilter === 'ALL' ? 'active' : ''}" data-team-filter="ALL">All (${members.length})</button>
        <button type="button" class="chip-tab ${state.teamStatusFilter === 'EXECUTIVE' ? 'active' : ''}" data-team-filter="EXECUTIVE">Executive &amp; Incharge (${executiveCount})</button>
        <button type="button" class="chip-tab ${state.teamStatusFilter === 'STAFF' ? 'active' : ''}" data-team-filter="STAFF">Staff (${staffCount})</button>
        <button type="button" class="chip-tab ${state.teamStatusFilter === 'LIVE' ? 'active' : ''}" data-team-filter="LIVE">Live on Home (${liveCount})</button>
        <button type="button" class="chip-tab ${state.teamStatusFilter === 'ACTIVE' ? 'active' : ''}" data-team-filter="ACTIVE">Active (${activeCount})</button>
        <button type="button" class="chip-tab ${state.teamStatusFilter === 'INACTIVE' ? 'active' : ''}" data-team-filter="INACTIVE">Inactive (${inactiveCount})</button>
        <button type="button" class="chip-tab ${state.teamStatusFilter === 'FEATURED' ? 'active' : ''}" data-team-filter="FEATURED">Featured (${featuredCount})</button>
      </div>
      <input type="search" id="adminTeamSearchInput" class="search-box" value="${esc(state.teamSearch)}" placeholder="Search member name, designation, or bio..." />
    </div>

    <div class="admin-card-grid">
      ${
        filtered.length
          ? filtered
              .map((m) => {
                const safePhoto = sanitizeTeamPhotoUrl(m.photoData);
                const isStaff = m.teamGroup === TEAM_GROUPS.STAFF;
                const socialLinks = [
                  m.linkedinUrl
                    ? `<a href="${esc(m.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="team-admin-social-pill">LinkedIn</a>`
                    : '',
                  m.facebookUrl
                    ? `<a href="${esc(m.facebookUrl)}" target="_blank" rel="noopener noreferrer" class="team-admin-social-pill">Facebook</a>`
                    : '',
                  m.otherSocialUrl
                    ? `<a href="${esc(m.otherSocialUrl)}" target="_blank" rel="noopener noreferrer" class="team-admin-social-pill">Website / Social</a>`
                    : ''
                ]
                  .filter(Boolean)
                  .join('');

                return `
                  <div class="admin-card">
                    <div class="info-card-top">
                      <span class="badge badge-blue">Order #${esc(m.sortOrder)}</span>
                      <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;">
                        <span class="badge ${isStaff ? 'badge-gray' : 'badge-green'}">${isStaff ? 'Staff' : 'Executive & Incharge'}</span>
                        <span class="badge ${m.active !== false ? 'badge-green' : 'badge-gray'}">${m.active !== false ? 'Active' : 'Inactive'}</span>
                        <span class="badge ${m.featured !== false ? 'badge-blue' : 'badge-gray'}">${m.featured !== false ? 'Featured' : 'Unfeatured'}</span>
                      </div>
                    </div>

                    <div class="team-admin-avatar-wrap">
                      ${
                        safePhoto
                          ? `<img src="${esc(resolveAdminAssetUrl(safePhoto))}" alt="${esc(m.name)}" />`
                          : `<span class="team-admin-monogram">${esc(getTeamInitials(m.name))}</span>`
                      }
                    </div>

                    <div style="text-align:center;">
                      <strong style="font-size:15px;display:block;color:#0f172a;">${esc(m.name)}</strong>
                      <div style="font-size:12.5px;font-weight:700;color:#027245;margin-top:2px;">${esc(m.designation)}</div>
                      ${
                        m.designationUr
                          ? `<div dir="rtl" style="font-size:12px;color:#027245;margin-top:2px;">${esc(m.designationUr)}</div>`
                          : ''
                      }
                      ${
                        m.mobileNo
                          ? `<div dir="ltr" style="font-size:12px;font-weight:600;color:#475569;margin-top:4px;">Mobile: ${esc(m.mobileNo)}</div>`
                          : ''
                      }
                      <div style="font-size:12.5px;color:#475569;margin-top:6px;line-height:1.45;">${esc(m.bio || 'No bio added yet.')}</div>
                      ${socialLinks ? `<div class="team-admin-social-pills">${socialLinks}</div>` : ''}
                    </div>

                    <div class="team-visibility-row" style="margin-top:6px;">
                      <span>Public Visibility</span>
                      <button type="button" class="team-toggle-btn ${m.active !== false ? 'is-on' : ''}" data-toggle-team-active="${esc(m.memberId)}">
                        ${m.active !== false ? 'Published (Active)' : 'Hidden (Inactive)'}
                      </button>
                    </div>
                    <div class="team-visibility-row">
                      <span>Homepage Card</span>
                      <button type="button" class="team-toggle-btn ${m.featured !== false ? 'is-on' : ''}" data-toggle-team-featured="${esc(m.memberId)}">
                        ${m.featured !== false ? 'Featured: On' : 'Featured: Off'}
                      </button>
                    </div>

                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-top:auto;">
                      <button type="button" class="btn btn-outline btn-sm" data-edit-team="${esc(m.memberId)}">Edit</button>
                      <button type="button" class="btn btn-danger btn-sm" data-delete-team="${esc(m.memberId)}">Delete</button>
                    </div>
                  </div>
                `;
              })
              .join('')
          : '<div class="admin-card"><p style="margin:0;color:#64748b;">No team members added yet. Click "+ Add Team Member" to publish your leadership and team profiles.</p></div>'
      }
    </div>
  `;

  document.getElementById('addTeamMemberBtn')?.addEventListener('click', () => openTeamMemberEditorModal(null));

  root.querySelectorAll('[data-team-filter]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.teamStatusFilter = btn.dataset.teamFilter;
      renderAdminPane();
    })
  );

  document.getElementById('adminTeamSearchInput')?.addEventListener('input', (e) => {
    state.teamSearch = e.target.value;
    renderAdminPane();
  });

  root.querySelectorAll('[data-edit-team]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const target = members.find((x) => x.memberId === btn.dataset.editTeam);
      if (target) openTeamMemberEditorModal(target);
    })
  );

  root.querySelectorAll('[data-toggle-team-active]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const target = members.find((x) => x.memberId === btn.dataset.toggleTeamActive);
      if (target) await performSaveTeamMember({ ...target, active: target.active === false });
    })
  );

  root.querySelectorAll('[data-toggle-team-featured]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const target = members.find((x) => x.memberId === btn.dataset.toggleTeamFeatured);
      if (target) await performSaveTeamMember({ ...target, featured: target.featured === false });
    })
  );

  root.querySelectorAll('[data-delete-team]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      await performDeleteTeamMember(btn.dataset.deleteTeam);
    })
  );
}

function renderAdminVideos(root) {
  const videos = getPromoVideos();
  const activeCount = videos.filter((v) => v.active !== false).length;
  const hiddenCount = videos.length - activeCount;
  const uploadedCount = videos.filter((v) => Boolean(v.videoUrl)).length;
  const q = state.videoSearch.trim().toLowerCase();

  const filtered = videos.filter((v) => {
    if (state.videoStatusFilter === 'ACTIVE' && v.active === false) return false;
    if (state.videoStatusFilter === 'HIDDEN' && v.active !== false) return false;
    if (!q) return true;
    return [v.title, v.titleUr, v.description, v.categoryLabel, v.videoUrl].join(' ').toLowerCase().includes(q);
  });

  root.innerHTML = `
    <div class="pane-header">
      <div>
        <h2>Manage Videos (16:9 720p Promo Section)</h2>
        <p>Upload 16:9 720p MP4/WebM promotional videos or link YouTube/MP4 URLs. Displayed 3 in a row on the public landing page.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${
          state.isLiveAdmin
            ? `<button type="button" class="btn btn-outline" id="seedDefaultVideosBtn">Sync Starter Slots to Firestore</button>`
            : ''
        }
        <a href="../index.html#videos" target="_blank" rel="noopener" class="btn btn-outline">View Landing Videos</a>
        <button type="button" class="btn btn-primary" id="addPromoVideoBtn">+ Upload / Add 720p Video</button>
      </div>
    </div>

    <div class="kpi-grid kpi-grid-corp">
      <div class="kpi-card kpi-corp-emerald">
        <span class="kpi-label">Total Video Slots</span>
        <span class="kpi-value">${videos.length}</span>
        <span class="kpi-sub">3 cards per row on desktop</span>
      </div>
      <div class="kpi-card kpi-corp-mint">
        <span class="kpi-label">Published on Landing</span>
        <span class="kpi-value">${activeCount}</span>
        <span class="kpi-sub">${uploadedCount} with live video source</span>
      </div>
      <div class="kpi-card kpi-corp-amber">
        <span class="kpi-label">Hidden / Paused</span>
        <span class="kpi-value">${hiddenCount}</span>
        <span class="kpi-sub">Not shown publicly</span>
      </div>
    </div>

    <div class="filter-toolbar">
      <div class="chip-tabs">
        <button type="button" class="chip-tab ${state.videoStatusFilter === 'ALL' ? 'active' : ''}" data-video-filter="ALL">All (${videos.length})</button>
        <button type="button" class="chip-tab ${state.videoStatusFilter === 'ACTIVE' ? 'active' : ''}" data-video-filter="ACTIVE">Visible (${activeCount})</button>
        <button type="button" class="chip-tab ${state.videoStatusFilter === 'HIDDEN' ? 'active' : ''}" data-video-filter="HIDDEN">Hidden (${hiddenCount})</button>
      </div>
      <input type="search" id="adminVideoSearchInput" class="search-box" value="${esc(state.videoSearch)}" placeholder="Search video title or category..." />
    </div>

    <div class="admin-card-grid">
      ${
        filtered.length
          ? filtered
              .map((v) => {
                const parsed = parseVideoSource(v.videoUrl);
                const posterSrc = resolveAdminAssetUrl(v.posterData || 'assets/images/mobile/img_hero_technician.jpg');
                let mediaPreview = '';
                if (parsed.type === 'direct') {
                  mediaPreview = `<video controls preload="metadata" playsinline poster="${esc(posterSrc)}" src="${esc(resolveAdminAssetUrl(parsed.src))}"></video>`;
                } else if (parsed.type === 'youtube' || parsed.type === 'vimeo') {
                  mediaPreview = `<iframe src="${esc(parsed.embedUrl)}" title="${esc(v.title)}" loading="lazy" allowfullscreen></iframe>`;
                } else {
                  mediaPreview = `
                    <img src="${esc(posterSrc)}" alt="${esc(v.title)}" />
                    <span class="video-admin-overlay-pill">Slot Ready — Upload 720p Video</span>
                  `;
                }
                const specText = [v.resolutionLabel || '720p HD • 16:9', v.durationLabel].filter(Boolean).join(' • ');
                return `
                  <div class="admin-card">
                    <div class="info-card-top">
                      <span class="badge badge-blue">Order #${esc(v.sortOrder)} &bull; ${esc(v.categoryLabel || 'Promo')}</span>
                      <span class="badge ${v.active !== false ? 'badge-green' : 'badge-gray'}">${v.active !== false ? 'Visible' : 'Hidden'}</span>
                    </div>

                    <div class="video-admin-16x9">
                      ${mediaPreview}
                    </div>

                    <div>
                      <div style="font-size:11px;font-weight:700;color:#027245;margin-bottom:3px;">${esc(specText)}</div>
                      <strong style="font-size:14.5px;display:block;color:#0f172a;">${esc(v.title)}</strong>
                      <div style="font-size:12.5px;color:#475569;margin-top:4px;line-height:1.45;">${esc(v.description || 'No description added.')}</div>
                      ${
                        v.titleUr
                          ? `<div dir="rtl" style="font-size:12px;color:#64748b;margin-top:4px;text-align:right;">${esc(v.titleUr)}</div>`
                          : ''
                      }
                    </div>

                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-top:auto;">
                      <div class="table-actions">
                        <button type="button" class="btn btn-outline btn-sm" data-edit-video="${esc(v.videoId)}">Edit / Upload</button>
                        <button type="button" class="btn btn-outline btn-sm" data-toggle-video="${esc(v.videoId)}">${v.active !== false ? 'Hide' : 'Show'}</button>
                      </div>
                      <button type="button" class="btn btn-danger btn-sm" data-delete-video="${esc(v.videoId)}">Delete</button>
                    </div>
                  </div>
                `;
              })
              .join('')
          : '<div class="admin-card"><p style="margin:0;color:#64748b;">No promotional videos found. Click "+ Upload / Add 720p Video" to add your first 16:9 promo video.</p></div>'
      }
    </div>
  `;

  document.getElementById('addPromoVideoBtn')?.addEventListener('click', () => openVideoEditorModal(null));

  document.getElementById('seedDefaultVideosBtn')?.addEventListener('click', async () => {
    const added = await seedDefaultVideosAdmin(DEFAULT_PROMO_VIDEOS);
    showToast(added ? `Synced ${added} starter video slots to Firestore` : 'All starter video slots already synced');
  });

  root.querySelectorAll('[data-video-filter]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.videoStatusFilter = btn.dataset.videoFilter;
      renderAdminPane();
    })
  );

  document.getElementById('adminVideoSearchInput')?.addEventListener('input', (e) => {
    state.videoSearch = e.target.value;
    renderAdminPane();
  });

  root.querySelectorAll('[data-edit-video]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const target = videos.find((x) => x.videoId === btn.dataset.editVideo);
      if (target) openVideoEditorModal(target);
    })
  );

  root.querySelectorAll('[data-toggle-video]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const target = videos.find((x) => x.videoId === btn.dataset.toggleVideo);
      if (target) await performSavePromoVideo({ ...target, active: target.active === false });
    })
  );

  root.querySelectorAll('[data-delete-video]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const target = videos.find((x) => x.videoId === btn.dataset.deleteVideo);
      await performDeletePromoVideo(btn.dataset.deleteVideo, target?.storagePath || '');
    })
  );
}

function renderAdminOperations(root) {
  const bookings = getBookings();
  const complaints = getComplaints();

  root.innerHTML = `
    <div class="pane-header">
      <div>
        <h2>Bookings &amp; Reports Moderation</h2>
        <p>Monitor live customer bookings and resolve complaints reported against Skill Persons</p>
      </div>
    </div>

    <h3 style="margin:4px 0 0;font-size:15px;">Customer Bookings (${bookings.length})</h3>
    <div class="data-table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Service</th>
            <th>Client</th>
            <th>Skill Person</th>
            <th>Area &amp; Slot</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${bookings
            .map(
              (b) => `
              <tr>
                <td><strong>${esc(b.serviceTitle)}</strong></td>
                <td>${esc(b.clientName)}<br/><span style="font-size:11px;color:#64748b;">${esc(b.clientPhone || '')}</span></td>
                <td>${esc(b.technicianName)}</td>
                <td>${esc(b.serviceArea)}<br/><span style="font-size:11px;color:#64748b;">${esc(b.preferredTime)}</span></td>
                <td>
                  <select class="field-input" style="padding:5px 8px;font-size:12px;width:auto;" data-booking-status="${esc(b.id)}">
                    ${['REQUESTED', 'ACCEPTED', 'EN_ROUTE', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']
                      .map((st) => `<option value="${st}" ${b.status === st ? 'selected' : ''}>${st}</option>`)
                      .join('')}
                  </select>
                </td>
              </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>

    <h3 style="margin:6px 0 0;font-size:15px;">Complaints &amp; Safety Reports (${complaints.length})</h3>
    <div class="admin-card-grid">
      ${complaints
        .map(
          (c) => `
          <div class="admin-card">
            <div class="info-card-top">
              <strong>${esc(c.reason)}</strong>
              <span class="badge ${statusBadgeClass(c.status)}">${esc(c.status)}</span>
            </div>
            <div style="font-size:12.5px;color:#334155;">${esc(c.description)}</div>
            <div style="font-size:11.5px;color:#64748b;">Reporter: ${esc(c.reporterName)} &bull; Reported Pro: ${esc(c.reportedTechName)}</div>
            ${c.adminResolution ? `<div style="font-size:12px;color:#065f46;background:#ecfdf5;padding:7px 9px;border-radius:8px;">Resolution: ${esc(c.adminResolution)}</div>` : ''}
            ${
              c.status !== 'RESOLVED'
                ? `<div class="table-actions">
                     <button type="button" class="btn btn-success btn-sm" data-resolve-comp="${esc(c.id)}">Mark Resolved</button>
                   </div>`
                : ''
            }
          </div>`
        )
        .join('')}
    </div>
  `;

  root.querySelectorAll('[data-booking-status]').forEach((sel) =>
    sel.addEventListener('change', async () => {
      const id = sel.dataset.bookingStatus;
      if (state.isLiveAdmin) {
        await updateBookingStatusAdmin(id, sel.value);
      } else {
        const b = state.data.bookings.find((x) => x.id === id);
        if (b) {
          b.status = sel.value;
          persistLocal();
        }
      }
      showToast(`Booking updated to ${sel.value}`);
      renderAll();
    })
  );

  root.querySelectorAll('[data-resolve-comp]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const id = btn.dataset.resolveComp;
      const resolution = 'Reviewed by Admin and warning logged on provider profile.';
      if (state.isLiveAdmin) {
        await resolveComplaintAdmin(id, 'RESOLVED', resolution);
      } else {
        const c = state.data.complaints.find((x) => x.id === id);
        if (c) {
          c.status = 'RESOLVED';
          c.adminResolution = resolution;
          persistLocal();
        }
      }
      showToast('Complaint resolved');
      renderAll();
    })
  );
}

/* ==================== SUPPORT CHAT SHARED HELPERS & ADMIN SUPPORT INBOX ==================== */
function fmtTimeShort(ts) {
  const n = getMillis(ts);
  if (!n) return '';
  return new Date(n).toLocaleTimeString('en-PK', { hour: 'numeric', minute: '2-digit' });
}

function fmtSeconds(sec) {
  const s = Math.max(0, Number(sec) || 0);
  const mins = Math.floor(s / 60);
  const rem = String(s % 60).padStart(2, '0');
  return `${mins}:${rem}`;
}

function supportStatusClass(status) {
  const s = String(status || 'Open').toLowerCase();
  if (s === 'resolved') return 'support-status-resolved';
  if (s === 'pending') return 'support-status-pending';
  return 'support-status-open';
}

function validateSupportFileWeb(file) {
  if (!file) return 'No file selected.';
  const mime = String(file.type || '').split(';')[0].trim().toLowerCase();
  const allowedImg = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (allowedImg.includes(mime)) {
    if (file.size > 5 * 1024 * 1024) return 'Image/screenshot must be 5 MB or smaller.';
    return null;
  }
  if (mime === 'application/pdf') {
    if (file.size > 10 * 1024 * 1024) return 'PDF document must be 10 MB or smaller.';
    return null;
  }
  if (mime.startsWith('audio/')) {
    if (file.size > 5 * 1024 * 1024) return 'Voice recording must be 5 MB or smaller.';
    return null;
  }
  return 'Only JPG/PNG/WEBP images, PDF documents, and audio recordings are allowed.';
}

function ensureSupportMessagesSubscribed(convId, isAdminContext) {
  const unsubKey = isAdminContext ? 'unsubAdminMessages' : 'unsubMobileMessages';
  if (state[unsubKey]) {
    state[unsubKey]();
    state[unsubKey] = null;
  }
  if (!convId || !state.authUser) return;
  state[unsubKey] = subscribeSupportMessages(
    convId,
    (docs) => {
      const sorted = [...docs].sort((a, b) => getMillis(a.createdAt) - getMillis(b.createdAt));
      state.supportMessagesByConv[convId] = sorted;
      renderAll();
    },
    () => {}
  );
}

function renderSupportMessageHtml(msg, viewerIsAdmin) {
  const isOutgoing = viewerIsAdmin ? msg.senderRole === 'Admin' : msg.senderRole === 'User';
  const senderLabel = isOutgoing ? 'You' : msg.senderRole === 'Admin' ? 'Support Team' : (msg.senderName || 'User');
  const timeStr = fmtTimeShort(msg.createdAt || msg.createdAtMillis);
  const type = String(msg.messageType || 'text').toLowerCase();

  let bodyHtml = '';
  if (type === 'voice') {
    bodyHtml = `
      <audio controls class="support-audio-player" src="${esc(msg.attachmentUrl)}"></audio>
      <div style="font-size:11px;color:#475569;">Voice message &bull; ${fmtSeconds(msg.duration)}</div>
      ${msg.text ? `<div>${esc(msg.text)}</div>` : ''}
    `;
  } else if (type === 'image') {
    bodyHtml = `
      ${msg.attachmentUrl ? `<img src="${esc(msg.attachmentUrl)}" alt="${esc(msg.attachmentName || 'Attachment')}" class="support-img-thumb" data-support-zoom-img="${esc(msg.attachmentUrl)}" />` : ''}
      ${msg.text ? `<div>${esc(msg.text)}</div>` : ''}
    `;
  } else if (type === 'document') {
    bodyHtml = `
      <a href="${esc(msg.attachmentUrl)}" target="_blank" rel="noopener" class="support-doc-chip">
        <span>&#128196;</span>
        <span>${esc(msg.attachmentName || 'Document.pdf')} &mdash; Open PDF</span>
      </a>
      ${msg.text ? `<div>${esc(msg.text)}</div>` : ''}
    `;
  } else {
    bodyHtml = `<div>${esc(msg.text)}</div>`;
  }

  return `
    <div class="support-msg-row ${isOutgoing ? 'outgoing' : ''}">
      <div class="support-bubble">${bodyHtml}</div>
      <div class="support-msg-meta">${esc(senderLabel)}${timeStr ? ` &bull; ${esc(timeStr)}` : ''}${isOutgoing && msg.readAt ? ' &bull; Read' : ''}</div>
    </div>
  `;
}

function openSupportImageZoomModal(url) {
  openAdminModal(`
    <div class="modal-header">
      <h3>Support Attachment</h3>
      <button type="button" class="modal-close-btn" id="closeAdminModalBtn">&times;</button>
    </div>
    <img src="${esc(url)}" alt="Support image" style="width:100%;max-height:70vh;object-fit:contain;border-radius:12px;background:#0f172a;" />
    <div style="display:flex;justify-content:flex-end;gap:8px;">
      <a href="${esc(url)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Open Full Size</a>
    </div>
  `);
  document.getElementById('closeAdminModalBtn')?.addEventListener('click', closeAdminModal);
}

async function startWebVoiceRecording(target) {
  clearWebVoiceDraft();
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    showToast('Audio recording is not supported in this browser.');
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const supportedMime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg']
      .find((m) => MediaRecorder.isTypeSupported(m)) || '';
    const cleanMime = supportedMime ? supportedMime.split(';')[0] : 'audio/webm';
    const chunks = [];
    const mr = supportedMime ? new MediaRecorder(stream, { mimeType: supportedMime }) : new MediaRecorder(stream);
    mr.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };
    mr.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      const blob = new Blob(chunks, { type: cleanMime });
      const previewUrl = URL.createObjectURL(blob);
      const duration = Math.max(1, state.supportRecorder.seconds);
      clearInterval(state.supportRecorder.timerId);
      state.supportRecorder = {
        target,
        isRecording: false,
        seconds: duration,
        duration,
        blob,
        mime: cleanMime,
        previewUrl,
        mediaRecorder: null,
        stream: null,
        timerId: null
      };
      renderAll();
    };
    mr.start();
    const timerId = setInterval(() => {
      if (!state.supportRecorder.isRecording) return;
      state.supportRecorder.seconds += 1;
      const label = document.querySelector('[data-voice-rec-timer="1"]');
      if (label) label.textContent = `Recording ${fmtSeconds(state.supportRecorder.seconds)}`;
    }, 1000);
    state.supportRecorder = {
      target,
      isRecording: true,
      seconds: 0,
      duration: 0,
      blob: null,
      mime: mimeType,
      previewUrl: null,
      mediaRecorder: mr,
      stream,
      timerId
    };
    renderAll();
  } catch (_) {
    showToast('Microphone permission denied or unavailable.');
  }
}

function stopWebVoiceRecording() {
  if (state.supportRecorder.mediaRecorder && state.supportRecorder.isRecording) {
    state.supportRecorder.mediaRecorder.stop();
  }
}

function clearWebVoiceDraft() {
  if (state.supportRecorder.timerId) clearInterval(state.supportRecorder.timerId);
  if (state.supportRecorder.stream) state.supportRecorder.stream.getTracks().forEach((t) => t.stop());
  if (state.supportRecorder.previewUrl) URL.revokeObjectURL(state.supportRecorder.previewUrl);
  state.supportRecorder = {
    target: null,
    isRecording: false,
    seconds: 0,
    duration: 0,
    blob: null,
    mime: 'audio/webm',
    previewUrl: null,
    mediaRecorder: null,
    stream: null,
    timerId: null
  };
}

const ENABLE_SUPPORT_VOICE_RECORDING = false;

function renderVoiceBarHtml(targetKey) {
  if (!ENABLE_SUPPORT_VOICE_RECORDING) return '';
  const rec = state.supportRecorder;
  if (rec.target !== targetKey || (!rec.isRecording && !rec.blob)) return '';
  if (rec.isRecording) {
    return `
      <div class="support-voice-bar recording">
        <div style="display:flex;align-items:center;gap:8px;color:#991b1b;font-weight:700;">
          <span class="support-rec-dot"></span>
          <span data-voice-rec-timer="1">Recording ${fmtSeconds(rec.seconds)}</span>
        </div>
        <button type="button" class="btn btn-danger btn-sm" id="stopVoiceRecBtn_${targetKey}">Stop</button>
      </div>
    `;
  }
  return `
    <div class="support-voice-bar">
      <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
        <audio controls class="support-audio-player" src="${esc(rec.previewUrl)}"></audio>
        <span style="font-size:11px;font-weight:600;">${fmtSeconds(rec.duration)}</span>
      </div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn btn-outline btn-sm" id="delVoiceDraftBtn_${targetKey}">Delete</button>
        <button type="button" class="btn btn-primary btn-sm" id="sendVoiceDraftBtn_${targetKey}">Send</button>
      </div>
    </div>
  `;
}

function renderAdminSupportInbox(root) {
  const allConvs = getAdminSupportConversations();
  const q = state.adminSupportSearch.trim().toLowerCase();
  const filtered = allConvs.filter((c) => {
    const matchesStatus = state.adminSupportStatusFilter === 'ALL' || c.status === state.adminSupportStatusFilter;
    const matchesSearch =
      !q ||
      String(c.userName || '').toLowerCase().includes(q) ||
      String(c.userId || '').toLowerCase().includes(q) ||
      String(c.issueCategory || '').toLowerCase().includes(q) ||
      String(c.subject || '').toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const activeConv =
    filtered.find((c) => (c.conversationId || c.id) === state.adminActiveSupportConvId) ||
    allConvs.find((c) => (c.conversationId || c.id) === state.adminActiveSupportConvId) ||
    null;
  const activeId = activeConv ? (activeConv.conversationId || activeConv.id) : null;
  const activeMsgs = activeId ? (state.supportMessagesByConv[activeId] || []) : [];

  if (activeConv && state.isLiveAdmin && (activeConv.unreadCountAdmin > 0 || activeMsgs.some((m) => m.senderRole === 'User' && !m.readAt))) {
    markSupportReadWeb({ conversation: activeConv, messages: activeMsgs, viewerRole: 'Admin' }).catch(() => {});
  }

  root.innerHTML = `
    <div class="pane-header">
      <div>
        <h2>Support Inbox</h2>
        <p>View incoming customer &amp; provider tickets, update ticket status, listen to voice notes, and reply in real time</p>
      </div>
      ${!state.isLiveAdmin ? '<span class="badge badge-amber">Preview Mode (Sign in with Admin email for live Firestore sync)</span>' : ''}
    </div>

    <div class="support-inbox-split">
      <div class="support-inbox-list-col">
        <div style="padding:10px;border-bottom:1px solid #e2e8f0;display:flex;flex-direction:column;gap:8px;">
          <input type="search" id="adminSupportSearchInput" class="field-input" placeholder="Search user name, UID or category..." value="${esc(state.adminSupportSearch)}" />
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${['ALL', 'Open', 'Pending', 'Resolved']
              .map(
                (st) => `
                <button type="button" class="filter-chip ${state.adminSupportStatusFilter === st ? 'active' : ''}" data-support-status-filter="${st}">
                  ${st} (${st === 'ALL' ? allConvs.length : allConvs.filter((x) => x.status === st).length})
                </button>`
              )
              .join('')}
          </div>
        </div>
        <div class="support-inbox-items">
          ${
            filtered.length
              ? filtered
                  .map((c) => {
                    const cid = c.conversationId || c.id;
                    return `
                      <button type="button" class="support-conv-row ${cid === activeId ? 'active' : ''}" data-select-admin-conv="${esc(cid)}">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                          <strong style="font-size:13px;">${esc(c.userName || c.userId)}</strong>
                          ${c.unreadCountAdmin > 0 ? `<span class="nav-badge">${c.unreadCountAdmin}</span>` : ''}
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                          <span class="badge ${c.accountType === 'Service Provider' ? 'badge-amber' : 'badge-green'}">${esc(c.accountType || 'Customer')}</span>
                          <span style="font-size:11px;color:#027245;font-weight:600;">${esc(c.issueCategory)}</span>
                          <span class="support-status-badge ${supportStatusClass(c.status)}">${esc(c.status)}</span>
                        </div>
                        <div style="font-size:11.5px;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.lastMessage || c.subject)}</div>
                      </button>`;
                  })
                  .join('')
              : '<div style="padding:18px;text-align:center;font-size:12.5px;color:#64748b;">No support conversations match your filters.</div>'
          }
        </div>
      </div>

      <div class="support-inbox-thread-col">
        ${
          activeConv
            ? `<div style="padding:12px 14px;border-bottom:1px solid #e2e8f0;display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;align-items:center;">
                 <div>
                   <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                     <strong style="font-size:14.5px;">${esc(activeConv.userName || 'SkillConnect User')}</strong>
                     <span class="badge ${activeConv.accountType === 'Service Provider' ? 'badge-amber' : 'badge-green'}">${esc(activeConv.accountType || 'Customer')}</span>
                     <span class="support-status-badge ${supportStatusClass(activeConv.status)}">${esc(activeConv.status)}</span>
                   </div>
                   <div style="font-size:11.5px;color:#64748b;margin-top:2px;">
                     ${esc(activeConv.issueCategory)} &bull; UID: <code>${esc(activeConv.userId)}</code>${activeConv.userEmail ? ` &bull; ${esc(activeConv.userEmail)}` : ''}
                   </div>
                 </div>
                 <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                   <select id="adminConvStatusSelect" class="field-input" style="padding:5px 8px;font-size:12px;width:auto;">
                     ${['Open', 'Pending', 'Resolved'].map((st) => `<option value="${st}" ${activeConv.status === st ? 'selected' : ''}>${st === 'Open' && activeConv.status === 'Resolved' ? 'Open (Reopen)' : st}</option>`).join('')}
                   </select>
                   <button type="button" class="btn btn-outline btn-sm" id="assignAdminSelfBtn">
                     ${activeConv.assignedAdminId ? `Assigned: ${esc(activeConv.assignedAdminId)}` : 'Assign to Me'}
                   </button>
                 </div>
               </div>

               <div class="support-msg-stream" id="adminSupportMsgStream">
                 ${
                   activeMsgs.length
                     ? activeMsgs.map((m) => renderSupportMessageHtml(m, true)).join('')
                     : '<div style="text-align:center;color:#64748b;font-size:12.5px;margin-top:24px;">Loading conversation history...</div>'
                 }
               </div>

               ${renderVoiceBarHtml('admin_reply')}

               <form class="support-composer-pill" id="adminSupportReplyForm">
                 <input type="file" id="adminSupportFileInput" accept="image/jpeg,image/png,image/webp,application/pdf" class="hidden" />
                 <button type="button" class="support-icon-btn" id="adminSupportAttachBtn" title="Attach image or PDF">&#128206;</button>
                 <input type="text" id="adminSupportReplyInput" class="support-pill-input" placeholder="Reply as SkillConnect Support Team..." autocomplete="off" />
                 ${ENABLE_SUPPORT_VOICE_RECORDING ? `<button type="button" class="support-icon-btn ${state.supportRecorder.target === 'admin_reply' && state.supportRecorder.isRecording ? 'recording' : ''}" id="adminSupportMicBtn" title="Record voice reply">&#127908;</button>` : ''}
                 <button type="submit" class="btn btn-primary btn-sm">Send</button>
               </form>`
            : `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:30px;color:#64748b;text-align:center;">
                 <div style="font-size:32px;margin-bottom:8px;">&#128172;</div>
                 <strong style="color:#0f172a;">Select a Support Conversation</strong>
                 <p style="font-size:12.5px;margin:6px 0 0;max-width:320px;">Choose a ticket from the left list to read full history, play voice notes, inspect attachments, and reply.</p>
               </div>`
        }
      </div>
    </div>
  `;

  const msgStream = document.getElementById('adminSupportMsgStream');
  if (msgStream) msgStream.scrollTop = msgStream.scrollHeight;

  document.getElementById('adminSupportSearchInput')?.addEventListener('input', (e) => {
    state.adminSupportSearch = e.target.value;
    renderAdminSupportInbox(root);
  });

  root.querySelectorAll('[data-support-status-filter]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.adminSupportStatusFilter = btn.dataset.supportStatusFilter;
      renderAdminSupportInbox(root);
    })
  );

  root.querySelectorAll('[data-select-admin-conv]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.adminActiveSupportConvId = btn.dataset.selectAdminConv;
      ensureSupportMessagesSubscribed(state.adminActiveSupportConvId, true);
      renderAdminSupportInbox(root);
    })
  );

  root.querySelectorAll('[data-support-zoom-img]').forEach((img) =>
    img.addEventListener('click', () => openSupportImageZoomModal(img.dataset.supportZoomImg))
  );

  document.getElementById('adminConvStatusSelect')?.addEventListener('change', async (e) => {
    if (!activeConv) return;
    const status = e.target.value;
    const assigned = activeConv.assignedAdminId || state.authUser?.email || ADMIN_EMAIL;
    if (state.isLiveAdmin) {
      await updateSupportConversationAdminWeb({ conversationId: activeId, status, assignedAdminId: assigned });
    } else {
      activeConv.status = status;
      activeConv.assignedAdminId = assigned;
      persistLocal();
    }
    showToast(`Ticket status updated to ${status}`);
    renderAll();
  });

  document.getElementById('assignAdminSelfBtn')?.addEventListener('click', async () => {
    if (!activeConv) return;
    const assigned = state.authUser?.email || ADMIN_EMAIL;
    if (state.isLiveAdmin) {
      await updateSupportConversationAdminWeb({
        conversationId: activeId,
        status: activeConv.status,
        assignedAdminId: assigned
      });
    } else {
      activeConv.assignedAdminId = assigned;
      persistLocal();
    }
    showToast(`Assigned to ${assigned}`);
    renderAll();
  });

  const dispatchAdminReply = async ({ messageType, text, blobOrFile = null, fileName = '', mimeType = '', duration = 0 }) => {
    if (!activeConv) return;
    const msgId = newSupportMessageId();
    try {
      if (state.isLiveAdmin && state.authUser) {
        let attachmentUrl = '';
        let attachmentPath = '';
        if (messageType !== 'text' && blobOrFile) {
          const up = await uploadSupportAttachmentWeb({
            conversationId: activeId,
            ownerUid: activeConv.userId,
            blobOrFile,
            fileName,
            mimeType
          });
          attachmentUrl = up.downloadUrl;
          attachmentPath = up.storagePath;
          mimeType = up.cleanMime;
        }
        await sendSupportMessageWeb({
          conversation: activeConv,
          messageId: msgId,
          senderId: state.authUser.uid,
          senderName: 'Support Team',
          senderRole: 'Admin',
          messageType,
          text,
          attachmentUrl,
          attachmentPath,
          attachmentName: fileName,
          attachmentType: mimeType,
          duration
        });
      } else {
        const list = state.supportMessagesByConv[activeId] || [];
        const localUrl = blobOrFile ? URL.createObjectURL(blobOrFile) : '';
        list.push({
          messageId: msgId,
          conversationId: activeId,
          senderRole: 'Admin',
          senderName: 'Support Team',
          messageType,
          text,
          attachmentUrl: localUrl,
          attachmentName: fileName,
          duration,
          createdAtMillis: Date.now()
        });
        state.supportMessagesByConv[activeId] = list;
        activeConv.lastMessage = text || messageType;
        activeConv.unreadCountAdmin = 0;
        activeConv.unreadCountUser = Number(activeConv.unreadCountUser || 0) + 1;
        renderAll();
      }
    } catch (err) {
      showToast(err?.message || 'Failed to send reply');
    }
  };

  document.getElementById('adminSupportReplyForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('adminSupportReplyInput');
    const txt = String(input?.value || '').trim();
    if (!txt) return;
    input.value = '';
    await dispatchAdminReply({ messageType: 'text', text: txt });
  });

  document.getElementById('adminSupportAttachBtn')?.addEventListener('click', () => {
    document.getElementById('adminSupportFileInput')?.click();
  });

  document.getElementById('adminSupportFileInput')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const err = validateSupportFileWeb(file);
    if (err) {
      showToast(err);
      return;
    }
    const isPdf = file.type === 'application/pdf';
    await dispatchAdminReply({
      messageType: isPdf ? 'document' : 'image',
      text: isPdf ? 'Sent PDF document' : 'Sent image',
      blobOrFile: file,
      fileName: file.name,
      mimeType: file.type
    });
  });

  document.getElementById('adminSupportMicBtn')?.addEventListener('click', () => {
    if (state.supportRecorder.target === 'admin_reply' && state.supportRecorder.isRecording) {
      stopWebVoiceRecording();
    } else {
      startWebVoiceRecording('admin_reply');
    }
  });

  document.getElementById('stopVoiceRecBtn_admin_reply')?.addEventListener('click', stopWebVoiceRecording);
  document.getElementById('delVoiceDraftBtn_admin_reply')?.addEventListener('click', () => {
    clearWebVoiceDraft();
    renderAll();
  });
  document.getElementById('sendVoiceDraftBtn_admin_reply')?.addEventListener('click', async () => {
    const rec = state.supportRecorder;
    if (!rec.blob) return;
    const blob = rec.blob;
    const mime = rec.mime;
    const dur = rec.duration;
    clearWebVoiceDraft();
    renderAll();
    await dispatchAdminReply({
      messageType: 'voice',
      text: '',
      blobOrFile: blob,
      fileName: `admin_voice_${Date.now()}.webm`,
      mimeType: mime,
      duration: dur
    });
  });
}

function bindAdminCommonActions(root) {
  root.querySelectorAll('[data-jump-section]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.adminSection = btn.dataset.jumpSection;
      renderAdminPane();
      if (btn.dataset.openBannerAdd) openBannerEditorModal(null);
      if (btn.dataset.openPayAdd) openRecordPaymentModal();
    })
  );
  root.querySelectorAll('[data-inspect-tech]').forEach((btn) =>
    btn.addEventListener('click', () => openInspectAccountModal(btn.dataset.inspectTech))
  );
  root.querySelectorAll('[data-quick-approve-tech]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const tech = getTechnicians().find((t) => (t.userId || t.id) === btn.dataset.quickApproveTech);
      if (tech) await performReviewAccount(tech, 'APPROVED', true, true, 'Verified & approved via Laptop Admin');
    })
  );
  root.querySelectorAll('[data-quick-reject-tech]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const tech = getTechnicians().find((t) => (t.userId || t.id) === btn.dataset.quickRejectTech);
      if (tech) await performReviewAccount(tech, 'REJECTED', false, false, 'Rejected via Laptop Admin');
    })
  );
  root.querySelectorAll('[data-quick-approve-renewal]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const s = getSubscriptions().find((x) => (x.userId || x.id) === btn.dataset.quickApproveRenewal);
      if (s) {
        await performApproveRenewal({
          userId: s.userId || s.id,
          providerName: s.providerName,
          providerPhone: s.providerPhone,
          months: 1,
          amountPkr: s.lastPaymentAmount || 499
        });
      }
    })
  );
  root.querySelectorAll('[data-approve-payment]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const p = getPayments().find((x) => (x.paymentId || x.id) === btn.dataset.approvePayment);
      if (p) await performPaymentDecision(p, 'APPROVED', 'Payment verified & approved by Admin');
    })
  );
}

/* ==================== CURRENT MOBILE APP LIVE SHOWCASE ==================== */
function getActiveBannersForHome() {
  const list = getBanners().filter((b) => b.active !== false && b.placement === 'HOME');
  return list.length ? list : makeInitialSeedData().banners.filter((b) => b.placement === 'HOME');
}

function getActiveBannersForCategory(categoryId) {
  const normId = normalizeCategoryGroupId(categoryId);
  const all = getBanners().filter((b) => b.active !== false && b.placement === 'CATEGORY');
  const targeted = all.filter((b) => b.categoryId === categoryId || b.categoryId === normId);
  const shared = all.filter((b) => b.categoryId === 'all');
  const merged = [...targeted, ...shared];
  return merged.length ? merged : makeInitialSeedData().banners.filter((b) => b.placement === 'CATEGORY');
}

function handleBannerCtaAction(action) {
  const a = String(action || 'explore_services');
  if (a === 'map') return navigateMobile('map');
  if (a === 'subscription') {
    return PRO_PLAN_ENABLED
      ? navigateMobile('subscription')
      : openCategoryInMobile(state.selectedCategoryId || 'home_technical');
  }
  if (a === 'prohub') return navigateMobile('prohub');
  if (a.startsWith('cat:')) return openCategoryInMobile(a.slice(4));
  openCategoryInMobile(state.selectedCategoryId || 'home_technical');
}

function renderBannerCarousel(cardEl, dotsEl, slides, indexKey) {
  if (!cardEl || !dotsEl || !slides.length) return;
  const idx = ((state[indexKey] % slides.length) + slides.length) % slides.length;
  state[indexKey] = idx;
  const slide = slides[idx];

  cardEl.innerHTML = `
    ${slide.imageData ? `<img src="${esc(resolveAdminAssetUrl(slide.imageData))}" alt="${esc(slide.headline)}" class="sc-promo-img" />` : ''}
    <div class="sc-promo-text">
      <div class="sc-promo-eyebrow">${esc(slide.eyebrow || 'SkillConnect')}</div>
      <h3 class="sc-promo-headline">${esc(slide.headline)}</h3>
      <p class="sc-promo-desc">${esc(slide.description)}</p>
    </div>
    <button type="button" class="sc-promo-cta" data-banner-cta="${esc(slide.ctaAction || 'explore_services')}">
      ${esc(slide.ctaLabel || 'Explore Now')} &rarr;
    </button>
  `;

  cardEl.querySelector('[data-banner-cta]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.bannerAutoPausedUntil = Date.now() + 8000;
    handleBannerCtaAction(e.currentTarget.dataset.bannerCta);
  });

  dotsEl.innerHTML = slides
    .map(
      (_, i) =>
        `<button type="button" class="sc-dot ${i === idx ? 'active' : ''}" data-dot-idx="${i}" aria-label="Slide ${i + 1}"></button>`
    )
    .join('');

  dotsEl.querySelectorAll('[data-dot-idx]').forEach((dot) =>
    dot.addEventListener('click', () => {
      state.bannerAutoPausedUntil = Date.now() + 8000;
      state[indexKey] = Number(dot.dataset.dotIdx) || 0;
      renderBannerCarousel(cardEl, dotsEl, slides, indexKey);
    })
  );
}

function bindSwipeForBanner(cardEl, getSlidesLen, indexKey, rerenderFn) {
  if (!cardEl || cardEl.dataset.swipeBound) return;
  cardEl.dataset.swipeBound = '1';
  let startX = 0;

  cardEl.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
    state.bannerAutoPausedUntil = Date.now() + 8000;
  });
  cardEl.addEventListener('pointerup', (e) => {
    const dx = e.clientX - startX;
    const len = getSlidesLen();
    if (Math.abs(dx) < 28 || len <= 1) return;
    state[indexKey] = dx < 0 ? (state[indexKey] + 1) % len : (state[indexKey] - 1 + len) % len;
    rerenderFn();
  });
}

function navigateMobile(view) {
  state.mobileView = view;
  document.querySelectorAll('.mobile-screen .view-screen').forEach((sec) => {
    sec.classList.toggle('view-active', sec.id === `view-${view}`);
  });
  renderMobileBottomNav();
  renderMobileActiveView();
}

function openCategoryInMobile(categoryId) {
  state.selectedCategoryId = categoryId;
  state.selectedSubcategory = null;
  state.categorySearch = '';
  state.categoryBannerIndex = 0;
  navigateMobile('categories');
}

function renderMobileBottomNav() {
  const nav = document.getElementById('bottomNav');
  if (!nav) return;
  const supportUnread = getUserSupportConversations().reduce(
    (sum, c) => sum + Number(c.unreadCountUser || 0),
    0
  );
  const items = [
    { id: 'home', label: 'Home', icon: '../assets/icons/nav-home.svg', badge: 0 },
    { id: 'map', label: 'Map', icon: '../assets/icons/nav-map.svg', badge: 0 },
    { id: 'bookings', label: 'Bookings', icon: '../assets/icons/nav-bookings.svg', badge: 0 },
    { id: 'support', label: 'Support', icon: '../assets/icons/nav-support.svg', badge: supportUnread },
    { id: 'profile', label: 'Profile', icon: '../assets/icons/nav-profile.svg', badge: 0 }
  ];
  const activeTab =
    state.mobileView === 'categories'
      ? 'home'
      : ['subscription', 'prohub'].includes(state.mobileView)
        ? 'profile'
        : state.mobileView;

  nav.innerHTML = items
    .map(
      (item) => `
      <button type="button" class="sc-nav-item ${activeTab === item.id ? 'active' : ''}" data-mobile-tab="${item.id}">
        <span class="sc-nav-icon-wrap">
          <img src="${item.icon}" alt="${item.label}" />
          ${item.badge > 0 ? `<span class="sc-nav-badge">${item.badge > 9 ? '9+' : item.badge}</span>` : ''}
        </span>
        <span>${item.label}</span>
      </button>`
    )
    .join('');

  nav.querySelectorAll('[data-mobile-tab]').forEach((btn) =>
    btn.addEventListener('click', () => navigateMobile(btn.dataset.mobileTab))
  );
}

function buildMobileTechCardHtml(t) {
  const dist = haversineKm(state.mobileLocation.lat, state.mobileLocation.lng, t.latitude, t.longitude);
  const cat = categoryMeta(t.categoryId);
  const avatar = resolveAdminAssetUrl(t.profilePhotoData || 'assets/images/mobile/img_pro_ali_raza.jpg');
  return `
    <article class="sc-pro-card" data-open-tech="${esc(t.userId || t.id)}">
      <div class="sc-pro-top">
        <img src="${esc(avatar)}" alt="${esc(t.fullName)}" class="sc-pro-avatar" />
        <div class="sc-pro-info">
          <div class="sc-pro-name-row">
            <h3 class="sc-pro-name">${esc(t.fullName)}</h3>
            ${t.verifiedBadge ? '<img src="../assets/icons/verified.svg" alt="Verified" class="sc-verified-icon" />' : ''}
          </div>
          <p class="sc-pro-meta">${esc(cat.name)} &bull; ${esc(t.workingArea)}</p>
          <div class="sc-pro-rating-row">
            <img src="../assets/icons/star.svg" alt="" class="sc-star-icon" />
            <strong>${Number(t.averageRating || 4.8).toFixed(1)}</strong>
            <span style="color:#64748b;">(${t.reviewCount || 12} reviews)</span>
          </div>
        </div>
        <div class="sc-pro-status-col">
          <span class="sc-distance-pill"><img src="../assets/icons/pin-green.svg" alt="" />${dist} km</span>
          <span class="sc-availability-badge">${t.availableNow ? 'Available' : 'Busy'}</span>
        </div>
      </div>
      <div class="sc-pro-bottom">
        <div>
          <span class="sc-charge-amount">${esc(t.visitCharge)}</span>
          <span class="sc-charge-unit">/ visit</span>
        </div>
        <div class="sc-card-actions">
          <a href="tel:${esc(String(t.contactPhone || '').replace(/\s+/g, ''))}" class="sc-btn-call" data-stop-card="1">
            <img src="../assets/icons/phone-green.svg" alt="" />Call
          </a>
          <button type="button" class="sc-btn-book" data-book-tech="${esc(t.userId || t.id)}" data-stop-card="1">Book Now</button>
        </div>
      </div>
    </article>
  `;
}

function bindMobileTechCardClicks(container) {
  container.querySelectorAll('[data-stop-card]').forEach((el) =>
    el.addEventListener('click', (e) => e.stopPropagation())
  );
  container.querySelectorAll('[data-book-tech]').forEach((btn) =>
    btn.addEventListener('click', () => openMobileBookingSheet(btn.dataset.bookTech))
  );
  container.querySelectorAll('[data-open-tech]').forEach((card) =>
    card.addEventListener('click', () => openMobileTechDetailSheet(card.dataset.openTech))
  );
}

function renderMobileHome() {
  document.getElementById('locationText').textContent = state.mobileLocation.name;
  document.getElementById('notificationBadge').textContent = String(state.data.notifications.length);
  const registeredPros = getTechnicians().filter(
    (t) => t.listed !== false && t.verificationStatus !== 'REJECTED'
  ).length;
  const regCountEl = document.getElementById('registeredProsCount');
  if (regCountEl) regCountEl.textContent = String(registeredPros);

  const q = state.mobileSearch.trim().toLowerCase();
  const searchWrap = document.getElementById('homeSearchResultsWrap');
  const defaultBody = document.getElementById('homeDefaultBody');
  document.getElementById('clearSearchBtn').classList.toggle('hidden', !q);

  if (q) {
    searchWrap.classList.remove('hidden');
    defaultBody.classList.add('hidden');
    const matches = getTechnicians()
      .filter((t) => t.listed !== false && t.verificationStatus !== 'REJECTED')
      .filter((t) => [t.fullName, t.categoryId, t.subcategory, t.expertise, t.workingArea].join(' ').toLowerCase().includes(q));
    const listEl = document.getElementById('homeSearchResultsList');
    listEl.innerHTML = matches.length
      ? matches.map(buildMobileTechCardHtml).join('')
      : '<div class="info-card">No matching professionals found nearby.</div>';
    bindMobileTechCardClicks(listEl);
  } else {
    searchWrap.classList.add('hidden');
    defaultBody.classList.remove('hidden');
  }

  const carousel = document.getElementById('categoriesCarousel');
  const activeCats = getCategories().filter((c) => c.active !== false);
  carousel.innerHTML = activeCats
    .map(
      (c) => `
      <button type="button" class="sc-cat-tile" data-cat-id="${esc(c.id)}">
        <span class="sc-cat-icon-circle" style="background:${c.iconData ? 'transparent' : esc(c.bg || '#dcfce7')};">${renderCategoryIconInnerHtml(c)}</span>
        <span class="sc-cat-meta">
          <span class="sc-cat-label">${esc(c.name)}</span>
          <span class="sc-cat-subcount">${(c.subcategories || []).length} services</span>
        </span>
      </button>`
    )
    .join('');

  carousel.querySelectorAll('[data-cat-id]').forEach((btn) =>
    btn.addEventListener('click', () => openCategoryInMobile(btn.dataset.catId))
  );

  const homeCard = document.getElementById('homeBannerCard');
  const homeDots = document.getElementById('homeBannerDots');
  renderBannerCarousel(homeCard, homeDots, getActiveBannersForHome(), 'homeBannerIndex');
  bindSwipeForBanner(homeCard, () => getActiveBannersForHome().length, 'homeBannerIndex', () =>
    renderBannerCarousel(homeCard, homeDots, getActiveBannersForHome(), 'homeBannerIndex')
  );
}

function renderMobileCategoryPage() {
  const cat = categoryMeta(state.selectedCategoryId);
  const subchips = cat.subcategories || [];

  document.getElementById('categoryPageIconBadge').innerHTML = renderCategoryIconInnerHtml(cat);
  document.getElementById('categoriesPageTitle').textContent = cat.name;

  const q = state.categorySearch.trim().toLowerCase();
  const techs = getTechnicians()
    .filter((t) => t.listed !== false && t.verificationStatus !== 'REJECTED')
    .filter((t) => t.categoryId === cat.id || normalizeCategoryGroupId(t.categoryId) === cat.id)
    .filter((t) => {
      if (!state.selectedSubcategory) return true;
      const subLower = state.selectedSubcategory.toLowerCase();
      return (
        String(t.subcategory || '').toLowerCase().includes(subLower) ||
        subLower.includes(String(t.subcategory || '').toLowerCase()) ||
        String(t.expertise || '').toLowerCase().includes(subLower.split(' ')[0])
      );
    })
    .filter((t) => !q || [t.fullName, t.contactPhone, t.workingArea, t.expertise, t.subcategory].join(' ').toLowerCase().includes(q))
    .sort(
      (a, b) =>
        Number(haversineKm(state.mobileLocation.lat, state.mobileLocation.lng, a.latitude, a.longitude)) -
        Number(haversineKm(state.mobileLocation.lat, state.mobileLocation.lng, b.latitude, b.longitude))
    );

  document.getElementById('categoriesPageSubtitle').textContent = `${techs.length} candidate(s) • Near to Far`;

  const subRow = document.getElementById('categorySubchipsRow');
  subRow.innerHTML = subchips
    .map(
      (s) =>
        `<button type="button" class="cat-subchip ${state.selectedSubcategory === s ? 'active' : ''}" data-subchip="${esc(s)}">${esc(s)}</button>`
    )
    .join('');
  subRow.querySelectorAll('[data-subchip]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.selectedSubcategory =
        state.selectedSubcategory === btn.dataset.subchip ? null : btn.dataset.subchip;
      renderMobileCategoryPage();
    })
  );

  const listEl = document.getElementById('categoryProfessionalsList');
  listEl.innerHTML = techs.length
    ? techs.map(buildMobileTechCardHtml).join('')
    : `<div class="info-card"><strong>No listed candidates in ${esc(cat.name)} yet</strong><span style="font-size:12px;color:#64748b;">Approve a Skill Person in the Laptop Admin Console to list them here.</span></div>`;
  bindMobileTechCardClicks(listEl);

  /* 5-Slide Promotional Banner + 5 Dots at bottom (NO text line underneath) */
  const catCard = document.getElementById('categoryBannerCard');
  const catDots = document.getElementById('categoryBannerDots');
  const slides = getActiveBannersForCategory(cat.id);
  renderBannerCarousel(catCard, catDots, slides, 'categoryBannerIndex');
  bindSwipeForBanner(catCard, () => getActiveBannersForCategory(cat.id).length, 'categoryBannerIndex', () =>
    renderBannerCarousel(catCard, catDots, getActiveBannersForCategory(cat.id), 'categoryBannerIndex')
  );
}

function renderMobileMap() {
  document.getElementById('mapLocationSubtitle').textContent = `Centered around ${state.mobileLocation.name}`;
  const listed = getTechnicians().filter((t) => t.listed !== false && t.verificationStatus !== 'REJECTED');
  const pins = document.getElementById('mapPinsContainer');
  pins.innerHTML = listed
    .map((t, i) => {
      const left = 18 + ((i * 23) % 66);
      const top = 22 + ((i * 29) % 58);
      const isSelected = (t.userId || t.id) === state.selectedMapTechId;
      return `<button type="button" class="map-pro-pin ${isSelected ? 'active' : ''}" style="left:${left}%;top:${top}%;" data-map-tech="${esc(t.userId || t.id)}">${esc(t.fullName.split(' ')[0])} &bull; ${esc(t.visitCharge)}</button>`;
    })
    .join('');

  pins.querySelectorAll('[data-map-tech]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.selectedMapTechId = btn.dataset.mapTech;
      renderMobileMap();
    })
  );

  const selected = listed.find((t) => (t.userId || t.id) === state.selectedMapTechId) || listed[0];
  const cardBox = document.getElementById('mapSelectedCardContainer');
  cardBox.innerHTML = selected ? buildMobileTechCardHtml(selected) : '<div class="info-card">No active professionals on map.</div>';
  bindMobileTechCardClicks(cardBox);
}

function renderMobileBookings() {
  const bookings = getBookings();
  const container = document.getElementById('bookingsHistoryContainer');
  container.innerHTML = bookings.length
    ? bookings
        .map(
          (b) => `
          <div class="info-card">
            <div class="info-card-top">
              <strong>${esc(b.serviceTitle)}</strong>
              <span class="badge ${statusBadgeClass(b.status)}">${esc(b.status)}</span>
            </div>
            <div style="font-size:12px;color:#475569;">Skill Person: <strong>${esc(b.technicianName)}</strong></div>
            <div style="font-size:11.5px;color:#64748b;">${esc(b.serviceArea)} &bull; ${esc(b.preferredTime)}</div>
          </div>`
        )
        .join('')
    : '<div class="info-card">No bookings yet. Tap Book Now on any professional!</div>';
}

function renderMobileProfile() {
  const used = PRO_PLAN_ENABLED ? Math.min(5, state.mobileMonthlyBookingsUsed) : state.mobileMonthlyBookingsUsed;
  const remaining = Math.max(0, 5 - used);
  const pct = Math.round((used / 5) * 100);
  const isPro = PRO_PLAN_ENABLED && state.mobilePreviewPlan === 'PRO';

  const body = document.getElementById('mobileProfileBody');
  body.innerHTML = `
    <div class="profile-card">
      <div class="profile-avatar-circle">SC</div>
      <div class="profile-meta">
        <h3>Saad Mahmood</h3>
        <p>${esc(state.mobileLocation.name)} &bull; +92 301 5550112</p>
      </div>
    </div>

    ${
      isPro
        ? `<div class="promo-sub-banner pro-active">
             <div class="promo-sub-top">
               <strong style="font-size:13px;">SkillConnect Pro Member</strong>
               <span class="badge badge-amber">PRO PLAN</span>
             </div>
             <div style="font-size:13.5px;font-weight:700;">Unlimited Confirmed Service Bookings</div>
             <div style="font-size:11.5px;color:#475569;">Priority customer support &amp; verified Pro status active.</div>
             <button type="button" class="outline-full-btn" id="openMySubscriptionBtn">Manage My Subscription</button>
           </div>`
        : `<div class="promo-sub-banner">
             <div class="promo-sub-top">
               <span style="font-size:12px;font-weight:700;color:#065f46;">&#127873; Welcome to SkillConnect!</span>
               <span class="badge badge-green">FREE PLAN</span>
             </div>
             <strong style="font-size:15px;">Your Free Account is Active</strong>
             <p style="margin:0;font-size:11.5px;color:#334155;">
               ${
                 PRO_PLAN_ENABLED
                   ? used >= 5
                     ? "You've reached your monthly Free Plan limit. Upgrade to Pro for unlimited bookings."
                     : 'Enjoy up to <strong>5 confirmed service bookings per month</strong> with your Free Plan.'
                   : 'Enjoy <strong>unlimited service bookings</strong> with your Free Plan. All bookings are automatically recorded.'
               }
             </p>
             ${
               PRO_PLAN_ENABLED
                 ? `<div class="promo-progress-track">
                      <div class="promo-progress-fill" style="width:${pct}%;"></div>
                    </div>
                    <div style="display:flex;justify-content:space-between;font-size:11px;color:#475569;">
                      <span>${used} of 5 bookings used.</span>
                      <strong style="color:#065f46;">${remaining} bookings remaining.</strong>
                    </div>
                    <hr style="border:none;border-top:1px solid #e2e8f0;margin:2px 0;" />
                    <strong style="font-size:12.5px;">&#128081; Want unlimited bookings?</strong>
                    <p style="margin:0;font-size:11.5px;color:#334155;">Upgrade to SkillConnect Pro and receive unlimited service bookings.</p>
                    <button type="button" class="promo-upgrade-btn" id="openMySubscriptionBtn">Upgrade to Pro – Rs. 499/month &rarr;</button>`
                 : `<div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;padding:8px 10px;border-radius:10px;background:#ecfdf5;color:#065f46;">
                      <span><strong>${used}</strong> bookings recorded</span>
                      <strong style="font-size:11px;">Unlimited</strong>
                    </div>`
             }
           </div>`
    }

    <div class="profile-menu-list">
      <button type="button" class="profile-menu-item" id="profileOpenBookingsMenu">
        <div>
          <strong style="font-size:12.5px;display:block;">My Bookings</strong>
          <span style="font-size:11px;color:#64748b;">Track active &amp; completed service jobs</span>
        </div>
        <span style="color:#64748b;font-weight:700;">&rsaquo;</span>
      </button>
    </div>

    <div class="profile-menu-list">
      <div class="settings-card-header">
        <span class="profile-menu-icon" style="width:24px;height:24px;">&#9881;</span>
        <span>Settings</span>
      </div>

      <div class="settings-section-label">LEGAL &amp; PRIVACY</div>
      <button type="button" class="profile-menu-item" data-legal-doc="privacy">
        <div class="profile-menu-left">
          <span class="profile-menu-icon" aria-hidden="true">&#128737;</span>
          <div>
            <strong style="font-size:12.5px;display:block;">Privacy Policy</strong>
            <span style="font-size:11px;color:#64748b;">How SkillConnect collects and protects your information</span>
          </div>
        </div>
        <span style="color:#64748b;font-weight:700;">&rsaquo;</span>
      </button>
      <button type="button" class="profile-menu-item" data-legal-doc="terms_conditions">
        <div class="profile-menu-left">
          <span class="profile-menu-icon" aria-hidden="true">&#128196;</span>
          <div>
            <strong style="font-size:12.5px;display:block;">Terms &amp; Conditions</strong>
            <span style="font-size:11px;color:#64748b;">Rules for using SkillConnect</span>
          </div>
        </div>
        <span style="color:#64748b;font-weight:700;">&rsaquo;</span>
      </button>
      <button type="button" class="profile-menu-item" data-legal-doc="terms_service">
        <div class="profile-menu-left">
          <span class="profile-menu-icon" aria-hidden="true">&#128203;</span>
          <div>
            <strong style="font-size:12.5px;display:block;">Terms of Service</strong>
            <span style="font-size:11px;color:#64748b;">Service bookings and platform responsibilities</span>
          </div>
        </div>
        <span style="color:#64748b;font-weight:700;">&rsaquo;</span>
      </button>

      <div class="settings-section-label">SUPPORT &amp; INFORMATION</div>
      <button type="button" class="profile-menu-item" id="profileOpenSupportMenu">
        <div class="profile-menu-left">
          <span class="profile-menu-icon" aria-hidden="true">&#127911;</span>
          <div>
            <strong style="font-size:12.5px;display:block;">Help &amp; Support</strong>
            <span style="font-size:11px;color:#64748b;">Send a message, screenshot or PDF</span>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          ${(() => {
            const unread = getUserSupportConversations().reduce((a, c) => a + Number(c.unreadCountUser || 0), 0);
            return unread > 0 ? `<span class="nav-badge">${unread}</span>` : '';
          })()}
          <span style="color:#64748b;font-weight:700;">&rsaquo;</span>
        </div>
      </button>
      <button type="button" class="profile-menu-item" data-legal-doc="delete_account">
        <div class="profile-menu-left">
          <span class="profile-menu-icon profile-menu-icon-danger" aria-hidden="true">&#128100;</span>
          <div>
            <strong style="font-size:12.5px;display:block;">Delete Account</strong>
            <span style="font-size:11px;color:#64748b;">Request permanent account deletion</span>
          </div>
        </div>
        <span style="color:#64748b;font-weight:700;">&rsaquo;</span>
      </button>
      <button type="button" class="profile-menu-item" data-legal-doc="about">
        <div class="profile-menu-left">
          <span class="profile-menu-icon" aria-hidden="true">&#8505;</span>
          <div>
            <strong style="font-size:12.5px;display:block;">About SkillConnect</strong>
            <span style="font-size:11px;color:#64748b;">Application information and developer details</span>
          </div>
        </div>
        <span style="color:#64748b;font-weight:700;">&rsaquo;</span>
      </button>
    </div>

    <div class="info-card">
      <strong>Account Settings</strong>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;padding:4px 0;">
        <span>${PRO_PLAN_ENABLED ? `Preview Monthly Free Bookings (${used}/5)` : `Preview Recorded Bookings (${used})`}</span>
        <button type="button" class="btn btn-outline btn-sm" id="simBookingIncBtn">+1 Booking</button>
      </div>
      ${
        PRO_PLAN_ENABLED
          ? `<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;padding:4px 0;">
               <span>Current Plan Mode</span>
               <button type="button" class="btn btn-outline btn-sm" id="toggleFreeProPreviewBtn">Switch to ${isPro ? 'FREE' : 'PRO'}</button>
             </div>`
          : ''
      }
    </div>
  `;

  document.getElementById('openMySubscriptionBtn')?.addEventListener('click', () => navigateMobile('subscription'));
  document.getElementById('profileOpenBookingsMenu')?.addEventListener('click', () => navigateMobile('bookings'));
  document.getElementById('profileOpenSupportMenu')?.addEventListener('click', () => navigateMobile('support'));
  document.querySelectorAll('[data-legal-doc]').forEach((btn) => {
    btn.addEventListener('click', () => openMobileLegalDocSheet(btn.getAttribute('data-legal-doc')));
  });
  document.getElementById('simBookingIncBtn')?.addEventListener('click', () => {
    state.mobileMonthlyBookingsUsed = PRO_PLAN_ENABLED
      ? (state.mobileMonthlyBookingsUsed + 1) % 6
      : state.mobileMonthlyBookingsUsed + 1;
    renderMobileProfile();
  });
  document.getElementById('toggleFreeProPreviewBtn')?.addEventListener('click', () => {
    state.mobilePreviewPlan = isPro ? 'FREE' : 'PRO';
    renderMobileProfile();
  });
}

function renderMobileSubscription() {
  const isPro = PRO_PLAN_ENABLED && state.mobilePreviewPlan === 'PRO';
  const body = document.getElementById('mobileSubscriptionBody');
  body.innerHTML = `
    <div class="plan-compare-card">
      <div class="info-card-top">
        <strong>Free Plan</strong>
        ${!isPro ? '<span class="badge badge-green">Current Plan</span>' : ''}
      </div>
      <div style="font-size:20px;font-weight:800;">Rs. 0 <span style="font-size:12px;font-weight:500;color:#64748b;">/ month</span></div>
      <ul style="margin:0;padding-left:18px;font-size:12px;color:#334155;line-height:1.6;">
        <li>${PRO_PLAN_ENABLED ? '5 confirmed service bookings per month' : 'Unlimited confirmed service bookings'}</li>
        <li>Full booking history &amp; automatic recording</li>
        <li>Browse all 8 SkillConnect service groups</li>
        <li>Live GPS nearby search &amp; direct call</li>
      </ul>
    </div>

    ${
      PRO_PLAN_ENABLED
        ? `<div class="plan-compare-card pro">
             <div class="info-card-top">
               <strong>SkillConnect Pro</strong>
               <span class="badge badge-amber">${isPro ? 'Active Pro' : 'Recommended'}</span>
             </div>
             <div style="font-size:20px;font-weight:800;color:#b45309;">Rs. 499 <span style="font-size:12px;font-weight:500;color:#64748b;">/ month</span></div>
             <ul style="margin:0;padding-left:18px;font-size:12px;color:#334155;line-height:1.6;">
               <li>Unlimited confirmed service bookings</li>
               <li>Priority Skill Person matching &amp; renewal support</li>
               <li>Zero monthly booking cap</li>
             </ul>
             <button type="button" class="promo-upgrade-btn" id="completeProUpgradeBtn">
               ${isPro ? 'Pro Plan Active' : 'Complete Upgrade – Rs. 499/month'}
             </button>
           </div>`
        : ''
    }
  `;

  document.getElementById('completeProUpgradeBtn')?.addEventListener('click', () => {
    state.mobilePreviewPlan = 'PRO';
    showToast('Upgraded to SkillConnect Pro');
    navigateMobile('profile');
  });
}

function renderMobileProHub() {
  const subs = getSubscriptions();
  const body = document.getElementById('mobileProHubBody');
  body.innerHTML = `
    <div class="info-card" style="background:linear-gradient(135deg,#022c22,#027245);color:#ffffff;">
      <strong style="font-size:14.5px;">SkillConnect Provider &amp; Renewal Hub</strong>
      <p style="margin:0;font-size:11.5px;opacity:0.9;">
        New accounts and old Pro renewals submitted from the Android app appear instantly in the Laptop Admin Console for approval.
      </p>
      <a href="${APK_RELEASE_URL}" download="SkillConnect.apk" class="btn btn-primary btn-sm" style="align-self:flex-start;margin-top:4px;">Download Android APK</a>
    </div>

    ${subs
      .map(
        (s) => `
        <div class="info-card">
          <div class="info-card-top">
            <strong>${esc(s.providerName)}</strong>
            <span class="badge ${statusBadgeClass(s.renewalStatus)}">${esc(s.renewalStatus)}</span>
          </div>
          <div style="font-size:11.5px;color:#475569;">Tier: ${esc(s.tier)} &bull; Valid until: ${fmtDate(s.renewalExpiresAtMillis)}</div>
          <div style="font-size:11px;color:#64748b;">${esc(s.adminRemarks || '')}</div>
        </div>`
      )
      .join('')}
  `;
}

function renderMobileNotifications() {
  const list = document.getElementById('notificationsListContainer');
  list.innerHTML = state.data.notifications
    .map(
      (n) => `
      <div class="info-card">
        <div class="info-card-top">
          <strong>${esc(n.title)}</strong>
          <span style="font-size:10.5px;color:#64748b;">${esc(n.time)}</span>
        </div>
        <div style="font-size:12px;color:#475569;">${esc(n.body)}</div>
      </div>`
    )
    .join('');
}

function renderMobileSupport() {
  const body = document.getElementById('mobileSupportBody');
  const titleEl = document.getElementById('supportPageTitle');
  const subEl = document.getElementById('supportPageSubtitle');
  const backBtn = document.getElementById('supportBackNavBtn');
  if (!body) return;

  const convs = getUserSupportConversations();
  const activeConv = state.activeSupportConvId
    ? convs.find((c) => (c.conversationId || c.id) === state.activeSupportConvId)
    : null;

  if (activeConv) {
    const cid = activeConv.conversationId || activeConv.id;
    const msgs = state.supportMessagesByConv[cid] || [];
    const failedItems = state.pendingSupportFailed.filter((p) => p.conversationId === cid);
    if (titleEl) titleEl.textContent = 'SkillConnect Support Chat';
    if (subEl) subEl.textContent = `${activeConv.issueCategory} • ${activeConv.status}`;
    if (backBtn) {
      backBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        state.activeSupportConvId = null;
        renderMobileSupport();
      };
    }

    if (state.authUser && (activeConv.unreadCountUser > 0 || msgs.some((m) => m.senderRole === 'Admin' && !m.readAt))) {
      markSupportReadWeb({ conversation: activeConv, messages: msgs, viewerRole: 'User' }).catch(() => {});
    }

    body.innerHTML = `
      <div class="support-chat-shell">
        <div class="support-chat-head">
          <div class="support-headset-badge">&#127911;</div>
          <div style="flex:1;min-width:0;">
            <strong style="font-size:13px;display:block;">SkillConnect Support Team</strong>
            <span style="font-size:11px;color:#027245;">Support conversation</span>
          </div>
          <span class="support-status-badge ${supportStatusClass(activeConv.status)}">${esc(activeConv.status)}</span>
        </div>

        <div class="support-msg-stream" id="mobileSupportMsgStream">
          ${
            msgs.length
              ? msgs.map((m) => renderSupportMessageHtml(m, false)).join('')
              : `<div class="support-msg-row">
                   <div class="support-bubble">Assalam-o-Alaikum! How can we help you today?</div>
                   <div class="support-msg-meta">Support Team</div>
                 </div>`
          }
          ${failedItems
            .map(
              (p) => `
              <div class="support-msg-row outgoing">
                <div class="support-bubble" style="background:#fee2e2;border-color:#fecaca;">
                  <div>${esc(p.text || p.name || 'Message')}</div>
                  <div style="font-size:11px;color:#991b1b;">${esc(p.error)}</div>
                  <div style="display:flex;gap:6px;">
                    <button type="button" class="btn btn-outline btn-sm" data-retry-support-msg="${esc(p.messageId)}">Retry</button>
                    <button type="button" class="btn btn-danger btn-sm" data-del-support-msg="${esc(p.messageId)}">Remove</button>
                  </div>
                </div>
              </div>`
            )
            .join('')}
        </div>

        ${renderVoiceBarHtml('mobile_chat')}

        <form class="support-composer-pill" id="mobileSupportChatForm">
          <input type="file" id="mobileChatFileInput" accept="image/jpeg,image/png,image/webp,application/pdf" class="hidden" />
          <button type="button" class="support-icon-btn" id="mobileChatAttachBtn" title="Attach image or PDF">&#128206;</button>
          <input type="text" id="mobileChatTextInput" class="support-pill-input" placeholder="Type your message..." autocomplete="off" />
          ${ENABLE_SUPPORT_VOICE_RECORDING ? `<button type="button" class="support-icon-btn ${state.supportRecorder.target === 'mobile_chat' && state.supportRecorder.isRecording ? 'recording' : ''}" id="mobileChatMicBtn" title="Record voice">&#127908;</button>` : ''}
          <button type="submit" class="support-icon-btn" title="Send">&#10148;</button>
        </form>
      </div>
    `;

    const streamEl = document.getElementById('mobileSupportMsgStream');
    if (streamEl) streamEl.scrollTop = streamEl.scrollHeight;

    body.querySelectorAll('[data-support-zoom-img]').forEach((img) =>
      img.addEventListener('click', () => openSupportImageZoomModal(img.dataset.supportZoomImg))
    );

    const dispatchUserMsg = async ({ messageId, messageType, text, blobOrFile = null, fileName = '', mimeType = '', duration = 0 }) => {
      try {
        if (state.authUser) {
          let attachmentUrl = '';
          let attachmentPath = '';
          if (messageType !== 'text' && blobOrFile) {
            const up = await uploadSupportAttachmentWeb({
              conversationId: cid,
              ownerUid: state.authUser.uid,
              blobOrFile,
              fileName,
              mimeType
            });
            attachmentUrl = up.downloadUrl;
            attachmentPath = up.storagePath;
            mimeType = up.cleanMime;
          }
          await sendSupportMessageWeb({
            conversation: activeConv,
            messageId,
            senderId: state.authUser.uid,
            senderName: state.authUser.displayName || 'SkillConnect User',
            senderRole: 'User',
            messageType,
            text,
            attachmentUrl,
            attachmentPath,
            attachmentName: fileName,
            attachmentType: mimeType,
            duration
          });
        } else {
          const list = state.supportMessagesByConv[cid] || [];
          list.push({
            messageId,
            conversationId: cid,
            senderRole: 'User',
            senderName: 'You',
            messageType,
            text,
            attachmentUrl: blobOrFile ? URL.createObjectURL(blobOrFile) : '',
            attachmentName: fileName,
            duration,
            createdAtMillis: Date.now()
          });
          state.supportMessagesByConv[cid] = list;
          activeConv.lastMessage = text || fileName || 'Message';
          renderMobileSupport();
        }
        state.pendingSupportFailed = state.pendingSupportFailed.filter((p) => p.messageId !== messageId);
      } catch (err) {
        if (!state.pendingSupportFailed.some((p) => p.messageId === messageId)) {
          state.pendingSupportFailed.push({
            messageId,
            conversationId: cid,
            messageType,
            text,
            blobOrFile,
            name: fileName,
            mime: mimeType,
            duration,
            error: err?.message || 'Failed to send'
          });
        }
        renderMobileSupport();
      }
    };

    document.getElementById('mobileSupportChatForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = document.getElementById('mobileChatTextInput');
      const txt = String(input?.value || '').trim();
      if (!txt) return;
      input.value = '';
      await dispatchUserMsg({ messageId: newSupportMessageId(), messageType: 'text', text: txt });
    });

    document.getElementById('mobileChatAttachBtn')?.addEventListener('click', () => {
      document.getElementById('mobileChatFileInput')?.click();
    });

    document.getElementById('mobileChatFileInput')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const err = validateSupportFileWeb(file);
      if (err) {
        showToast(err);
        return;
      }
      const isPdf = file.type === 'application/pdf';
      await dispatchUserMsg({
        messageId: newSupportMessageId(),
        messageType: isPdf ? 'document' : 'image',
        text: isPdf ? 'Shared a PDF document' : 'Shared a screenshot',
        blobOrFile: file,
        fileName: file.name,
        mimeType: file.type
      });
    });

    document.getElementById('mobileChatMicBtn')?.addEventListener('click', () => {
      if (state.supportRecorder.target === 'mobile_chat' && state.supportRecorder.isRecording) {
        stopWebVoiceRecording();
      } else {
        startWebVoiceRecording('mobile_chat');
      }
    });

    document.getElementById('stopVoiceRecBtn_mobile_chat')?.addEventListener('click', stopWebVoiceRecording);
    document.getElementById('delVoiceDraftBtn_mobile_chat')?.addEventListener('click', () => {
      clearWebVoiceDraft();
      renderMobileSupport();
    });
    document.getElementById('sendVoiceDraftBtn_mobile_chat')?.addEventListener('click', async () => {
      const rec = state.supportRecorder;
      if (!rec.blob) return;
      const blob = rec.blob;
      const mime = rec.mime;
      const dur = rec.duration;
      clearWebVoiceDraft();
      renderMobileSupport();
      await dispatchUserMsg({
        messageId: newSupportMessageId(),
        messageType: 'voice',
        text: '',
        blobOrFile: blob,
        fileName: `voice_${Date.now()}.webm`,
        mimeType: mime,
        duration: dur
      });
    });

    body.querySelectorAll('[data-retry-support-msg]').forEach((btn) =>
      btn.addEventListener('click', async () => {
        const item = state.pendingSupportFailed.find((x) => x.messageId === btn.dataset.retrySupportMsg);
        if (!item) return;
        await dispatchUserMsg({
          messageId: item.messageId,
          messageType: item.messageType,
          text: item.text,
          blobOrFile: item.blobOrFile,
          fileName: item.name,
          mimeType: item.mime,
          duration: item.duration
        });
      })
    );
    body.querySelectorAll('[data-del-support-msg]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.pendingSupportFailed = state.pendingSupportFailed.filter((x) => x.messageId !== btn.dataset.delSupportMsg);
        renderMobileSupport();
      })
    );
    return;
  }

  if (state.mobileSupportCreatingNew) {
    if (titleEl) titleEl.textContent = 'New Support Message';
    if (subEl) subEl.textContent = 'Select a category and describe your problem';
    if (backBtn) {
      backBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        state.mobileSupportCreatingNew = false;
        renderMobileSupport();
      };
    }

    body.innerHTML = `
      <div class="info-card">
        <strong style="font-size:13px;">Select Issue Category</strong>
        <div class="support-cat-grid" style="margin-top:4px;">
          ${SUPPORT_CATEGORIES.map(
            (cat) => `
            <button type="button" class="support-cat-pill ${state.newTicketCategory === cat ? 'active' : ''}" data-pick-support-cat="${esc(cat)}">
              ${esc(cat)}
            </button>`
          ).join('')}
        </div>
      </div>

      <div class="info-card">
        <strong style="font-size:13px;">Describe Your Problem</strong>
        <textarea id="newSupportDescInput" rows="4" class="field-input" style="padding:9px;resize:vertical;" placeholder="Explain what happened...">${esc(state.newTicketDescription)}</textarea>

        <div style="display:flex;gap:6px;margin-top:4px;">
          <input type="file" id="newSupportFileInput" accept="image/jpeg,image/png,image/webp,application/pdf" class="hidden" />
          <button type="button" class="btn btn-outline btn-sm" id="newSupportAttachBtn" style="flex:1;">Attach Image / PDF</button>
          ${ENABLE_SUPPORT_VOICE_RECORDING ? `<button type="button" class="btn btn-outline btn-sm" id="newSupportMicBtn" style="flex:1;">
            ${state.supportRecorder.target === 'mobile_new' && state.supportRecorder.isRecording ? 'Stop Voice' : 'Record Voice'}
          </button>` : ''}
        </div>

        ${
          state.newTicketAttachment
            ? `<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:8px;background:#ecfdf5;font-size:11.5px;margin-top:4px;">
                 <span>Attached: ${esc(state.newTicketAttachment.name)}</span>
                 <button type="button" class="btn btn-danger btn-sm" id="clearNewTicketAttBtn">&times;</button>
               </div>`
            : ''
        }
        ${renderVoiceBarHtml('mobile_new')}

        <button type="button" class="primary-full-btn" id="submitNewSupportTicketBtn" style="margin-top:8px;">Start Support Chat</button>
      </div>
    `;

    body.querySelectorAll('[data-pick-support-cat]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.newTicketCategory = btn.dataset.pickSupportCat;
        renderMobileSupport();
      })
    );
    document.getElementById('newSupportDescInput')?.addEventListener('input', (e) => {
      state.newTicketDescription = e.target.value;
    });
    document.getElementById('newSupportAttachBtn')?.addEventListener('click', () => {
      document.getElementById('newSupportFileInput')?.click();
    });
    document.getElementById('newSupportFileInput')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const err = validateSupportFileWeb(file);
      if (err) {
        showToast(err);
        return;
      }
      clearWebVoiceDraft();
      state.newTicketAttachment = {
        type: file.type === 'application/pdf' ? 'document' : 'image',
        file,
        name: file.name,
        mime: file.type
      };
      renderMobileSupport();
    });
    document.getElementById('clearNewTicketAttBtn')?.addEventListener('click', () => {
      state.newTicketAttachment = null;
      renderMobileSupport();
    });
    document.getElementById('newSupportMicBtn')?.addEventListener('click', () => {
      if (state.supportRecorder.target === 'mobile_new' && state.supportRecorder.isRecording) {
        stopWebVoiceRecording();
      } else {
        state.newTicketAttachment = null;
        startWebVoiceRecording('mobile_new');
      }
    });
    document.getElementById('stopVoiceRecBtn_mobile_new')?.addEventListener('click', stopWebVoiceRecording);
    document.getElementById('delVoiceDraftBtn_mobile_new')?.addEventListener('click', () => {
      clearWebVoiceDraft();
      renderMobileSupport();
    });

    document.getElementById('submitNewSupportTicketBtn')?.addEventListener('click', async () => {
      const desc = state.newTicketDescription.trim();
      const rec = state.supportRecorder.target === 'mobile_new' ? state.supportRecorder : null;
      const att = state.newTicketAttachment;
      if (!desc && !att && !rec?.blob) {
        showToast('Enter a description or add a screenshot, PDF, or voice note.');
        return;
      }
      const subject = desc.split('\n')[0]?.slice(0, 70) || state.newTicketCategory;
      const msgType = rec?.blob ? 'voice' : att ? att.type : 'text';
      const blobOrFile = rec?.blob || att?.file || null;
      const fileName = rec?.blob ? `voice_${Date.now()}.webm` : att?.name || '';
      const mimeType = rec?.blob ? rec.mime : att?.mime || '';
      const duration = rec?.blob ? rec.duration : 0;

      if (state.authUser) {
        const uid = state.authUser.uid;
        const convId = newSupportConversationId(uid);
        const msgId = newSupportMessageId();
        try {
          let attachmentUrl = '';
          let attachmentPath = '';
          if (msgType !== 'text' && blobOrFile) {
            const up = await uploadSupportAttachmentWeb({
              conversationId: convId,
              ownerUid: uid,
              blobOrFile,
              fileName,
              mimeType
            });
            attachmentUrl = up.downloadUrl;
            attachmentPath = up.storagePath;
            mimeType = up.cleanMime;
          }
          await createSupportConversationWeb({
            conversationId: convId,
            messageId: msgId,
            userId: uid,
            userName: state.authUser.displayName || state.authUser.email || 'SkillConnect User',
            userEmail: state.authUser.email || '',
            accountType: 'Customer',
            issueCategory: state.newTicketCategory,
            subject,
            messageType: msgType,
            text: desc,
            attachmentUrl,
            attachmentPath,
            attachmentName: fileName,
            attachmentType: mimeType,
            duration
          });
          clearWebVoiceDraft();
          state.newTicketAttachment = null;
          state.newTicketDescription = '';
          state.mobileSupportCreatingNew = false;
          state.activeSupportConvId = convId;
          ensureSupportMessagesSubscribed(convId, false);
          renderMobileSupport();
        } catch (err) {
          showToast(err?.message || 'Unable to start support chat');
        }
      } else {
        const convId = newSupportConversationId('preview');
        const msgId = newSupportMessageId();
        const previewConv = {
          conversationId: convId,
          userId: 'preview',
          userName: 'Saad Mahmood',
          accountType: 'Customer',
          issueCategory: state.newTicketCategory,
          subject,
          status: 'Open',
          lastMessage: desc || fileName || 'Voice message',
          unreadCountUser: 0,
          unreadCountAdmin: 1,
          updatedAt: Date.now()
        };
        if (!Array.isArray(state.data.supportConversations)) state.data.supportConversations = [];
        state.data.supportConversations.unshift(previewConv);
        state.supportMessagesByConv[convId] = [
          {
            messageId: msgId,
            conversationId: convId,
            senderRole: 'User',
            senderName: 'You',
            messageType: msgType,
            text: desc,
            attachmentUrl: blobOrFile ? URL.createObjectURL(blobOrFile) : '',
            attachmentName: fileName,
            duration,
            createdAtMillis: Date.now()
          }
        ];
        clearWebVoiceDraft();
        state.newTicketAttachment = null;
        state.newTicketDescription = '';
        state.mobileSupportCreatingNew = false;
        state.activeSupportConvId = convId;
        renderAll();
      }
    });
    return;
  }

  // Landing Page: Help & Support
  if (titleEl) titleEl.textContent = 'Help & Support';
  if (subEl) subEl.textContent = 'Have a problem? Send us a message. Our support team is here to help.';
  if (backBtn) {
    backBtn.onclick = () => navigateMobile('home');
  }

  body.innerHTML = `
    <div class="info-card">
      <div class="info-card-top">
        <div style="display:flex;align-items:center;gap:9px;">
          <div class="support-headset-badge">&#127911;</div>
          <div>
            <strong style="font-size:14px;display:block;">SkillConnect Support Team</strong>
            <span class="support-online-chip" style="margin-top:3px;">
              <span class="support-online-dot"></span> Online &bull; Direct In-App Support
            </span>
          </div>
        </div>
      </div>
      <p style="margin:4px 0 6px;font-size:12px;color:#475569;">
        Contact our support team directly through the application.
      </p>
      <button type="button" class="primary-full-btn" id="supportNewMessageBtn">+ New Message</button>
    </div>

    <div style="font-size:13px;font-weight:700;color:#0f172a;padding:2px 2px 0;">Previous Conversations</div>

    ${
      convs.length
        ? convs
            .map((c) => {
              const cid = c.conversationId || c.id;
              return `
                <button type="button" class="support-conv-row" data-open-support-conv="${esc(cid)}">
                  <div class="info-card-top">
                    <span class="badge badge-green">${esc(c.issueCategory)}</span>
                    <div style="display:flex;align-items:center;gap:6px;">
                      ${c.unreadCountUser > 0 ? `<span class="nav-badge">${c.unreadCountUser}</span>` : ''}
                      <span class="support-status-badge ${supportStatusClass(c.status)}">${esc(c.status)}</span>
                    </div>
                  </div>
                  <div style="font-size:12px;color:#334155;text-align:left;">${esc(c.lastMessage || c.subject)}</div>
                </button>`;
            })
            .join('')
        : '<div class="info-card" style="font-size:12px;color:#64748b;">No previous conversations yet. Tap New Message above to contact our support team.</div>'
    }
  `;

  document.getElementById('supportNewMessageBtn')?.addEventListener('click', () => {
    state.mobileSupportCreatingNew = true;
    renderMobileSupport();
  });

  body.querySelectorAll('[data-open-support-conv]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const cid = btn.dataset.openSupportConv;
      state.activeSupportConvId = cid;
      ensureSupportMessagesSubscribed(cid, false);
      renderMobileSupport();
    })
  );
}

function renderMobileActiveView() {
  if (state.mobileView === 'home') return renderMobileHome();
  if (state.mobileView === 'categories') return renderMobileCategoryPage();
  if (state.mobileView === 'map') return renderMobileMap();
  if (state.mobileView === 'bookings') return renderMobileBookings();
  if (state.mobileView === 'support') return renderMobileSupport();
  if (state.mobileView === 'profile') return renderMobileProfile();
  if (state.mobileView === 'subscription') return renderMobileSubscription();
  if (state.mobileView === 'prohub') return renderMobileProHub();
  return renderMobileNotifications();
}

/* ==================== MOBILE IN-FRAME SHEETS ==================== */
function openMobileSheet(html) {
  const backdrop = document.getElementById('modalBackdrop');
  const content = document.getElementById('modalContent');
  content.innerHTML = html;
  backdrop.classList.remove('hidden');
}

function closeMobileSheet() {
  document.getElementById('modalBackdrop').classList.add('hidden');
}

const SKILLCONNECT_LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective Date: 29 November 2026',
    hostedUrl: '../privacy-policy.html',
    hostedLabel: 'Open Hosted Privacy Policy',
    banner:
      'SkillConnect is developed and operated by Orion Fx / Orion Fx Services. By using SkillConnect, you acknowledge that you have read this Privacy Policy.',
    sections: [
      {
        heading: '1. Introduction',
        paragraphs: [
          'SkillConnect is a service-discovery and booking platform that connects customers with independent service providers and professionals, including technicians, skilled workers, and Advocates.'
        ],
        bullets: [
          'Customers using the SkillConnect mobile application.',
          'Technicians and service providers registering on SkillConnect.',
          'Advocates and legal professionals using the platform.',
          'Authorized administrators accessing the SkillConnect Admin Console.',
          'Visitors interacting with our website or support services, where applicable.'
        ]
      },
      {
        heading: '2. Information We Collect',
        paragraphs: [
          '2.1 Personal & Account Information: Full name, mobile phone number, email address, profile photo, Firebase UID, account role (Customer, Service Provider, or Advocate), creation date, and status.',
          '2.2 Service Provider Profiles: Professional name, categories, skills, experience, qualifications, descriptions, charges, working hours, service location/area, contact details, and photos (approved details may appear publicly).',
          '2.3 Advocate & Legal Professionals: Bar Council enrolment number, Province and Bar Association, practice areas, experience, office address, consultation availability/charges, and certificates for admin verification.',
          '2.4 Identity & Verification Documents: CNIC number, CNIC front/back photos, certificates, licences, and admin verification remarks (restricted to authorized personnel, not public).',
          '2.5 Location Information: Approximate location, precise GPS coordinates, provider service location, enabled location sharing updates, and booking location. Your exact private residential location is not intended to be publicly displayed.',
          '2.6 Bookings & Service Info: Participant UIDs, booking details, category, instructions, date/time, service area, status, chat, completion/cancellation info, and customer reviews.',
          '2.7 Payments & Subscriptions: Payment amount, transaction reference, date, status, subscription plan, and billing history where applicable.',
          '2.8 Messages, Support Requests & Attachments: Text messages, voice notes, images/screenshots, PDFs, support history, booking chat, complaints, and timestamps.',
          '2.9 Device & Technical Info: Device/OS, app version, Firebase Cloud Messaging token, basic diagnostics, security/auth info, and troubleshooting logs.'
        ]
      },
      {
        heading: '3. How We Use Your Information',
        bullets: [
          'Creating, authenticating, and securing user accounts.',
          'Connecting customers with relevant providers and supporting location-based discovery.',
          'Managing bookings, communication, reviews, complaints, and customer support.',
          'Verifying technician, provider, and Advocate credentials.',
          'Processing subscriptions/payments where applicable and sending service notifications.',
          'Detecting fraud/misuse, maintaining platform security, meeting legal obligations, and keeping administrative/financial records.'
        ]
      },
      {
        heading: '4. How Information Is Shared',
        paragraphs: [
          'SkillConnect does not intend to sell users’ personal information to third parties. Information may be shared in these limited cases:'
        ],
        bullets: [
          '4.1 With Customers & Service Providers: Approved public profiles and necessary booking details shared between booking participants.',
          '4.2 With Authorized Administrators: Role-restricted access to manage accounts, verifications, bookings, complaints, support, and payments.',
          '4.3 With Technology Providers: Google Firebase services (Authentication, Cloud Firestore, Storage, Cloud Messaging, Cloud Functions).',
          '4.4 Legal & Security Reasons: Compliance with law, user protection, fraud investigation, and enforcing platform policies.',
          '4.5 Data Processing & International Transfers: Third-party technology infrastructure may process or store data on servers inside or outside Pakistan under applicable contractual terms, privacy policies, and security safeguards.'
        ]
      },
      {
        heading: '5. Public Profiles vs. Private Information',
        bullets: [
          'Publicly visible: Professional name, photo, approved categories, skills, experience, public description, ratings/reviews, approximate area, and availability.',
          'Private: CNIC number & photos, verification documents, auth credentials, confidential support chats, admin remarks, and payment records.'
        ]
      },
      {
        heading: '6. Location Permissions & User Control',
        paragraphs: [
          'SkillConnect requests location access only when a feature requires location information, limited to explained purposes and granted permissions. You can allow, deny, or change permissions anytime in Android settings.',
          'Additional Location Privacy Notice: A provider’s approximate service area may be displayed publicly, while precise GPS coordinates and private residential addresses are not intended for unrestricted public display. Booking-related location sharing is limited to what is reasonably necessary, and any future background location feature will require appropriate Android permissions, clear in-app disclosures, and consent.'
        ]
      },
      {
        heading: '7. Data Security',
        paragraphs: [
          'We apply Firebase Authentication, Firestore and Storage security rules, role-based admin controls, restricted verification access, server-side validation, and HTTPS encryption. No online system guarantees absolute security.'
        ]
      },
      {
        heading: '8. Data Retention',
        paragraphs: [
          'We retain personal information only as long as reasonably necessary to operate accounts, bookings, disputes, verification, security, and legal or financial obligations.'
        ]
      },
      {
        heading: '9. Account Deletion and Data Removal',
        paragraphs: [
          'Users may request deletion through the in-app option or our external Account Deletion page. After verification, SkillConnect deletes or de-identifies active account data subject to limited, access-restricted retention for pending bookings/disputes, financial/accounting records, fraud prevention, legal claims, or legal obligations (backups clear per retention cycle). Uninstalling the app does not delete your account.'
        ]
      },
      {
        heading: '10. User Rights & Choices',
        paragraphs: [
          'Subject to applicable laws, you may request access, correction, profile updates, permission changes, or account deletion using the contact details below.'
        ]
      },
      {
        heading: '11. Children’s Privacy and Minimum Age',
        paragraphs: [
          'SkillConnect is intended for individuals aged 18 years or older. Under-18 individuals should not create accounts or register independently; accounts created below the minimum age may be restricted upon discovery.'
        ]
      },
      {
        heading: '12. Third-Party Websites & Services',
        paragraphs: [
          'We are not responsible for external third-party websites or payment services not operated by SkillConnect.'
        ]
      },
      {
        heading: '13. Independent Service Providers & Advocates',
        paragraphs: [
          'Technicians, service providers, and Advocates operate independently. SkillConnect does not provide legal advice or act as a law firm.'
        ]
      },
      {
        heading: '14. Changes to This Privacy Policy',
        paragraphs: [
          'Updates will be published with a revised effective date and notified where required.'
        ]
      },
      {
        heading: '15. Contact & Privacy Requests',
        bullets: [
          'Platform: SkillConnect',
          'Developer / Operator: Orion Fx / Orion Fx Services',
          'Email: support@skillconnect.orionfx.net',
          'Website: https://www.skillconnect.orionfx.net/',
          'Support: SkillConnect Help & Support section'
        ]
      },
      {
        heading: '16. Cookies, Analytics and Website Technologies',
        paragraphs: [
          'The SkillConnect website may use cookies, browser storage, analytics tools, or similar technologies to operate the site, understand performance, improve user experience, and maintain security. Users may manage cookies in browser settings.'
        ]
      }
    ],
    footer: 'End of Privacy Policy • © 2026 SkillConnect – Orion Fx. All rights reserved.'
  },
  terms_conditions: {
    title: 'Terms & Conditions',
    updated: 'Effective Date: 7 December 2026 • Version: 1.1',
    hostedUrl: '../terms-and-conditions.html',
    hostedLabel: 'Open Hosted Terms & Conditions',
    banner:
      'These Terms & Conditions (Version 1.1) govern access to and use of SkillConnect, operated by Orion Fx / Orion Fx Services.',
    sections: [
      {
        heading: '1. Introduction and Acceptance',
        paragraphs: [
          'SkillConnect connects customers with independent technicians, skilled workers, professional service providers, and legal professionals, including Advocates. By creating an account, selecting acceptance, or using features where separate acceptance is not required, you agree to comply with these Terms and applicable platform policies.'
        ]
      },
      {
        heading: '2. Definitions',
        bullets: [
          'SkillConnect / Platform: The SkillConnect mobile app, website features, and associated digital services.',
          'Operator / We / Us: Orion Fx / Orion Fx Services.',
          'User, Customer, Service Provider, Advocate, Administrator, Booking, Platform Fee, Service Charges, Policies: Key platform roles, charges, and policy documents.'
        ]
      },
      {
        heading: '3. Eligibility and Account Registration',
        bullets: [
          'Must be at least 18 years old, provide accurate/updated information, keep credentials secure, use only your own account unless authorised, provide verification documents when required, and comply with applicable laws.',
          'Do not impersonate others, create multiple accounts to misuse limits, use false information, engage in unlawful activity, or sell/transfer/share your account without permission.'
        ]
      },
      {
        heading: '4. User Account Types (4.1 Customers, 4.2 Providers, 4.3 Advocates)',
        bullets: [
          '4.1 Customers: Browse categories, search nearby providers, submit genuine bookings, review, and contact Support respectfully.',
          '4.2 Service Providers: Provide genuine qualifications, accurate charges/availability, professional work, and comply with the Service Provider Agreement & Provider Code of Conduct; registration does not guarantee work or income.',
          '4.3 Advocates: Provide accurate Bar Council enrolment details, practise within lawful authority, maintain confidentiality, and avoid misleading claims about legal outcomes.'
        ]
      },
      {
        heading: '5. Provider Verification and Approval',
        bullets: [
          'Verification may review identity/CNIC, certificates, Bar Council enrolment, licences, and supporting documents (statuses: Pending, Under Review, Approved, Rejected).',
          'Submission does not guarantee approval; only authorised administrators or designated verification personnel approve/reject; verified badges reflect completed checks and do not guarantee future performance or absence of undiscovered issues.'
        ]
      },
      {
        heading: '6. Service Categories and Provider Profiles',
        paragraphs: [
          'Covers Electricians, Mechanics, Plumbers, Carpenters, Painters, CCTV, Solar, AC, IT, Mobile Repair, Generator, Lift, Civil Engineers, Architects, Network Technicians, Construction Workers, General Labour, Doctors and healthcare professionals, Teachers and tutors, Printing and advertising services, Gardeners and outdoor service providers, Advocates and legal professionals, and other categories. SkillConnect may hide or remove misleading or unlawful profiles.'
        ]
      },
      {
        heading: '7. Booking Rules and Service Arrangements',
        paragraphs: [
          'Bookings flow from category/provider selection and request submission through provider confirmation, completion, rescheduling, or cancellation. Parties should agree on scope, charges, materials, transport, timing, payment, and cancellation before work starts; SkillConnect is not automatically a party to the direct service agreement.'
        ]
      },
      {
        heading: '8. Cancellation, Complaints and Disputes',
        bullets: [
          'Communicate promptly when cancelling or rescheduling; never submit false complaints, fake bookings, misleading evidence, or harassing/coercive complaints.',
          'SkillConnect may review records and request evidence, without guaranteeing every dispute outcome; statutory rights remain unaffected.'
        ]
      },
      {
        heading: '9. Service Charges, Platform Fees and Payments',
        bullets: [
          'Confirm final prices, scope, materials, transport, and consultation fees with your provider before work starts.',
          'Platform plans/fees must be paid through supported methods; direct service charges agreed with independent providers are separate from SkillConnect platform fees.'
        ]
      },
      {
        heading: '10. Free and Paid Account Plans',
        bullets: [
          'New provider accounts may receive Free plan limits; paid or upgraded plans activate after verified payment.',
          'SkillConnect may revise plan prices, features, and limits with notice; no guaranteed minimum bookings, calls, or income; users must not bypass plan restrictions.'
        ]
      },
      {
        heading: '11. Location and GPS Sharing',
        paragraphs: [
          'Location permissions support nearby discovery, distance calculation, availability, and bookings. Approximate service areas do not necessarily reveal precise residential locations; never use location info to stalk, harass, threaten, or monitor anyone.'
        ]
      },
      {
        heading: '12. Reviews and Ratings',
        paragraphs: [
          'Reviews must be honest, lawful, free of spam, threats, or private data disclosure, and never purchased, fabricated, or manipulated.'
        ]
      },
      {
        heading: '13. User Conduct and Prohibited Activities',
        paragraphs: [
          'Prohibits fraud, forged documents, harassment, illegal content, unauthorised access, security interference, spam, review/payment manipulation, misrepresentation, malicious software, facilitating illegal transactions, and unauthorised data collection.'
        ]
      },
      {
        heading: '14. Independent Service Providers and Professional Responsibility',
        paragraphs: [
          'Technicians, providers, and Advocates are independent professionals (not Orion Fx employees, agents, partners, or representatives) responsible for work quality, safety, licences, pricing, taxes, and legal compliance.'
        ]
      },
      {
        heading: '15. Legal Services and Advocate Disclaimer',
        paragraphs: [
          'SkillConnect is not a law firm, provides no legal advice, does not represent users in court, does not interfere with an Advocate’s independent judgement, and creates no Advocate-client relationship by registration alone. Verify Bar Council status independently.'
        ]
      },
      {
        heading: '16. Privacy and Personal Information',
        paragraphs: [
          'Personal data is governed by the SkillConnect Privacy Policy. Users must not misuse, copy, publish, or disclose another user’s personal data without authorisation or a lawful basis.'
        ]
      },
      {
        heading: '17. Account Suspension, Restrictions and Termination',
        paragraphs: [
          'SkillConnect may warn, restrict, suspend, or terminate accounts for Terms violations, false credentials, fraud, abuse, or security/legal/operational risks, with immediate temporary protective action where needed and appeal/account deletion channels available.'
        ]
      },
      {
        heading: '18. Platform Availability and Changes',
        paragraphs: [
          'Uninterrupted operation is not guaranteed due to maintenance, outages, updates, or events outside reasonable control; material changes affecting existing users will receive reasonable notice.'
        ]
      },
      {
        heading: '19. Intellectual Property and User-Submitted Content',
        paragraphs: [
          'SkillConnect name, logo, UI, software, and branding belong to their rights holders; users retain ownership of their lawful content while granting SkillConnect a limited, non-exclusive, royalty-free permission to host, display, and process it to operate and improve the platform.'
        ]
      },
      {
        heading: '20. Limitation of Platform Responsibility',
        paragraphs: [
          'SkillConnect provides a discovery/connection technology platform and does not guarantee third-party service outcomes, subject to express obligations and non-excludable consumer rights under applicable law.'
        ]
      },
      {
        heading: '21. User Responsibility and Indemnity',
        paragraphs: [
          'To the extent permitted by law, users may be responsible for direct losses arising from unlawful conduct, fraud, IP infringement, deliberate misuse of personal data, or material breaches; users are not required to indemnify SkillConnect for its own unlawful conduct or non-transferable obligations.'
        ]
      },
      {
        heading: '22. Changes to These Terms',
        paragraphs: [
          'SkillConnect may update these Terms with a revised version number and effective date, reasonable notice for material changes, affirmative re-acceptance where required, and audit retention of prior acceptance records.'
        ]
      },
      {
        heading: '23. Governing Law and Dispute Resolution',
        paragraphs: [
          'Operates under the applicable laws of Pakistan; raise complaints first via SkillConnect Help & Support before pursuing statutory/court remedies.'
        ]
      },
      {
        heading: '24. Contact Information',
        bullets: [
          'Platform: SkillConnect',
          'Developer / Operator: Orion Fx / Orion Fx Services',
          'Email: support@skillconnect.orionfx.net',
          'Website: https://www.skillconnect.orionfx.net/',
          'In-App Support: SkillConnect → Help & Support'
        ]
      }
    ],
    footer: 'End of Terms & Conditions • © 2026 SkillConnect – Orion Fx. All rights reserved.'
  },
  terms_service: {
    title: 'Terms of Service',
    updated: 'Last updated: 29 November 2026',
    hostedUrl: '../terms-of-service.html',
    hostedLabel: 'Open Hosted Terms of Service',
    banner:
      'Bookings, cancellations, service providers, Advocates, payments, and service responsibilities.',
    sections: [
      {
        heading: '1. Bookings & Cancellations',
        bullets: [
          'Booking requests are confirmed once accepted by the selected provider or Advocate.',
          'Keep booking statuses updated and notify the other party promptly when rescheduling or cancelling.'
        ]
      },
      {
        heading: '2. Service Providers & Advocates',
        bullets: [
          'Technicians and service providers are independent professionals responsible for their on-site work, safety, and pricing.',
          'Advocates provide independent legal consultations and remain responsible for Bar Council compliance; SkillConnect is not a law firm.'
        ]
      },
      {
        heading: '3. Payments & Service Responsibilities',
        bullets: [
          'Displayed visit or consultation charges are estimates unless agreed otherwise prior to work.',
          'Provider subscription or renewal payments are verified by authorized administrators.',
          'Disputes and booking issues can be reported via Help & Support for admin review.'
        ]
      }
    ],
    footer: '© 2026 SkillConnect – Orion Fx. All rights reserved.'
  },
  delete_account: {
    title: 'Delete Account',
    updated: 'Account Controls',
    danger: true,
    banner:
      'Deleting your SkillConnect account is permanent. Uninstalling the app or signing out does not delete your account.',
    sections: [
      {
        heading: 'What Gets Deleted',
        bullets: [
          'Your SkillConnect user profile, notification tokens, and saved technician preferences.',
          'Your service provider or Advocate public listing and verification record (if enrolled).',
          'Your Google Sign-In session link to SkillConnect.'
        ]
      },
      {
        heading: 'What May Be Retained Briefly',
        paragraphs: [
          'Pending bookings, dispute records, safety complaints, or financial records may be retained briefly only as required for dispute resolution or legal compliance.'
        ]
      }
    ]
  },
  about: {
    title: 'About Us – SkillConnect',
    updated: 'SkillConnect v1.0',
    hostedUrl: 'https://www.skillconnect.orionfx.net/#about',
    hostedLabel: 'Open About Us on Website',
    banner:
      'SkillConnect is a digital service-discovery and connection platform developed to help individuals, households, and businesses discover and connect with independent skilled professionals, technicians, and local service providers.',
    sections: [
      {
        heading: 'Our Platform',
        paragraphs: [
          'SkillConnect is a technology platform that facilitates connections between customers and independent service providers. Service providers, businesses, healthcare professionals, teachers, and Advocates operate independently and are responsible for their own services, professional conduct, qualifications, pricing, and service arrangements. SkillConnect does not act as their employer or guarantee any particular service outcome.'
        ]
      },
      {
        heading: 'Platform Information',
        bullets: [
          'Platform Name: SkillConnect',
          'Application Version: SkillConnect v1.0',
          'Developer / Operator: Orion Fx',
          'Initial Service Market: Karachi, Sindh, Pakistan',
          'Support Email: support@skillconnect.orionfx.net',
          'Official Website: https://www.skillconnect.orionfx.net/'
        ]
      }
    ],
    footer: 'SkillConnect – Find • Hire • Get It Done • Developed and operated by Orion Fx.'
  }
};

function openMobileLegalDocSheet(docKey) {
  const doc = SKILLCONNECT_LEGAL_DOCS[docKey];
  if (!doc) return;
  const sectionsHtml = doc.sections
    .map((sec) => {
      const paras = (sec.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join('');
      const bullets = (sec.bullets || []).length
        ? `<ul>${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`
        : '';
      return `<div class="legal-doc-section"><h4>${esc(sec.heading)}</h4>${paras}${bullets}</div>`;
    })
    .join('');

  const hostedLinkHtml = doc.hostedUrl
    ? `<a href="${esc(doc.hostedUrl)}" target="_blank" rel="noopener" class="outline-full-btn" style="display:flex;align-items:center;justify-content:center;text-decoration:none;margin-bottom:10px;">${esc(doc.hostedLabel || 'Open Hosted Version')}</a>`
    : '';

  const crossLinkHtml =
    docKey === 'privacy'
      ? `<button type="button" class="outline-full-btn" id="legalDocOpenTermsBtn" style="margin-bottom:10px;">Read Terms &amp; Conditions</button>`
      : '';

  const deleteActionHtml =
    docKey === 'delete_account'
      ? `<button type="button" class="primary-full-btn" id="legalDocOpenSupportBtn" style="margin-top:8px;">Request Deletion via Support</button>`
      : '';

  const footerHtml = doc.footer
    ? `<p style="font-size:11px;color:#64748b;text-align:center;margin:10px 0 2px;">${esc(doc.footer)}</p>`
    : '';

  openMobileSheet(`
    <div class="modal-header">
      <div>
        <h3 style="margin:0;">${esc(doc.title)}</h3>
        <span style="font-size:11px;color:#64748b;">${esc(doc.updated)}</span>
      </div>
      <button type="button" class="modal-close-btn" id="closeMobileSheetBtn">&times;</button>
    </div>
    <div style="max-height:380px;overflow-y:auto;padding-right:2px;">
      <div class="legal-doc-banner ${doc.danger ? 'danger' : ''}">${esc(doc.banner)}</div>
      ${hostedLinkHtml}
      ${crossLinkHtml}
      ${sectionsHtml}
      ${deleteActionHtml}
      ${footerHtml}
    </div>
  `);
  document.getElementById('closeMobileSheetBtn')?.addEventListener('click', closeMobileSheet);
  document.getElementById('legalDocOpenTermsBtn')?.addEventListener('click', () => {
    openMobileLegalDocSheet('terms_conditions');
  });
  document.getElementById('legalDocOpenSupportBtn')?.addEventListener('click', () => {
    closeMobileSheet();
    navigateMobile('support');
  });
}

function openMobileTechDetailSheet(techId) {
  const t = getTechnicians().find((x) => (x.userId || x.id) === techId);
  if (!t) return;
  const cat = categoryMeta(t.categoryId);
  openMobileSheet(`
    <div class="modal-header">
      <h3>${esc(t.fullName)}</h3>
      <button type="button" class="modal-close-btn" id="closeMobileSheetBtn">&times;</button>
    </div>
    <p style="margin:0 0 6px;font-size:12px;color:#027245;font-weight:700;">${esc(cat.name)} &bull; ${esc(t.workingArea)}</p>
    <p style="margin:0 0 8px;font-size:12.5px;color:#334155;">${esc(t.expertise)}. ${esc(t.bio || '')}</p>
    <div style="display:flex;justify-content:space-between;font-size:12px;padding:8px 0;border-top:1px solid #f1f5f9;border-bottom:1px solid #f1f5f9;">
      <span>Visit Charge: <strong>${esc(t.visitCharge)}</strong></span>
      <span>Hours: <strong>${esc(t.availabilityHours)}</strong></span>
    </div>
    <div style="display:flex;gap:8px;margin-top:12px;">
      <a href="tel:${esc(String(t.contactPhone || '').replace(/\s+/g, ''))}" class="outline-full-btn" style="display:flex;align-items:center;justify-content:center;text-decoration:none;">Call</a>
      <button type="button" class="primary-full-btn" id="sheetBookNowBtn">Book Now</button>
    </div>
  `);
  document.getElementById('closeMobileSheetBtn')?.addEventListener('click', closeMobileSheet);
  document.getElementById('sheetBookNowBtn')?.addEventListener('click', () => openMobileBookingSheet(techId));
}

function openMobileBookingSheet(techId) {
  const t = getTechnicians().find((x) => (x.userId || x.id) === techId);
  if (!t) return;
  openMobileSheet(`
    <div class="modal-header">
      <h3>Book ${esc(t.fullName)}</h3>
      <button type="button" class="modal-close-btn" id="closeMobileSheetBtn">&times;</button>
    </div>
    <form id="mobileBookForm" style="display:flex;flex-direction:column;gap:8px;">
      <input type="text" id="mbTitle" class="field-input" placeholder="Service needed (e.g., Inverter setup)" required />
      <input type="text" id="mbArea" class="field-input" value="${esc(state.mobileLocation.name)}" required />
      <input type="text" id="mbTime" class="field-input" value="Today 5:00 PM" required />
      <button type="submit" class="primary-full-btn">Confirm Booking Request</button>
    </form>
  `);
  document.getElementById('closeMobileSheetBtn')?.addEventListener('click', closeMobileSheet);
  document.getElementById('mobileBookForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.data.bookings.unshift({
      id: `bk_${Date.now()}`,
      clientName: 'Saad Mahmood',
      clientPhone: '+92 301 5550112',
      technicianId: t.userId || t.id,
      technicianName: t.fullName,
      categoryId: t.categoryId,
      serviceTitle: document.getElementById('mbTitle').value.trim(),
      serviceArea: document.getElementById('mbArea').value.trim(),
      preferredTime: document.getElementById('mbTime').value.trim(),
      status: 'REQUESTED'
    });
    state.mobileMonthlyBookingsUsed = PRO_PLAN_ENABLED
      ? Math.min(5, state.mobileMonthlyBookingsUsed + 1)
      : state.mobileMonthlyBookingsUsed + 1;
    persistLocal();
    closeMobileSheet();
    showToast(`Booking sent to ${t.fullName}`);
    renderAll();
  });
}

function openMobileLocationSheet() {
  openMobileSheet(`
    <div class="modal-header">
      <h3>Select City / Area</h3>
      <button type="button" class="modal-close-btn" id="closeMobileSheetBtn">&times;</button>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;">
      ${CITIES.map(
        (c, i) => `<button type="button" class="outline-full-btn" data-pick-city="${i}">${esc(c.name)}</button>`
      ).join('')}
    </div>
  `);
  document.getElementById('closeMobileSheetBtn')?.addEventListener('click', closeMobileSheet);
  document.querySelectorAll('[data-pick-city]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.mobileLocation = CITIES[Number(btn.dataset.pickCity)] || CITIES[0];
      closeMobileSheet();
      renderMobileActiveView();
    })
  );
}

/* ==================== GLOBAL RENDER & BOOTSTRAP ==================== */
function renderAll() {
  renderAdminPane();
  renderMobileBottomNav();
  renderMobileActiveView();
}

function bindStaticListeners() {
  /* Auth Gate & Topbar */
  document.getElementById('authGateEmailForm')?.addEventListener('submit', handleGateEmailLoginSubmit);
  document.getElementById('gateGoogleSignInBtn')?.addEventListener('click', handleGoogleSignIn);
  document.getElementById('gateSignOutSwitchBtn')?.addEventListener('click', () => signOutAdmin());
  document.getElementById('adminSignOutBtn')?.addEventListener('click', () => signOutAdmin());
  document.getElementById('toggleMobileShowcaseBtn')?.addEventListener('click', () => {
    const pane = document.getElementById('mobileShowcasePane');
    const hidden = pane.classList.toggle('hidden');
    document.getElementById('toggleMobileShowcaseBtn').textContent = hidden ? 'Show Mobile App' : 'Hide Mobile App';
  });

  /* Viewport Switcher for narrow screens */
  document.querySelectorAll('.mode-switch-btn[data-portal-mode]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const mode = btn.dataset.portalMode;
      document.getElementById('portalWorkspace').dataset.activePane = mode;
      document.querySelectorAll('.mode-switch-btn').forEach((x) => x.classList.toggle('active', x === btn));
    })
  );

  /* Admin Sidebar Navigation */
  document.querySelectorAll('.admin-nav-btn[data-admin-section]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.adminSection = btn.dataset.adminSection;
      renderAdminPane();
    })
  );

  document.getElementById('resetPreviewDataBtn')?.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    state.data = makeInitialSeedData();
    persistLocal();
    showToast('Reset local demo cache');
    renderAll();
  });

  /* Modals Backdrop Close */
  document.getElementById('adminModalBackdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'adminModalBackdrop') closeAdminModal();
  });
  document.getElementById('modalBackdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'modalBackdrop') closeMobileSheet();
  });

  /* Mobile Preview Controls */
  document.getElementById('brandLogoTrigger')?.addEventListener('click', (e) => {
    e.preventDefault();
    navigateMobile('home');
  });
  document.getElementById('notificationBtn')?.addEventListener('click', () => navigateMobile('notifications'));
  document.getElementById('locationBtn')?.addEventListener('click', openMobileLocationSheet);
  document.getElementById('gpsBtn')?.addEventListener('click', () => {
    showToast(`GPS locked: ${state.mobileLocation.name}`);
  });
  document.getElementById('searchForm')?.addEventListener('submit', (e) => e.preventDefault());
  document.getElementById('searchInput')?.addEventListener('input', (e) => {
    state.mobileSearch = e.target.value;
    renderMobileHome();
  });
  document.getElementById('clearSearchBtn')?.addEventListener('click', () => {
    state.mobileSearch = '';
    document.getElementById('searchInput').value = '';
    renderMobileHome();
  });
  document.getElementById('resetSearchInlineBtn')?.addEventListener('click', () => {
    state.mobileSearch = '';
    document.getElementById('searchInput').value = '';
    renderMobileHome();
  });

  document.getElementById('categoryBackBtn')?.addEventListener('click', () => navigateMobile('home'));
  document.getElementById('categoryGpsTopBtn')?.addEventListener('click', () => {
    showToast(`Sorted Near to Far (${state.mobileLocation.name})`);
  });
  document.getElementById('categorySearchInput')?.addEventListener('input', (e) => {
    state.categorySearch = e.target.value;
    renderMobileCategoryPage();
  });
  document.querySelectorAll('[data-mobile-nav]').forEach((btn) =>
    btn.addEventListener('click', () => navigateMobile(btn.dataset.mobileNav))
  );
  document.getElementById('mapGpsSyncBtn')?.addEventListener('click', () => {
    showToast('GPS pins refreshed');
    renderMobileMap();
  });

  /* Auto-slide Home & Category banners every 4 seconds (pauses on interaction) */
  setInterval(() => {
    if (Date.now() < state.bannerAutoPausedUntil) return;
    if (state.mobileView === 'home') {
      const slides = getActiveBannersForHome();
      if (slides.length > 1) {
        state.homeBannerIndex = (state.homeBannerIndex + 1) % slides.length;
        renderBannerCarousel(
          document.getElementById('homeBannerCard'),
          document.getElementById('homeBannerDots'),
          slides,
          'homeBannerIndex'
        );
      }
    } else if (state.mobileView === 'categories') {
      const slides = getActiveBannersForCategory(state.selectedCategoryId);
      if (slides.length > 1) {
        state.categoryBannerIndex = (state.categoryBannerIndex + 1) % slides.length;
        renderBannerCarousel(
          document.getElementById('categoryBannerCard'),
          document.getElementById('categoryBannerDots'),
          slides,
          'categoryBannerIndex'
        );
      }
    }
  }, 4000);
}

/* Boot */
bindStaticListeners();
updateAuthUi();
initFirebaseAuth();
(async () => {
  try {
    const res = await fetch(LOCAL_FOLDER_APK_URL, { method: 'HEAD', cache: 'no-store' });
    const ct = String(res.headers.get('content-type') || '').toLowerCase();
    if (res.ok && !ct.includes('text/html')) {
      APK_RELEASE_URL = LOCAL_FOLDER_APK_URL;
      const hdrBtn = document.getElementById('adminHeaderApkBtn');
      if (hdrBtn) hdrBtn.setAttribute('href', LOCAL_FOLDER_APK_URL);
      return;
    }
  } catch (_) {}

  try {
    const apiRes = await fetch(
      'https://api.github.com/repos/orionfxservis/SkillConnect/releases?per_page=8',
      { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' }
    );
    if (apiRes.ok) {
      const releases = await apiRes.json();
      const published = Array.isArray(releases) ? releases.filter((r) => r && !r.draft) : [];
      for (const rel of published) {
        const apks = (rel.assets || []).filter((a) =>
          String(a?.name || '')
            .toLowerCase()
            .endsWith('.apk')
        );
        if (apks.length) {
          const best = apks.find((a) => a.name.toLowerCase() === 'skillconnect.apk') || apks[0];
          if (best?.browser_download_url) {
            APK_RELEASE_URL = best.browser_download_url;
            const hdrBtn = document.getElementById('adminHeaderApkBtn');
            if (hdrBtn) hdrBtn.setAttribute('href', best.browser_download_url);
            break;
          }
        }
      }
    }
  } catch (_) {}
})();
