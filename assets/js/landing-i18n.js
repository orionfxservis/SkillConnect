/* ============================================================================
   SkillConnect Landing Page — Dual Language Dictionary & Helpers (English / Urdu)
   ============================================================================ */

export const STORAGE_LANG_KEY = 'skillconnect_landing_lang';

export const TRANSLATIONS = {
  en: {
    'meta.title': 'SkillConnect – Find • Hire • Get It Done | Orion Fx',
    'brand.tag': 'Find • Hire • Get It Done',
    'nav.services': 'Services',
    'nav.professionals': 'For Professionals',
    'nav.howItWorks': 'How It Works',
    'nav.advertise': 'Advertise',
    'nav.download': 'Download',
    'nav.blog': 'Blog',
    'nav.about': 'About',
    'nav.faqs': 'FAQs',
    'nav.contact': 'Contact',
    'nav.downloadApp': 'Download App',
    'nav.drawerServices': 'Explore 10 Service Groups',
    'nav.drawerPros': 'For Skilled Professionals',
    'nav.drawerHow': 'How SkillConnect Works',
    'nav.drawerAd': 'Business Advertising',
    'nav.drawerDownload': 'Download the App',
    'nav.drawerBlog': 'Blog & Guides',
    'nav.drawerAbout': 'About Us',
    'nav.drawerFaqs': 'FAQs',
    'nav.drawerContact': 'Contact & Legal',

    'hero.chip': 'SkillConnect Android & Cloud Platform • By Orion Fx',
    'hero.tagline': 'Find • Hire • Get It Done',
    'hero.titleHtml': 'Trusted Local Pros &amp; <span class="accent">Verified Experts</span> Near You.',
    'hero.lead':
      'Discover nearby electricians, plumbers, solar installers, IT & CCTV technicians, mechanics, printing presses, tutors, and independent Advocates—all organized by city, live GPS distance, and transparent visit rates.',
    'hero.ctaDownload': 'Download the App',
    'hero.ctaStart': 'Get Started',
    'hero.ctaJoinPro': 'Join as a Skilled Pro',
    'hero.statGroups': 'Main Service Groups',
    'hero.statProsDefault': 'Verified',
    'hero.statProsLabel': 'Listed Skill Persons',
    'hero.statGpsValue': 'Live GPS',
    'hero.statGpsLabel': 'Near-to-Far Radar',
    'hero.statVerifyValue': '4-Stage',
    'hero.statVerifyLabel': 'Admin Verification',

    'preview.tabHome': 'Home Screen',
    'preview.tabGroups': '10 Groups',
    'preview.tabMap': 'Radar Map',
    'preview.tabBookings': 'Bookings',
    'preview.searchMock': 'Search electricians, plumbers, area...',
    'preview.citySample': 'Karachi, Sindh',
    'preview.registeredPros': 'Registered Skill Persons',
    'preview.serviceCategories': 'Service Categories',
    'preview.allServiceCategories': 'All Service Categories',
    'preview.radarTitle': 'Live Radar Discovery',
    'preview.radarDesc': 'Scanning verified providers near your GPS location',
    'preview.radarSampleTitle': 'Ali Raza • Verified Electrician',
    'preview.radarSampleDesc': '1.4 km away • Available Now • Rs. 500 visit',
    'preview.bookingLifecycle': 'Booking Lifecycle',
    'preview.bookingLive': 'Live Status',
    'preview.bookingStep1Title': '1. Requested / Pending',
    'preview.bookingStep1Desc': 'Sent directly to your chosen provider',
    'preview.bookingStep2Title': '2. Accepted & On the Way',
    'preview.bookingStep2Desc': 'Real-time progress updates & booking chat',
    'preview.bookingStep3Title': '3. Completed & Reviewed',
    'preview.bookingStep3Desc': 'Rate quality honestly to guide other customers',
    'preview.navHome': 'Home',
    'preview.navMap': 'Map',
    'preview.navBookings': 'Bookings',
    'preview.navSupport': 'Support',
    'preview.navProfile': 'Profile',
    'preview.authRegister': 'Register Now',
    'preview.authLogin': 'Login',
    'preview.authConnected': 'Connected',

    'services.eyebrow': 'Explore Services',
    'services.heading': 'Explore Our Growing Service Categories',
    'services.lead':
      'From Home Repairs, Electrical & Solar Installations, IT Support & Automotive Services to Printing, Education, Legal Consultations & more — discover a growing range of services, with new Categories added as your needs evolve. Tap any Category to explore available specialties & professionals.',
    'services.searchPlaceholder': 'Filter services (e.g., Electrician, Solar, Panaflex, Advocate)...',
    'services.syncConnecting': 'Connecting to Shared Firebase...',
    'services.syncLive': 'Live Synced with SkillConnect Firebase',
    'services.syncReady': 'Standard Directory Ready',
    'services.specialtiesSingular': 'Specialty',
    'services.specialtiesPlural': 'Specialties',
    'services.moreSuffix': 'more',
    'services.viewAll': 'View all specialties →',
    'services.groupSingular': 'group',
    'services.groupPlural': 'groups',
    'services.groupsLabel': 'Groups',
    'services.modalGroupEyebrow': 'Service Group',
    'services.modalRegisterBtn': 'Register Under This Group',
    'services.modalFindBtn': 'Find Nearby Pros in App',
    'services.emptyTitle': 'No matching service group found for',
    'services.emptyHint': 'Try searching electrician, solar, printing, mechanic, or advocate.',

    'pros.eyebrow': 'For Technicians, Trades & Advocates',
    'pros.heading': 'Showcase Your Craft. Get Discovered Nearby.',
    'pros.lead':
      'Whether you are an independent technician, workshop owner, home tutor, printing designer, or Bar Council Advocate, SkillConnect gives you a verified public profile customers can trust.',
    'pros.feat1Html':
      '<strong>Verified Provider Badge:</strong> Stand out after Admin review of your CNIC, trade certificates, or Bar Council enrolment.',
    'pros.feat2Html':
      '<strong>You Control Availability &amp; Rates:</strong> Set visit, hourly, or consultation charges, working hours, and live Available / Busy status.',
    'pros.feat3Html':
      '<strong>Direct Booking Management:</strong> Accept or decline requests, update live job status, and build real customer reviews.',
    'pros.feat4Html':
      '<strong>Dedicated Advocate Profiles:</strong> Highlight practice areas, Bar Association credentials, chamber address, and consultation slots.',
    'pros.launchTitle': 'Launch Benefit for Providers',
    'pros.launchDesc':
      'New accounts start on the Free Plan automatically, with provider registration planned free during SkillConnect’s initial 6-month launch period.',
    'pros.step1Title': 'Register & Verify OTP',
    'pros.step1Desc':
      'Sign up with your email verification code, set a strong password, and verify your active mobile number with SMS OTP so customers can reach you reliably.',
    'pros.step2Title': 'Create Your Pro Profile',
    'pros.step2Desc':
      'Select your service group and specialties, list your years of experience, service area, working days, transparent visit charges, and profile photo.',
    'pros.step3Title': 'Private Verification',
    'pros.step3Desc':
      'Submit identity (CNIC) and trade certificates—or Bar Council documents for Advocates—confidentially for authorized Admin review. Sensitive IDs stay private.',
    'pros.step4Title': 'Receive & Complete Bookings',
    'pros.step4Desc':
      'Appear in near-to-far searches and the live Radar Map when Available. Accept bookings, track progress, and earn verified 5-star reviews.',

    'how.eyebrow': 'Simple 4-Step Flow',
    'how.heading': 'How SkillConnect Works',
    'how.lead':
      'Designed so customers find help in seconds and skilled professionals manage every request cleanly from one app.',
    'how.tabCustomer': 'For Customers',
    'how.tabProvider': 'For Service Providers',

    'ad.eyebrow': 'Business Advertising',
    'ad.heading': 'Promote Your Shop or Service Business Inside SkillConnect',
    'ad.lead':
      'Reach local homeowners, vehicle owners, builders, and businesses right when they are searching for trusted help. Feature your brand on SkillConnect’s auto-scrolling Home and Category promotional banners.',
    'ad.p1Title': 'Main Page & Category Banner Placements',
    'ad.p1Desc':
      'Run spotlight banners across the Home Screen or inside targeted service groups like Home & Technical, Solar, Automotive, or Printing.',
    'ad.p2Title': 'Direct One-Tap Action Buttons',
    'ad.p2Desc':
      'Every banner includes a clear call-to-action button that takes customers straight to your target category, service page, or listing.',
    'ad.p3Title': 'Synced Live via Firebase',
    'ad.p3Desc':
      'Approved campaigns appear automatically in the Android mobile app without waiting for an app update.',
    'ad.cta': 'Advertise Your Business →',
    'ad.note':
      'Live banner layout preview: dark teal-green copy panel on the left, clean business graphic on the right.',

    'download.eyebrow': 'Get SkillConnect for Android',
    'download.heading': 'Download the App & Preview Core Screens',
    'download.lead':
      'Install SkillConnect on your Android smartphone to discover nearby experts, compare ratings, or launch your own professional profile.',
    'download.versionPill': 'SkillConnect v1.0 • Android 7.0+',
    'download.boxTitle': 'Ready to Find, Hire & Get It Done?',
    'download.boxDesc':
      'Download the latest official release directly or scan the QR code with your Android camera. Powered by Google Firebase for fast real-time bookings, notifications, and verified profiles.',
    'download.playLabel': 'Google Play / Android Release',
    'download.getApp': 'Get SkillConnect App',
    'download.apkBtn': 'Download Android APK',
    'download.note':
      'Note: Installing or uninstalling the app does not automatically delete your SkillConnect account. Manage account deletion anytime under Settings or our web deletion guide.',
    'download.qrTitle': 'Scan QR Code',
    'download.qrSub': 'Download SkillConnect APK',

    'shot1.barLeft': 'Home Discovery',
    'shot1.barRight': '10 Groups',
    'shot1.m1Title': 'City & GPS Location',
    'shot1.m1Desc': 'Search professionals or open Introductory Guide (EN / اردو)',
    'shot1.tag1': '🛠️ Technical',
    'shot1.tag2': '☀️ Solar',
    'shot1.tag3': '🖨️ Printing',
    'shot1.tag4': '⚖️ Advocates',
    'shot1.slider': 'Promo Banner Slider • Auto-Scroll',
    'shot1.title': '1. Home & 10 Service Groups',
    'shot1.desc': 'Browse all 10 service categories, switch cities, check live registered pros, and view spotlight banners.',

    'shot2.barLeft': 'Nearby Radar Map',
    'shot2.barRight': 'Live GPS',
    'shot2.m1Title': 'Near-to-Far Sorting',
    'shot2.m1Desc': 'Distance in km • Live Available status',
    'shot2.m2Title': 'Verified Badge & Ratings',
    'shot2.m2Desc': 'Tap Call or Book Now directly from the map card',
    'shot2.title': '2. Live GPS Radar & Filtering',
    'shot2.desc': 'Spot nearby technicians and suppliers on the radar map sorted from closest to farthest.',

    'shot3.barLeft': 'Pro & Advocate Hub',
    'shot3.barRight': 'Verified',
    'shot3.m1Title': 'Professional Credentials',
    'shot3.m1Desc': 'Skills, visit fees, hours & Bar Council details',
    'shot3.m2': 'Status: Approved • Verified Badge Active',
    'shot3.m3Title': 'Availability Toggle',
    'shot3.m3Desc': 'Switch Available / Busy in one tap',
    'shot3.title': '3. Provider & Advocate Profiles',
    'shot3.desc': 'Dedicated verification workflows for skilled trades and legal Advocates with clear credentials.',

    'shot4.barLeft': 'Bookings & Support',
    'shot4.barRight': 'Real-Time',
    'shot4.m1Title': 'Live Job Timeline',
    'shot4.m1Desc': 'Pending → Accepted → On the Way → Completed',
    'shot4.m2Title': 'In-App Help & Support',
    'shot4.m2Desc': 'Send text, voice notes, screenshots & PDFs',
    'shot4.m3': 'Full Privacy, Terms & Delete Account Controls',
    'shot4.title': '4. Bookings, Support & Controls',
    'shot4.desc': 'Track bookings step-by-step, message Support with attachments, and manage account privacy.',

    'blogs.eyebrow': 'SkillConnect Blog & Guides',
    'blogs.heading': 'Tips, Checklists & Service Insights',
    'blogs.lead':
      'Explore practical guides on solar backup prep, hiring verified technicians safely, growing your trade profile, and choosing an independent Advocate.',
    'blogs.viewAll': 'View All Articles →',
    'blogs.readMore': 'Read Full Article →',

    'about.eyebrow': 'About Us',
    'about.heading': 'Built by Orion Fx for Everyday Trust',
    'about.p1Html':
      '<strong>SkillConnect</strong> is developed and operated by <strong>Orion Fx / Orion Fx Services</strong> to bridge the gap between households, local businesses, skilled professionals, and independent Advocates across Pakistan.',
    'about.p2':
      'SkillConnect acts purely as a discovery and booking technology platform. Technicians, service providers, printing specialists, and Advocates operate as independent professionals responsible for their own qualifications, pricing, and services. SkillConnect does not provide legal advice or act as a law firm.',
    'about.metaApp': 'Application',
    'about.metaDev': 'Developer / Operator',
    'about.metaContact': 'Support Contact',
    'about.metaRepo': 'GitHub Repository',

    'faqs.eyebrow': 'Frequently Asked Questions',
    'faqs.heading': 'Common Questions Answered',
    'faqs.lead': 'Quick answers for customers, skilled professionals, Advocates, and local advertisers.',
    'faqs.q1': 'How does SkillConnect verify technicians, service providers, and Advocates?',
    'faqs.a1':
      'Providers register with verified email and mobile OTP, then submit identity (CNIC) and trade certificates—or Provincial Bar Council enrolment details for Advocates—inside the private verification workflow. Only authorized administrators approve verification and grant the Verified Badge.',
    'faqs.q2': 'Are technicians and Advocates employees of SkillConnect or Orion Fx?',
    'faqs.a2':
      'No. Technicians, service providers, and Advocates listed on SkillConnect are independent professionals. SkillConnect provides the discovery and booking platform and does not itself provide legal advice or act as a law firm.',
    'faqs.q3': 'What does it cost for skilled professionals to join SkillConnect?',
    'faqs.a3':
      'New accounts receive the Free Account plan automatically. During SkillConnect’s initial 6-month launch period, registration for service providers is planned to remain free, with any future paid options announced clearly inside the app.',
    'faqs.q4': 'How can local businesses advertise on SkillConnect banners?',
    'faqs.a4':
      'Local shops, service centers, printing presses, and suppliers can request Home Screen or Category Page promotional banners by contacting Orion Fx Services at support@skillconnect.orionfx.net. Approved banners sync directly to the Android app.',
    'faqs.q5': 'Can I switch from a Customer account to a Service Provider profile?',
    'faqs.a5':
      'Yes. Inside the Android app, open Profile → Pro Hub (Register as Skilled Person), complete your category, experience, area, and verification details, and submit your profile for Admin review.',
    'faqs.q6': 'Does uninstalling the Android app delete my SkillConnect account?',
    'faqs.a6':
      'No. Uninstalling the app or signing out does not delete your stored account or profile. Use Settings → Delete Account inside the app or follow our web Account Deletion page for permanent removal.',

    'contact.eyebrow': 'Support, Policies & Account Controls',
    'contact.heading': 'Contact, Legal Policies & Delete Account',
    'contact.lead':
      'Transparent privacy standards, clear platform terms, direct support from Orion Fx, and full control over your account data.',
    'contact.cardTitle': 'Contact Orion Fx Support',
    'contact.cardDesc':
      'Questions about SkillConnect, provider verification, bookings, or business banner advertising? Reach our team anytime.',
    'contact.devHtml': '<strong>Developer:</strong> Orion Fx / Orion Fx Services',
    'contact.emailHtml': '<strong>Email:</strong> <a href="mailto:support@skillconnect.orionfx.net" dir="ltr">support@skillconnect.orionfx.net</a>',
    'contact.inAppHtml': '<strong>In-App:</strong> Support tab (Text, Voice, Image &amp; PDF)',
    'contact.namePh': 'Your Name',
    'contact.topic1': 'General Support',
    'contact.topic2': 'Business Banner Advertising',
    'contact.topic3': 'Provider / Advocate Verification',
    'contact.topic4': 'Account Deletion Request',
    'contact.msgPh': 'How can we help?',
    'contact.sendBtn': 'Send Email',
    'contact.copyBtn': 'Copy Email',

    'legal.cardTitle': 'Legal & Privacy',
    'legal.cardDesc':
      'Read all official policies used inside the SkillConnect mobile app—covering privacy protection, GPS permissions, CNIC/Bar Council verification, platform rules, bookings, and disclaimers.',
    'legal.li1Html': '<strong>Privacy Policy:</strong> Data collection, GPS location consent, CNIC &amp; document confidentiality, and user privacy rights.',
    'legal.li2Html': '<strong>Terms &amp; Conditions:</strong> Account eligibility, 4-stage Admin verification, conduct rules, reviews, and applicable law.',
    'legal.li3Html': '<strong>Terms of Service:</strong> Booking confirmations, cancellations, visit charges, Pro subscriptions, and dispute review.',
    'legal.li4Html': '<strong>Independent Pros &amp; Advocates:</strong> Providers operate independently; SkillConnect is not a law firm.',
    'legal.li5Html': '<strong>Effective Date:</strong> 29 November 2026 &bull; Android App &amp; Web Portal',
    'legal.privacyBtn': 'Privacy Policy',
    'legal.termsBtn': 'Terms & Conditions',
    'legal.serviceBtn': 'Terms of Service',

    'delete.cardTitle': 'Delete Account Information',
    'delete.cardDescHtml':
      'Deleting the SkillConnect app or signing out does <strong>not</strong> delete your account. You can permanently delete your account using either method:',
    'delete.li1Html': '<strong>In-App:</strong> Open <em>Profile &rarr; Settings &rarr; Delete Account</em> and confirm deletion.',
    'delete.li2Html':
      '<strong>Outside App:</strong> Submit a request from your registered email to <code dir="ltr">support@skillconnect.orionfx.net</code> or use our hosted deletion guide.',
    'delete.li3Html':
      '<strong>What&rsquo;s Removed:</strong> Profile, notification tokens, provider listing, verification records, and sign-in link (subject to brief legal/dispute retention).',
    'delete.guideBtn': 'Account Deletion Guide',
    'delete.emailBtn': 'Request via Email',

    'footer.desc':
      'Connecting customers with verified local technicians, skilled tradespeople, printing services, and independent Advocates. Developed by Orion Fx / Orion Fx Services.',
    'footer.colPlatform': 'Platform',
    'footer.colCompany': 'Company & Help',
    'footer.colLegal': 'Legal & Privacy',
    'footer.linkGroups': '10 Service Groups',
    'footer.linkPros': 'For Skilled Professionals',
    'footer.linkHow': 'How It Works',
    'footer.linkAdvertise': 'Business Advertising',
    'footer.linkDownload': 'Download Android App',
    'footer.linkBlogs': 'Blog & Guides',
    'footer.linkAbout': 'About SkillConnect',
    'footer.linkFaqs': 'FAQs',
    'footer.linkContact': 'Contact Support',
    'footer.linkPrivacy': 'Privacy Policy',
    'footer.linkTerms': 'Terms & Conditions',
    'footer.linkService': 'Terms of Service',
    'footer.linkDelete': 'Delete Account',
    'footer.copyright': '© 2026 SkillConnect – Orion Fx / Orion Fx Services. All rights reserved.',
    'footer.websiteLabel': 'Website:',

    'toast.copied': 'Copied support@skillconnect.orionfx.net',
    'toast.supportEmail': 'Support Email: support@skillconnect.orionfx.net',
    'toast.openingEmail': 'Opening your email client to contact Orion Fx Support...',
    'toast.langSwitched': 'Switched to English',
    'toast.downloadingApk': 'Starting SkillConnect.apk download...',
    'toast.apkMissing': 'No APK uploaded yet. Attach your .apk under GitHub → Releases (publish as Latest Release).'
  },

  ur: {
    'meta.title': 'اسکل کنیکٹ – تلاش کریں • ہائر کریں • کام مکمل کروائیں | Orion Fx',
    'brand.tag': 'تلاش کریں • ہائر کریں • کام مکمل کروائیں',
    'nav.services': 'خدمات',
    'nav.professionals': 'ماہرین کے لیے',
    'nav.howItWorks': 'طریقہ کار',
    'nav.advertise': 'اشتہارات',
    'nav.download': 'ڈاؤن لوڈ',
    'nav.blog': 'بلاگ',
    'nav.about': 'تعارف',
    'nav.faqs': 'سوالات',
    'nav.contact': 'رابطہ',
    'nav.downloadApp': 'ایپ ڈاؤن لوڈ',
    'nav.drawerServices': '10 سروس گروپس دیکھیں',
    'nav.drawerPros': 'ہنر مند ماہرین کے لیے',
    'nav.drawerHow': 'اسکل کنیکٹ کیسے کام کرتا ہے',
    'nav.drawerAd': 'کاروباری اشتہارات',
    'nav.drawerDownload': 'ایپ ڈاؤن لوڈ کریں',
    'nav.drawerBlog': 'بلاگ اور رہنما مضامین',
    'nav.drawerAbout': 'ہمارے بارے میں',
    'nav.drawerFaqs': 'اکثر پوچھے گئے سوالات',
    'nav.drawerContact': 'رابطہ اور قانونی پالیسیاں',

    'hero.chip': 'اسکل کنیکٹ اینڈرائیڈ اور کلاؤڈ پلیٹ فارم • Orion Fx کی پیشکش',
    'hero.tagline': 'تلاش کریں • ہائر کریں • کام مکمل کروائیں',
    'hero.titleHtml': 'آپ کے قریب قابلِ اعتماد مقامی ہنر مند اور <span class="accent">تصدیق شدہ ماہرین</span>۔',
    'hero.lead':
      'اپنے قریبی الیکٹریشن، پلمبر، سولر انسٹالرز، آئی ٹی اور سی سی ٹی وی ٹیکنیشنز، مکینکس، پرنٹنگ پریس، ٹیوٹرز اور آزاد وکلاء کو تلاش کریں—شہر، لائیو جی پی ایس فاصلے اور واضح وزٹ چارجز کے ساتھ۔',
    'hero.ctaDownload': 'ایپ ڈاؤن لوڈ کریں',
    'hero.ctaStart': 'شروع کریں',
    'hero.ctaJoinPro': 'بطور ماہر شامل ہوں',
    'hero.statGroups': 'بنیادی سروس گروپس',
    'hero.statProsDefault': 'تصدیق شدہ',
    'hero.statProsLabel': 'رجسٹرڈ ہنر مند افراد',
    'hero.statGpsValue': 'لائیو GPS',
    'hero.statGpsLabel': 'قریب سے دور ریڈار',
    'hero.statVerifyValue': '4 مرحلے',
    'hero.statVerifyLabel': 'ایڈمن تصدیقی نظام',

    'preview.tabHome': 'ہوم اسکرین',
    'preview.tabGroups': '10 گروپس',
    'preview.tabMap': 'ریڈار میپ',
    'preview.tabBookings': 'بکنگز',
    'preview.searchMock': 'الیکٹریشن، پلمبر یا علاقہ تلاش کریں...',
    'preview.citySample': 'کراچی، سندھ',
    'preview.registeredPros': 'رجسٹرڈ ہنر مند افراد',
    'preview.serviceCategories': 'سروس کیٹیگریز',
    'preview.allServiceCategories': 'تمام سروس کیٹیگریز',
    'preview.radarTitle': 'لائیو ریڈار تلاش',
    'preview.radarDesc': 'آپ کے جی پی ایس مقام کے قریب تصدیق شدہ ماہرین کی تلاش',
    'preview.radarSampleTitle': 'علی رضا • تصدیق شدہ الیکٹریشن',
    'preview.radarSampleDesc': '1.4 کلومیٹر دور • ابھی دستیاب • 500 روپے وزٹ',
    'preview.bookingLifecycle': 'بکنگ کے مراحل',
    'preview.bookingLive': 'لائیو اسٹیٹس',
    'preview.bookingStep1Title': '1. درخواست بھیجی گئی / زیرِ غور',
    'preview.bookingStep1Desc': 'براہِ راست آپ کے منتخب ماہر کو ارسال کی گئی',
    'preview.bookingStep2Title': '2. منظور شدہ اور راستے میں',
    'preview.bookingStep2Desc': 'لائیو اپڈیٹس اور بکنگ چیٹ کی سہولت',
    'preview.bookingStep3Title': '3. مکمل اور ریویو شدہ',
    'preview.bookingStep3Desc': 'دوسرے صارفین کی رہنمائی کے لیے ایمانداری سے رائے دیں',
    'preview.navHome': 'ہوم',
    'preview.navMap': 'میپ',
    'preview.navBookings': 'بکنگز',
    'preview.navSupport': 'سپورٹ',
    'preview.navProfile': 'پروفائل',
    'preview.authRegister': 'رجسٹر کریں',
    'preview.authLogin': 'لاگ ان',
    'preview.authConnected': 'منسلک',

    'services.eyebrow': 'خدمات دیکھیں',
    'services.heading': 'ہماری بڑھتی ہوئی سروس کیٹیگریز دیکھیں',
    'services.lead':
      'گھریلو مرمت، الیکٹریکل اور سولر انسٹالیشن، آئی ٹی سپورٹ اور آٹوموٹیو سروسز سے لے کر پرنٹنگ، تعلیم، قانونی مشاورت اور مزید خدمات تک — ضروریات کے مطابق مسلسل نئی کیٹیگریز شامل کی جا رہی ہیں۔ دستیاب شعبے اور ماہرین دیکھنے کے لیے کسی بھی کیٹیگری پر کلک کریں۔',
    'services.searchPlaceholder': 'سروس تلاش کریں (مثلاً الیکٹریشن، سولر، پینافلیکس، وکیل)...',
    'services.syncConnecting': 'فائر بیس سے منسلک ہو رہا ہے...',
    'services.syncLive': 'اسکل کنیکٹ فائر بیس سے لائیو منسلک',
    'services.syncReady': 'اسٹینڈرڈ ڈائریکٹری تیار ہے',
    'services.specialtiesSingular': 'شعبہ',
    'services.specialtiesPlural': 'شعبہ جات',
    'services.moreSuffix': 'مزید',
    'services.viewAll': 'تمام شعبہ جات دیکھیں ←',
    'services.groupSingular': 'گروپ',
    'services.groupPlural': 'گروپس',
    'services.groupsLabel': 'گروپس',
    'services.modalGroupEyebrow': 'سروس گروپ',
    'services.modalRegisterBtn': 'اس گروپ میں رجسٹر ہوں',
    'services.modalFindBtn': 'ایپ میں قریبی ماہرین تلاش کریں',
    'services.emptyTitle': 'اس تلاش کے لیے کوئی سروس گروپ نہیں ملا:',
    'services.emptyHint': 'الیکٹریشن، سولر، پرنٹنگ، مکینک یا وکیل لکھ کر تلاش کریں۔',

    'pros.eyebrow': 'ٹیکنیشنز، ہنر مند افراد اور وکلاء کے لیے',
    'pros.heading': 'اپنے ہنر کو نمایاں کریں۔ اپنے علاقے میں آسانی سے دریافت ہوں۔',
    'pros.lead':
      'چاہے آپ آزاد ٹیکنیشن ہوں، ورکشاپ کے مالک، ہوم ٹیوٹر، پرنٹنگ ڈیزائنر یا بار کونسل کے وکیل ہوں، اسکل کنیکٹ آپ کو ایک تصدیق شدہ پروفائل فراہم کرتا ہے جس پر صارفین اعتماد کر سکتے ہیں۔',
    'pros.feat1Html':
      '<strong>تصدیق شدہ پرووائیڈر بیج:</strong> شناختی کارڈ (CNIC)، ہنر کے سرٹیفکیٹ یا بار کونسل رجسٹریشن کی ایڈمن تصدیق کے بعد نمایاں پہچان حاصل کریں۔',
    'pros.feat2Html':
      '<strong>دستیابی اور نرخ آپ کے اختیار میں:</strong> وزٹ فیس، فی گھنٹہ یا مشاورتی فیس، کام کے اوقات اور لائیو دستیاب / مصروف اسٹیٹس خود طے کریں۔',
    'pros.feat3Html':
      '<strong>براہِ راست بکنگ مینجمنٹ:</strong> درخواستیں قبول یا مسترد کریں، کام کی لائیو صورتحال اپڈیٹ کریں اور حقیقی صارف ریویوز بنائیں۔',
    'pros.feat4Html':
      '<strong>وکلاء کے لیے خصوصی پروفائلز:</strong> پریکٹس کے شعبے، بار ایسوسی ایشن کی تفصیلات، چیمبر کا پتہ اور مشاورت کے اوقات واضح طور پر دکھائیں۔',
    'pros.launchTitle': 'پرووائیڈرز کے لیے ابتدائی فائدہ',
    'pros.launchDesc':
      'نئے اکاؤنٹس خودکار طور پر مفت پلان پر شروع ہوتے ہیں، اور اسکل کنیکٹ کے ابتدائی 6 ماہ کے لانچ کے دوران رجسٹریشن مفت رکھنے کا منصوبہ ہے۔',
    'pros.step1Title': 'رجسٹر کریں اور OTP تصدیق کروائیں',
    'pros.step1Desc':
      'ای میل ویریفکیشن کوڈ کے ساتھ سائن اپ کریں، مضبوط پاس ورڈ سیٹ کریں اور SMS OTP کے ذریعے اپنا موبائل نمبر تصدیق کریں۔',
    'pros.step2Title': 'اپنی پروفیشنل پروفائل بنائیں',
    'pros.step2Desc':
      'اپنا سروس گروپ اور مہارتیں منتخب کریں، تجربہ، کام کا علاقہ، دن، شفاف وزٹ چارجز اور پروفائل تصویر شامل کریں۔',
    'pros.step3Title': 'خفیہ اور محفوظ تصدیق',
    'pros.step3Desc':
      'شناختی کارڈ (CNIC) اور ہنر کے سرٹیفکیٹ — یا وکلاء کے لیے بار کونسل دستاویزات — صرف مجاز ایڈمن کی تصدیق کے لیے جمع کروائیں۔ حساس معلومات خفیہ رہتی ہیں۔',
    'pros.step4Title': 'بکنگز حاصل کریں اور کام مکمل کریں',
    'pros.step4Desc':
      'دستیاب ہونے پر قریبی تلاش اور لائیو ریڈار میپ پر نظر آئیں۔ بکنگز قبول کریں، کام مکمل کریں اور تصدیق شدہ 5 اسٹار ریویوز حاصل کریں۔',

    'how.eyebrow': 'سادہ 4 مراحل کا نظام',
    'how.heading': 'اسکل کنیکٹ کیسے کام کرتا ہے',
    'how.lead':
      'اس طرح ڈیزائن کیا گیا ہے کہ صارفین سیکنڈوں میں مدد حاصل کریں اور ماہرین ایک ہی ایپ سے ہر درخواست آسانی سے منظم کریں۔',
    'how.tabCustomer': 'صارفین کے لیے',
    'how.tabProvider': 'سروس فراہم کنندگان کے لیے',

    'ad.eyebrow': 'کاروباری اشتہارات',
    'ad.heading': 'اسکل کنیکٹ کے اندر اپنی دکان یا سروس کاروبار کی تشہیر کریں',
    'ad.lead':
      'مقامی گھروں کے مالکان، گاڑی مالکان، بلڈرز اور کاروباروں تک اس وقت پہنچیں جب وہ قابلِ اعتماد مدد تلاش کر رہے ہوں۔ ہوم اور کیٹیگری پروموشنل بینرز پر اپنا برانڈ نمایاں کریں۔',
    'ad.p1Title': 'مین پیج اور کیٹیگری بینر پلیسمنٹس',
    'ad.p1Desc':
      'ہوم اسکرین یا مخصوص سروس گروپس جیسے ہوم اینڈ ٹیکنیکل، سولر، آٹوموٹیو یا پرنٹنگ کے اندر اسپاٹ لائٹ بینرز چلائیں۔',
    'ad.p2Title': 'براہِ راست ون ٹیپ ایکشن بٹن',
    'ad.p2Desc':
      'ہر بینر میں واضح بٹن شامل ہوتا ہے جو صارفین کو سیدھا آپ کی مطلوبہ کیٹیگری، سروس پیج یا پروفائل پر لے جاتا ہے۔',
    'ad.p3Title': 'فائر بیس کے ذریعے لائیو سنک',
    'ad.p3Desc':
      'منظور شدہ مہمات بغیر کسی ایپ اپڈیٹ کے انتظار کے خودکار طور پر اینڈرائیڈ ایپ میں ظاہر ہو جاتی ہیں۔',
    'ad.cta': 'اپنے کاروبار کا اشتہار دیں ←',
    'ad.note':
      'لائیو بینر لے آؤٹ پیش نظارہ: ایک جانب گہرے سبز پینل پر تحریر اور دوسری جانب صاف کاروباری تصویر۔',

    'download.eyebrow': 'اینڈرائیڈ کے لیے اسکل کنیکٹ حاصل کریں',
    'download.heading': 'ایپ ڈاؤن لوڈ کریں اور بنیادی اسکرینز دیکھیں',
    'download.lead':
      'قریبی ماہرین تلاش کرنے، ریٹنگز کا موازنہ کرنے یا اپنی پروفیشنل پروفائل بنانے کے لیے اپنے اینڈرائیڈ فون پر اسکل کنیکٹ انسٹال کریں۔',
    'download.versionPill': 'اسکل کنیکٹ v1.0 • اینڈرائیڈ 7.0+',
    'download.boxTitle': 'تلاش کرنے، ہائر کرنے اور کام مکمل کروانے کے لیے تیار ہیں؟',
    'download.boxDesc':
      'براہِ راست آفیشل ریلیز ڈاؤن لوڈ کریں یا اپنے اینڈرائیڈ کیمرے سے QR کوڈ اسکین کریں۔ تیز رئیل ٹائم بکنگز، نوٹیفکیشنز اور تصدیق شدہ پروفائلز کے لیے گوگل فائر بیس سے منسلک۔',
    'download.playLabel': 'گوگل پلے / اینڈرائیڈ ریلیز',
    'download.getApp': 'اسکل کنیکٹ ایپ حاصل کریں',
    'download.apkBtn': 'اینڈرائیڈ APK ڈاؤن لوڈ کریں',
    'download.note':
      'نوٹ: ایپ انسٹال یا ان انسٹال کرنے سے آپ کا اسکل کنیکٹ اکاؤنٹ خود بخود حذف نہیں ہوتا۔ اکاؤنٹ حذف کرنے کے لیے Settings یا ہماری ویب گائیڈ استعمال کریں۔',
    'download.qrTitle': 'QR کوڈ اسکین کریں',
    'download.qrSub': 'اسکل کنیکٹ APK ڈاؤن لوڈ کریں',

    'shot1.barLeft': 'ہوم ڈسکوری',
    'shot1.barRight': '10 گروپس',
    'shot1.m1Title': 'شہر اور GPS لوکیشن',
    'shot1.m1Desc': 'ماہرین تلاش کریں یا تعارفی رہنما (EN / اردو) کھولیں',
    'shot1.tag1': '🛠️ ٹیکنیکل',
    'shot1.tag2': '☀️ سولر',
    'shot1.tag3': '🖨️ پرنٹنگ',
    'shot1.tag4': '⚖️ وکلاء',
    'shot1.slider': 'پرومو بینر سلائیڈر • آٹو اسکرول',
    'shot1.title': '1. ہوم اور 10 سروس گروپس',
    'shot1.desc': 'تمام 10 سروس کیٹیگریز دیکھیں، شہر تبدیل کریں، رجسٹرڈ ماہرین چیک کریں اور بینرز دیکھیں۔',

    'shot2.barLeft': 'قریبی ریڈار میپ',
    'shot2.barRight': 'لائیو GPS',
    'shot2.m1Title': 'قریب سے دور کی ترتیب',
    'shot2.m1Desc': 'کلومیٹر میں فاصلہ • لائیو دستیابی کا اسٹیٹس',
    'shot2.m2Title': 'تصدیق شدہ بیج اور ریٹنگز',
    'shot2.m2Desc': 'میپ کارڈ سے براہِ راست کال یا بک ناؤ پر ٹیپ کریں',
    'shot2.title': '2. لائیو GPS ریڈار اور فلٹرنگ',
    'shot2.desc': 'قریبی ٹیکنیشنز اور سپلائرز کو ریڈار میپ پر قریب سے دور کے لحاظ سے دیکھیں۔',

    'shot3.barLeft': 'پرو اور ایڈووکیٹ حب',
    'shot3.barRight': 'تصدیق شدہ',
    'shot3.m1Title': 'پروفیشنل اسناد و تفصیلات',
    'shot3.m1Desc': 'مہارتیں، وزٹ فیس، اوقات اور بار کونسل تفصیلات',
    'shot3.m2': 'اسٹیٹس: منظور شدہ • تصدیق شدہ بیج فعال',
    'shot3.m3Title': 'دستیابی کا بٹن',
    'shot3.m3Desc': 'ایک ٹیپ میں دستیاب / مصروف تبدیل کریں',
    'shot3.title': '3. پرووائیڈر اور ایڈووکیٹ پروفائلز',
    'shot3.desc': 'ہنر مند ماہرین اور قانونی وکلاء کے لیے واضح اسناد اور الگ تصدیقی نظام۔',

    'shot4.barLeft': 'بکنگز اور سپورٹ',
    'shot4.barRight': 'رئیل ٹائم',
    'shot4.m1Title': 'لائیو کام کی ٹائم لائن',
    'shot4.m1Desc': 'زیرِ غور → منظور → راستے میں → مکمل',
    'shot4.m2Title': 'ایپ کے اندر ہیلپ اور سپورٹ',
    'shot4.m2Desc': 'ٹیکسٹ، وائس نوٹ، اسکرین شاٹس اور PDF بھیجیں',
    'shot4.m3': 'مکمل پرائیویسی، شرائط اور اکاؤنٹ حذف کرنے کا کنٹرول',
    'shot4.title': '4. بکنگز، سپورٹ اور کنٹرولز',
    'shot4.desc': 'مرحلہ وار بکنگ ٹریک کریں، سپورٹ کو دستاویزات بھیجیں اور پرائیویسی منظم کریں۔',

    'blogs.eyebrow': 'اسکل کنیکٹ بلاگ اور گائیڈز',
    'blogs.heading': 'مشورے، چیک لسٹس اور سروس معلومات',
    'blogs.lead':
      'سولر بیک اپ کی تیاری، تصدیق شدہ ٹیکنیشنز کی محفوظ ہائرنگ، اپنی پروفائل بڑھانے اور آزاد وکیل کے انتخاب پر مفید مضامین پڑھیں۔',
    'blogs.viewAll': 'تمام مضامین دیکھیں ←',
    'blogs.readMore': 'مکمل مضمون پڑھیں ←',

    'about.eyebrow': 'ہمارے بارے میں',
    'about.heading': 'روزمرہ اعتماد کے لیے Orion Fx کی جانب سے تیار کردہ',
    'about.p1Html':
      '<strong>اسکل کنیکٹ (SkillConnect)</strong> کو <strong>Orion Fx / Orion Fx Services</strong> نے تیار کیا ہے اور یہی اسے چلاتا ہے، تاکہ پاکستان بھر میں گھرانوں، مقامی کاروباروں، ہنر مند افراد اور آزاد وکلاء کے درمیان رابطہ آسان ہو سکے۔',
    'about.p2':
      'اسکل کنیکٹ خالصتاً تلاش اور بکنگ کا ایک ٹیکنالوجی پلیٹ فارم ہے۔ ٹیکنیشنز، سروس فراہم کنندگان، پرنٹنگ ماہرین اور وکلاء آزاد پیشہ ور افراد ہیں جو اپنی اہلیت، فیس اور خدمات کے خود ذمہ دار ہیں۔ اسکل کنیکٹ قانونی مشورہ فراہم نہیں کرتا اور نہ ہی کوئی لا فرم ہے۔',
    'about.metaApp': 'ایپلی کیشن',
    'about.metaDev': 'ڈویلپر / آپریٹر',
    'about.metaContact': 'سپورٹ رابطہ',
    'about.metaRepo': 'گٹ ہب ریپوزٹری',

    'faqs.eyebrow': 'اکثر پوچھے گئے سوالات',
    'faqs.heading': 'عام سوالات کے جوابات',
    'faqs.lead': 'صارفین، ہنر مند ماہرین، وکلاء اور مقامی اشتہار دہندگان کے لیے فوری جوابات۔',
    'faqs.q1': 'اسکل کنیکٹ ٹیکنیشنز، سروس فراہم کنندگان اور وکلاء کی تصدیق کیسے کرتا ہے؟',
    'faqs.a1':
      'پرووائیڈرز تصدیق شدہ ای میل اور موبائل OTP سے رجسٹر ہوتے ہیں، پھر خفیہ تصدیقی نظام میں شناختی کارڈ (CNIC) اور ہنر کے سرٹیفکیٹس—یا وکلاء کے لیے صوبائی بار کونسل کی تفصیلات—جمع کراتے ہیں۔ صرف مجاز ایڈمنز تصدیق منظور کر کے تصدیق شدہ بیج جاری کرتے ہیں۔',
    'faqs.q2': 'کیا ٹیکنیشنز اور وکلاء اسکل کنیکٹ یا Orion Fx کے ملازم ہیں؟',
    'faqs.a2':
      'نہیں۔ اسکل کنیکٹ پر درج تمام ٹیکنیشنز، سروس فراہم کنندگان اور وکلاء آزاد پیشہ ور افراد ہیں۔ اسکل کنیکٹ صرف تلاش اور بکنگ کا پلیٹ فارم فراہم کرتا ہے اور خود قانونی مشورہ نہیں دیتا۔',
    'faqs.q3': 'اسکل کنیکٹ میں شامل ہونے کے لیے ہنر مند افراد کی کیا فیس ہے؟',
    'faqs.a3':
      'نئے اکاؤنٹس کو خودکار طور پر مفت اکاؤنٹ پلان ملتا ہے۔ اسکل کنیکٹ کے ابتدائی 6 ماہ کے لانچ کے دوران رجسٹریشن مفت رکھنے کا منصوبہ ہے، اور مستقبل میں کسی بھی ادائیگی کے آپشن کا اعلان ایپ کے اندر واضح طور پر کیا جائے گا۔',
    'faqs.q4': 'مقامی کاروبار اسکل کنیکٹ بینرز پر اشتہار کیسے دے سکتے ہیں؟',
    'faqs.a4':
      'مقامی دکانیں، سروس سینٹرز، پرنٹنگ پریس اور سپلائرز support@skillconnect.orionfx.net پر Orion Fx Services سے رابطہ کر کے ہوم اسکرین یا کیٹیگری پیج بینرز کی درخواست کر سکتے ہیں۔ منظور شدہ بینرز براہِ راست اینڈرائیڈ ایپ میں سنک ہو جاتے ہیں۔',
    'faqs.q5': 'کیا میں کسٹمر اکاؤنٹ سے سروس پرووائیڈر پروفائل پر منتقل ہو سکتا ہوں؟',
    'faqs.a5':
      'جی ہاں۔ اینڈرائیڈ ایپ کے اندر Profile → Pro Hub (Register as Skilled Person) کھولیں، اپنی کیٹیگری، تجربہ، علاقہ اور تصدیقی تفصیلات مکمل کریں اور ایڈمن کے جائزے کے لیے جمع کروائیں۔',
    'faqs.q6': 'کیا اینڈرائیڈ ایپ ان انسٹال کرنے سے میرا اسکل کنیکٹ اکاؤنٹ حذف ہو جاتا ہے؟',
    'faqs.a6':
      'نہیں۔ ایپ ان انسٹال کرنے یا سائن آؤٹ کرنے سے آپ کا محفوظ شدہ اکاؤنٹ حذف نہیں ہوتا۔ مستقل طور پر حذف کرنے کے لیے ایپ میں Settings → Delete Account استعمال کریں یا ہمارا ویب اکاؤنٹ ڈیلیشن پیج دیکھیں۔',

    'contact.eyebrow': 'سپورٹ، پالیسیاں اور اکاؤنٹ کنٹرولز',
    'contact.heading': 'رابطہ، قانونی پالیسیاں اور اکاؤنٹ حذف کریں',
    'contact.lead':
      'شفاف پرائیویسی معیار، واضح پلیٹ فارم شرائط، Orion Fx سے براہِ راست سپورٹ اور اپنے ڈیٹا پر مکمل اختیار۔',
    'contact.cardTitle': 'Orion Fx سپورٹ سے رابطہ کریں',
    'contact.cardDesc':
      'اسکل کنیکٹ، پرووائیڈر تصدیق، بکنگز یا کاروباری بینر اشتہارات کے بارے میں سوالات ہیں؟ کسی بھی وقت ہماری ٹیم سے رابطہ کریں۔',
    'contact.devHtml': '<strong>ڈویلپر:</strong> Orion Fx / Orion Fx Services',
    'contact.emailHtml': '<strong>ای میل:</strong> <a href="mailto:support@skillconnect.orionfx.net" dir="ltr">support@skillconnect.orionfx.net</a>',
    'contact.inAppHtml': '<strong>ایپ میں:</strong> سپورٹ ٹیب (ٹیکسٹ، وائس، تصویر اور PDF)',
    'contact.namePh': 'آپ کا نام',
    'contact.topic1': 'عمومی سپورٹ',
    'contact.topic2': 'کاروباری بینر اشتہار',
    'contact.topic3': 'پرووائیڈر / وکیل تصدیق',
    'contact.topic4': 'اکاؤنٹ حذف کرنے کی درخواست',
    'contact.msgPh': 'ہم آپ کی کیا مدد کر سکتے ہیں؟',
    'contact.sendBtn': 'ای میل بھیجیں',
    'contact.copyBtn': 'ای میل کاپی کریں',

    'legal.cardTitle': 'قانونی پالیسیاں اور پرائیویسی',
    'legal.cardDesc':
      'اسکل کنیکٹ موبائل ایپ میں استعمال ہونے والی تمام باضابطہ پالیسیاں پڑھیں—جن میں پرائیویسی تحفظ، GPS اجازتیں، CNIC/بار کونسل تصدیق، پلیٹ فارم شرائط، بکنگز اور دستبرداری شامل ہیں۔',
    'legal.li1Html': '<strong>پرائیویسی پالیسی:</strong> ڈیٹا کلیکشن، GPS لوکیشن اجازت، CNIC اور دستاویزات کی رازداری اور صارف کے حقوق۔',
    'legal.li2Html': '<strong>شرائط و ضوابط:</strong> اکاؤنٹ اہلیت، 4 مرحلے کا ایڈمن تصدیقی نظام، ضابطہ اخلاق، ریویوز اور نافذ قانون۔',
    'legal.li3Html': '<strong>سروس کی شرائط:</strong> بکنگ کی تصدیق، منسوخی، وزٹ چارجز، پرو پلانز اور تنازعات کا جائزہ۔',
    'legal.li4Html': '<strong>آزاد ماہرین اور وکلاء:</strong> تمام پرووائیڈرز آزاد پیشہ ور ہیں؛ اسکل کنیکٹ کوئی لا فرم نہیں ہے۔',
    'legal.li5Html': '<strong>نفاذ کی تاریخ:</strong> 29 نومبر 2026 &bull; اینڈرائیڈ ایپ اور ویب پورٹل',
    'legal.privacyBtn': 'پرائیویسی پالیسی',
    'legal.termsBtn': 'شرائط و ضوابط',
    'legal.serviceBtn': 'سروس کی شرائط',

    'delete.cardTitle': 'اکاؤنٹ حذف کرنے کی معلومات',
    'delete.cardDescHtml':
      'اسکل کنیکٹ ایپ حذف کرنے یا سائن آؤٹ کرنے سے آپ کا اکاؤنٹ حذف <strong>نہیں</strong> ہوتا۔ آپ ان میں سے کسی بھی طریقے سے مستقل طور پر اکاؤنٹ حذف کر سکتے ہیں:',
    'delete.li1Html': '<strong>ایپ میں:</strong> <em>Profile &rarr; Settings &rarr; Delete Account</em> کھولیں اور تصدیق کریں۔',
    'delete.li2Html':
      '<strong>ایپ کے باہر:</strong> اپنے رجسٹرڈ ای میل سے <code dir="ltr">support@skillconnect.orionfx.net</code> پر درخواست بھیجیں یا ہماری ویب گائیڈ استعمال کریں۔',
    'delete.li3Html':
      '<strong>کیا حذف ہوتا ہے:</strong> پروفائل، نوٹیفکیشن ٹوکنز، پرووائیڈر لسٹنگ، تصدیقی ریکارڈ اور سائن ان لنک (قانونی یا تنازع کی مختصر مدت کے مطابق)۔',
    'delete.guideBtn': 'اکاؤنٹ حذف کرنے کی گائیڈ',
    'delete.emailBtn': 'ای میل کے ذریعے درخواست',

    'footer.desc':
      'صارفین کو تصدیق شدہ مقامی ٹیکنیشنز، ہنر مند افراد، پرنٹنگ سروسز اور آزاد وکلاء سے جوڑنے والا پلیٹ فارم۔ Orion Fx / Orion Fx Services کی پیشکش۔',
    'footer.colPlatform': 'پلیٹ فارم',
    'footer.colCompany': 'کمپنی اور مدد',
    'footer.colLegal': 'قانونی اور پرائیویسی',
    'footer.linkGroups': '10 سروس گروپس',
    'footer.linkPros': 'ہنر مند ماہرین کے لیے',
    'footer.linkHow': 'طریقہ کار',
    'footer.linkAdvertise': 'کاروباری اشتہارات',
    'footer.linkDownload': 'اینڈرائیڈ ایپ ڈاؤن لوڈ',
    'footer.linkBlogs': 'بلاگ اور گائیڈز',
    'footer.linkAbout': 'اسکل کنیکٹ کا تعارف',
    'footer.linkFaqs': 'سوالات',
    'footer.linkContact': 'سپورٹ سے رابطہ',
    'footer.linkPrivacy': 'پرائیویسی پالیسی',
    'footer.linkTerms': 'شرائط و ضوابط',
    'footer.linkService': 'سروس کی شرائط',
    'footer.linkDelete': 'اکاؤنٹ حذف کریں',
    'footer.copyright': '© 2026 SkillConnect – Orion Fx / Orion Fx Services۔ تمام حقوق محفوظ ہیں۔',
    'footer.websiteLabel': 'ویب سائٹ:',

    'toast.copied': 'ای میل support@skillconnect.orionfx.net کاپی ہو گیا',
    'toast.supportEmail': 'سپورٹ ای میل: support@skillconnect.orionfx.net',
    'toast.openingEmail': 'Orion Fx سپورٹ سے رابطے کے لیے آپ کی ای میل کھل رہی ہے...',
    'toast.langSwitched': 'زبان اردو میں تبدیل ہو گئی',
    'toast.downloadingApk': 'SkillConnect.apk ڈاؤن لوڈ شروع ہو رہی ہے...',
    'toast.apkMissing': 'ابھی کوئی APK اپلوڈ نہیں ہوئی۔ GitHub میں Releases کے تحت اپنی .apk فائل اپلوڈ اور پبلش کریں۔'
  }
};

