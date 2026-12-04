package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.HelpOutline
import androidx.compose.material.icons.automirrored.rounded.OpenInNew
import androidx.compose.material.icons.rounded.Assignment
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.DeleteForever
import androidx.compose.material.icons.rounded.Description
import androidx.compose.material.icons.rounded.Info
import androidx.compose.material.icons.rounded.Language
import androidx.compose.material.icons.rounded.PersonRemove
import androidx.compose.material.icons.rounded.VerifiedUser
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalUriHandler
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.foundation.clickable
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Checkbox
import androidx.compose.material3.TextButton
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.TermsConsentTracker
import com.example.ui.theme.EmeraldContainer
import com.example.ui.theme.OnEmeraldContainer
import com.example.ui.theme.greenThemeTextFieldColors
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

object SkillConnectPlatformInfo {
  const val APP_NAME = "SkillConnect"
  const val APP_VERSION = "1.0"
  const val DEVELOPER_NAME = "Orion Fx / Orion Fx Services"
  const val PLATFORM_LABEL = "Android Mobile Application and Web-Based Admin Console"
  const val SUPPORT_EMAIL = "support@skillconnect.orionfx.net"
  const val WEBSITE_URL = "https://orionfxservis.github.io/SkillConnect/"
  const val HOSTED_PRIVACY_POLICY_URL =
    "https://orionfxservis.github.io/SkillConnect/privacy-policy.html"
  const val HOSTED_TERMS_CONDITIONS_URL =
    "https://orionfxservis.github.io/SkillConnect/terms-and-conditions.html"
  const val HOSTED_TERMS_SERVICE_URL =
    "https://orionfxservis.github.io/SkillConnect/terms-of-service.html"
  const val CURRENT_TERMS_VERSION = TermsConsentTracker.CURRENT_TERMS_VERSION
}

enum class SettingsDocumentType {
  PRIVACY_POLICY,
  TERMS_CONDITIONS,
  TERMS_SERVICE,
  DELETE_ACCOUNT,
  ABOUT,
}

data class DocumentSubSection(
  val heading: String,
  val paragraphs: List<String> = emptyList(),
  val bullets: List<String> = emptyList(),
  val highlightNote: String? = null,
)

data class DocumentSection(
  val heading: String,
  val paragraphs: List<String> = emptyList(),
  val bullets: List<String> = emptyList(),
  val numberedItems: List<String> = emptyList(),
  val subSections: List<DocumentSubSection> = emptyList(),
  val closingParagraphs: List<String> = emptyList(),
)

data class SkillConnectDocument(
  val type: SettingsDocumentType,
  val title: String,
  val subtitle: String,
  val lastUpdated: String,
  val summaryBanner: String,
  val metadataRows: List<Pair<String, String>> = emptyList(),
  val hostedUrl: String? = null,
  val hostedActionLabel: String? = null,
  val sections: List<DocumentSection>,
  val footerNote: String? = null,
)

