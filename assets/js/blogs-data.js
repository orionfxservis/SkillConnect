/* ============================================================================
   SkillConnect Editorial Blog Articles — Shared Data Module
   Used by both index.html (Blog preview cards) and /pages/blogs.html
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
  'For Skilled Pros',
  'Legal Insights'
];

export const BLOG_ARTICLES = [
  {
    id: 'solar-ups-guide',
    category: 'Solar & Electrical',
    readTime: '5 min read',
    date: 'December 2026',
    author: 'SkillConnect Technical Desk',
    image: 'assets/images/mobile/img_cat_slide_2.jpg',
    title: 'How to Prepare Your Home for Summer Load-Shedding: Solar, Hybrid Inverters & UPS Checklist',
    excerpt:
      'Before temperatures soar, review battery health, DC breaker wiring, earthing, and inverter load balancing so your cooling and home backup run without faults.',
    highlights: [
      'Calculate real running wattage (fans, inverter ACs, fridge, lights) before upgrading panels or batteries.',
      'Always use properly rated DC circuit breakers, SPD surge protection, and proper earthing rods.',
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
          'Dust accumulation across rooftops in Karachi, Lahore, Islamabad, and Multan can cut solar generation efficiency by 15% to 25% in just a few weeks. Clean panels early in the morning with soft water and non-abrasive tools—never cold water on blazing hot glass at midday.',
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
    id: 'hire-verified-technician-safely',
    category: 'Customer Safety',
    readTime: '4 min read',
    date: 'December 2026',
    author: 'SkillConnect Trust & Safety',
    image: 'assets/images/mobile/img_hero_technician.jpg',
    title: '5 Things to Check Before Booking a Home Repair Technician Near You',
    excerpt:
      'Learn how to verify provider credentials, agree on visit charges transparently, and use SkillConnect’s live booking timeline for stress-free home maintenance.',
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
    id: 'grow-your-trade-business',
    category: 'For Skilled Pros',
    readTime: '6 min read',
    date: 'December 2026',
    author: 'Orion Fx Partner Success',
    image: 'assets/images/mobile/img_hero_dispatch.jpg',
    title: 'How Electricians, Mechanics & Printers Get More Daily Bookings on SkillConnect',
    excerpt:
      'A practical playbook for technicians, workshop owners, tutors, and printing presses to complete verification, rank higher in nearby searches, and stand out.',
    highlights: [
      'Complete profiles with clear photos, accurate GPS pins, and full specialty tags convert up to 3x better.',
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
  },
  {
    id: 'finding-the-right-advocate',
    category: 'Legal Insights',
    readTime: '5 min read',
    date: 'December 2026',
    author: 'SkillConnect Legal Directory Team',
    image: 'assets/images/mobile/img_cat_slide_4.jpg',
    title: 'Civil, Family & Property Legal Help: Choosing an Independent Advocate Wisely',
    excerpt:
      'Understand what Bar Council credentials to review, how to organize paperwork before your consultation, and how SkillConnect connects clients with independent Advocates.',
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
  }
];