export const CATEGORY_TRANSLATIONS_UR = {
  home_technical: {
    name: 'ہوم اینڈ ٹیکنیکل سروسز',
    subtitle: 'الیکٹریشن، پلمبر، کارپینٹر، پینٹر، اے سی، ویلڈر، جنریٹر اور لفٹ ٹیکنیشن'
  },
  solar_electrical: {
    name: 'سولر اور الیکٹریکل سسٹمز',
    subtitle: 'سولر پینلز، سولر انسٹالرز، یو پی ایس اور ہائبرڈ انورٹر ماہرین'
  },
  it_security: {
    name: 'آئی ٹی اور سیکیورٹی سروسز',
    subtitle: 'آئی ٹی سپورٹ، نیٹ ورکنگ، سی سی ٹی وی انسٹالیشن، کمپیوٹر اور موبائل مرمت'
  },
  construction_engineering: {
    name: 'تعمیر اور انجینئرنگ',
    subtitle: 'سول انجینئر، آرکیٹیکٹ، ٹھیکیدار، راج مستری، ٹائل اور اسٹیل فکسر'
  },
  education_tutors: {
    name: 'تعلیم اور ٹیوٹرز',
    subtitle: 'ہوم ٹیوٹر، اسکول ٹیچر، قرآن ٹیچر، انگلش، کمپیوٹر اور آن لائن ٹیوشن'
  },
  gardening_outdoor: {
    name: 'باغبانی اور آؤٹ ڈور خدمات',
    subtitle: 'مالی، لینڈ اسکیپنگ ایکسپرٹ، پودوں کی دیکھ بھال، لان اور درختوں کی کٹائی'
  },
  shops_suppliers: {
    name: 'دکانیں اور مقامی سپلائرز',
    subtitle: 'منرل واٹر شاپس، پینے کے پانی کی فراہمی، ٹینک صفائی اور آر او ٹیکنیشن'
  },
  automotive_services: {
    name: 'آٹوموٹیو سروسز',
    subtitle: 'کار اور موٹر سائیکل مکینک، آٹو الیکٹریشن، کار اے سی اور ڈائگنوسٹکس'
  },
  printing_advertising: {
    name: 'پرنٹنگ اور ایڈورٹائزنگ سروسز',
    subtitle: 'وزیٹنگ کارڈز، بروشرز، پینافلیکس، نیون سائنز، اسٹیکرز اور گرافک ڈیزائن'
  },
  legal_advocates: {
    name: 'قانونی اور وکیل خدمات',
    subtitle: 'سول، فوجداری، فیملی، پراپرٹی، کارپوریٹ، ٹیکس اور سائبر لاء وکلاء'
  }
};