object SkillConnectDocuments {
  fun getDocument(type: SettingsDocumentType): SkillConnectDocument =
    when (type) {
      SettingsDocumentType.PRIVACY_POLICY ->
        SkillConnectDocument(
          type = SettingsDocumentType.PRIVACY_POLICY,
          title = "Privacy Policy",
          subtitle = "How SkillConnect collects and protects your information",
          lastUpdated = "Effective Date: 29 November 2026",
          summaryBanner =
            "SkillConnect respects your privacy and is committed to protecting the personal information you share with us across our Android app and Web Admin Console.",
          metadataRows =
            listOf(
              "Effective Date" to "29 November 2026",
              "Application" to SkillConnectPlatformInfo.APP_NAME,
              "Developer / Operator" to SkillConnectPlatformInfo.DEVELOPER_NAME,
              "Platform" to SkillConnectPlatformInfo.PLATFORM_LABEL,
            ),
          hostedUrl = SkillConnectPlatformInfo.HOSTED_PRIVACY_POLICY_URL,
          hostedActionLabel = "Open Hosted Privacy Policy",
          sections =
            listOf(
              DocumentSection(
                heading = "1. Introduction",
                paragraphs =
                  listOf(
                    "Welcome to SkillConnect.",
                    "SkillConnect is a service-discovery and booking platform that connects customers with independent service providers and professionals, including technicians, skilled workers, and Advocates.",
                    "We respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains what information we collect, how we use it, when it may be shared, how we protect it, and what choices you have regarding your information.",
                    "This policy applies to:",
                  ),
                bullets =
                  listOf(
                    "Customers using the SkillConnect mobile application.",
                    "Technicians and service providers registering on SkillConnect.",
                    "Advocates and legal professionals using the platform.",
                    "Authorized administrators accessing the SkillConnect Admin Console.",
                    "Visitors interacting with our website or support services, where applicable.",
                  ),
                closingParagraphs =
                  listOf("By using SkillConnect, you acknowledge that you have read this Privacy Policy."),
              ),
              DocumentSection(
                heading = "2. Information We Collect",
                paragraphs =
                  listOf(
                    "Depending on how you use SkillConnect, we may collect the following categories of information."
                  ),
                subSections =
                  listOf(
                    DocumentSubSection(
                      heading = "2.1 Personal and Account Information",
                      paragraphs =
                        listOf("When you create an account or use our services, we may collect:"),
                      bullets =
                        listOf(
                          "Full name.",
                          "Mobile phone number.",
                          "Email address.",
                          "Profile photograph.",
                          "Firebase account identification (UID).",
                          "Account type or role, such as Customer, Service Provider, or Advocate.",
                          "Account creation date and account status.",
                        ),
                    ),
                    DocumentSubSection(
                      heading = "2.2 Service Provider Profile Information",
                      paragraphs =
                        listOf("If you register as a technician or service provider, we may collect:"),
                      bullets =
                        listOf(
                          "Professional name and profile details.",
                          "Selected service categories and skills.",
                          "Work experience and qualifications.",
                          "Service descriptions.",
                          "Consultation or service charges.",
                          "Working hours and availability.",
                          "Service location and service area.",
                          "Contact details.",
                          "Profile photographs and relevant professional information.",
                        ),
                      highlightNote =
                        "Some approved profile information may be displayed publicly so customers can find and contact service providers.",
                    ),
                    DocumentSubSection(
                      heading = "2.3 Advocate and Legal Professional Information",
                      paragraphs =
                        listOf(
                          "Advocates registering on SkillConnect may be asked to provide additional professional information, including:"
                        ),
                      bullets =
                        listOf(
                          "Bar Council enrolment number or registration details.",
                          "Province and relevant Bar Association.",
                          "Areas of legal practice.",
                          "Professional experience.",
                          "Office address and consultation availability.",
                          "Consultation charges.",
                          "Professional certificates or supporting documents.",
                        ),
                      highlightNote =
                        "These details may be reviewed by authorized SkillConnect administrators for professional verification. Verification documents are intended for administrative review and must not be displayed publicly without an appropriate reason and authorization.",
                    ),
                    DocumentSubSection(
                      heading = "2.4 Identity and Verification Documents",
                      paragraphs =
                        listOf(
                          "To verify service providers and professional accounts, SkillConnect may collect:"
                        ),
                      bullets =
                        listOf(
                          "CNIC number or other relevant identity information.",
                          "CNIC front and back photographs, where required.",
                          "Professional certificates.",
                          "Licences, registrations, and supporting documents.",
                          "Verification status and administrative remarks.",
                        ),
                      highlightNote =
                        "These documents are collected for account verification, fraud prevention, platform safety, and compliance purposes. Identity and verification documents are restricted to authorized personnel and are not intended for public profile display.",
                    ),
                    DocumentSubSection(
                      heading = "2.5 Location Information",
                      paragraphs =
                        listOf(
                          "SkillConnect uses location information to help customers discover nearby service providers and help providers manage their service availability.",
                          "Depending on the permissions granted and features used, we may collect:",
                        ),
                      bullets =
                        listOf(
                          "Approximate location.",
                          "Precise GPS coordinates.",
                          "Provider service location.",
                          "Location updates while a provider uses an enabled location-sharing feature.",
                          "Location-related information associated with a booking.",
                          "Use cases: find nearby service providers, display approximate provider locations, calculate distance between customers and providers, support service requests and bookings, and enable location-related features.",
                        ),
                      highlightNote =
                        "Your location is not intended to be publicly displayed as an exact private residential location. Public location displays should use an appropriately limited or approximate location. You can manage location permissions through your Android device settings; disabling location access may limit certain SkillConnect features. Background location access, if introduced or enabled, will require the relevant Android permissions and an appropriate explanation of its purpose.",
                    ),
                    DocumentSubSection(
                      heading = "2.6 Booking and Service Information",
                      paragraphs = listOf("When customers request services, we may collect:"),
                      bullets =
                        listOf(
                          "Customer and service provider account identifiers.",
                          "Booking details and selected service category.",
                          "Service description and customer instructions.",
                          "Booking date, time, and service location where needed.",
                          "Booking status and communication related to the booking.",
                          "Service completion and cancellation information.",
                          "Customer reviews and ratings.",
                        ),
                      highlightNote =
                        "This information helps us operate the booking system and maintain service records.",
                    ),
                    DocumentSubSection(
                      heading = "2.7 Payment and Subscription Information",
                      paragraphs =
                        listOf(
                          "If SkillConnect introduces or provides paid services, subscriptions, or booking-related charges, we may collect relevant transaction information, including:"
                        ),
                      bullets =
                        listOf(
                          "Payment amount and transaction reference.",
                          "Payment date and payment status.",
                          "Subscription plan.",
                          "Billing and payment history.",
                        ),
                      highlightNote =
                        "Payment card details, banking credentials, or other sensitive payment information should only be collected or processed where an actual payment integration requires it. Where third-party payment providers are used, their own privacy policies and terms may also apply.",
                    ),
                    DocumentSubSection(
                      heading = "2.8 Messages, Support Requests, and Attachments",
                      paragraphs =
                        listOf(
                          "When you contact SkillConnect support or communicate through supported in-app features, we may collect:"
                        ),
                      bullets =
                        listOf(
                          "Text messages.",
                          "Voice notes and audio recordings you submit.",
                          "Images and screenshots.",
                          "PDF documents and other permitted attachments.",
                          "Support conversation history and booking-related messages.",
                          "Complaint details, message timestamps, and delivery-related information.",
                        ),
                      highlightNote =
                        "This information is used to respond to requests, resolve complaints, provide customer support, and maintain relevant service records. Please avoid sharing unnecessary personal or confidential information in support conversations.",
                    ),
                    DocumentSubSection(
                      heading = "2.9 Device and Technical Information",
                      paragraphs =
                        listOf(
                          "To operate and maintain the application, we may process technical information such as:"
                        ),
                      bullets =
                        listOf(
                          "Device type and operating system.",
                          "Application version.",
                          "Firebase Cloud Messaging token.",
                          "Basic diagnostic and error information, where enabled.",
                          "Security and authentication-related information.",
                          "Technical logs required to troubleshoot problems.",
                        ),
                    ),
                  ),
              ),
              DocumentSection(
                heading = "3. How We Use Your Information",
                paragraphs =
                  listOf("SkillConnect may use collected information for the following purposes:"),
                numberedItems =
                  listOf(
                    "Creating and managing user accounts.",
                    "Authenticating users and securing account access.",
                    "Connecting customers with relevant service providers.",
                    "Displaying approved provider profiles and service categories.",
                    "Supporting location-based discovery and availability features.",
                    "Managing service bookings and booking communication.",
                    "Verifying technician, service provider, and Advocate credentials.",
                    "Processing subscriptions and payments, where applicable.",
                    "Managing complaints, reviews, and customer support.",
                    "Sending booking updates and service notifications.",
                    "Detecting suspicious activity, fraud, and misuse.",
                    "Maintaining platform security and improving performance.",
                    "Meeting applicable legal obligations.",
                    "Maintaining administrative and financial records.",
                  ),
                closingParagraphs =
                  listOf(
                    "We do not intend to use private identity documents or confidential verification information for public advertising or profile promotion."
                  ),
              ),
              DocumentSection(
                heading = "4. How Information Is Shared",
                paragraphs =
                  listOf(
                    "SkillConnect does not intend to sell users' personal information to third parties. Information may be shared in the following limited circumstances."
                  ),
                subSections =
                  listOf(
                    DocumentSubSection(
                      heading = "4.1 With Customers and Service Providers",
                      paragraphs =
                        listOf(
                          "When a customer uses SkillConnect to find or book a service, relevant information may be shared between the customer and the selected service provider."
                        ),
                      bullets =
                        listOf(
                          "A provider's approved public profile may be visible to customers.",
                          "A customer's service request and necessary booking details may be shared with the selected provider.",
                          "Relevant contact and service information may be made available to booking participants.",
                        ),
                      highlightNote =
                        "Private identity documents, verification photographs, and confidential administrative records are not intended to be publicly accessible.",
                    ),
                    DocumentSubSection(
                      heading = "4.2 With Authorized Administrators",
                      paragraphs =
                        listOf("Authorized SkillConnect administrators may access information necessary to:"),
                      bullets =
                        listOf(
                          "Manage user accounts and review provider verification requests.",
                          "Approve or reject professional registrations.",
                          "Manage bookings, complaints, and respond to support requests.",
                          "Review payments and subscriptions.",
                          "Maintain platform security and manage application content and settings.",
                        ),
                      highlightNote =
                        "Administrative access should be restricted according to assigned roles and business requirements.",
                    ),
                    DocumentSubSection(
                      heading = "4.3 With Technology and Service Providers",
                      paragraphs =
                        listOf(
                          "SkillConnect may use third-party technology services to operate the platform, including Google Firebase services:"
                        ),
                      bullets =
                        listOf(
                          "Firebase Authentication for account authentication.",
                          "Cloud Firestore for application data.",
                          "Firebase Storage for permitted files and attachments.",
                          "Firebase Cloud Messaging for notifications.",
                          "Firebase Cloud Functions for supported backend operations.",
                        ),
                      highlightNote =
                        "The actual services used may change as the platform develops. Third-party service providers may process information according to their own terms, privacy policies, and applicable contractual arrangements.",
                    ),
                    DocumentSubSection(
                      heading = "4.4 For Legal and Security Reasons",
                      paragraphs = listOf("We may disclose relevant information where reasonably necessary to:"),
                      bullets =
                        listOf(
                          "Comply with applicable laws or valid legal requests.",
                          "Protect users and the public.",
                          "Investigate suspected fraud or unauthorized activity.",
                          "Enforce platform terms and policies.",
                          "Protect SkillConnect's legal rights and security.",
                        ),
                    ),
                  ),
              ),
              DocumentSection(
                heading = "5. Public Profiles and Private Information",
                paragraphs =
                  listOf(
                    "SkillConnect distinguishes between information intended for public display and information that should remain private."
                  ),
                subSections =
                  listOf(
                    DocumentSubSection(
                      heading = "Information that may be publicly visible:",
                      bullets =
                        listOf(
                          "Professional name and profile photograph.",
                          "Approved service categories, skills, and experience.",
                          "Public service description.",
                          "Ratings and reviews, where applicable.",
                          "General service area or approximate location.",
                          "Availability status, where enabled.",
                        ),
                    ),
                    DocumentSubSection(
                      heading = "Information intended to remain private:",
                      bullets =
                        listOf(
                          "CNIC number, identity photographs, and private verification documents.",
                          "Account authentication credentials.",
                          "Private contact or account information not designated for public display.",
                          "Confidential support conversations and private administrative remarks.",
                          "Payment details and internal transaction records.",
                        ),
                      highlightNote =
                        "Public profile information may be visible to people who use SkillConnect, including individuals who have not created an account. Users should consider this before publishing information on their profiles.",
                    ),
                  ),
              ),
              DocumentSection(
                heading = "6. Location Permissions and User Control",
                paragraphs =
                  listOf(
                    "Location access is an important feature of SkillConnect. The application may request location permission when you use features that need your location. You can:"
                  ),
                bullets =
                  listOf(
                    "Allow or deny location permission.",
                    "Change location permissions through Android settings.",
                    "Disable location access when you do not want to use location-based features.",
                    "Stop optional provider location sharing through the relevant application controls, where available.",
                  ),
                closingParagraphs =
                  listOf(
                    "We use location information for service discovery, distance calculations, and relevant booking functionality. We do not intend to use location information for unrelated purposes without an appropriate legal basis and, where required, your consent."
                  ),
              ),
              DocumentSection(
                heading = "7. Data Security",
                paragraphs =
                  listOf(
                    "We take reasonable technical and organizational measures to protect information against unauthorized access, disclosure, alteration, loss, or misuse. Security measures may include:"
                  ),
                bullets =
                  listOf(
                    "Firebase Authentication and access controls.",
                    "Firestore and Firebase Storage security rules.",
                    "Role-based administrator permissions and restricted access to verification documents.",
                    "Server-side validation for sensitive operations.",
                    "Secure communication using HTTPS and supported encrypted connections.",
                    "Monitoring, maintenance of application security, and appropriate handling of support attachments.",
                  ),
                closingParagraphs =
                  listOf(
                    "No online platform or electronic storage system can guarantee absolute security. Users should keep their account credentials and mobile devices secure and report suspected unauthorized account access to SkillConnect."
                  ),
              ),
              DocumentSection(
                heading = "8. Data Retention",
                paragraphs =
                  listOf(
                    "We retain personal information only for as long as reasonably necessary for the purposes described in this policy, including:"
                  ),
                bullets =
                  listOf(
                    "Maintaining active accounts and providing requested services.",
                    "Managing bookings and disputes.",
                    "Maintaining verification and security records.",
                    "Meeting applicable legal, financial, or regulatory requirements.",
                    "Resolving complaints and preventing fraud.",
                  ),
                closingParagraphs =
                  listOf(
                    "When information is no longer required, we may delete it, anonymize it, or securely dispose of it, subject to applicable legal obligations and legitimate record-retention requirements. Some information may remain in backups or security records for a limited period after deletion from active systems."
                  ),
              ),
              DocumentSection(
                heading = "9. Account Deletion and Data Removal",
                paragraphs =
                  listOf(
                    "Users may request deletion of their SkillConnect accounts through the available account deletion feature or by contacting our support team.",
                    "When an account deletion request is accepted, we will take appropriate steps to delete or de-identify personal information associated with the account, subject to applicable legal and operational requirements. Some information may need to be retained for legitimate reasons, including:",
                  ),
                bullets =
                  listOf(
                    "Pending bookings or unresolved disputes.",
                    "Fraud prevention and security investigations.",
                    "Financial and transaction records.",
                    "Legal obligations and records necessary to protect users or enforce platform policies.",
                  ),
                closingParagraphs =
                  listOf(
                    "Deleting the application from your mobile device does not automatically delete your SkillConnect account. If account creation is available through the website or another platform, an appropriate account deletion request method will also be made available outside the Android application."
                  ),
              ),
              DocumentSection(
                heading = "10. User Rights and Choices",
                paragraphs = listOf("Subject to applicable laws, you may request to:"),
                bullets =
                  listOf(
                    "Access your personal information and correct inaccurate account information.",
                    "Update your profile details and change available privacy and permission settings.",
                    "Request deletion of your account.",
                    "Ask questions about how your information is used or raise concerns about unauthorized access or misuse.",
                  ),
                closingParagraphs =
                  listOf(
                    "To submit a privacy-related request, contact SkillConnect using the contact details provided in this policy. We may need to verify your identity before processing certain requests."
                  ),
              ),
              DocumentSection(
                heading = "11. Children's Privacy",
                paragraphs =
                  listOf(
                    "SkillConnect is intended for individuals who are legally eligible to use the services offered through the platform. The application is not designed to knowingly collect personal information from children in violation of applicable laws.",
                    "If we become aware that a child's personal information has been collected without the required authorization, we will take appropriate steps to review and address the matter. Parents or legal guardians may contact us if they believe a child has provided personal information through SkillConnect.",
                  ),
              ),
              DocumentSection(
                heading = "12. Third-Party Websites and Services",
                paragraphs =
                  listOf(
                    "SkillConnect may contain links to third-party websites, payment services, or external resources. We are not responsible for the privacy practices, security, or content of websites and services that we do not operate. Users should review the privacy policies of third-party services before sharing their personal information with them."
                  ),
              ),
              DocumentSection(
                heading = "13. Independent Service Providers and Advocates",
                paragraphs =
                  listOf(
                    "SkillConnect is a platform for discovering and contacting independent service providers and legal professionals.",
                    "Technicians, service providers, and Advocates operate independently and are responsible for the services, professional advice, representations, and commitments they provide. SkillConnect does not itself provide legal advice or act as a law firm.",
                    "Although we may review professional credentials and verification documents, users should independently confirm a professional's qualifications and suitability before engaging their services.",
                  ),
              ),
              DocumentSection(
                heading = "14. Changes to This Privacy Policy",
                paragraphs = listOf("We may update this Privacy Policy when:"),
                bullets =
                  listOf(
                    "New application features are introduced or data collection/processing practices change.",
                    "New technology services are integrated.",
                    "Security or legal requirements change, or clarification is necessary.",
                  ),
                closingParagraphs =
                  listOf(
                    "The updated policy will be published with a revised effective date. Where required, we will provide an appropriate notice within the application or through another suitable communication method. Continued use of SkillConnect after an updated policy becomes effective will be subject to the updated policy, to the extent permitted by applicable law."
                  ),
              ),
              DocumentSection(
                heading = "15. Contact and Privacy Requests",
                paragraphs =
                  listOf(
                    "If you have questions, concerns, or requests regarding this Privacy Policy or your personal information, please contact:"
                  ),
                bullets =
                  listOf(
                    "Platform: ${SkillConnectPlatformInfo.APP_NAME}",
                    "Developer / Operator: ${SkillConnectPlatformInfo.DEVELOPER_NAME}",
                    "Email: ${SkillConnectPlatformInfo.SUPPORT_EMAIL}",
                    "Website: ${SkillConnectPlatformInfo.WEBSITE_URL}",
                    "Support: Available through the SkillConnect Help & Support section.",
                  ),
                closingParagraphs =
                  listOf(
                    "Please include sufficient information for us to understand and respond to your request. Do not send your password or unnecessary identity documents by email."
                  ),
              ),
            ),
          footerNote = "End of Privacy Policy • © 2026 SkillConnect – Orion Fx. All rights reserved.",
        )

      SettingsDocumentType.TERMS_CONDITIONS ->
        SkillConnectDocument(
          type = SettingsDocumentType.TERMS_CONDITIONS,
          title = "Terms & Conditions",
          subtitle = "Rules for using SkillConnect",
          lastUpdated = "Effective Date: 29 November 2026",
          summaryBanner =
            "These Terms & Conditions govern access to and use of the SkillConnect mobile application and related services.",
          metadataRows =
            listOf(
              "Effective Date" to "29 November 2026",
              "Platform" to SkillConnectPlatformInfo.APP_NAME,
              "Developer / Operator" to SkillConnectPlatformInfo.DEVELOPER_NAME,
              "Applicable Platform" to SkillConnectPlatformInfo.PLATFORM_LABEL,
            ),
          hostedUrl = SkillConnectPlatformInfo.HOSTED_TERMS_CONDITIONS_URL,
          hostedActionLabel = "Open Hosted Terms & Conditions",
          sections =
            listOf(
              DocumentSection(
                heading = "1. Introduction and Acceptance",
                paragraphs =
                  listOf(
                    "Welcome to SkillConnect.",
                    "SkillConnect is a digital platform designed to connect customers with independent technicians, service providers, skilled workers, and legal professionals, including Advocates.",
                    "These Terms & Conditions govern access to and use of the SkillConnect mobile application and related services.",
                    "By registering an account, accessing the application, or using any SkillConnect feature, you agree to comply with these Terms & Conditions. If you do not agree with these terms, you should not use the platform.",
                  ),
              ),
              DocumentSection(
                heading = "2. Definitions",
                paragraphs = listOf("For the purpose of these Terms:"),
                bullets =
                  listOf(
                    "SkillConnect / Platform: The SkillConnect mobile application and its associated services.",
                    "Operator / We / Us: Orion Fx / Orion Fx Services, the developer and operator of SkillConnect.",
                    "User: Any person accessing or using SkillConnect.",
                    "Customer: A user searching for or requesting services.",
                    "Service Provider: A technician, skilled worker, professional, or other service provider registered on SkillConnect.",
                    "Advocate: An independent legal professional registered to offer legal consultation or representation.",
                    "Administrator: An authorized person responsible for managing the platform through the Admin Console.",
                    "Booking: A service request submitted by a customer to a service provider through SkillConnect.",
                  ),
              ),
              DocumentSection(
                heading = "3. Eligibility and Account Registration",
                paragraphs = listOf("To use SkillConnect, you must:"),
                numberedItems =
                  listOf(
                    "Provide accurate and complete registration information.",
                    "Use a valid mobile number or email address as required.",
                    "Keep your account information updated.",
                    "Maintain the confidentiality of your login credentials.",
                    "Use only your own account.",
                    "Provide additional information or documents when reasonably required for verification.",
                  ),
                subSections =
                  listOf(
                    DocumentSubSection(
                      heading = "You must not:",
                      bullets =
                        listOf(
                          "Create an account using another person's identity without authorization.",
                          "Provide false or misleading information.",
                          "Create multiple accounts to misuse promotional offers or platform limits.",
                          "Impersonate another user, professional, company, or organization.",
                          "Use SkillConnect for unlawful activities.",
                        ),
                    )
                  ),
                closingParagraphs =
                  listOf(
                    "You are responsible for activities carried out through your account, subject to applicable law and the security of the platform."
                  ),
              ),
              DocumentSection(
                heading = "4. User Account Types",
                paragraphs = listOf("SkillConnect supports different user roles, including:"),
                subSections =
                  listOf(
                    DocumentSubSection(
                      heading = "4.1 Customers",
                      paragraphs = listOf("Customers may use SkillConnect to:"),
                      bullets =
                        listOf(
                          "Browse available service categories and search for nearby service providers.",
                          "View public provider profiles, ratings, service information, and charges.",
                          "Submit service booking requests and communicate regarding bookings.",
                          "Submit reviews and complaints, and contact Help & Support.",
                        ),
                      highlightNote =
                        "Customers must provide genuine service requests and treat service providers respectfully.",
                    ),
                    DocumentSubSection(
                      heading = "4.2 Technicians and Service Providers",
                      paragraphs =
                        listOf(
                          "Service providers may register to offer services through SkillConnect. They are responsible for:"
                        ),
                      bullets =
                        listOf(
                          "Providing accurate personal and professional information and selecting appropriate service categories.",
                          "Providing genuine qualifications and experience and submitting requested verification documents.",
                          "Maintaining accurate service charges and availability and responding honestly to customer requests.",
                          "Providing services professionally and responsibly, and updating their profile when relevant information changes.",
                        ),
                      highlightNote =
                        "Service providers must not claim qualifications, licences, certifications, or experience they do not possess.",
                    ),
                    DocumentSubSection(
                      heading = "4.3 Advocates and Legal Professionals",
                      paragraphs =
                        listOf(
                          "Advocates may register to make their legal services discoverable to customers. They are responsible for:"
                        ),
                      bullets =
                        listOf(
                          "Providing accurate Bar Council enrolment and professional details and maintaining any required registration.",
                          "Practising only within their lawful professional authority and accurately stating practice areas.",
                          "Complying with applicable professional rules and ethical obligations, maintaining confidentiality, and avoiding misleading claims about legal outcomes or guarantees.",
                        ),
                      highlightNote =
                        "SkillConnect may request supporting documents to verify professional registration. Registration on SkillConnect does not itself establish that an Advocate is authorized to practise law.",
                    ),
                  ),
              ),
              DocumentSection(
                heading = "5. Provider Verification and Approval",
                paragraphs =
                  listOf(
                    "SkillConnect may introduce a verification process for technicians, service providers, and Advocates. Verification may include reviewing:"
                  ),
                bullets =
                  listOf(
                    "Identity information and CNIC details, where applicable.",
                    "Professional certificates and Bar Council enrolment details.",
                    "Relevant licences, registrations, and other supporting documents.",
                  ),
                subSections =
                  listOf(
                    DocumentSubSection(
                      heading = "Verification Status & Important Conditions",
                      paragraphs =
                        listOf(
                          "Provider accounts may have different verification statuses, such as Pending, Under Review, Approved, or Rejected. Important conditions:"
                        ),
                      bullets =
                        listOf(
                          "1. Submitting documents does not guarantee approval.",
                          "2. Only authorized administrators may approve or reject verification requests.",
                          "3. A verified badge indicates that specified verification checks have been completed by SkillConnect; it is not a guarantee of service quality, professional conduct, or future performance.",
                          "4. SkillConnect may request updated documents or additional information.",
                          "5. Misleading, forged, expired, or invalid documents may result in rejection or account suspension.",
                          "6. SkillConnect may remove or suspend verification status if relevant information is found to be false or no longer valid.",
                        ),
                    )
                  ),
                closingParagraphs =
                  listOf(
                    "Users should independently check a professional's credentials before engaging their services."
                  ),
              ),
              DocumentSection(
                heading = "6. Service Categories and Provider Profiles",
                paragraphs =
                  listOf("SkillConnect may offer categories including, but not limited to:"),
                bullets =
                  listOf(
                    "Electricians, Mechanics, Plumbers, Carpenters, Painters.",
                    "CCTV Experts and Installers, Solar Technicians and Installers, AC Technicians.",
                    "IT Experts, Mobile Repair Technicians, Network Technicians.",
                    "Generator Technicians, Lift Technicians, Civil Engineers, Architects.",
                    "Construction Workers, General Labour, Advocates and legal professionals, and other categories introduced by the platform.",
                  ),
                closingParagraphs =
                  listOf(
                    "SkillConnect may add, modify, reorganize, or remove categories as the platform develops. Service providers are responsible for selecting categories that accurately represent the services they are qualified to provide. SkillConnect may hide, restrict, or remove profiles containing misleading, inappropriate, or prohibited information."
                  ),
              ),
              DocumentSection(
                heading = "7. Booking Rules",
                paragraphs =
                  listOf(
                    "Customers may submit booking requests to available service providers through the application. The booking process may include:"
                  ),
                numberedItems =
                  listOf(
                    "Selecting a service category.",
                    "Choosing a service provider.",
                    "Providing service details.",
                    "Submitting a booking request.",
                    "Receiving a response from the provider.",
                    "Confirming the service arrangement.",
                    "Completing or cancelling the booking.",
                  ),
                closingParagraphs =
                  listOf(
                    "A booking request does not automatically mean that a service provider has accepted the request. Booking availability and confirmation depend on the provider's response and the booking status displayed in the application. Customers and service providers must communicate honestly and provide accurate booking information."
                  ),
              ),
              DocumentSection(
                heading = "8. Cancellation and Disputes",
                paragraphs =
                  listOf(
                    "Customers and service providers should communicate promptly if a booking needs to be cancelled, rescheduled, or changed. SkillConnect may provide booking cancellation and complaint-handling features. Users must not:"
                  ),
                bullets =
                  listOf(
                    "Submit false complaints or misleading evidence during a dispute.",
                    "Repeatedly make bookings without genuine intention to use the service.",
                    "Accept bookings and intentionally fail to attend without reasonable communication.",
                    "Misuse cancellation features to harass another user.",
                  ),
                closingParagraphs =
                  listOf(
                    "Where a dispute is reported, SkillConnect may review available booking information, messages, complaints, and other relevant records and take appropriate platform action. However, the platform does not guarantee that every dispute can be resolved or that a particular outcome will be achieved."
                  ),
              ),
              DocumentSection(
                heading = "9. Service Charges and Payments",
                paragraphs =
                  listOf(
                    "Service providers are responsible for accurately communicating their service charges and any additional costs to customers. Customers should confirm the final price, service scope, materials, transportation costs, and other relevant charges with the provider before work begins.",
                    "Where SkillConnect introduces paid plans, subscriptions, booking charges, or other platform fees:",
                  ),
                bullets =
                  listOf(
                    "Applicable charges will be communicated through the platform.",
                    "Users must review the relevant pricing before purchasing.",
                    "Payments must be made through the supported payment methods and will be subject to confirmation.",
                    "Refunds, where applicable, will be handled according to the published payment and refund terms.",
                  ),
                closingParagraphs =
                  listOf(
                    "Users must not attempt to manipulate payment records, submit fraudulent payment evidence, or bypass legitimate platform charges. Unless a specific payment arrangement is clearly provided by SkillConnect, service fees agreed directly between customers and independent providers are separate from SkillConnect platform fees."
                  ),
              ),
              DocumentSection(
                heading = "10. Free and Paid Account Plans",
                paragraphs =
                  listOf(
                    "SkillConnect may provide different account plans. New accounts may initially receive access to a Free plan with limited booking or call usage. The platform may introduce paid or upgraded plans that provide additional features or booking limits. The following conditions apply:"
                  ),
                numberedItems =
                  listOf(
                    "Plan features and limits will be displayed in the application.",
                    "Free plan usage limits may be enforced by the platform.",
                    "Paid plan features become available subject to successful payment and activation.",
                    "SkillConnect may revise plan prices, features, and limits with appropriate notice.",
                    "Users must not manipulate account information to bypass plan restrictions.",
                    "Any promotional offer will be subject to its stated duration and conditions.",
                  ),
                closingParagraphs =
                  listOf(
                    "Temporary free registration or promotional offers do not create a permanent entitlement to free services."
                  ),
              ),
              DocumentSection(
                heading = "11. Location and GPS Sharing",
                paragraphs =
                  listOf(
                    "SkillConnect may use location information to support nearby service discovery, distance calculations, provider availability, and booking-related features. Users must:"
                  ),
                bullets =
                  listOf(
                    "Grant location permission only when they choose to use relevant features.",
                    "Provide accurate service locations where required.",
                    "Avoid sharing another person's location without authorization.",
                    "Use location-sharing features responsibly.",
                  ),
                closingParagraphs =
                  listOf(
                    "Service providers are responsible for managing their availability and location-sharing settings. Location information must not be used to stalk, harass, threaten, or monitor another person without authorization. Location permissions and data handling are also governed by the SkillConnect Privacy Policy."
                  ),
              ),
              DocumentSection(
                heading = "12. Reviews and Ratings",
                paragraphs =
                  listOf(
                    "Customers may be allowed to submit ratings and reviews based on genuine service experiences. Reviews must:"
                  ),
                bullets =
                  listOf(
                    "Be honest and based on actual experiences.",
                    "Avoid abusive, threatening, or discriminatory language.",
                    "Avoid false accusations and deliberately misleading information.",
                    "Not disclose another person's private information.",
                    "Not contain advertisements, spam, or unrelated promotional content.",
                  ),
                closingParagraphs =
                  listOf(
                    "Users must not purchase, fabricate, manipulate, or threaten others to obtain ratings. SkillConnect may remove or restrict reviews that violate these Terms & Conditions or applicable law."
                  ),
              ),
              DocumentSection(
                heading = "13. User Conduct and Prohibited Activities",
                paragraphs =
                  listOf(
                    "All users must use SkillConnect lawfully and respectfully. The following activities are prohibited:"
                  ),
                numberedItems =
                  listOf(
                    "Fraud, scams, impersonation, or identity theft.",
                    "Uploading forged or misleading documents.",
                    "Harassment, threats, abuse, or discrimination.",
                    "Posting illegal, offensive, or harmful content.",
                    "Misusing another person's personal information.",
                    "Attempting unauthorized access to accounts or platform systems.",
                    "Interfering with application security or functionality.",
                    "Spamming users or sending unsolicited promotional messages.",
                    "Manipulating reviews, ratings, bookings, or payment records.",
                    "Using SkillConnect for unlawful services or activities.",
                    "Misrepresenting professional qualifications.",
                    "Collecting user information without authorization.",
                    "Attempting to bypass account restrictions or security controls.",
                  ),
                closingParagraphs =
                  listOf(
                    "SkillConnect may investigate reported violations and take appropriate action."
                  ),
              ),
              DocumentSection(
                heading = "14. Independent Service Providers and Professional Responsibility",
                paragraphs =
                  listOf(
                    "Technicians, service providers, and Advocates listed on SkillConnect are independent professionals. They are not automatically employees, agents, partners, or representatives of Orion Fx merely because they have registered on the platform. Each provider is responsible for:"
                  ),
                bullets =
                  listOf(
                    "The quality and safety of their services.",
                    "Their professional qualifications and legal authorization.",
                    "Their conduct toward customers.",
                    "Their agreed charges and service commitments.",
                    "Their compliance with applicable laws.",
                    "Any warranties or guarantees they personally offer.",
                  ),
                closingParagraphs =
                  listOf(
                    "Customers should verify the provider's identity, qualifications, service scope, and charges before entering into an agreement."
                  ),
              ),
              DocumentSection(
                heading = "15. Legal Services and Advocate Disclaimer",
                paragraphs =
                  listOf(
                    "SkillConnect provides a platform for discovering and contacting independent Advocates and legal professionals. SkillConnect:"
                  ),
                bullets =
                  listOf(
                    "Is not a law firm and does not itself provide legal advice.",
                    "Does not represent customers in court and does not guarantee legal outcomes.",
                    "Does not create an Advocate-client relationship merely through registration or use of the platform.",
                  ),
                closingParagraphs =
                  listOf(
                    "Any legal consultation, representation, professional advice, or agreement is between the customer and the relevant Advocate. Users should independently verify the Advocate's Bar Council registration and suitability before engaging their services. Advocates remain responsible for complying with applicable professional laws, regulations, and ethical obligations."
                  ),
              ),
              DocumentSection(
                heading = "16. Privacy and Personal Information",
                paragraphs =
                  listOf(
                    "Users' personal information is handled according to the SkillConnect Privacy Policy. By using the platform, users acknowledge that certain information may be processed to provide account registration, provider discovery, booking, verification, support, security, and other platform features.",
                    "Users must not misuse, copy, publish, or disclose another user's personal information obtained through SkillConnect without proper authorization or a lawful basis. The Privacy Policy explains how personal information is collected, used, stored, shared, and deleted.",
                  ),
              ),
              DocumentSection(
                heading = "17. Account Suspension and Termination",
                paragraphs =
                  listOf(
                    "SkillConnect may restrict, suspend, or terminate an account where reasonably necessary, including when:"
                  ),
                bullets =
                  listOf(
                    "A user violates these Terms & Conditions or submits false identity or professional information.",
                    "Fraudulent activity is detected or a user misuses bookings, payments, or platform features.",
                    "Harassment or threats are reported, verification requirements are not satisfied, or continued access creates a security or legal risk.",
                  ),
                closingParagraphs =
                  listOf(
                    "Where appropriate and legally permitted, SkillConnect may provide an explanation or an opportunity to respond. Users may also request account deletion through the available application feature or support channel. Account suspension or termination does not remove obligations or liabilities that arose before termination."
                  ),
              ),
              DocumentSection(
                heading = "18. Platform Availability and Changes",
                paragraphs =
                  listOf(
                    "SkillConnect aims to provide a reliable platform but does not guarantee uninterrupted or error-free operation. Services may occasionally be unavailable due to:"
                  ),
                bullets =
                  listOf(
                    "Maintenance, technical failures, or internet or network interruptions.",
                    "Third-party service outages or security incidents.",
                    "Updates, improvements, or circumstances outside our reasonable control.",
                  ),
                closingParagraphs =
                  listOf(
                    "SkillConnect may add, modify, suspend, or discontinue features when reasonably necessary for platform operation, security, or improvement."
                  ),
              ),
              DocumentSection(
                heading = "19. Intellectual Property",
                paragraphs =
                  listOf(
                    "The SkillConnect name, logo, application design, software, platform content, and associated branding are owned by or lawfully used by their respective rights holders. Users must not:"
                  ),
                bullets =
                  listOf(
                    "Copy or reproduce protected platform content without authorization.",
                    "Reverse engineer or attempt to extract source code except where permitted by law.",
                    "Use SkillConnect branding without permission or distribute unauthorized modified versions of the application.",
                    "Infringe the intellectual property rights of other users or third parties.",
                  ),
                closingParagraphs =
                  listOf(
                    "Users retain responsibility for content and materials they upload and must have the necessary rights or permissions to share them."
                  ),
              ),
              DocumentSection(
                heading = "20. Limitation of Platform Responsibility",
                paragraphs =
                  listOf(
                    "SkillConnect provides a technology platform for discovering and connecting with independent service providers. To the extent permitted by applicable law:"
                  ),
                bullets =
                  listOf(
                    "SkillConnect does not guarantee the quality, safety, availability, or outcome of services provided by independent professionals.",
                    "SkillConnect does not guarantee that a customer will find a suitable provider or that verification guarantees future conduct or service performance.",
                    "SkillConnect is not responsible for agreements made directly between customers and providers, except for responsibilities that cannot lawfully be excluded.",
                    "SkillConnect does not guarantee the accuracy of every user-submitted profile, review, or service description.",
                  ),
                closingParagraphs =
                  listOf(
                    "Nothing in these Terms excludes or limits any consumer or other legal rights that cannot be excluded or limited under applicable law."
                  ),
              ),
              DocumentSection(
                heading = "21. Indemnity",
                paragraphs =
                  listOf(
                    "To the extent permitted by applicable law, users may be responsible for losses, claims, or expenses arising from their unlawful conduct, fraudulent activity, infringement of third-party rights, or material violation of these Terms. This section does not remove any rights or remedies that users have under applicable law."
                  ),
              ),
              DocumentSection(
                heading = "22. Changes to These Terms",
                paragraphs =
                  listOf("SkillConnect may update these Terms & Conditions from time to time to reflect:"),
                bullets =
                  listOf(
                    "New features, services, or provider categories.",
                    "Changes to booking or payment processes.",
                    "Security improvements, changes in applicable laws, or operational/business requirements.",
                  ),
                closingParagraphs =
                  listOf(
                    "Updated Terms will be made available through the application or another appropriate platform location, with a revised effective date. Where required, users will be notified and asked to accept material changes before continuing to use affected services."
                  ),
              ),
              DocumentSection(
                heading = "23. Governing Law and Disputes",
                paragraphs =
                  listOf(
                    "These Terms & Conditions are intended to operate in accordance with the applicable laws of Pakistan, subject to any mandatory legal protections and jurisdictional requirements.",
                    "Any dispute concerning these Terms should first be raised through SkillConnect Help & Support so the matter can be reviewed. Nothing in this section prevents a user from exercising any legal rights or remedies available under applicable law.",
                  ),
              ),
              DocumentSection(
                heading = "24. Contact Information",
                paragraphs =
                  listOf(
                    "For questions, complaints, or clarification regarding these Terms & Conditions, contact:"
                  ),
                bullets =
                  listOf(
                    "Platform: ${SkillConnectPlatformInfo.APP_NAME}",
                    "Developer / Operator: ${SkillConnectPlatformInfo.DEVELOPER_NAME}",
                    "Email: ${SkillConnectPlatformInfo.SUPPORT_EMAIL}",
                    "Website: ${SkillConnectPlatformInfo.WEBSITE_URL}",
                    "Support: SkillConnect → Help & Support",
                  ),
              ),
            ),
          footerNote =
            "End of Terms & Conditions • © 2026 SkillConnect – Orion Fx. All rights reserved.",
        )

      SettingsDocumentType.TERMS_SERVICE ->
        SkillConnectDocument(
          type = SettingsDocumentType.TERMS_SERVICE,
          title = "Terms of Service",
          subtitle = "Bookings, cancellations, providers, Advocates & payments",
          lastUpdated = "Last updated: 29 November 2026",
          summaryBanner =
            "These Terms of Service define how service bookings, cancellations, independent providers, Advocates, and subscription or service payments work on SkillConnect.",
          hostedUrl = SkillConnectPlatformInfo.HOSTED_TERMS_SERVICE_URL,
          hostedActionLabel = "Open Hosted Terms of Service",
          sections =
            listOf(
              DocumentSection(
                heading = "1. Role of SkillConnect",
                paragraphs =
                  listOf(
                    "SkillConnect operates as a discovery and booking platform connecting customers with independent technicians, skilled tradespeople, and Advocates. Service providers and Advocates are independent professionals, not employees or legal representatives of Orion Fx."
                  ),
              ),
              DocumentSection(
                heading = "2. Bookings & Cancellations",
                bullets =
                  listOf(
                    "Booking requests are confirmed only once accepted by the selected provider or Advocate.",
                    "Customers and providers should update booking statuses promptly and notify the other party as early as possible if a cancellation or reschedule is needed.",
                    "Repeated last-minute cancellations or no-shows may lead to booking restrictions.",
                  ),
              ),
              DocumentSection(
                heading = "3. Service Providers & Advocates",
                bullets =
                  listOf(
                    "Independent technicians and service providers are solely responsible for the quality, safety, warranties, and pricing of on-site work.",
                    "Advocates listed on SkillConnect provide independent legal consultations and carry full responsibility for their professional advice and Bar Council compliance. SkillConnect does not provide legal advice or act as a law firm.",
                  ),
              ),
              DocumentSection(
                heading = "4. Payments, Visit Charges & Subscriptions",
                bullets =
                  listOf(
                    "Displayed visit or consultation charges serve as initial estimates unless explicitly agreed otherwise before work begins.",
                    "Final labor, parts, or legal fee terms must be agreed directly between the customer and the independent provider or Advocate.",
                    "Provider Pro subscriptions or renewal payments submitted through the platform are subject to verification and approval by authorized administrators.",
                  ),
              ),
              DocumentSection(
                heading = "5. Service Responsibilities & Disputes",
                paragraphs =
                  listOf(
                    "If a dispute, billing concern, or service quality issue arises, you can file a complaint on the booking or reach out through Help & Support so administrators can review the record."
                  ),
              ),
            ),
          footerNote = "© 2026 SkillConnect – Orion Fx. All rights reserved.",
        )

      SettingsDocumentType.DELETE_ACCOUNT ->
        SkillConnectDocument(
          type = SettingsDocumentType.DELETE_ACCOUNT,
          title = "Delete Account",
          subtitle = "Request permanent account deletion",
          lastUpdated = "Account Controls",
          summaryBanner =
            "Deleting your SkillConnect account is permanent. Uninstalling the app or signing out does not delete your account or stored data.",
          sections =
            listOf(
              DocumentSection(
                heading = "What Gets Deleted",
                bullets =
                  listOf(
                    "Your SkillConnect user profile, notification tokens, and saved technician preferences.",
                    "Your service provider or Advocate public listing and verification record (if enrolled).",
                    "Your Google Sign-In authentication link to SkillConnect.",
                  ),
              ),
              DocumentSection(
                heading = "What May Be Retained Briefly",
                paragraphs =
                  listOf(
                    "Pending bookings, unresolved complaints or disputes, fraud-prevention logs, and payment/subscription records may be retained briefly only as required for dispute resolution, security, or legal compliance."
                  ),
              ),
            ),
        )

      SettingsDocumentType.ABOUT ->
        SkillConnectDocument(
          type = SettingsDocumentType.ABOUT,
          title = "About SkillConnect",
          subtitle = "Application information and developer details",
          lastUpdated = "Version ${SkillConnectPlatformInfo.APP_VERSION}",
          summaryBanner =
            "SkillConnect connects customers with trusted local technicians, skilled workers, and Advocates through verified profiles, live area discovery, and organized booking tracking.",
          metadataRows =
            listOf(
              "Application" to SkillConnectPlatformInfo.APP_NAME,
              "App Version" to SkillConnectPlatformInfo.APP_VERSION,
              "Developer" to SkillConnectPlatformInfo.DEVELOPER_NAME,
              "Website" to SkillConnectPlatformInfo.WEBSITE_URL,
              "Support Email" to SkillConnectPlatformInfo.SUPPORT_EMAIL,
            ),
          hostedUrl = SkillConnectPlatformInfo.WEBSITE_URL,
          hostedActionLabel = "Open Official Website",
          sections =
            listOf(
              DocumentSection(
                heading = "Platform Overview",
                paragraphs =
                  listOf(
                    "Built by Orion Fx / Orion Fx Services, SkillConnect serves both everyday households and verified service professionals across Android and our web management portal."
                  ),
              ),
              DocumentSection(
                heading = "Key Capabilities",
                bullets =
                  listOf(
                    "20+ home, electrical, plumbing, HVAC, automotive, and legal service categories.",
                    "4-stage provider and Advocate verification with live availability controls.",
                    "In-app booking timeline, verified customer reviews, and direct Help & Support.",
                  ),
              ),
            ),
          footerNote = "© 2026 SkillConnect – Orion Fx. All rights reserved.",
        )
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun SettingsDocumentSheet(
  documentType: SettingsDocumentType,
  isSignedIn: Boolean,
  accountRoleLabel: String = "Customer",
  isEnrolledProvider: Boolean = false,
  userEmail: String = "",
  termsAcceptedVersion: String = "",
  termsAcceptedAtMillis: Long? = null,
  isBusy: Boolean = false,
  onSwitchDocument: ((SettingsDocumentType) -> Unit)? = null,
  onOpenSupport: () -> Unit = {},
  onConfirmDeleteAccount: () -> Unit = {},
  onDismiss: () -> Unit,
) {
  val doc = remember(documentType) { SkillConnectDocuments.getDocument(documentType) }
  val isDelete = documentType == SettingsDocumentType.DELETE_ACCOUNT
  var deleteConfirmInput by remember(documentType) { mutableStateOf("") }
  val uriHandler = LocalUriHandler.current

  val headerIcon: ImageVector =
    when (documentType) {
      SettingsDocumentType.PRIVACY_POLICY -> Icons.Rounded.VerifiedUser
      SettingsDocumentType.TERMS_CONDITIONS -> Icons.Rounded.Description
      SettingsDocumentType.TERMS_SERVICE -> Icons.Rounded.Assignment
      SettingsDocumentType.DELETE_ACCOUNT -> Icons.Rounded.PersonRemove
      SettingsDocumentType.ABOUT -> Icons.Rounded.Info
    }

  ModalBottomSheet(
    onDismissRequest = onDismiss,
    sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true),
  ) {
    Column(
      modifier =
        Modifier.fillMaxWidth()
          .padding(horizontal = 18.dp)
          .padding(bottom = 20.dp),
      verticalArrangement = Arrangement.spacedBy(10.dp),
    ) {
      Row(
        modifier = Modifier.fillMaxWidth(),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween,
      ) {
        Row(
          verticalAlignment = Alignment.CenterVertically,
          modifier = Modifier.weight(1f),
        ) {
          Box(
            modifier =
              Modifier.size(40.dp)
                .clip(CircleShape)
                .background(
                  if (isDelete) MaterialTheme.colorScheme.errorContainer
                  else EmeraldContainer
                ),
            contentAlignment = Alignment.Center,
          ) {
            Icon(
              imageVector = headerIcon,
              contentDescription = null,
              tint = if (isDelete) MaterialTheme.colorScheme.error else OnEmeraldContainer,
              modifier = Modifier.size(20.dp),
            )
          }
          Spacer(modifier = Modifier.width(12.dp))
          Column(modifier = Modifier.weight(1f)) {
            Text(
              text = doc.title,
              style = MaterialTheme.typography.titleMedium,
              fontWeight = FontWeight.Bold,
            )
            Text(
              text = doc.lastUpdated,
              style = MaterialTheme.typography.labelSmall,
              color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
          }
        }

        IconButton(
          onClick = onDismiss,
          modifier = Modifier.size(48.dp).testTag("close_settings_doc_sheet"),
        ) {
          Icon(
            imageVector = Icons.Rounded.Close,
            contentDescription = "Close ${doc.title}",
          )
        }
      }

      HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)

      LazyColumn(
        modifier = Modifier.fillMaxWidth().heightIn(max = 540.dp),
        contentPadding = PaddingValues(bottom = 12.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp),
      ) {
        item {
          Surface(
            shape = RoundedCornerShape(14.dp),
            color =
              if (isDelete) MaterialTheme.colorScheme.errorContainer.copy(alpha = 0.45f)
              else EmeraldContainer.copy(alpha = 0.55f),
            border =
              BorderStroke(
                1.dp,
                if (isDelete) MaterialTheme.colorScheme.error.copy(alpha = 0.25f)
                else MaterialTheme.colorScheme.primary.copy(alpha = 0.2f),
              ),
            modifier = Modifier.fillMaxWidth(),
          ) {
            Text(
              text = doc.summaryBanner,
              style = MaterialTheme.typography.bodySmall,
              lineHeight = 18.sp,
              color =
                if (isDelete) MaterialTheme.colorScheme.onErrorContainer
                else OnEmeraldContainer,
              modifier = Modifier.padding(12.dp),
            )
          }
        }

        if (doc.metadataRows.isNotEmpty()) {
          item {
            Card(
              shape = RoundedCornerShape(16.dp),
              colors =
                CardDefaults.cardColors(
                  containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.45f)
                ),
              border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
              modifier = Modifier.fillMaxWidth(),
            ) {
              Column(
                modifier = Modifier.fillMaxWidth().padding(14.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp),
              ) {
                doc.metadataRows.forEach { (label, value) ->
                  DocumentMetaRow(label = label, value = value)
                }
              }
            }
          }
        }

        if (!doc.hostedUrl.isNullOrBlank() && !doc.hostedActionLabel.isNullOrBlank()) {
          item {
            OutlinedButton(
              onClick = { runCatching { uriHandler.openUri(doc.hostedUrl) } },
              shape = RoundedCornerShape(14.dp),
              modifier =
                Modifier.fillMaxWidth()
                  .height(48.dp)
                  .testTag("open_hosted_${documentType.name.lowercase()}"),
            ) {
              Icon(
                imageVector =
                  if (documentType == SettingsDocumentType.ABOUT) Icons.Rounded.Language
                  else Icons.AutoMirrored.Rounded.OpenInNew,
                contentDescription = doc.hostedActionLabel,
                modifier = Modifier.size(18.dp),
              )
              Spacer(modifier = Modifier.width(8.dp))
              Text(doc.hostedActionLabel, fontWeight = FontWeight.SemiBold)
            }
          }
        }

        if (documentType == SettingsDocumentType.PRIVACY_POLICY && onSwitchDocument != null) {
          item {
            OutlinedButton(
              onClick = { onSwitchDocument(SettingsDocumentType.TERMS_CONDITIONS) },
              shape = RoundedCornerShape(14.dp),
              modifier =
                Modifier.fillMaxWidth()
                  .height(48.dp)
                  .testTag("privacy_to_terms_conditions_button"),
            ) {
              Icon(
                imageVector = Icons.Rounded.Description,
                contentDescription = "Terms & Conditions",
                modifier = Modifier.size(18.dp),
              )
              Spacer(modifier = Modifier.width(8.dp))
              Text("Read Terms & Conditions", fontWeight = FontWeight.SemiBold)
            }
          }
        }

        if (documentType == SettingsDocumentType.TERMS_CONDITIONS && isSignedIn) {
          item {
            val isAcceptedCurrent =
              termsAcceptedVersion == SkillConnectPlatformInfo.CURRENT_TERMS_VERSION
            val formattedDate =
              remember(termsAcceptedAtMillis) {
                if (termsAcceptedAtMillis != null && termsAcceptedAtMillis > 0L) {
                  SimpleDateFormat("dd MMM yyyy, hh:mm a", Locale.getDefault())
                    .format(Date(termsAcceptedAtMillis))
                } else {
                  null
                }
              }
            Surface(
              shape = RoundedCornerShape(14.dp),
              color =
                if (isAcceptedCurrent) EmeraldContainer.copy(alpha = 0.45f)
                else MaterialTheme.colorScheme.secondaryContainer.copy(alpha = 0.5f),
              border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
              modifier = Modifier.fillMaxWidth(),
            ) {
              Column(
                modifier = Modifier.fillMaxWidth().padding(12.dp),
                verticalArrangement = Arrangement.spacedBy(3.dp),
              ) {
                Text(
                  text =
                    if (isAcceptedCurrent)
                      "Account Consent Recorded (${termsAcceptedVersion})"
                    else "Acceptance Update Pending",
                  style = MaterialTheme.typography.labelLarge,
                  fontWeight = FontWeight.Bold,
                  color =
                    if (isAcceptedCurrent) OnEmeraldContainer
                    else MaterialTheme.colorScheme.onSecondaryContainer,
                )
                Text(
                  text =
                    when {
                      isAcceptedCurrent && formattedDate != null ->
                        "Accepted by $accountRoleLabel account on $formattedDate"
                      isAcceptedCurrent ->
                        "Accepted by $accountRoleLabel account (Version $termsAcceptedVersion)"
                      else ->
                        "Current version is ${SkillConnectPlatformInfo.CURRENT_TERMS_VERSION}."
                    },
                  style = MaterialTheme.typography.bodySmall,
                  color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
              }
            }
          }
        }

        items(doc.sections) { section ->
          DocumentSectionCard(section = section)
        }

        if (documentType == SettingsDocumentType.ABOUT) {
          item {
            OutlinedButton(
              onClick = {
                onDismiss()
                onOpenSupport()
              },
              shape = RoundedCornerShape(14.dp),
              modifier =
                Modifier.fillMaxWidth()
                  .height(48.dp)
                  .testTag("about_open_support_button"),
            ) {
              Icon(
                imageVector = Icons.AutoMirrored.Rounded.HelpOutline,
                contentDescription = null,
                modifier = Modifier.size(18.dp),
              )
              Spacer(modifier = Modifier.width(8.dp))
              Text("Contact SkillConnect Support")
            }
          }
        }

        if (isDelete) {
          item {
            DeleteAccountActionCard(
              isSignedIn = isSignedIn,
              accountRoleLabel = accountRoleLabel,
              isEnrolledProvider = isEnrolledProvider,
              userEmail = userEmail,
              isBusy = isBusy,
              confirmInput = deleteConfirmInput,
              onConfirmInputChange = { deleteConfirmInput = it },
              onConfirmDeleteAccount = {
                onConfirmDeleteAccount()
                onDismiss()
              },
              onOpenSupport = {
                onDismiss()
                onOpenSupport()
              },
            )
          }
        }

        if (!doc.footerNote.isNullOrBlank()) {
          item {
            Text(
              text = doc.footerNote,
              style = MaterialTheme.typography.labelSmall,
              color = MaterialTheme.colorScheme.onSurfaceVariant,
              modifier = Modifier.fillMaxWidth().padding(top = 4.dp),
            )
          }
        }
      }
    }
  }
}

@Composable
private fun DocumentSectionCard(section: DocumentSection) {
  Card(
    shape = RoundedCornerShape(16.dp),
    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
    modifier = Modifier.fillMaxWidth(),
  ) {
    Column(
      modifier = Modifier.fillMaxWidth().padding(14.dp),
      verticalArrangement = Arrangement.spacedBy(7.dp),
    ) {
      Text(
        text = section.heading,
        style = MaterialTheme.typography.titleSmall,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.onSurface,
      )
      section.paragraphs.forEach { paragraph ->
        Text(
          text = paragraph,
          style = MaterialTheme.typography.bodySmall,
          lineHeight = 19.sp,
          color = MaterialTheme.colorScheme.onSurfaceVariant,
        )
      }
      section.bullets.forEach { bullet ->
        DocumentBulletLine(bullet = bullet)
      }
      section.numberedItems.forEachIndexed { index, itemText ->
        Row(
          modifier = Modifier.fillMaxWidth().padding(start = 4.dp),
          horizontalArrangement = Arrangement.spacedBy(8.dp),
        ) {
          Text(
            text = "${index + 1}.",
            style = MaterialTheme.typography.bodySmall,
            fontWeight = FontWeight.Bold,
            color = MaterialTheme.colorScheme.primary,
          )
          Text(
            text = itemText,
            style = MaterialTheme.typography.bodySmall,
            lineHeight = 19.sp,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
            modifier = Modifier.weight(1f),
          )
        }
      }
      section.subSections.forEach { sub ->
        Surface(
          shape = RoundedCornerShape(12.dp),
          color = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.38f),
          modifier = Modifier.fillMaxWidth().padding(top = 2.dp),
        ) {
          Column(
            modifier = Modifier.fillMaxWidth().padding(11.dp),
            verticalArrangement = Arrangement.spacedBy(5.dp),
          ) {
            Text(
              text = sub.heading,
              style = MaterialTheme.typography.labelLarge,
              fontWeight = FontWeight.Bold,
              color = MaterialTheme.colorScheme.primary,
            )
            sub.paragraphs.forEach { paragraph ->
              Text(
                text = paragraph,
                style = MaterialTheme.typography.bodySmall,
                lineHeight = 18.sp,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
              )
            }
            sub.bullets.forEach { bullet ->
              DocumentBulletLine(bullet = bullet)
            }
            if (!sub.highlightNote.isNullOrBlank()) {
              Surface(
                shape = RoundedCornerShape(10.dp),
                color = EmeraldContainer.copy(alpha = 0.55f),
                modifier = Modifier.fillMaxWidth().padding(top = 2.dp),
              ) {
                Text(
                  text = sub.highlightNote,
                  style = MaterialTheme.typography.bodySmall,
                  lineHeight = 18.sp,
                  color = OnEmeraldContainer,
                  modifier = Modifier.padding(9.dp),
                )
              }
            }
          }
        }
      }
      section.closingParagraphs.forEach { paragraph ->
        Text(
          text = paragraph,
          style = MaterialTheme.typography.bodySmall,
          lineHeight = 19.sp,
          color = MaterialTheme.colorScheme.onSurfaceVariant,
        )
      }
    }
  }
}

