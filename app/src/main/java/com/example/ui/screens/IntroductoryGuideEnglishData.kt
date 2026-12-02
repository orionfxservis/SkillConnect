package com.example.ui.screens

object IntroductoryGuideEnglishContent {
  const val WINDOW_TITLE = "SkillConnect – Complete Introductory Guide"
  const val WINDOW_SUBTITLE = "Find • Hire • Get It Done"

  val sections: List<GuideSection> =
    listOf(
      GuideSection(
        numberLabel = "Intro",
        title = "What is SkillConnect?",
        paragraphs =
          listOf(
            "SkillConnect is a mobile application where users can search for skilled experts and service providers across various fields according to their needs, view their profiles, and book the required service.",
            "The purpose of this app is to make communication easy between customers and skilled professionals so people can access qualified and experienced service providers in their area.",
          ),
        tagline = "SkillConnect – Find • Hire • Get It Done",
      ),
      GuideSection(
        numberLabel = "1",
        title = "Opening the App & Home Screen",
        paragraphs =
          listOf("When you open SkillConnect, you will see the Home Screen with these key options:"),
        featureItems =
          listOf(
            GuideFeatureItem("Register Now", "To create a new account or sign in."),
            GuideFeatureItem("Location", "To choose your city or neighborhood."),
            GuideFeatureItem("Current Location", "To detect your current GPS location."),
            GuideFeatureItem("Search Bar", "To search for a required service or professional."),
            GuideFeatureItem("Registered Skill Persons", "To view the total count of registered skilled providers in the app."),
            GuideFeatureItem("Service Categories", "To select from different service sectors."),
            GuideFeatureItem("Promotional Banners", "To view updates about service providers and announcements."),
          ),
        subGroups =
          listOf(
            GuideSubGroup(
              heading = "At the bottom of the screen, there are five core sections:",
              chips = listOf("Home", "Map", "Bookings", "Support", "Profile"),
            ),
          ),
      ),
      GuideSection(
        numberLabel = "2",
        title = "Creating a New Account (Register Now)",
        paragraphs =
          listOf(
            "Tap the red Register Now button at the top of the Home Screen.",
            "This button takes you to the Login / Sign Up page.",
            "If you are already registered, choose Login. If you are using SkillConnect for the first time, choose Sign Up.",
          ),
        subGroups =
          listOf(
            GuideSubGroup(heading = "First-Time Registration Steps"),
            GuideSubGroup(
              heading = "Step 1: Enter Your Email",
              bullets =
                listOf(
                  "Enter a valid and active email address.",
                  "The app will send a Verification Code to the email address you provided.",
                ),
            ),
            GuideSubGroup(
              heading = "Step 2: Email Verification",
              bullets =
                listOf(
                  "Check your email inbox for the verification code.",
                  "Enter this code in the app.",
                  "Once the code is verified successfully, proceed to the next step.",
                ),
            ),
            GuideSubGroup(
              heading = "Step 3: Create Password",
              bullets =
                listOf(
                  "Create a strong password for your account.",
                  "Enter the password to complete your registration.",
                ),
            ),
            GuideSubGroup(
              heading = "Step 4: Login",
              bullets =
                listOf(
                  "After completing registration, sign in with your email and password.",
                  "Once logged in, you can complete your profile details.",
                ),
            ),
          ),
        highlightNote =
          "Important: Email verification and mobile number verification are two separate steps. Sending a code to email verifies email ownership, while mobile number verification is completed via OTP.",
      ),
      GuideSection(
        numberLabel = "3",
        title = "Login",
        bullets =
          listOf(
            "If you already have an account on SkillConnect, choose Login.",
            "Enter your registered email address.",
            "Enter your password.",
            "Tap the Login button.",
            "If you forget your password, use the Forgot Password option to reset and recover access.",
          ),
      ),
      GuideSection(
        numberLabel = "4",
        title = "Complete Your Profile",
        paragraphs =
          listOf(
            "After signing in successfully, the system prompts you to enter your required profile information.",
            "Customers fill in basic contact details, while service providers also enter professional details.",
          ),
        subGroups =
          listOf(
            GuideSubGroup(
              heading = "Information may include:",
              bullets =
                listOf(
                  "Full name",
                  "Email address",
                  "Mobile number",
                  "City and service area",
                  "Profile photo",
                  "Account or service type",
                  "Other required basic details",
                ),
            ),
            GuideSubGroup(
              heading = "Mobile OTP Verification",
              bullets =
                listOf(
                  "Enter your active mobile number.",
                  "The system sends an OTP to your number.",
                  "Enter the received OTP in the app.",
                  "After verification, your mobile number is marked Verified.",
                ),
              footerNote = "Provide an accurate mobile number so you can be contacted for bookings and updates.",
            ),
          ),
      ),
      GuideSection(
        numberLabel = "5",
        title = "Registering as a Service Provider",
        paragraphs =
          listOf(
            "If you have expertise as an Electrician, Plumber, Mechanic, Solar Technician, Advocate, or in another trade, you can build your professional profile on SkillConnect.",
            "Go to Profile or the Provider Registration (Pro Hub) section and complete your provider details.",
          ),
        subGroups =
          listOf(
            GuideSubGroup(
              heading = "You may be asked to provide:",
              bullets =
                listOf(
                  "Name and contact details",
                  "Service category selection",
                  "Relevant skill or subcategory selection",
                  "Years of work experience",
                  "Description of skills and services",
                  "Service area",
                  "Availability hours & working days",
                  "Service charges / visit rates",
                  "Profile photo",
                  "Relevant certificates or experience proof, where required",
                ),
              footerNote =
                "Enter accurate information matching your real skills and experience. Do not list skills or qualifications you do not hold.",
            ),
            GuideSubGroup(
              heading = "Mobile OTP & Profile Verification",
              bullets =
                listOf(
                  "Mobile OTP verification and professional verification are separate steps. Where identity documents, certificates, or additional proof are requested, submit them following the instructions.",
                  "After Admin review, your verification status may be updated. The Verified Badge appears only after approval.",
                ),
            ),
          ),
      ),
      GuideSection(
        numberLabel = "6",
        title = "Service Categories on Home Screen",
        paragraphs =
          listOf(
            "Services on SkillConnect are organized into clear groups so customers can quickly find the right professional:",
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
              bullets = listOf("Other related solar and electrical services"),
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
              bullets = listOf("Other related IT and security services"),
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
              bullets = listOf("Other construction and engineering services"),
            ),
            GuideSubGroup(
              heading = "5. Education & Tutors",
              chips = listOf("Teachers", "Home Tutors"),
              bullets = listOf("Subject teachers & academic tutors", "Other educational services"),
            ),
            GuideSubGroup(
              heading = "6. Gardening & Outdoor Services",
              chips = listOf("Gardener"),
              bullets = listOf("Gardening services", "Lawn & plant care", "Other outdoor services"),
            ),
            GuideSubGroup(
              heading = "7. Shops & Local Suppliers",
              chips = listOf("Mineral Water Shop"),
              bullets = listOf("Drinking water delivery", "Local shops & suppliers", "Other local services"),
            ),
            GuideSubGroup(
              heading = "8. Automotive Services",
              bullets = listOf("Vehicle repair", "Auto mechanics", "Other automotive services"),
            ),
            GuideSubGroup(
              heading = "9. Printing & Advertising Services",
              body = "Includes printing, graphic design, and advertising services:",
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
              body = "Includes legal specialists and Advocates across major practice areas:",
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
                "Advocates offering legal services provide their practice areas, experience, and Bar Council registration details. Their credentials and professional status may be verified by Admin.",
            ),
          ),
      ),
      GuideSection(
        numberLabel = "7",
        title = "My Profile",
        paragraphs = listOf("In the Profile section, users can view and update their personal information, including:"),
        bullets =
          listOf(
            "Name and profile photo",
            "Email and mobile number",
            "City and service area",
            "Account details",
            "Editing profile information",
            "Service provider information",
            "Account and subscription details",
          ),
      ),
      GuideSection(
        numberLabel = "8",
        title = "Professional Profile",
        paragraphs = listOf("Service providers can include the following details on their professional profile:"),
        bullets =
          listOf(
            "Selected service categories",
            "Skills and work experience",
            "Service description",
            "Service charges / visit rates",
            "Service area",
            "Availability",
            "Relevant portfolio photos or certificates, where required",
          ),
        highlightNote =
          "Customers can view your public profile and choose you based on their service requirements.",
      ),
      GuideSection(
        numberLabel = "9",
        title = "Advocate Profile & Verification",
        paragraphs =
          listOf(
            "Professionals registering under Legal Advocate Services must accurately enter their legal expertise and credentials, which may include:",
          ),
        bullets =
          listOf(
            "Advocate full name",
            "Legal practice areas",
            "Bar Council Enrolment Number",
            "Provincial Bar Council",
            "Bar Association details, where applicable",
            "Years of legal experience",
            "Chamber / Office address",
            "Consultation availability",
            "Consultation fees",
            "Supporting credentials and documents",
          ),
        highlightNote =
          "A Verified Badge is issued only after Admin review and approval. SkillConnect connects Advocates and clients; legal advice and services are provided independently by the respective Advocate.",
      ),
      GuideSection(
        numberLabel = "10",
        title = "Service Booking",
        paragraphs = listOf("When you need a service:"),
        bullets =
          listOf(
            "Choose your required category on the Home Screen.",
            "Select the relevant service or subcategory.",
            "Browse available service providers nearby.",
            "Review their profile, experience, ratings, availability, and charges.",
            "Select the provider that best fits your needs.",
            "Submit a booking request.",
          ),
        highlightNote =
          "Your booking request is delivered to the selected provider. Confirmation and job updates follow the live booking statuses shown in the app.",
      ),
      GuideSection(
        numberLabel = "11",
        title = "My Bookings",
        paragraphs = listOf("In the Bookings section, you can track your service requests and live status updates:"),
        chips =
          listOf(
            "Requested / Pending",
            "Accepted",
            "On the Way",
            "In Progress",
            "Completed",
            "Cancelled / Rejected",
          ),
        highlightNote = "Users can view full booking details and live status updates at any time.",
      ),
      GuideSection(
        numberLabel = "12",
        title = "Provider Booking Management",
        paragraphs = listOf("Service providers can manage incoming bookings directly:"),
        bullets =
          listOf(
            "View new booking requests",
            "Accept or reject incoming requests",
            "Update live job progress status",
            "Mark completed jobs as Completed",
            "Review full booking details and client location",
          ),
        highlightNote = "Keeping booking status up to date helps customers track work progress smoothly.",
      ),
      GuideSection(
        numberLabel = "13",
        title = "My Subscription – Free Account",
        paragraphs =
          listOf(
            "SkillConnect provides a Free Account for newly registered users and service providers.",
          ),
        subGroups =
          listOf(
            GuideSubGroup(
              heading = "Free Account",
              bullets =
                listOf(
                  "New accounts receive the Free Plan automatically.",
                  "The Free Account carries a limit of 5 Calls / 5 Bookings where applicable.",
                  "Additional bookings can use future Upgrade Plans when enabled.",
                ),
            ),
            GuideSubGroup(
              heading = "Initial 6-Month Launch Benefit",
              bullets =
                listOf(
                  "During the first six months of SkillConnect's launch, registration for service providers is planned to remain free.",
                  "Any future paid plans and pricing will be announced officially.",
                ),
            ),
          ),
        highlightNote =
          "Important: Account booking limits and upgrades follow the active subscription policy inside the app.",
      ),
      GuideSection(
        numberLabel = "14",
        title = "Map & Location",
        paragraphs =
          listOf(
            "Use the Map section to discover available service providers around your location.",
          ),
        bullets =
          listOf(
            "Service providers can share their service location and live availability.",
            "Grant location permission only as needed.",
            "Review app permissions and privacy details before sharing location.",
            "Public profiles only display safe, appropriate area/location details.",
            "Location accuracy depends on device permissions and internet connectivity.",
          ),
      ),
      GuideSection(
        numberLabel = "15",
        title = "Notifications",
        paragraphs = listOf("Stay informed with important updates such as:"),
        bullets =
          listOf(
            "New booking requests",
            "Booking accepted or declined notices",
            "Live booking status changes",
            "Support conversation updates",
            "Account and verification alerts",
          ),
      ),
      GuideSection(
        numberLabel = "16",
        title = "Ratings & Reviews",
        paragraphs =
          listOf(
            "After a service is completed, customers can rate and review the service provider based on their real experience.",
          ),
        bullets =
          listOf(
            "Leave honest ratings based on actual service quality.",
            "Use respectful and accurate language in reviews.",
            "Do not post false or misleading statements about anyone.",
            "Reviews help other customers choose reliable professionals.",
          ),
      ),
      GuideSection(
        numberLabel = "17",
        title = "Provider Verification",
        paragraphs =
          listOf(
            "Provider verification builds trust and safety for customers.",
            "Where required, providers may be asked for identity verification, mobile verification, certificates, or supporting documents.",
            "Verification statuses displayed in the app include:",
          ),
        chips = listOf("Pending", "Approved / Verified", "Rejected"),
        highlightNote = "The Verified Badge is granted only after Admin approval.",
      ),
      GuideSection(
        numberLabel = "18",
        title = "Availability & Location",
        paragraphs = listOf("Service providers can update their live availability at any time:"),
        bullets =
          listOf(
            "When marked Available, customers can discover your profile.",
            "Switch to Unavailable whenever you are off duty.",
            "Select your accurate service area.",
            "Respect location permissions and user privacy.",
          ),
      ),
      GuideSection(
        numberLabel = "19",
        title = "Help & Support",
        paragraphs =
          listOf(
            "If you encounter any issue while using the app, open the Support section.",
            "You can submit your complaint or question using the available options:",
          ),
        bullets =
          listOf(
            "Send a written text message",
            "Attach a photo or screenshot",
            "Send a relevant PDF or document",
          ),
        subGroups =
          listOf(
            GuideSubGroup(
              heading = "Your support ticket status is shown directly in Support:",
              chips = listOf("Open", "Pending", "Resolved"),
              footerNote = "The SkillConnect Support Team will review and respond to your request.",
            ),
          ),
      ),
      GuideSection(
        numberLabel = "20",
        title = "Settings",
        paragraphs = listOf("Important account, legal, and support options are available under Settings:"),
        featureItems =
          listOf(
            GuideFeatureItem(
              "Privacy Policy",
              "Explains how SkillConnect collects, uses, and safeguards personal, location, booking, and contact data.",
            ),
            GuideFeatureItem(
              "Terms & Conditions",
              "Covers core platform rules, user and provider responsibilities, and acceptable use.",
            ),
            GuideFeatureItem(
              "Terms of Service",
              "Details service booking procedures, cancellations, and platform service responsibilities.",
            ),
            GuideFeatureItem(
              "Help & Support",
              "Contact the SkillConnect Support Team for any questions or assistance.",
            ),
            GuideFeatureItem(
              "Delete Account",
              "Submit a permanent account deletion request in accordance with applicable legal and retention policies.",
            ),
            GuideFeatureItem(
              "About SkillConnect",
              "View app version, developer details (Orion Fx), purpose, and platform information.",
            ),
          ),
      ),
      GuideSection(
        numberLabel = "21",
        title = "User Responsibilities",
        paragraphs = listOf("All customers and service providers must follow these guidelines:"),
        bullets =
          listOf(
            "Provide accurate personal and contact details.",
            "Never use another person's identity.",
            "Do not submit false or misleading information.",
            "Treat all users respectfully.",
            "Act responsibly in bookings and communications.",
            "Never use the platform for unlawful or harmful activities.",
          ),
      ),
      GuideSection(
        numberLabel = "22",
        title = "Complaints & Disputes",
        paragraphs =
          listOf(
            "If an issue arises regarding a booking, service, or user conduct, report it via Support.",
            "Provide a clear description of the issue along with relevant evidence.",
            "SkillConnect may review complaints based on available records; however, the platform does not guarantee the outcome of every dispute or work performed by independent providers.",
          ),
      ),
      GuideSection(
        numberLabel = "23",
        title = "Privacy & Data Protection",
        paragraphs = listOf("Protect your personal information while using SkillConnect:"),
        bullets =
          listOf(
            "Never share your password with anyone.",
            "Never share OTP codes with anyone.",
            "Provide only necessary details.",
            "Manage location permissions thoughtfully.",
            "Submit ID documents strictly through the app's secure verification workflow.",
          ),
        highlightNote = "Read the full Privacy Policy inside the app for complete details.",
      ),
      GuideSection(
        numberLabel = "24",
        title = "Independent Service Providers",
        paragraphs =
          listOf(
            "SkillConnect is a discovery and booking platform connecting customers with independent service providers.",
            "Electricians, plumbers, mechanics, engineers, Advocates, and other specialists provide their services independently.",
            "Customers should review a provider's profile, experience, charges, and availability before confirming a booking.",
          ),
      ),
      GuideSection(
        numberLabel = "25",
        title = "Account Suspension",
        paragraphs =
          listOf(
            "If any customer or service provider violates platform rules, provides false information, or engages in inappropriate activity, SkillConnect may review the account and take action under applicable policy.",
          ),
      ),
      GuideSection(
        numberLabel = "26",
        title = "App Availability & Updates",
        paragraphs =
          listOf(
            "SkillConnect features depend on internet access, mobile device compatibility, location permissions, and system availability.",
            "New features, service categories, and improvements may be added over time.",
            "Users should keep the app updated to the latest version for the best experience.",
          ),
      ),
      GuideSection(
        numberLabel = "27",
        title = "Purpose of SkillConnect",
        paragraphs =
          listOf(
            "SkillConnect's core mission is to simplify connections between skilled professionals and service seekers across Pakistan. We aim to ensure:",
          ),
        bullets =
          listOf(
            "Skilled workers get a trusted space to showcase their talent.",
            "Customers can easily find qualified service providers nearby.",
            "Diverse professions come together on one unified platform.",
            "Local service discovery and booking become fast and reliable.",
          ),
        tagline =
          "SkillConnect – Find • Hire • Get It Done\nShowcase your skills to the world and find the service you need with ease.",
      ),
    )
}