export const HOW_IT_WORKS_I18N = {
  en: {
    customer: [
      {
        step: 'Step 01',
        title: 'Pick Category or Live GPS',
        desc: 'Select your city or tap Current Location to discover nearby professionals across 10 service groups or on the Radar Map.'
      },
      {
        step: 'Step 02',
        title: 'Compare Verified Profiles',
        desc: 'Review years of experience, transparent visit charges, service areas, customer ratings, and Admin-approved Verified Badges.'
      },
      {
        step: 'Step 03',
        title: 'Submit a Booking Request',
        desc: 'Enter your job description, area, and preferred time slot. Your request goes straight to the chosen professional or Advocate.'
      },
      {
        step: 'Step 04',
        title: 'Track Progress & Review',
        desc: 'Follow live statuses (Pending → Accepted → On the Way → In Progress → Completed), chat or call safely, and leave an honest review.'
      }
    ],
    provider: [
      {
        step: 'Step 01',
        title: 'Register & Verify OTP',
        desc: 'Create your SkillConnect account, verify your email code, and confirm your active mobile number via SMS OTP.'
      },
      {
        step: 'Step 02',
        title: 'Build Your Public Profile',
        desc: 'Choose your service categories, add skills, experience, transparent visit or consultation fees, working hours, and service radius.'
      },
      {
        step: 'Step 03',
        title: 'Submit Credentials Safely',
        desc: 'Upload CNIC and trade certificates—or Bar Council enrolment details for Advocates—through private verification to earn your Verified Badge.'
      },
      {
        step: 'Step 04',
        title: 'Accept Bookings & Grow',
        desc: 'Toggle live availability anytime, accept incoming customer requests, update job statuses cleanly, and build verified 5-star reviews.'
      }
    ]
  },
  ur: {
    customer: [
      {
        step: 'مرحلہ 01',
        title: 'کیٹیگری یا لائیو GPS منتخب کریں',
        desc: 'اپنا شہر منتخب کریں یا کرنٹ لوکیشن پر ٹیپ کر کے 10 سروس گروپس یا ریڈار میپ پر قریبی ماہرین تلاش کریں۔'
      },
      {
        step: 'مرحلہ 02',
        title: 'تصدیق شدہ پروفائلز کا موازنہ کریں',
        desc: 'تجربہ، واضح وزٹ فیس، کام کے علاقے، صارفین کی ریٹنگز اور ایڈمن کے منظور شدہ تصدیقی بیجز دیکھیں۔'
      },
      {
        step: 'مرحلہ 03',
        title: 'بکنگ کی درخواست بھیجیں',
        desc: 'اپنے کام کی تفصیل، علاقہ اور مناسب وقت درج کریں۔ آپ کی درخواست براہِ راست منتخب ماہر یا وکیل کو مل جاتی ہے۔'
      },
      {
        step: 'مرحلہ 04',
        title: 'کام ٹریک کریں اور رائے دیں',
        desc: 'لائیو اسٹیٹس دیکھیں (زیرِ غور ← منظور ← راستے میں ← جاری ← مکمل)، محفوظ طریقے سے بات کریں اور ریویو دیں۔'
      }
    ],
    provider: [
      {
        step: 'مرحلہ 01',
        title: 'رجسٹر اور OTP تصدیق کریں',
        desc: 'اپنا اسکل کنیکٹ اکاؤنٹ بنائیں، ای میل کوڈ تصدیق کریں اور SMS OTP سے فعال موبائل نمبر کی تصدیق کروائیں۔'
      },
      {
        step: 'مرحلہ 02',
        title: 'اپنی عوامی پروفائل تیار کریں',
        desc: 'اپنی سروس کیٹیگریز منتخب کریں، مہارت، تجربہ، وزٹ یا مشاورتی فیس، کام کے اوقات اور سروس کا دائرہ شامل کریں۔'
      },
      {
        step: 'مرحلہ 03',
        title: 'اسناد محفوظ طریقے سے جمع کروائیں',
        desc: 'خفیہ تصدیقی نظام کے ذریعے CNIC اور ہنر کے سرٹیفکیٹ—یا وکلاء کے لیے بار کونسل تفصیلات—اپ لوڈ کر کے تصدیق شدہ بیج حاصل کریں۔'
      },
      {
        step: 'مرحلہ 04',
        title: 'بکنگز قبول کریں اور آگے بڑھیں',
        desc: 'کسی بھی وقت اپنی دستیابی آن یا آف کریں، نئی درخواستیں قبول کریں، اسٹیٹس اپڈیٹ کریں اور تصدیق شدہ 5 اسٹار ریویوز کمائیں۔'
      }
    ]
  }
};

export function getSavedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    return saved === 'ur' ? 'ur' : 'en';
  } catch (_) {
    return 'en';
  }
}

export function saveLanguage(lang) {
  try {
    localStorage.setItem(STORAGE_LANG_KEY, lang === 'ur' ? 'ur' : 'en');
  } catch (_) {
    // ignore storage restriction
  }
}

export function translateKey(lang, key) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  return dict[key] ?? TRANSLATIONS.en[key] ?? '';
}