@Composable
private fun DocumentBulletLine(bullet: String) {
  Row(
    modifier = Modifier.fillMaxWidth().padding(start = 4.dp),
    horizontalArrangement = Arrangement.spacedBy(8.dp),
  ) {
    Text(
      text = "•",
      style = MaterialTheme.typography.bodySmall,
      fontWeight = FontWeight.Bold,
      color = MaterialTheme.colorScheme.primary,
    )
    Text(
      text = bullet,
      style = MaterialTheme.typography.bodySmall,
      lineHeight = 19.sp,
      color = MaterialTheme.colorScheme.onSurfaceVariant,
      modifier = Modifier.weight(1f),
    )
  }
}

@Composable
private fun DeleteAccountActionCard(
  isSignedIn: Boolean,
  accountRoleLabel: String,
  isEnrolledProvider: Boolean,
  userEmail: String,
  isBusy: Boolean,
  confirmInput: String,
  onConfirmInputChange: (String) -> Unit,
  onConfirmDeleteAccount: () -> Unit,
  onOpenSupport: () -> Unit,
) {
  Card(
    shape = RoundedCornerShape(16.dp),
    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
    border = BorderStroke(1.dp, MaterialTheme.colorScheme.error.copy(alpha = 0.35f)),
    modifier = Modifier.fillMaxWidth(),
  ) {
    Column(
      modifier = Modifier.fillMaxWidth().padding(14.dp),
      verticalArrangement = Arrangement.spacedBy(10.dp),
    ) {
      if (isSignedIn) {
        Text(
          text = "Delete Signed-In Account ($accountRoleLabel)",
          style = MaterialTheme.typography.titleSmall,
          fontWeight = FontWeight.Bold,
          color = MaterialTheme.colorScheme.error,
        )
        if (userEmail.isNotBlank()) {
          Text(
            text = "Account: $userEmail",
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
          )
        }
        if (isEnrolledProvider) {
          Text(
            text =
              "Note: Deleting this account will also remove your Service Provider profile, public directory listing, and verification records.",
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.error,
          )
        }
        Text(
          text =
            "Type DELETE below to confirm permanent account deletion through our Firebase backend, or submit a deletion request via Help & Support.",
          style = MaterialTheme.typography.bodySmall,
          color = MaterialTheme.colorScheme.onSurfaceVariant,
        )
        OutlinedTextField(
          value = confirmInput,
          onValueChange = onConfirmInputChange,
          label = { Text("Type DELETE to confirm") },
          singleLine = true,
          colors = greenThemeTextFieldColors(),
          modifier = Modifier.fillMaxWidth().testTag("delete_account_confirm_input"),
        )
        Button(
          onClick = onConfirmDeleteAccount,
          enabled = confirmInput.trim().equals("DELETE", ignoreCase = true) && !isBusy,
          colors =
            ButtonDefaults.buttonColors(
              containerColor = MaterialTheme.colorScheme.error,
              contentColor = MaterialTheme.colorScheme.onError,
            ),
          shape = RoundedCornerShape(14.dp),
          modifier =
            Modifier.fillMaxWidth()
              .height(48.dp)
              .testTag("confirm_delete_account_button"),
        ) {
          if (isBusy) {
            CircularProgressIndicator(
              modifier = Modifier.size(18.dp),
              strokeWidth = 2.dp,
              color = MaterialTheme.colorScheme.onError,
            )
            Spacer(modifier = Modifier.width(8.dp))
          } else {
            Icon(
              imageVector = Icons.Rounded.DeleteForever,
              contentDescription = null,
              modifier = Modifier.size(18.dp),
            )
            Spacer(modifier = Modifier.width(8.dp))
          }
          Text("Delete Account Permanently", fontWeight = FontWeight.SemiBold)
        }
      } else {
        Text(
          text = "Not Signed In",
          style = MaterialTheme.typography.titleSmall,
          fontWeight = FontWeight.Bold,
        )
        Text(
          text =
            "Sign in with Google to delete your account immediately, or contact Help & Support to request manual data removal.",
          style = MaterialTheme.typography.bodySmall,
          color = MaterialTheme.colorScheme.onSurfaceVariant,
        )
      }

      OutlinedButton(
        onClick = onOpenSupport,
        shape = RoundedCornerShape(14.dp),
        modifier =
          Modifier.fillMaxWidth()
            .height(48.dp)
            .testTag("request_deletion_support_button"),
      ) {
        Icon(
          imageVector = Icons.AutoMirrored.Rounded.HelpOutline,
          contentDescription = null,
          modifier = Modifier.size(18.dp),
        )
        Spacer(modifier = Modifier.width(8.dp))
        Text("Request Deletion via Support")
      }
    }
  }
}

