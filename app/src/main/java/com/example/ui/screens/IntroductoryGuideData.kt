package com.example.ui.screens

import androidx.compose.runtime.Immutable

@Immutable
data class GuideFeatureItem(
  val term: String,
  val detail: String,
)

@Immutable
data class GuideSubGroup(
  val heading: String,
  val body: String = "",
  val bullets: List<String> = emptyList(),
  val chips: List<String> = emptyList(),
  val footerNote: String = "",
)

@Immutable
data class GuideSection(
  val numberLabel: String,
  val title: String,
  val paragraphs: List<String> = emptyList(),
  val featureItems: List<GuideFeatureItem> = emptyList(),
  val bullets: List<String> = emptyList(),
  val chips: List<String> = emptyList(),
  val subGroups: List<GuideSubGroup> = emptyList(),
  val highlightNote: String = "",
  val tagline: String = "",
)

object IntroductoryGuideUrduContent {
  const val WINDOW_TITLE = "SkillConnect – مکمل تعارفی رہنما"
  const val WINDOW_SUBTITLE = "Find • Hire • Get It Done"

  val sections: List<GuideSection> =
    listOf(
      GuideSection(
        numberLabel = "تعارف",
        title = "SkillConnect کیا ہے؟",
        paragraphs =
          listOf(
            "SkillConnect ایک ایسی موبائل ایپ ہے جہاں صارفین اپنی ضرورت کے مطابق مختلف شعبوں کے ماہر افراد اور سروس فراہم کرنے والوں کو تلاش کر سکتے ہیں، ان کی پروفائل دیکھ سکتے ہیں اور اپنی مطلوبہ سروس کے لیے بکنگ کر سکتے ہیں۔",
            "اس ایپ کا مقصد صارفین اور ہنر مند افراد کے درمیان رابطہ آسان بنانا ہے تاکہ لوگوں کو اپنے علاقے میں قابل اور تجربہ کار افراد کی خدمات حاصل ہو سکیں۔",
          ),
        tagline = "SkillConnect – Find • Hire • Get It Done",
      ),
      GuideSection(
        numberLabel = "1",
        title = "ایپ کھولنا اور ہوم اسکرین",
        paragraphs = listOf("SkillConnect کھولنے پر آپ کو ہوم اسکرین نظر آئے گی۔ یہاں اہم سہولیات موجود ہوں گی:"),
        featureItems =
          listOf(
            GuideFeatureItem("Register Now", "نیا اکاؤنٹ بنانے یا لاگ اِن کرنے کے لیے۔"),
            GuideFeatureItem("Location", "اپنا شہر یا علاقہ منتخب کرنے کے لیے۔"),
            GuideFeatureItem("Current Location", "اپنی موجودہ لوکیشن معلوم کرنے کے لیے۔"),
            GuideFeatureItem("Search Bar", "مطلوبہ سروس یا ماہر شخص تلاش کرنے کے لیے۔"),
            GuideFeatureItem("Registered Skill Persons", "ایپ میں رجسٹرڈ ہنر مند افراد کی تعداد دیکھنے کے لیے۔"),
            GuideFeatureItem("Service Categories", "مختلف خدمات کے شعبے منتخب کرنے کے لیے۔"),
            GuideFeatureItem("Promotional Banners", "سروس فراہم کرنے والوں اور دیگر اعلانات کی معلومات کے لیے۔"),
          ),
        subGroups =
          listOf(
            GuideSubGroup(
              heading = "اسکرین کے نیچے پانچ بنیادی حصے موجود ہیں:",
              chips = listOf("Home", "Map", "Bookings", "Support", "Profile"),
            ),
          ),
      ),
      GuideSection(
        numberLabel = "2",
        title = "نیا اکاؤنٹ بنانا (Register Now)",
        paragraphs =
          listOf(
            "ہوم اسکرین کے اوپر موجود سرخ رنگ کے Register Now بٹن پر کلک کریں۔",
            "یہ بٹن آپ کو Login یا Sign Up کے صفحے پر لے جائے گا۔",
            "اگر آپ پہلے سے رجسٹرڈ ہیں تو Login منتخب کریں۔ اگر آپ پہلی مرتبہ SkillConnect استعمال کر رہے ہیں تو Sign Up منتخب کریں۔",
          ),
        subGroups =
          listOf(
            GuideSubGroup(
              heading = "پہلی مرتبہ رجسٹریشن کا طریقہ",
            ),
            GuideSubGroup(
              heading = "مرحلہ 1: ای میل درج کریں",
              bullets =
                listOf(
                  "اپنا درست اور فعال ای میل ایڈریس درج کریں۔",
                  "ایپ آپ کے فراہم کردہ ای میل ایڈریس پر تصدیقی کوڈ (Verification Code) بھیجے گی۔",
                ),
            ),
            GuideSubGroup(
              heading = "مرحلہ 2: ای میل کی تصدیق",
              bullets =
                listOf(
                  "اپنے ای میل اِن باکس میں موصول ہونے والا کوڈ دیکھیں۔",
                  "یہ کوڈ ایپ میں درج کریں۔",
                  "کوڈ کی تصدیق کامیاب ہونے کے بعد اگلے مرحلے پر جائیں۔",
                ),
            ),
            GuideSubGroup(
              heading = "مرحلہ 3: پاس ورڈ بنائیں",
              bullets =
                listOf(
                  "اپنے اکاؤنٹ کے لیے مضبوط پاس ورڈ بنائیں۔",
                  "پاس ورڈ درج کرکے رجسٹریشن کا عمل مکمل کریں۔",
                ),
            ),
            GuideSubGroup(
              heading = "مرحلہ 4: لاگ اِن کریں",
              bullets =
                listOf(
                  "رجسٹریشن مکمل ہونے کے بعد اپنے ای میل اور پاس ورڈ کے ذریعے Login کریں۔",
                  "کامیاب لاگ اِن کے بعد آپ اپنی پروفائل مکمل کر سکیں گے۔",
                ),
            ),
          ),
        highlightNote =
          "اہم بات: ای میل کی تصدیق اور موبائل نمبر کی تصدیق دو الگ مراحل ہیں۔ ای میل پر کوڈ بھیجنے کا مقصد ای میل کی ملکیت کی تصدیق کرنا ہے، جبکہ موبائل نمبر کی تصدیق OTP کے ذریعے کی جائے گی۔",
      ),
      GuideSection(
        numberLabel = "3",
        title = "لاگ اِن (Login)",
        bullets =
          listOf(
            "اگر آپ پہلے سے SkillConnect پر اکاؤنٹ بنا چکے ہیں تو Login کا انتخاب کریں۔",
            "اپنا رجسٹرڈ ای میل ایڈریس درج کریں۔",
            "اپنا پاس ورڈ درج کریں۔",
            "Login بٹن دبائیں۔",
            "اگر آپ پاس ورڈ بھول جائیں تو Forgot Password کے ذریعے پاس ورڈ دوبارہ حاصل کرنے کا طریقہ استعمال کریں۔",
          ),
      ),
      GuideSection(
        numberLabel = "4",
        title = "پروفائل مکمل کرنا (Complete Your Profile)",
        paragraphs =
          listOf(
            "کامیاب لاگ اِن کے بعد سسٹم آپ سے مطلوبہ پروفائل معلومات درج کرنے کے لیے کہے گا۔",
            "عام صارف اپنی بنیادی معلومات مکمل کرے گا، جبکہ سروس فراہم کرنے والے کو اپنی پیشہ ورانہ معلومات بھی درج کرنا ہوں گی۔",
          ),
        subGroups =
          listOf(
            GuideSubGroup(
              heading = "معلومات میں درج ذیل چیزیں شامل ہو سکتی ہیں:",
              bullets =
                listOf(
                  "مکمل نام",
                  "ای میل ایڈریس",
                  "موبائل نمبر",
                  "شہر اور علاقہ",
                  "پروفائل تصویر",
                  "مطلوبہ اکاؤنٹ یا سروس کی قسم",
                  "دیگر مطلوبہ بنیادی معلومات",
                ),
            ),
            GuideSubGroup(
              heading = "موبائل نمبر کی تصدیق (Mobile OTP Verification)",
              bullets =
                listOf(
                  "اپنا فعال موبائل نمبر درج کریں۔",
                  "سسٹم آپ کے نمبر پر OTP بھیجے گا۔",
                  "موصول ہونے والا OTP ایپ میں درج کریں۔",
                  "تصدیق مکمل ہونے کے بعد آپ کا موبائل نمبر Verified ہو جائے گا۔",
                ),
              footerNote = "اپنا درست موبائل نمبر درج کریں تاکہ بکنگ اور رابطے کے وقت آپ سے رابطہ کیا جا سکے۔",
            ),
          ),
      ),
      GuideSection(
        numberLabel = "5",
        title = "سروس فراہم کرنے والے کے طور پر رجسٹریشن",
        paragraphs =
          listOf(
            "اگر آپ الیکٹریشن، پلمبر، مکینک، سولر ٹیکنیشن، وکیل یا کسی دوسرے شعبے میں مہارت رکھتے ہیں تو آپ SkillConnect پر اپنی پیشہ ورانہ پروفائل بنا سکتے ہیں۔",
            "اس کے لیے Profile یا متعلقہ Provider Registration حصے میں جا کر سروس فراہم کرنے والے کی معلومات مکمل کریں۔",
          ),
        subGroups =
          listOf(
            GuideSubGroup(
              heading = "آپ سے درج ذیل معلومات طلب کی جا سکتی ہیں:",
              bullets =
                listOf(
                  "نام اور رابطے کی معلومات",
                  "اپنی سروس کیٹیگری منتخب کرنا",
                  "متعلقہ مہارت یا ذیلی شعبہ منتخب کرنا",
                  "کام کا تجربہ",
                  "اپنی مہارت اور خدمات کی تفصیل",
                  "سروس فراہم کرنے کا علاقہ",
                  "دستیابی (Availability)",
                  "کام کے معاوضے یا چارجز",
                  "پروفائل تصویر",
                  "متعلقہ سرٹیفکیٹ یا تجربے کے ثبوت، جہاں ضروری ہوں",
                ),
              footerNote =
                "اپنی مہارت اور تجربے کے مطابق درست معلومات درج کریں۔ ایسی مہارت یا قابلیت ظاہر نہ کریں جو آپ کے پاس موجود نہ ہو۔",
            ),
            GuideSubGroup(
              heading = "موبائل تصدیق اور پروفائل ویریفکیشن",
              bullets =
                listOf(
                  "موبائل OTP کی تصدیق اور پیشہ ورانہ ویریفکیشن الگ مراحل ہیں۔ جہاں شناختی دستاویزات، سرٹیفکیٹس یا اضافی ثبوت درکار ہوں، وہاں فراہم کردہ ہدایات کے مطابق معلومات جمع کروائیں۔",
                  "ایڈمن کی جانچ کے بعد آپ کی ویریفکیشن کی حیثیت اپ ڈیٹ کی جا سکتی ہے۔ Verified Badge صرف منظوری کے بعد ظاہر ہونا چاہیے۔",
                ),
            ),
          ),
      ),
      GuideSection(
        numberLabel = "6",
        title = "ہوم اسکرین پر سروس کیٹیگریز",
        paragraphs =
          listOf(
            "SkillConnect میں مختلف شعبوں کی خدمات کو گروپس میں تقسیم کیا گیا ہے تاکہ صارفین آسانی سے اپنی ضرورت کے مطابق ماہر افراد تلاش کر سکیں۔",
          ),
        subGroups =
          listOf(
            GuideSubGroup(
              heading = "1. Home & Technical Services",
              chips =
                listOf(
                  "Electrician",
                  "Mechanic",
                  "Plumber",
                  "Carpenter",
                  "Painter",
                  "AC Technician",
                  "Mobile Repair",
                  "Generator Technician",
                  "Lift Technician",
                ),
            ),
            GuideSubGroup(
              heading = "2. Solar & Electrical Systems",
              chips = listOf("Solar Technician", "Solar Installer", "Electrical Services"),
              bullets = listOf("دیگر متعلقہ سولر اور الیکٹریکل خدمات"),
            ),
            GuideSubGroup(
              heading = "3. IT & Security Services",
              chips =
                listOf(
                  "IT Expert",
                  "CCTV Expert",
                  "CCTV Installer",
                  "Network Technician",
                  "Application Repair",
                ),
              bullets = listOf("دیگر متعلقہ آئی ٹی اور سکیورٹی خدمات"),
            ),
            GuideSubGroup(
              heading = "4. Construction & Engineering",
              chips =
                listOf(
                  "Civil Engineer",
                  "Architect",
                  "Welder",
                  "Construction Workers",
                  "General Labour",
                ),
              bullets = listOf("دیگر تعمیراتی اور انجینئرنگ خدمات"),
            ),
            GuideSubGroup(
              heading = "5. Education & Tutors",
              chips = listOf("Teachers", "Home Tutors"),
              bullets = listOf("مختلف مضامین کے اساتذہ", "دیگر تعلیمی خدمات"),
            ),
            GuideSubGroup(
              heading = "6. Gardening & Outdoor Services",
              chips = listOf("Gardener"),
              bullets = listOf("باغبانی کی خدمات", "لان اور پودوں کی دیکھ بھال", "دیگر آؤٹ ڈور خدمات"),
            ),
            GuideSubGroup(
              heading = "7. Shops & Local Suppliers",
              chips = listOf("Mineral Water Shop"),
              bullets = listOf("پانی کی فراہمی", "مقامی دکانیں اور سپلائرز", "دیگر مقامی خدمات"),
            ),
            GuideSubGroup(
              heading = "8. Automotive Services",
              bullets = listOf("گاڑیوں کی مرمت", "آٹو مکینک", "دیگر متعلقہ آٹوموٹیو خدمات"),
            ),
            GuideSubGroup(
              heading = "9. Printing & Advertising Services",
              body = "اس کیٹیگری میں پرنٹنگ، ڈیزائننگ اور اشتہارات سے متعلق خدمات شامل ہیں:",
              chips =
                listOf(
                  "Visiting Cards",
                  "Brochures",
                  "Pamphlets",
                  "Panaflex Printing",
                  "Neon Signs",
                  "Receipt Books",
                  "Letterheads",
                  "Flex & Banner Printing",
                  "Stickers & Labels",
                  "Invitation Cards",
                  "Posters",
                  "Graphic Designing",
                  "Digital Printing",
                  "Screen Printing",
                ),
            ),
            GuideSubGroup(
              heading = "10. Legal Advocate Services",
              body = "اس کیٹیگری میں مختلف قانونی شعبوں سے متعلق وکلاء اور ایڈووکیٹس کی خدمات شامل ہیں:",
              chips =
                listOf(
                  "Civil Law",
                  "Criminal Law",
                  "Family Law",
                  "Divorce & Khula",
                  "Property Law",
                  "Rent & Tenancy Law",
                  "Corporate Law",
                  "Tax Law",
                  "Labour Law",
                  "Banking Law",
                  "Consumer Law",
                  "Constitutional Law",
                  "Cyber Crime Law",
                  "Immigration Law",
                  "Intellectual Property",
                  "Legal Documentation",
                  "Court Representation",
                  "Legal Consultation",
                ),
              footerNote =
                "قانونی خدمات فراہم کرنے والے ایڈووکیٹس اپنی متعلقہ مہارت، تجربہ اور بار کونسل کی رجسٹریشن کی معلومات درج کریں گے۔ ان کی اسناد اور پیشہ ورانہ حیثیت کی جانچ ایڈمن کے ذریعے کی جا سکتی ہے۔",
            ),
          ),
      ),
      GuideSection(
        numberLabel = "7",
        title = "My Profile",
        paragraphs =
          listOf(
            "Profile سیکشن میں صارف اپنی ذاتی معلومات دیکھ اور اپ ڈیٹ کر سکتا ہے۔",
            "اس حصے میں دستیاب سہولیات میں شامل ہو سکتی ہیں:",
          ),
        bullets =
          listOf(
            "نام اور پروفائل تصویر",
            "ای میل اور موبائل نمبر",
            "شہر اور علاقہ",
            "اکاؤنٹ کی معلومات",
            "پروفائل میں ترمیم",
            "سروس فراہم کرنے والے کی معلومات",
            "اکاؤنٹ اور سبسکرپشن کی تفصیلات",
          ),
      ),
      GuideSection(
        numberLabel = "8",
        title = "Professional Profile",
        paragraphs = listOf("سروس فراہم کرنے والے اپنی پیشہ ورانہ پروفائل میں درج ذیل معلومات شامل کر سکتے ہیں:"),
        bullets =
          listOf(
            "منتخب کردہ سروس کیٹیگریز",
            "مہارت اور تجربہ",
            "خدمات کی تفصیل",
            "کام کے چارجز",
            "سروس کا علاقہ",
            "دستیابی",
            "متعلقہ تصاویر یا سرٹیفکیٹس، جہاں ضروری ہوں",
          ),
        highlightNote =
          "صارفین آپ کی دستیاب عوامی پروفائل دیکھ کر اپنی ضرورت کے مطابق آپ کا انتخاب کر سکتے ہیں۔",
      ),
      GuideSection(
        numberLabel = "9",
        title = "Advocate Profile & Verification",
        paragraphs =
          listOf(
            "Legal Advocate Services کے تحت رجسٹر ہونے والے افراد کو اپنی قانونی مہارت اور پیشہ ورانہ معلومات درست طریقے سے درج کرنی چاہئیں۔",
            "ان میں شامل ہو سکتے ہیں:",
          ),
        bullets =
          listOf(
            "ایڈووکیٹ کا مکمل نام",
            "متعلقہ قانونی شعبے",
            "Bar Council Enrolment Number",
            "متعلقہ صوبائی بار کونسل",
            "Bar Association کی معلومات، جہاں قابل اطلاق ہوں",
            "قانونی شعبے میں تجربہ",
            "دفتر کا پتہ",
            "مشاورت کی دستیابی",
            "مشاورت کے چارجز",
            "متعلقہ اسناد اور دستاویزات",
          ),
        highlightNote =
          "ایڈمن کی منظوری کے بعد ہی متعلقہ Verified Badge جاری کیا جا سکتا ہے۔ SkillConnect ایڈووکیٹس اور صارفین کے درمیان رابطے کا پلیٹ فارم ہے۔ قانونی خدمات اور مشورے متعلقہ آزاد پیشہ ور افراد فراہم کرتے ہیں۔",
      ),
      GuideSection(
        numberLabel = "10",
        title = "Service Booking",
        paragraphs = listOf("اگر آپ کو کسی سروس کی ضرورت ہے تو:"),
        bullets =
          listOf(
            "ہوم اسکرین پر اپنی مطلوبہ کیٹیگری منتخب کریں۔",
            "متعلقہ سروس یا ذیلی کیٹیگری منتخب کریں۔",
            "دستیاب سروس فراہم کرنے والوں کی فہرست دیکھیں۔",
            "پروفائل، تجربہ، ریٹنگ، دستیابی اور دیگر معلومات کا جائزہ لیں۔",
            "اپنی ضرورت کے مطابق سروس فراہم کرنے والے کو منتخب کریں۔",
            "بکنگ کی درخواست جمع کروائیں۔",
          ),
        highlightNote =
          "بکنگ کی درخواست متعلقہ سروس فراہم کرنے والے تک پہنچے گی۔ بکنگ کی تصدیق اور اگلے مراحل ایپ میں دکھائی جانے والی حیثیت کے مطابق ہوں گے۔",
      ),
      GuideSection(
        numberLabel = "11",
        title = "My Bookings",
        paragraphs =
          listOf(
            "Bookings سیکشن میں صارف اپنی بکنگز دیکھ سکتا ہے۔",
            "اس میں بکنگ کی موجودہ حیثیت کے مطابق معلومات دکھائی جا سکتی ہیں، مثلاً:",
          ),
        chips =
          listOf(
            "Requested / Pending",
            "Accepted",
            "On the Way",
            "In Progress",
            "Completed",
            "Cancelled / Rejected",
          ),
        highlightNote = "صارف اپنی بکنگ کی تفصیلات اور دستیاب اپ ڈیٹس دیکھ سکتا ہے۔",
      ),
      GuideSection(
        numberLabel = "12",
        title = "Provider Booking Management",
        paragraphs = listOf("سروس فراہم کرنے والے اپنی موصول ہونے والی بکنگز کو Manage کر سکتے ہیں۔ وہ:"),
        bullets =
          listOf(
            "نئی بکنگ کی درخواست دیکھ سکتے ہیں۔",
            "درخواست قبول یا مسترد کر سکتے ہیں۔",
            "کام کی پیش رفت اپ ڈیٹ کر سکتے ہیں۔",
            "کام مکمل ہونے کی حیثیت درج کر سکتے ہیں۔",
            "متعلقہ بکنگ کی تفصیلات دیکھ سکتے ہیں۔",
          ),
        highlightNote =
          "بکنگ کی حیثیت درست طریقے سے اپ ڈیٹ کرنا ضروری ہے تاکہ صارف کو کام کی پیش رفت معلوم ہو سکے۔",
      ),
      GuideSection(
        numberLabel = "13",
        title = "My Subscription – Free Account",
        paragraphs =
          listOf(
            "SkillConnect پر نئے رجسٹرڈ صارف یا سروس فراہم کرنے والے کے لیے Free Account کی سہولت رکھی گئی ہے۔",
          ),
        subGroups =
          listOf(
            GuideSubGroup(
              heading = "Free Account",
              bullets =
                listOf(
                  "نئے اکاؤنٹ کو خودکار طور پر Free Plan دیا جاتا ہے۔",
                  "Free Account میں 5 Calls / 5 Bookings کی حد مقرر ہے۔",
                  "مزید بکنگز کے لیے مستقبل میں دستیاب Upgrade Plan استعمال کرنا ہوگا۔",
                ),
            ),
            GuideSubGroup(
              heading = "ابتدائی چھ ماہ کی سہولت",
              bullets =
                listOf(
                  "SkillConnect کے آغاز کے پہلے چھ ماہ سروس فراہم کرنے والے افراد کے لیے رجسٹریشن مفت رکھنے کا منصوبہ ہے۔",
                  "Paid یا Charged Plan کی تفصیلات اور قیمتوں کا اعلان باضابطہ طور پر کیا جائے گا۔",
                ),
            ),
          ),
        highlightNote =
          "اہم: اکاؤنٹ کی بکنگ حد اور اپ گریڈ کی سہولت ایپ میں موجود اصل سبسکرپشن پالیسی کے مطابق ہوگی۔",
      ),
      GuideSection(
        numberLabel = "14",
        title = "Map & Location",
        paragraphs =
          listOf(
            "Map سیکشن کے ذریعے صارف اپنے علاقے میں دستیاب سروس فراہم کرنے والوں کو تلاش کر سکتا ہے۔",
          ),
        bullets =
          listOf(
            "سروس فراہم کرنے والے اپنی لوکیشن اور دستیابی کی معلومات فراہم کر سکتے ہیں۔",
            "اپنی لوکیشن کی اجازت صرف ضرورت کے مطابق دیں۔",
            "لوکیشن شیئر کرنے سے پہلے ایپ کی اجازت اور پرائیویسی معلومات پڑھیں۔",
            "صارفین کو عوامی پروفائل میں صرف مناسب اور محفوظ لوکیشن معلومات دکھائی جانی چاہئیں۔",
            "لوکیشن کی دستیابی موبائل کی اجازتوں اور انٹرنیٹ کنکشن پر منحصر ہو سکتی ہے۔",
          ),
      ),
      GuideSection(
        numberLabel = "15",
        title = "Notifications",
        paragraphs = listOf("Notifications کے ذریعے صارفین کو اہم اپ ڈیٹس موصول ہو سکتی ہیں، مثلاً:"),
        bullets =
          listOf(
            "نئی بکنگ کی درخواست",
            "بکنگ قبول یا مسترد ہونے کی اطلاع",
            "بکنگ کی حیثیت میں تبدیلی",
            "سپورٹ سے متعلق اپ ڈیٹس",
            "اکاؤنٹ اور ویریفکیشن سے متعلق اطلاعات",
          ),
      ),
      GuideSection(
        numberLabel = "16",
        title = "Ratings & Reviews",
        paragraphs =
          listOf(
            "سروس مکمل ہونے کے بعد صارف اپنے تجربے کے مطابق سروس فراہم کرنے والے کو ریٹنگ اور جائزہ دے سکتا ہے۔",
          ),
        bullets =
          listOf(
            "اپنے حقیقی تجربے کی بنیاد پر ریٹنگ دیں۔",
            "جائزے میں مناسب اور درست الفاظ استعمال کریں۔",
            "کسی دوسرے شخص کے خلاف غلط یا گمراہ کن معلومات نہ لکھیں۔",
            "ریٹنگز دوسرے صارفین کو بہتر سروس فراہم کرنے والے کا انتخاب کرنے میں مدد دیتی ہیں۔",
          ),
      ),
      GuideSection(
        numberLabel = "17",
        title = "Provider Verification",
        paragraphs =
          listOf(
            "سروس فراہم کرنے والے کی ویریفکیشن کا مقصد صارفین کا اعتماد بہتر بنانا ہے۔",
            "جہاں ضروری ہو، سروس فراہم کرنے والے سے شناختی معلومات، موبائل تصدیق، سرٹیفکیٹس یا دیگر متعلقہ دستاویزات طلب کی جا سکتی ہیں۔",
            "ویریفکیشن کی حیثیت ایپ میں دکھائی جا سکتی ہے:",
          ),
        chips = listOf("Pending", "Approved / Verified", "Rejected"),
        highlightNote = "صرف ایڈمن کی منظوری سے متعلقہ Verified Badge جاری کیا جانا چاہیے۔",
      ),
      GuideSection(
        numberLabel = "18",
        title = "Availability & Location",
        paragraphs = listOf("سروس فراہم کرنے والے اپنی دستیابی کی معلومات اپ ڈیٹ کر سکتے ہیں۔"),
        bullets =
          listOf(
            "Available ہونے کی صورت میں صارفین آپ کی پروفائل تلاش کر سکتے ہیں۔",
            "Unavailable ہونے پر اپنی دستیابی تبدیل کریں۔",
            "اپنی سروس کا درست علاقہ منتخب کریں۔",
            "لوکیشن کی اجازت اور پرائیویسی کا خیال رکھیں۔",
          ),
      ),
      GuideSection(
        numberLabel = "19",
        title = "Help & Support",
        paragraphs =
          listOf(
            "اگر آپ کو ایپ استعمال کرنے میں کوئی مسئلہ پیش آئے تو Support سیکشن استعمال کریں۔",
            "آپ اپنی شکایت یا سوال درج کر سکتے ہیں اور دستیاب سہولت کے مطابق:",
          ),
        bullets =
          listOf(
            "تحریری پیغام بھیج سکتے ہیں۔",
            "وائس میسج بھیج سکتے ہیں۔",
            "تصویر یا اسکرین شاٹ منسلک کر سکتے ہیں۔",
            "متعلقہ فائل یا دستاویز بھیج سکتے ہیں۔",
          ),
        subGroups =
          listOf(
            GuideSubGroup(
              heading = "آپ کی درخواست کی حیثیت Support سیکشن میں دکھائی جا سکتی ہے، مثلاً:",
              chips = listOf("Open", "Pending", "Resolved"),
              footerNote = "SkillConnect کی سپورٹ ٹیم آپ کی درخواست کا جائزہ لے گی۔",
            ),
          ),
      ),
      GuideSection(
        numberLabel = "20",
        title = "Settings",
        paragraphs = listOf("Settings میں اکاؤنٹ، قانونی معلومات اور دیگر اہم سہولیات دستیاب ہوں گی۔"),
        featureItems =
          listOf(
            GuideFeatureItem(
              "Privacy Policy",
              "یہ دستاویز بتاتی ہے کہ SkillConnect آپ کی ذاتی معلومات، لوکیشن، بکنگ، رابطے اور دیگر متعلقہ ڈیٹا کو کس طرح استعمال اور محفوظ کرتا ہے۔",
            ),
            GuideFeatureItem(
              "Terms & Conditions",
              "اس میں ایپ استعمال کرنے کے بنیادی اصول، صارفین اور سروس فراہم کرنے والوں کی ذمہ داریاں اور پلیٹ فارم کے قواعد شامل ہیں۔",
            ),
            GuideFeatureItem(
              "Terms of Service",
              "اس حصے میں پلیٹ فارم کی خدمات، بکنگ کے طریقہ کار اور خدمات کے استعمال سے متعلق شرائط بیان کی جائیں گی۔",
            ),
            GuideFeatureItem(
              "Help & Support",
              "کسی بھی مسئلے یا سوال کے لیے سپورٹ ٹیم سے رابطہ کریں۔",
            ),
            GuideFeatureItem(
              "Delete Account",
              "اگر آپ اپنا اکاؤنٹ ختم کرنا چاہتے ہیں تو Delete Account کے ذریعے درخواست دے سکتے ہیں۔ اکاؤنٹ اور متعلقہ ڈیٹا کو حذف کرنے کا عمل قابل اطلاق قانونی اور ڈیٹا برقرار رکھنے کی ضروریات کے مطابق ہوگا۔",
            ),
            GuideFeatureItem(
              "About SkillConnect",
              "یہاں SkillConnect کا تعارف، مقصد اور پلیٹ فارم کے بارے میں بنیادی معلومات دستیاب ہوں گی۔",
            ),
          ),
      ),
      GuideSection(
        numberLabel = "21",
        title = "User Responsibilities",
        paragraphs = listOf("تمام صارفین اور سروس فراہم کرنے والوں کو درج ذیل اصولوں پر عمل کرنا چاہیے:"),
        bullets =
          listOf(
            "درست ذاتی اور رابطے کی معلومات فراہم کریں۔",
            "کسی دوسرے شخص کی شناخت استعمال نہ کریں۔",
            "غلط یا گمراہ کن معلومات درج نہ کریں۔",
            "دوسرے صارفین کے ساتھ مناسب رویہ اختیار کریں۔",
            "بکنگ اور رابطے کے معاملات میں ذمہ داری کا مظاہرہ کریں۔",
            "پلیٹ فارم کو غیر قانونی یا نقصان دہ سرگرمیوں کے لیے استعمال نہ کریں۔",
          ),
      ),
      GuideSection(
        numberLabel = "22",
        title = "Complaints & Disputes",
        paragraphs =
          listOf(
            "اگر کسی بکنگ، سروس یا صارف کے رویے سے متعلق مسئلہ پیش آئے تو Support کے ذریعے شکایت درج کروائیں۔",
            "شکایت میں مسئلے کی واضح تفصیل اور متعلقہ ثبوت فراہم کریں۔",
            "SkillConnect دستیاب معلومات کی بنیاد پر شکایت کا جائزہ لے سکتا ہے۔ تاہم، پلیٹ فارم ہر تنازعے کے نتیجے یا آزاد سروس فراہم کرنے والے کے کام کی ضمانت نہیں دیتا۔",
          ),
      ),
      GuideSection(
        numberLabel = "23",
        title = "Privacy & Data Protection",
        paragraphs = listOf("SkillConnect استعمال کرتے وقت اپنی ذاتی معلومات کی حفاظت کا خیال رکھیں:"),
        bullets =
          listOf(
            "اپنا پاس ورڈ کسی دوسرے شخص کو نہ بتائیں۔",
            "OTP کسی کے ساتھ شیئر نہ کریں۔",
            "صرف ضروری معلومات فراہم کریں۔",
            "اپنی لوکیشن شیئر کرنے کی اجازت سمجھ کر دیں۔",
            "شناختی دستاویزات صرف ایپ کے متعلقہ اور محفوظ تصدیقی عمل کے ذریعے جمع کروائیں۔",
          ),
        highlightNote = "مزید معلومات کے لیے ایپ میں موجود Privacy Policy پڑھیں۔",
      ),
      GuideSection(
        numberLabel = "24",
        title = "Independent Service Providers",
        paragraphs =
          listOf(
            "SkillConnect ایک رابطہ اور بکنگ پلیٹ فارم ہے جو صارفین کو مختلف شعبوں کے آزاد سروس فراہم کرنے والوں سے ملاتا ہے۔",
            "الیکٹریشن، پلمبر، مکینک، انجینئر، ایڈووکیٹ اور دیگر پیشہ ور افراد اپنی خدمات خود فراہم کرتے ہیں۔",
            "صارفین کو کسی بھی سروس کی بکنگ سے پہلے متعلقہ فرد کا تجربہ، پروفائل، چارجز اور دستیابی دیکھ لینی چاہیے۔",
          ),
      ),
      GuideSection(
        numberLabel = "25",
        title = "Account Suspension",
        paragraphs =
          listOf(
            "اگر کوئی صارف یا سروس فراہم کرنے والا پلیٹ فارم کے قواعد کی خلاف ورزی کرے، غلط معلومات فراہم کرے یا غیر مناسب سرگرمی میں ملوث ہو تو SkillConnect متعلقہ اکاؤنٹ کا جائزہ لے سکتا ہے اور قابل اطلاق پالیسی کے مطابق کارروائی کر سکتا ہے۔",
          ),
      ),
      GuideSection(
        numberLabel = "26",
        title = "App Availability & Updates",
        paragraphs =
          listOf(
            "SkillConnect کی سہولیات انٹرنیٹ، موبائل ڈیوائس، لوکیشن کی اجازتوں اور سسٹم کی دستیابی پر منحصر ہو سکتی ہیں۔",
            "ایپ میں وقتاً فوقتاً نئی سہولیات، سروس کیٹیگریز اور بہتریاں شامل کی جا سکتی ہیں۔",
            "صارفین کو بہتر تجربے کے لیے ایپ کا تازہ ورژن استعمال کرنا چاہیے۔",
          ),
      ),
      GuideSection(
        numberLabel = "27",
        title = "SkillConnect کا مقصد",
        paragraphs =
          listOf(
            "SkillConnect کا بنیادی مقصد پاکستان میں ہنر مند افراد اور خدمات کی تلاش کرنے والے صارفین کے درمیان رابطے کو آسان بنانا ہے۔ ہم چاہتے ہیں کہ:",
          ),
        bullets =
          listOf(
            "ہنر مند افراد کو اپنی مہارت دکھانے کا موقع ملے۔",
            "صارفین کو اپنی ضرورت کے مطابق سروس فراہم کرنے والے مل سکیں۔",
            "مختلف پیشہ ورانہ شعبوں کو ایک ہی پلیٹ فارم پر جگہ ملے۔",
            "مقامی سطح پر خدمات کی تلاش اور بکنگ آسان ہو۔",
          ),
        tagline =
          "SkillConnect – Find • Hire • Get It Done\nاپنی مہارت کو دنیا کے سامنے لائیں اور اپنی مطلوبہ سروس آسانی سے تلاش کریں۔",
      ),
    )
}