@Composable
private fun DocumentMetaRow(label: String, value: String) {
  Row(
    modifier = Modifier.fillMaxWidth(),
    horizontalArrangement = Arrangement.SpaceBetween,
    verticalAlignment = Alignment.Top,
  ) {
    Text(
      text = label,
      style = MaterialTheme.typography.bodySmall,
      color = MaterialTheme.colorScheme.onSurfaceVariant,
      modifier = Modifier.weight(0.42f),
    )
    Spacer(modifier = Modifier.width(8.dp))
    Text(
      text = value,
      style = MaterialTheme.typography.bodySmall,
      fontWeight = FontWeight.SemiBold,
      color = MaterialTheme.colorScheme.onSurface,
      modifier = Modifier.weight(0.58f),
    )
  }
}

@Composable
fun TermsUpdateAcceptanceDialog(
  currentVersion: String = SkillConnectPlatformInfo.CURRENT_TERMS_VERSION,
  previouslyAcceptedVersion: String,
  isBusy: Boolean,
  onAcceptTerms: () -> Unit,
  onSignOut: () -> Unit,
) {
  var checked by remember(currentVersion) { mutableStateOf(false) }
  var docSheetToInspect by remember { mutableStateOf<SettingsDocumentType?>(null) }

  AlertDialog(
    onDismissRequest = {},
    title = {
      Text(
        text =
          if (previouslyAcceptedVersion.isBlank()) "Accept Terms & Conditions"
          else "Updated Terms & Conditions",
        fontWeight = FontWeight.Bold,
      )
    },
    text = {
      Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
        Text(
          text =
            if (previouslyAcceptedVersion.isBlank())
              "Before continuing, please review and accept the SkillConnect Terms & Conditions (Version $currentVersion)."
            else
              "SkillConnect Terms & Conditions have been updated to Version $currentVersion (previously accepted: $previouslyAcceptedVersion). Please review and accept the updated Terms to continue.",
          style = MaterialTheme.typography.bodySmall,
          lineHeight = 18.sp,
          color = MaterialTheme.colorScheme.onSurfaceVariant,
        )

        Row(
          modifier = Modifier.fillMaxWidth(),
          horizontalArrangement = Arrangement.spacedBy(8.dp),
        ) {
          OutlinedButton(
            onClick = { docSheetToInspect = SettingsDocumentType.TERMS_CONDITIONS },
            shape = RoundedCornerShape(12.dp),
            modifier = Modifier.weight(1f).testTag("dialog_read_terms_button"),
          ) {
            Text("Terms & Conditions", fontSize = 12.sp)
          }
          OutlinedButton(
            onClick = { docSheetToInspect = SettingsDocumentType.PRIVACY_POLICY },
            shape = RoundedCornerShape(12.dp),
            modifier = Modifier.weight(1f).testTag("dialog_read_privacy_button"),
          ) {
            Text("Privacy Policy", fontSize = 12.sp)
          }
        }

        Row(
          modifier =
            Modifier.fillMaxWidth()
              .clip(RoundedCornerShape(10.dp))
              .clickable { checked = !checked }
              .padding(vertical = 4.dp),
          verticalAlignment = Alignment.CenterVertically,
        ) {
          Checkbox(
            checked = checked,
            onCheckedChange = { checked = it },
            modifier = Modifier.testTag("updated_terms_accept_checkbox"),
          )
          Text(
            text =
              "I have read and accept SkillConnect Terms & Conditions (Version $currentVersion) and Privacy Policy.",
            style = MaterialTheme.typography.bodySmall,
            modifier = Modifier.weight(1f),
          )
        }
      }
    },
    confirmButton = {
      Button(
        onClick = onAcceptTerms,
        enabled = checked && !isBusy,
        modifier = Modifier.testTag("updated_terms_accept_button"),
      ) {
        if (isBusy) {
          CircularProgressIndicator(
            modifier = Modifier.size(16.dp),
            strokeWidth = 2.dp,
            color = MaterialTheme.colorScheme.onPrimary,
          )
          Spacer(modifier = Modifier.width(6.dp))
        }
        Text("Accept & Continue")
      }
    },
    dismissButton = {
      TextButton(
        onClick = onSignOut,
        enabled = !isBusy,
        modifier = Modifier.testTag("updated_terms_signout_button"),
      ) {
        Text("Sign Out")
      }
    },
  )

  docSheetToInspect?.let { docType ->
    SettingsDocumentSheet(
      documentType = docType,
      isSignedIn = true,
      onSwitchDocument = { docSheetToInspect = it },
      onDismiss = { docSheetToInspect = null },
    )
  }
}
