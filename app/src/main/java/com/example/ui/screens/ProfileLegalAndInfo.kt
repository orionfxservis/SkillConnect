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
import androidx.compose.material3.FilterChip
import androidx.compose.material3.TextButton
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.unit.LayoutDirection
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
  const val GITHUB_REPO_URL = "https://github.com/orionfxservis/SkillConnect"
  const val HOSTED_PRIVACY_POLICY_URL =
    "https://orionfxservis.github.io/SkillConnect/privacy-policy.html"
  const val HOSTED_TERMS_CONDITIONS_URL =
    "https://orionfxservis.github.io/SkillConnect/terms-and-conditions.html"
  const val HOSTED_TERMS_CONDITIONS_UR_URL =
    "https://orionfxservis.github.io/SkillConnect/terms-and-conditions-ur.html"
  const val HOSTED_TERMS_SERVICE_URL =
    "https://orionfxservis.github.io/SkillConnect/terms-of-service.html"
  const val HOSTED_SERVICE_PROVIDER_AGREEMENT_URL =
    "https://orionfxservis.github.io/SkillConnect/service-provider-agreement.html"
  const val HOSTED_SERVICE_PROVIDER_AGREEMENT_UR_URL =
    "https://orionfxservis.github.io/SkillConnect/service-provider-agreement-ur.html"
  const val HOSTED_PROVIDER_CODE_OF_CONDUCT_URL =
    "https://orionfxservis.github.io/SkillConnect/provider-code-of-conduct.html"
  const val HOSTED_PROVIDER_CODE_OF_CONDUCT_UR_URL =
    "https://orionfxservis.github.io/SkillConnect/provider-code-of-conduct-ur.html"
  const val HOSTED_HELP_AND_SUPPORT_URL =
    "https://orionfxservis.github.io/SkillConnect/help-and-support.html"
  const val HOSTED_HELP_AND_SUPPORT_UR_URL =
    "https://orionfxservis.github.io/SkillConnect/help-and-support-ur.html"
  const val CURRENT_TERMS_VERSION = TermsConsentTracker.CURRENT_TERMS_VERSION
  const val PROVIDER_AGREEMENT_VERSION = "1.0"
  const val PROVIDER_CODE_OF_CONDUCT_VERSION = "1.0"
  const val PRIVACY_POLICY_VERSION = "2026-11-29"
}

enum class SettingsDocumentType {
  PRIVACY_POLICY,
  TERMS_CONDITIONS,
  TERMS_SERVICE,
  SERVICE_PROVIDER_AGREEMENT,
  PROVIDER_CODE_OF_CONDUCT,
  HELP_AND_SUPPORT,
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
  fun getDocument(type: SettingsDocumentType, language: String = "en"): SkillConnectDocument {
    if (language == "ur") {
      when (type) {
        SettingsDocumentType.TERMS_CONDITIONS ->
          return getUrduTermsAndConditions()
        SettingsDocumentType.SERVICE_PROVIDER_AGREEMENT ->
          return getUrduServiceProviderAgreement()
        SettingsDocumentType.PROVIDER_CODE_OF_CONDUCT ->
          return getUrduProviderCodeOfConduct()
        SettingsDocumentType.HELP_AND_SUPPORT ->
          return getUrduHelpAndSupport()
        SettingsDocumentType.ABOUT ->
          return getUrduAbout()
        else -> Unit
      }
    }
    return when (type) {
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
                    DocumentSubSection(
                      heading = "4.5 Data Processing and International Transfers",
                      paragraphs =
                        listOf(
                          "SkillConnect may use third-party technology infrastructure and service providers to host, store, process, secure, and deliver application services.",
                          "Depending on the services configured and the location of the relevant infrastructure, personal information may be processed or stored on servers located inside or outside Pakistan.",
                          "Such processing may involve service providers operating under their applicable contractual terms, privacy policies, and security arrangements.",
                          "We take reasonable steps to use appropriate service configurations and safeguards when information is processed by third-party providers.",
                          "Users should review the privacy and data-processing information published by relevant third-party service providers where applicable.",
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
                subSections =
                  listOf(
                    DocumentSubSection(
                      heading = "Additional Location Privacy Notice",
                      paragraphs =
                        listOf(
                          "SkillConnect will request location access when a feature requires location information. Location collection should be limited to the purposes explained to the user and the permissions granted.",
                          "A provider's approximate service area may be displayed publicly to help customers discover relevant professionals. Precise GPS coordinates and private residential addresses are not intended for unrestricted public display.",
                          "Where location information is shared with a customer for a specific booking or service arrangement, such sharing should be limited to what is reasonably necessary for that purpose.",
                          "If background location functionality is introduced, it will be subject to appropriate Android permissions, clear in-app disclosures, and any additional consent required by applicable rules.",
                        ),
                    )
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
                    "Users may request deletion of their SkillConnect accounts through the account deletion option available in the application or through the external Account Deletion page published on our website.",
                    "After receiving a valid account deletion request, SkillConnect will verify the request and take reasonable steps to delete or de-identify personal information associated with the account, subject to applicable legal obligations and legitimate retention requirements.",
                    "Certain records may need to be retained for a limited period where reasonably necessary, including:",
                  ),
                bullets =
                  listOf(
                    "Pending bookings, unresolved complaints, or disputes.",
                    "Financial, payment, and transaction records required for accounting or legal purposes.",
                    "Fraud prevention, security investigations, and abuse prevention records.",
                    "Records necessary to establish, exercise, or defend legal claims.",
                    "Information required to comply with applicable legal obligations.",
                  ),
                closingParagraphs =
                  listOf(
                    "Where information is retained, access will be restricted and the information will not be used for unrelated purposes.",
                    "Where technically and legally appropriate, personal information will be deleted or de-identified from active systems. Information remaining in backups may be removed according to the applicable backup retention cycle.",
                    "Deleting the application from your mobile device does not automatically delete your SkillConnect account.",
                    "For instructions or to submit a deletion request, visit our Account Deletion page or contact support@skillconnect.orionfx.net.",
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
                heading = "11. Children's Privacy and Minimum Age",
                paragraphs =
                  listOf(
                    "SkillConnect is intended for individuals aged 18 years or older.",
                    "Individuals under the age of 18 should not create accounts or independently register as customers or service providers on the platform.",
                    "We do not knowingly intend to collect personal information from children through account registration.",
                    "If we become aware that an account has been created by a person below the minimum permitted age, or that personal information has been collected inappropriately, we may restrict the account and take appropriate steps to review and address the matter.",
                    "Parents or legal guardians who believe that a child has provided personal information through SkillConnect may contact our support team.",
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
              DocumentSection(
                heading = "16. Cookies, Analytics and Website Technologies",
                paragraphs =
                  listOf(
                    "The SkillConnect website may use cookies, browser storage, analytics tools, or similar technologies where required to operate the website, understand website performance, improve user experience, and maintain security.",
                    "These technologies may collect technical information such as browser type, device information, pages visited, referral information, and general usage statistics.",
                    "Where third-party analytics or embedded services are used, their providers may process technical information according to their own privacy policies.",
                    "Users may manage or restrict cookies through their browser settings. Disabling certain technologies may affect some website functionality.",
                    "We will update this section if additional website tracking or analytics technologies are introduced.",
                  ),
              ),
            ),
          footerNote = "End of Privacy Policy • © 2026 SkillConnect – Orion Fx. All rights reserved.",
        )

      SettingsDocumentType.TERMS_CONDITIONS ->
        SkillConnectDocument(
          type = SettingsDocumentType.TERMS_CONDITIONS,
          title = "Terms & Conditions",
          subtitle = "Connecting People with Skilled Professionals",
          lastUpdated = "Effective Date: 7 December 2026 • Version: 1.1",
          summaryBanner =
            "These Terms & Conditions (Version 1.1) govern access to and use of the SkillConnect mobile application, website features, and associated platform services.",
          metadataRows =
            listOf(
              "Platform" to SkillConnectPlatformInfo.APP_NAME,
              "Developer / Platform Operator" to SkillConnectPlatformInfo.DEVELOPER_NAME,
              "Application" to "SkillConnect Android Mobile Application",
              "Website" to SkillConnectPlatformInfo.WEBSITE_URL,
              "Support Email" to SkillConnectPlatformInfo.SUPPORT_EMAIL,
              "Effective Date" to "7 December 2026",
              "Version" to "1.1",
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
                    "SkillConnect is a digital service-discovery and connection platform designed to help customers discover and connect with independent technicians, skilled workers, professional service providers, and legal professionals, including Advocates.",
                    "These Terms & Conditions govern access to and use of the SkillConnect mobile application, website features, and associated platform services.",
                    "By creating an account, selecting the applicable acceptance option, or using features where acceptance is not separately required, you agree to comply with these Terms and the other applicable policies of SkillConnect.",
                    "Where an affirmative acceptance is required, such as during account registration or following a material policy update, your acceptance must be recorded through the relevant platform process.",
                    "If you do not agree with these Terms, you should not register for or use the relevant SkillConnect services.",
                    "These Terms should be read together with the SkillConnect Privacy Policy, applicable Terms of Service, and, where relevant, the Service Provider Agreement and Provider Code of Conduct.",
                  ),
              ),
              DocumentSection(
                heading = "2. Definitions",
                paragraphs = listOf("For the purposes of these Terms:"),
                bullets =
                  listOf(
                    "SkillConnect / Platform: The SkillConnect mobile application, website features, and associated digital services.",
                    "Operator / We / Us: Orion Fx / Orion Fx Services, the developer and operator of SkillConnect.",
                    "User: Any person accessing or using SkillConnect.",
                    "Customer: A user searching for, requesting, or booking services.",
                    "Service Provider: A technician, skilled worker, professional, business, or other eligible provider registered on SkillConnect.",
                    "Advocate: An independent legal professional registered to offer legal consultation or representation.",
                    "Administrator: An authorised person responsible for managing the platform through the Admin Console.",
                    "Booking: A service request submitted by a customer to a service provider through SkillConnect.",
                    "Platform Fee: A fee charged by SkillConnect for an applicable subscription, account plan, or platform feature.",
                    "Service Charges: Amounts charged by an independent service provider for work, materials, consultations, or other services.",
                    "Policies: The Privacy Policy, Terms of Service, Service Provider Agreement, Provider Code of Conduct, and other applicable platform policies.",
                  ),
              ),
              DocumentSection(
                heading = "3. Eligibility and Account Registration",
                paragraphs = listOf("To register for and use SkillConnect, you must:"),
                numberedItems =
                  listOf(
                    "Be at least 18 years old.",
                    "Provide accurate and complete registration information.",
                    "Use a valid mobile number or email address as required.",
                    "Keep your account information updated.",
                    "Maintain the confidentiality of your login credentials.",
                    "Use only your own account unless authorised to act on behalf of another person or organisation.",
                    "Provide additional information or documents when reasonably required for verification or legal compliance.",
                    "Comply with applicable laws and these Terms.",
                  ),
                subSections =
                  listOf(
                    DocumentSubSection(
                      heading = "You must not:",
                      bullets =
                        listOf(
                          "Create an account using another person's identity without lawful authorisation.",
                          "Provide false, incomplete, or misleading information.",
                          "Create multiple accounts to misuse promotional offers or platform limits.",
                          "Impersonate another user, professional, company, or organisation.",
                          "Use SkillConnect for unlawful activities.",
                          "Sell, transfer, or share your account without the platform's permission.",
                        ),
                    )
                  ),
                closingParagraphs =
                  listOf(
                    "You are responsible for maintaining appropriate account security and promptly reporting suspected unauthorised access.",
                    "SkillConnect may request additional verification where reasonably necessary to protect users and the platform.",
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
                          "Browse available service categories.",
                          "Search for nearby service providers.",
                          "View public provider profiles and available ratings.",
                          "Review available service information and charges.",
                          "Submit service booking requests.",
                          "Communicate regarding bookings.",
                          "Submit genuine reviews and complaints.",
                          "Contact Help & Support.",
                        ),
                      highlightNote =
                        "Customers must provide genuine service requests, communicate honestly, and treat service providers respectfully.",
                    ),
                    DocumentSubSection(
                      heading = "4.2 Technicians and Service Providers",
                      paragraphs =
                        listOf(
                          "Service providers may register to offer eligible services through SkillConnect. They are responsible for:"
                        ),
                      bullets =
                        listOf(
                          "Providing accurate personal and professional information.",
                          "Selecting appropriate service categories.",
                          "Providing genuine qualifications and experience.",
                          "Submitting requested verification documents.",
                          "Maintaining accurate service charges and availability.",
                          "Responding honestly to customer requests.",
                          "Providing services professionally and responsibly.",
                          "Updating their profile when relevant information changes.",
                          "Complying with the Service Provider Agreement and Provider Code of Conduct.",
                        ),
                      highlightNote =
                        "Service providers must not claim qualifications, licences, certifications, registrations, or experience they do not possess. Registration does not guarantee employment, customers, bookings, income, or a minimum amount of work.",
                    ),
                    DocumentSubSection(
                      heading = "4.3 Advocates and Legal Professionals",
                      paragraphs =
                        listOf(
                          "Advocates may register to make their legal services discoverable to customers. They are responsible for:"
                        ),
                      bullets =
                        listOf(
                          "Providing accurate Bar Council enrolment and professional details.",
                          "Maintaining all required professional registrations.",
                          "Practising only within their lawful professional authority.",
                          "Providing accurate information about their legal practice areas.",
                          "Complying with applicable professional rules and ethical obligations.",
                          "Maintaining client confidentiality and professional conduct.",
                          "Avoiding misleading claims about legal outcomes or guarantees.",
                        ),
                      highlightNote =
                        "SkillConnect may request supporting documents to verify professional registration. Registration on SkillConnect does not itself establish that an Advocate is authorised to practise law.",
                    ),
                  ),
              ),
              DocumentSection(
                heading = "5. Provider Verification and Approval",
                paragraphs =
                  listOf(
                    "SkillConnect may introduce verification procedures for technicians, service providers, and Advocates. Verification may include reviewing:"
                  ),
                bullets =
                  listOf(
                    "Identity information.",
                    "CNIC details, where applicable.",
                    "Professional certificates.",
                    "Bar Council enrolment details.",
                    "Relevant licences and registrations.",
                    "Other supporting documents.",
                  ),
                subSections =
                  listOf(
                    DocumentSubSection(
                      heading = "Verification Status & Conditions",
                      paragraphs =
                        listOf(
                          "Provider accounts may have different verification statuses, such as Pending, Under Review, Approved, or Rejected. The following conditions apply:"
                        ),
                      bullets =
                        listOf(
                          "1. Submitting documents does not guarantee approval.",
                          "2. Only authorised administrators or designated verification personnel may approve or reject verification requests.",
                          "3. A verified badge indicates that specified verification checks have been completed by SkillConnect.",
                          "4. A verified badge does not guarantee service quality, professional conduct, future performance, or the absence of undiscovered issues.",
                          "5. SkillConnect may request updated documents or additional information.",
                          "6. Misleading, forged, expired, or invalid documents may result in rejection or account restrictions.",
                          "7. SkillConnect may remove or suspend verification status if relevant information is found to be false, expired, or no longer valid.",
                        ),
                    )
                  ),
                closingParagraphs =
                  listOf(
                    "Verification procedures may vary depending on the professional category and the documents required.",
                    "Users should independently check a professional's identity, credentials, licences, and suitability before engaging their services.",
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
                    "IT Experts, Mobile Repair Technicians, Generator Technicians, Lift Technicians.",
                    "Civil Engineers, Architects, Network Technicians, Construction Workers, General Labour.",
                    "Doctors and healthcare professionals, Teachers and tutors, Printing and advertising services, Gardeners and outdoor service providers.",
                    "Advocates and legal professionals, and other categories introduced by the platform.",
                  ),
                closingParagraphs =
                  listOf(
                    "SkillConnect may add, modify, reorganise, restrict, or remove categories as the platform develops.",
                    "Service providers are responsible for selecting categories that accurately represent the services they are qualified and legally permitted to provide.",
                    "SkillConnect may hide, restrict, or remove profiles containing misleading, inappropriate, unlawful, or prohibited information.",
                  ),
              ),
              DocumentSection(
                heading = "7. Booking Rules and Service Arrangements",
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
                    "Completing, rescheduling, or cancelling the booking.",
                  ),
                subSections =
                  listOf(
                    DocumentSubSection(
                      heading = "Pre-Work Agreement",
                      paragraphs =
                        listOf(
                          "A booking request does not automatically mean that a service provider has accepted the request. A booking will be treated as confirmed according to the booking status and confirmation process displayed in the application.",
                          "Customers and service providers should clearly agree on the following before work begins:",
                        ),
                      bullets =
                        listOf(
                          "Nature and scope of the service.",
                          "Service charges and additional costs.",
                          "Materials, equipment, and transportation requirements.",
                          "Expected start and completion times.",
                          "Payment arrangements.",
                          "Cancellation conditions and any other relevant terms.",
                        ),
                    )
                  ),
                closingParagraphs =
                  listOf(
                    "Unless expressly stated otherwise, the service arrangement is between the customer and the independent service provider.",
                    "SkillConnect facilitates booking requests and related communication but does not automatically become a party to the separate agreement between the customer and provider.",
                    "Both parties must provide accurate information and communicate honestly throughout the booking process.",
                  ),
              ),
              DocumentSection(
                heading = "8. Cancellation, Complaints and Disputes",
                paragraphs =
                  listOf(
                    "Customers and service providers should communicate promptly if a booking needs to be cancelled, rescheduled, or changed.",
                    "SkillConnect may provide booking cancellation, complaint submission, and dispute-handling features. Users must not:",
                  ),
                bullets =
                  listOf(
                    "Submit false complaints.",
                    "Repeatedly make bookings without a genuine intention to use the service.",
                    "Accept bookings and intentionally fail to attend without reasonable communication.",
                    "Misuse cancellation features to harass another user.",
                    "Submit misleading evidence during a dispute.",
                    "Use complaints to threaten or unfairly pressure another person.",
                  ),
                closingParagraphs =
                  listOf(
                    "Where a dispute is reported, SkillConnect may review available booking information, messages, complaints, and other relevant records, subject to its Privacy Policy and applicable law.",
                    "SkillConnect may take appropriate platform action based on the available information. Where reasonably practicable, the parties may be asked to provide additional information or evidence before a decision is made.",
                    "A complaint alone does not establish that a user has violated these Terms. SkillConnect aims to facilitate fair handling of platform-related complaints but does not guarantee that every dispute can be resolved or that a particular outcome will be achieved.",
                    "Nothing in this section prevents users from exercising their legal rights or approaching the relevant authorities.",
                  ),
              ),
              DocumentSection(
                heading = "9. Service Charges, Platform Fees and Payments",
                paragraphs =
                  listOf(
                    "Service providers are responsible for accurately communicating their service charges and any additional costs to customers.",
                    "Customers should confirm the final price, service scope, materials, transportation costs, consultation charges, and other relevant expenses with the provider before work begins.",
                    "Where SkillConnect introduces paid plans, subscriptions, booking charges, advertising charges, or other platform fees:",
                  ),
                bullets =
                  listOf(
                    "Applicable charges will be communicated through the platform.",
                    "Users must review the relevant pricing and conditions before purchasing.",
                    "Payments must be made through the supported payment methods.",
                    "Payment status will be subject to confirmation through the relevant payment process.",
                    "Refunds, where applicable, will be handled according to the published payment and refund terms and applicable law.",
                    "Users must provide accurate payment information.",
                  ),
                closingParagraphs =
                  listOf(
                    "Users must not manipulate payment records, submit fraudulent payment evidence, or attempt to bypass legitimate platform charges.",
                    "Unless a specific payment arrangement is clearly provided by SkillConnect, service charges agreed directly between customers and independent providers are separate from SkillConnect platform fees.",
                    "SkillConnect will communicate if it introduces a payment collection or processing arrangement that changes how service payments are handled. A payment made for a SkillConnect subscription or platform feature is separate from any amount agreed between a customer and an independent service provider.",
                  ),
              ),
              DocumentSection(
                heading = "10. Free and Paid Account Plans",
                paragraphs =
                  listOf(
                    "SkillConnect may provide different account plans for eligible service providers.",
                    "New provider accounts may initially receive access to a Free plan with a limited number of eligible confirmed bookings or calls. The platform may introduce a paid or upgraded plan, including a Charged or Paid plan, offering additional features or higher booking limits. The following conditions apply:",
                  ),
                numberedItems =
                  listOf(
                    "Plan features, prices, and usage limits will be displayed in the application or relevant purchase interface.",
                    "Free plan usage limits may be enforced by the platform.",
                    "Paid plan features become available subject to successful payment and activation.",
                    "SkillConnect may revise plan prices, features, and limits with appropriate notice.",
                    "Users must not manipulate account information to bypass plan restrictions.",
                    "Promotional offers will be subject to their stated duration and conditions.",
                    "Renewal, cancellation, and refund conditions will be communicated before or during the applicable purchase process.",
                  ),
                closingParagraphs =
                  listOf(
                    "Temporary free registration or promotional offers do not create a permanent entitlement to free services.",
                    "SkillConnect does not guarantee a minimum number of bookings, calls, customers, or income under any account plan.",
                    "Any material change to an existing paid plan will be communicated appropriately, subject to applicable law and the relevant subscription conditions.",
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
                    "Avoid sharing another person's location without authorisation.",
                    "Use location-sharing features responsibly.",
                    "Avoid using location information to stalk, harass, threaten, or monitor another person without authorisation.",
                  ),
                closingParagraphs =
                  listOf(
                    "Service providers are responsible for managing their availability and location-sharing settings.",
                    "The display of an approximate service area does not necessarily disclose a provider's precise residential or current location.",
                    "Precise location information will be handled according to the applicable permissions, feature settings, and SkillConnect Privacy Policy.",
                    "Location permissions and data handling are also governed by the SkillConnect Privacy Policy.",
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
                    "Comply with applicable law.",
                  ),
                closingParagraphs =
                  listOf(
                    "Users must not purchase, fabricate, manipulate, or threaten others to obtain ratings.",
                    "SkillConnect may review, remove, restrict, or disable reviews that violate these Terms or applicable law.",
                    "A review represents the opinion or experience of the person submitting it and does not necessarily represent the views of SkillConnect.",
                  ),
              ),
              DocumentSection(
                heading = "13. User Conduct and Prohibited Activities",
                paragraphs =
                  listOf(
                    "All users must use SkillConnect lawfully, responsibly, and respectfully. The following activities are prohibited:"
                  ),
                numberedItems =
                  listOf(
                    "Fraud, scams, impersonation, or identity theft.",
                    "Uploading forged or misleading documents.",
                    "Harassment, threats, abuse, or discrimination.",
                    "Posting illegal, offensive, or harmful content.",
                    "Misusing another person's personal information.",
                    "Attempting unauthorised access to accounts or platform systems.",
                    "Interfering with application security or functionality.",
                    "Spamming users or sending unsolicited promotional messages.",
                    "Manipulating reviews, ratings, bookings, or payment records.",
                    "Using SkillConnect for unlawful services or activities.",
                    "Misrepresenting professional qualifications.",
                    "Collecting user information without authorisation or a lawful basis.",
                    "Attempting to bypass account restrictions or security controls.",
                    "Uploading malicious software or harmful files.",
                    "Using the platform to facilitate illegal transactions or activities.",
                  ),
                closingParagraphs =
                  listOf(
                    "SkillConnect may investigate reported violations and take appropriate action in accordance with these Terms and applicable policies."
                  ),
              ),
              DocumentSection(
                heading = "14. Independent Service Providers and Professional Responsibility",
                paragraphs =
                  listOf(
                    "Technicians, service providers, and Advocates listed on SkillConnect are independent professionals.",
                    "Unless expressly agreed otherwise in a separate written arrangement, registration on SkillConnect does not make a provider an employee, agent, partner, or representative of Orion Fx. Each provider is responsible for:",
                  ),
                bullets =
                  listOf(
                    "The quality and safety of their services.",
                    "Their professional qualifications and legal authorisation.",
                    "Their conduct toward customers.",
                    "Their agreed charges and service commitments.",
                    "Their compliance with applicable laws and professional requirements.",
                    "Any warranties or guarantees they personally offer.",
                    "Their own taxes, business expenses, and legal obligations, where applicable.",
                  ),
                closingParagraphs =
                  listOf(
                    "Customers should verify the provider's identity, qualifications, service scope, and charges before entering into an agreement.",
                    "Nothing in this section excludes any responsibility that SkillConnect may have under applicable law or a separate written agreement.",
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
                    "Is not a law firm.",
                    "Does not itself provide legal advice.",
                    "Does not represent customers in court.",
                    "Does not guarantee legal outcomes.",
                    "Does not create an Advocate-client relationship merely through registration or use of the platform.",
                  ),
                closingParagraphs =
                  listOf(
                    "Any legal consultation, representation, professional advice, or agreement is between the customer and the relevant Advocate.",
                    "Users should independently verify the Advocate's Bar Council registration, professional standing, and suitability before engaging their services.",
                    "Advocates remain responsible for complying with applicable professional laws, regulations, and ethical obligations. SkillConnect does not interfere with the independent professional judgement or legal advice of an Advocate.",
                  ),
              ),
              DocumentSection(
                heading = "16. Privacy and Personal Information",
                paragraphs =
                  listOf(
                    "Users' personal information is handled according to the SkillConnect Privacy Policy. SkillConnect may process relevant information to provide:"
                  ),
                bullets =
                  listOf(
                    "Account registration and authentication.",
                    "Provider discovery and profile management.",
                    "Booking and communication features.",
                    "Identity and professional verification.",
                    "Customer support and complaint handling.",
                    "Payment and subscription administration.",
                    "Platform security, fraud prevention, and service improvement.",
                  ),
                closingParagraphs =
                  listOf(
                    "Users must not misuse, copy, publish, or disclose another user's personal information obtained through SkillConnect without proper authorisation or a lawful basis.",
                    "The Privacy Policy explains how personal information is collected, used, stored, shared, and deleted, along with applicable user rights and privacy-related procedures.",
                    "Users should review the Privacy Policy before using features that require personal information or location permissions.",
                  ),
              ),
              DocumentSection(
                heading = "17. Account Suspension, Restrictions and Termination",
                paragraphs =
                  listOf(
                    "SkillConnect may restrict, suspend, or terminate an account where reasonably necessary, including when:"
                  ),
                bullets =
                  listOf(
                    "A user violates these Terms or applicable platform policies.",
                    "False identity or professional information is submitted.",
                    "Fraudulent activity is detected.",
                    "A user misuses bookings, payments, or platform features.",
                    "Harassment, threats, or other serious misconduct are reported.",
                    "Verification requirements are not satisfied.",
                    "Continued platform access creates a reasonable security, legal, or operational risk.",
                    "A user repeatedly attempts to bypass platform restrictions.",
                  ),
                closingParagraphs =
                  listOf(
                    "Depending on the circumstances, actions may include a warning, request for information, temporary restriction, profile suspension, account suspension, or termination.",
                    "Where appropriate and legally permitted, SkillConnect will provide an explanation and a reasonable opportunity for the affected user to respond before a final decision. Users may submit an appeal through the available Help & Support process where an appeal mechanism is provided.",
                    "SkillConnect may take immediate temporary protective action where reasonably necessary to address serious safety, fraud, security, or legal risks. Such action may be reviewed afterwards where appropriate.",
                    "A complaint alone does not automatically establish a violation. Users may request account deletion through the available application feature or the published Account Deletion process. Account suspension or termination does not remove obligations or liabilities that arose before termination.",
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
                    "Maintenance.",
                    "Technical failures.",
                    "Internet or network interruptions.",
                    "Third-party service outages.",
                    "Security incidents.",
                    "Updates and improvements.",
                    "Circumstances outside our reasonable control.",
                  ),
                closingParagraphs =
                  listOf(
                    "SkillConnect may add, modify, suspend, or discontinue features where reasonably necessary for platform operation, security, legal compliance, or improvement.",
                    "Where a material change significantly affects existing users, SkillConnect will make reasonable efforts to provide appropriate notice.",
                  ),
              ),
              DocumentSection(
                heading = "19. Intellectual Property and User-Submitted Content",
                paragraphs =
                  listOf(
                    "The SkillConnect name, logo, application design, software, platform content, and associated branding are owned by or lawfully used by their respective rights holders. Users must not:"
                  ),
                bullets =
                  listOf(
                    "Copy or reproduce protected platform content without authorisation.",
                    "Reverse engineer or attempt to extract source code except where permitted by law.",
                    "Use SkillConnect branding without permission.",
                    "Distribute unauthorised modified versions of the application.",
                    "Infringe the intellectual property rights of other users or third parties.",
                  ),
                closingParagraphs =
                  listOf(
                    "Users retain ownership of the content and materials they lawfully submit, subject to the rights of any other person or rights holder.",
                    "By submitting profile information, photographs, service descriptions, reviews, or other content, users grant SkillConnect a limited, non-exclusive, royalty-free permission to host, store, reproduce, display, and process that content as reasonably necessary to operate, promote, secure, and improve the platform. This permission is limited to the purposes of providing and operating SkillConnect and does not transfer ownership of user content to the platform.",
                    "Users confirm that they have the necessary rights or permissions to submit and share their content. SkillConnect may remove or restrict content that violates these Terms, applicable policies, or the rights of another person. Where appropriate, users may request correction or removal of their submitted content, subject to applicable legal and operational requirements.",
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
                    "SkillConnect does not guarantee that a customer will find a suitable provider.",
                    "Verification does not guarantee future conduct or service performance.",
                    "SkillConnect does not guarantee uninterrupted or error-free platform availability.",
                    "SkillConnect is not automatically a party to agreements made directly between customers and providers.",
                    "SkillConnect does not guarantee the accuracy of every user-submitted profile, review, or service description.",
                  ),
                closingParagraphs =
                  listOf(
                    "SkillConnect will remain responsible for obligations that it expressly accepts under these Terms or that cannot lawfully be excluded or limited.",
                    "Nothing in these Terms excludes or limits any consumer rights, statutory protections, or other legal remedies that cannot be excluded or limited under applicable law.",
                  ),
              ),
              DocumentSection(
                heading = "21. User Responsibility and Indemnity",
                paragraphs =
                  listOf(
                    "Users are responsible for their own actions, information, content, and conduct while using SkillConnect.",
                    "To the extent permitted by applicable law, a user may be responsible for losses, claims, damages, or reasonable expenses arising directly from:",
                  ),
                bullets =
                  listOf(
                    "The user's unlawful conduct or fraudulent activity.",
                    "A material violation of these Terms.",
                    "Infringement of another person's intellectual property or legal rights.",
                    "Deliberate misuse of another person's personal information.",
                    "False or misleading information knowingly submitted by the user.",
                  ),
                closingParagraphs =
                  listOf(
                    "Any responsibility under this section will be assessed according to the user's conduct, the circumstances, and applicable law.",
                    "Nothing in this section creates an obligation to indemnify SkillConnect for its own unlawful conduct, negligence where liability cannot legally be excluded, or obligations that cannot lawfully be transferred to a user.",
                  ),
              ),
              DocumentSection(
                heading = "22. Changes to These Terms",
                paragraphs =
                  listOf("SkillConnect may update these Terms & Conditions from time to time to reflect:"),
                bullets =
                  listOf(
                    "New features and services.",
                    "Changes to booking or payment processes.",
                    "New provider categories.",
                    "Security improvements.",
                    "Changes in applicable laws.",
                    "Operational or business requirements.",
                  ),
                closingParagraphs =
                  listOf(
                    "Updated Terms will be published through the application or another appropriate platform location with a revised version number and effective date.",
                    "Where changes are material, SkillConnect will make reasonable efforts to notify affected users. Where required, users will be asked to review and affirmatively accept the revised Terms before continuing to use affected services.",
                    "Previous versions and relevant acceptance records may be retained for legal, security, and audit purposes in accordance with the Privacy Policy and applicable law.",
                  ),
              ),
              DocumentSection(
                heading = "23. Governing Law and Dispute Resolution",
                paragraphs =
                  listOf(
                    "These Terms & Conditions are intended to operate in accordance with the applicable laws of Pakistan, subject to mandatory legal protections and jurisdictional requirements.",
                    "Users are encouraged to raise platform-related complaints through SkillConnect Help & Support so that the matter can be reviewed through the available complaint-handling process.",
                    "Where a dispute cannot be resolved through the platform, the parties may pursue the remedies available under applicable Pakistani law before the relevant competent authority or court.",
                    "Nothing in this section prevents a user from exercising any statutory rights, consumer protections, or other legal remedies available under applicable law.",
                  ),
              ),
              DocumentSection(
                heading = "24. Contact Information",
                paragraphs =
                  listOf(
                    "For questions, complaints, clarification, or assistance regarding these Terms & Conditions, contact:"
                  ),
                bullets =
                  listOf(
                    "Platform: ${SkillConnectPlatformInfo.APP_NAME}",
                    "Developer / Operator: ${SkillConnectPlatformInfo.DEVELOPER_NAME}",
                    "Email: ${SkillConnectPlatformInfo.SUPPORT_EMAIL}",
                    "Website: ${SkillConnectPlatformInfo.WEBSITE_URL}",
                    "In-App Support: SkillConnect → Help & Support",
                  ),
                closingParagraphs =
                  listOf(
                    "For privacy-related requests, please refer to the SkillConnect Privacy Policy or contact our support team."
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

      SettingsDocumentType.SERVICE_PROVIDER_AGREEMENT ->
        SkillConnectDocument(
          type = SettingsDocumentType.SERVICE_PROVIDER_AGREEMENT,
          title = "Service Provider Agreement",
          subtitle = "Independent Technicians, Skilled Workers & Professionals",
          lastUpdated = "Version ${SkillConnectPlatformInfo.PROVIDER_AGREEMENT_VERSION} • Jurisdiction: Pakistan",
          summaryBanner =
            "This Service Provider Agreement establishes the terms governing registration and use of SkillConnect (operated by Orion FX / SkillConnect) by independent service providers in Pakistan.",
          metadataRows =
            listOf(
              "Version" to SkillConnectPlatformInfo.PROVIDER_AGREEMENT_VERSION,
              "Platform" to SkillConnectPlatformInfo.APP_NAME,
              "Platform Operator" to "Orion FX / SkillConnect",
              "Jurisdiction" to "Pakistan",
            ),
          hostedUrl = SkillConnectPlatformInfo.HOSTED_SERVICE_PROVIDER_AGREEMENT_URL,
          hostedActionLabel = "Open Hosted Service Provider Agreement",
          sections =
            listOf(
              DocumentSection(
                heading = "1. Introduction and Acceptance",
                paragraphs =
                  listOf(
                    "This Service Provider Agreement (\"Agreement\") establishes the terms and conditions governing registration and use of the SkillConnect platform by technicians, skilled workers, independent professionals and other service providers (\"Service Provider\", \"Provider\", \"you\" or \"your\").",
                    "SkillConnect is a digital platform operated by Orion FX to help customers discover and connect with independent service providers offering different services.",
                    "By registering as a service provider, selecting the acceptance checkbox and submitting your registration, you confirm that you have read, understood and agreed to this Agreement, together with the applicable Terms & Conditions, Privacy Policy and other relevant platform policies.",
                    "If you do not agree with this Agreement, you must not complete provider registration or use the platform as a registered service provider.",
                  ),
              ),
              DocumentSection(
                heading = "2. Eligibility and Registration",
                paragraphs = listOf("To register as a service provider on SkillConnect:"),
                bullets =
                  listOf(
                    "You must be at least 18 years old, unless a different age is legally permitted for the particular activity.",
                    "You must provide accurate, genuine and complete registration information.",
                    "You must provide a valid mobile number and email address where required.",
                    "You must select the service categories relevant to your actual skills and experience.",
                    "You must provide genuine qualifications, experience and professional information.",
                    "You must provide valid identity, professional registration, licence or other documents when reasonably requested and legally permitted.",
                    "You must not register using another person's identity or documents without lawful authority.",
                  ),
                closingParagraphs =
                  listOf(
                    "SkillConnect may review submitted information and request additional details before approving a provider account.",
                    "Registration approval is subject to the platform's verification and account policies. Submission of an application does not guarantee approval or public listing.",
                  ),
              ),
              DocumentSection(
                heading = "3. Independent Service Provider Relationship",
                paragraphs =
                  listOf(
                    "SkillConnect is a technology platform that facilitates connections between customers and independent service providers.",
                    "Unless a separate written agreement expressly states otherwise, registration does not create an employment, partnership, joint venture, agency, franchise or employer-employee relationship between SkillConnect / Orion FX and the Service Provider.",
                    "The Service Provider:",
                  ),
                bullets =
                  listOf(
                    "Operates independently and is responsible for their own services.",
                    "Is not automatically an employee, agent or representative of SkillConnect.",
                    "Is not authorised to make commitments, promises or agreements on behalf of SkillConnect.",
                    "May decide whether to accept or decline service requests.",
                    "Is responsible for the work they personally undertake.",
                    "Is responsible for their own tools, equipment, transport and business resources, unless otherwise agreed.",
                    "Is responsible for their applicable taxes, permits, licences and legal obligations.",
                  ),
                closingParagraphs =
                  listOf(
                    "SkillConnect does not guarantee employment, fixed working hours, a minimum number of bookings, customers, income or continuous work opportunities.",
                    "The actual working relationship and applicable law will determine the legal status of the parties; the wording of this Agreement alone does not override any mandatory legal rights.",
                  ),
              ),
              DocumentSection(
                heading = "4. Service Provider Rights",
                paragraphs =
                  listOf(
                    "SkillConnect recognises that registered service providers should be treated fairly and respectfully.",
                    "Subject to platform policies and applicable law, service providers have the right to:",
                  ),
                bullets =
                  listOf(
                    "Create and maintain an accurate professional profile.",
                    "Display their skills, experience, qualifications and relevant service information.",
                    "Receive booking requests and enquiries through available platform features.",
                    "Review service requirements before accepting a booking.",
                    "Decide whether to accept or decline a new service request.",
                    "Discuss and agree on service charges with customers before starting work.",
                    "Refuse work that is unsafe, unlawful, outside their qualifications or beyond their professional competence.",
                    "Receive respectful treatment from customers.",
                    "Protect their personal information and control location-sharing permissions as provided by platform settings.",
                    "Report harassment, threats, fraud, non-payment, unsafe working conditions or other misconduct.",
                    "Request clarification or review of account restrictions or complaints, subject to platform procedures.",
                    "Contact SkillConnect support for platform-related assistance.",
                  ),
              ),
              DocumentSection(
                heading = "5. Service Provider Responsibilities",
                paragraphs = listOf("Every Service Provider agrees to:"),
                bullets =
                  listOf(
                    "Maintain accurate and updated profile information.",
                    "Provide services honestly and professionally.",
                    "Accept only work within their actual skills, experience and qualifications.",
                    "Maintain all legally required licences, permits, registrations and certifications.",
                    "Follow applicable laws, safety requirements and professional standards.",
                    "Use suitable tools, equipment and protective measures for the work undertaken.",
                    "Communicate clearly and respectfully with customers.",
                    "Provide accurate quotations and disclose applicable charges before work begins.",
                    "Obtain customer approval for additional work or additional costs.",
                    "Complete accepted bookings responsibly and communicate delays or changes promptly.",
                    "Protect customer property and personal information.",
                    "Avoid fraud, harassment, threats, discrimination, abusive behaviour and misleading claims.",
                    "Avoid using the platform for unlawful, prohibited or unauthorised activities.",
                    "Notify SkillConnect if their professional licence, registration or eligibility is suspended, cancelled or otherwise affected where relevant to their listed services.",
                  ),
                closingParagraphs =
                  listOf(
                    "A Service Provider must not claim qualifications, experience or professional status that they do not possess."
                  ),
              ),
              DocumentSection(
                heading = "6. Customer Communication and Service Arrangements",
                paragraphs =
                  listOf(
                    "The Service Provider must discuss important service details with the customer before commencing work, including:"
                  ),
                bullets =
                  listOf(
                    "Nature and scope of the required service.",
                    "Expected work duration, where reasonably known.",
                    "Labour charges and visit fees.",
                    "Materials, parts and additional expenses.",
                    "Payment method and payment timing.",
                    "Any relevant warranty or limitations offered by the provider.",
                    "Special requirements, access arrangements and safety concerns.",
                  ),
                closingParagraphs =
                  listOf(
                    "Any additional work or charges must be communicated and agreed upon by the customer before proceeding.",
                    "Service Providers must not demand unauthorised charges, misrepresent prices or use misleading statements to obtain bookings.",
                  ),
              ),
              DocumentSection(
                heading = "7. Bookings, Acceptance and Cancellations",
                paragraphs =
                  listOf(
                    "A service request or booking enquiry is not necessarily a confirmed booking.",
                    "A booking should be treated as accepted only when the relevant confirmation is recorded or communicated through the platform's booking process.",
                    "Once a Service Provider accepts a booking, they should make reasonable efforts to fulfil the agreed commitment.",
                    "If a provider cannot attend or complete the service, they should notify the customer as soon as reasonably possible and follow the applicable cancellation procedure.",
                    "Repeated unjustified cancellations, false availability, deliberate no-shows or misuse of the booking system may result in account review or restrictions.",
                    "Customers are also expected to honour accepted arrangements and communicate cancellations or changes promptly.",
                    "Any cancellation charges, refund rules or other booking-related conditions will be governed by the applicable platform policies and the agreement between the customer and provider, subject to applicable law.",
                  ),
              ),
              DocumentSection(
                heading = "8. Service Charges, Platform Fees and Payments",
                paragraphs =
                  listOf(
                    "The Service Provider is responsible for discussing and agreeing on service charges with the customer unless a specific pricing arrangement is expressly provided through the platform.",
                    "The Service Provider must clearly disclose labour charges, visit fees, material costs, transport costs and other applicable charges before starting the work.",
                    "SkillConnect may introduce subscription plans, platform charges, promotional fees or other commercial arrangements. Any applicable provider fees, limits, payment deadlines and plan benefits will be communicated through the platform or a separate pricing policy.",
                    "The provider agrees to pay properly disclosed and applicable platform charges according to the relevant plan and payment terms.",
                    "SkillConnect will not represent a provider's private income, customer payment or service charge as a guaranteed platform payment unless the platform expressly offers such a payment arrangement.",
                    "Where a payment is collected or processed by SkillConnect, the applicable payment terms, deductions, settlement arrangements and refund rules will be disclosed separately.",
                    "Providers must not use misleading payment claims, fraudulent payment evidence or unauthorised methods to bypass platform payment procedures.",
                  ),
              ),
              DocumentSection(
                heading = "9. Worker Safety and Right to Refuse Unsafe Work",
                paragraphs =
                  listOf(
                    "SkillConnect recognises the importance of the personal safety and dignity of independent service providers.",
                    "A Service Provider may refuse or discontinue a service where:",
                  ),
                bullets =
                  listOf(
                    "The location appears unsafe or presents a serious risk.",
                    "The customer threatens, harasses or abuses the provider.",
                    "The requested work is unlawful.",
                    "The work is outside the provider's qualifications or competence.",
                    "Required safety equipment or reasonable safety conditions are unavailable.",
                    "The customer requests work that presents an unreasonable danger to people or property.",
                  ),
                closingParagraphs =
                  listOf(
                    "Where reasonably possible, the provider should communicate the reason for refusing or stopping the work and notify SkillConnect if support is required.",
                    "Service Providers should take appropriate safety precautions, use suitable protective equipment and avoid undertaking work beyond their competence.",
                    "SkillConnect may review reported safety incidents and take appropriate platform action. However, SkillConnect is not an emergency response service and cannot guarantee the physical safety of users at service locations.",
                    "In an emergency, users should contact the relevant emergency authorities directly.",
                  ),
              ),
              DocumentSection(
                heading = "10. Customer Conduct and Protection of Service Providers",
                paragraphs =
                  listOf(
                    "SkillConnect expects customers to treat service providers respectfully and lawfully.",
                    "Customers must not:",
                  ),
                bullets =
                  listOf(
                    "Threaten, harass, intimidate or physically harm service providers.",
                    "Demand illegal, unsafe or unauthorised work.",
                    "Refuse agreed payment for services properly provided.",
                    "Provide misleading service requirements or deliberately conceal serious safety risks.",
                    "Discriminate against service providers unlawfully.",
                    "Misuse provider contact information, photographs, documents or location information.",
                    "Make false or malicious complaints.",
                  ),
                closingParagraphs =
                  listOf(
                    "Service Providers are encouraged to report such incidents through the platform's support channels and retain relevant evidence where safe and lawful to do so.",
                    "SkillConnect may investigate reported incidents and take appropriate action under its policies.",
                  ),
              ),
              DocumentSection(
                heading = "11. Verification and Professional Qualifications",
                paragraphs =
                  listOf(
                    "SkillConnect may request and review identity documents, qualifications, licences, professional registrations, experience records and other relevant information.",
                    "The Service Provider authorises SkillConnect to conduct reasonable verification checks using information and sources lawfully available for that purpose.",
                    "The provider must ensure that all submitted documents and information are genuine and current.",
                    "Any verification status or badge displayed by SkillConnect represents only the specific checks actually completed. It is not a guarantee of the provider's complete identity, qualifications, professional competence, conduct, financial position or service quality.",
                    "The Service Provider remains responsible for maintaining all legally required professional qualifications, registrations and licences.",
                  ),
              ),
              DocumentSection(
                heading = "12. Special Requirements for Regulated Services",
                paragraphs =
                  listOf(
                    "Service Providers operating in regulated professions must comply with the laws and professional requirements applicable to their field.",
                    "Examples include:",
                  ),
                bullets =
                  listOf(
                    "Doctors and healthcare professionals: Required professional qualifications and valid registration with the relevant regulatory authority, including PMDC registration where applicable.",
                    "Lawyers and advocates: Applicable Bar Council enrolment and practising requirements.",
                    "Electrical, construction and technical professionals: Relevant permits, certifications and safety requirements where legally required.",
                    "Other regulated services: Any applicable registration, licence or professional approval required by law.",
                  ),
                closingParagraphs =
                  listOf(
                    "SkillConnect may restrict, reject or remove a professional listing if required credentials are missing, expired, invalid or reasonably suspected to be false.",
                    "Providers must not offer regulated professional services beyond their lawful scope of practice.",
                  ),
              ),
              DocumentSection(
                heading = "13. Privacy, Personal Information and Location",
                paragraphs =
                  listOf(
                    "The Service Provider agrees that registration and use of SkillConnect may involve the collection and processing of relevant personal, contact, profile, verification and location information in accordance with the Privacy Policy and applicable law.",
                    "SkillConnect will use such information for legitimate platform purposes, including account administration, verification, service discovery, booking functionality, security and support.",
                    "The Service Provider must:",
                  ),
                bullets =
                  listOf(
                    "Keep login credentials and verification codes confidential.",
                    "Not share account access with unauthorised individuals.",
                    "Provide location permissions only as needed for platform features.",
                    "Avoid publicly sharing sensitive personal information.",
                    "Not collect, use, disclose or misuse customers' personal information for unauthorised purposes.",
                    "Report suspected account compromise or privacy incidents promptly.",
                  ),
                closingParagraphs =
                  listOf(
                    "Exact live location should not be publicly disclosed without appropriate authorisation. Location visibility and sharing must follow platform privacy settings and policies.",
                    "Further details are provided in the SkillConnect Privacy Policy.",
                  ),
              ),
              DocumentSection(
                heading = "14. Customer Property and Professional Conduct",
                paragraphs =
                  listOf(
                    "Service Providers must take reasonable care of customer property, premises, equipment and belongings while performing a service.",
                    "Providers must not remove, damage, misuse or retain customer property without lawful authority.",
                    "Any keys, access cards, documents or other property received from customers must be handled responsibly and returned as agreed.",
                    "Providers must not request or accept unlawful benefits, bribes or unauthorised commissions connected with platform bookings.",
                  ),
              ),
              DocumentSection(
                heading = "15. Complaints, Investigations and Disputes",
                paragraphs =
                  listOf(
                    "Customers and Service Providers may submit complaints through the support channels made available by SkillConnect.",
                    "SkillConnect may:",
                  ),
                bullets =
                  listOf(
                    "Review the complaint and available information.",
                    "Request explanations or supporting evidence from the relevant parties.",
                    "Review booking records, messages and relevant platform activity, subject to privacy rules and applicable law.",
                    "Facilitate communication between the parties where appropriate.",
                    "Take proportionate platform action where a policy violation is established or reasonably suspected.",
                  ),
                closingParagraphs =
                  listOf(
                    "Both customers and providers are expected to cooperate honestly with reasonable investigations.",
                    "SkillConnect does not guarantee that every disagreement, payment dispute, workmanship complaint or personal dispute can be resolved.",
                    "The parties remain responsible for their own agreements and obligations. Nothing in this Agreement prevents either party from exercising legal rights or seeking remedies available under applicable law.",
                  ),
              ),
              DocumentSection(
                heading = "16. Account Restrictions, Suspension and Removal",
                paragraphs =
                  listOf(
                    "SkillConnect may restrict, suspend or terminate a provider account where there are reasonable grounds to believe that the provider has:"
                  ),
                bullets =
                  listOf(
                    "Submitted false or fraudulent information.",
                    "Used another person's identity or documents unlawfully.",
                    "Provided misleading qualifications or expired professional credentials.",
                    "Engaged in fraud, harassment, threats, violence or serious misconduct.",
                    "Repeatedly violated accepted booking commitments or platform policies.",
                    "Misused customer information or platform features.",
                    "Engaged in unlawful or prohibited activities.",
                    "Created a serious safety, privacy or security risk.",
                    "Failed to comply with applicable platform fees or account obligations after appropriate notice, where relevant.",
                  ),
                closingParagraphs =
                  listOf(
                    "Where reasonably practicable, SkillConnect will communicate the reason for an account restriction and provide an opportunity to respond or request a review.",
                    "Immediate temporary restrictions may be applied where reasonably necessary to address serious safety, fraud, privacy, security or legal concerns.",
                    "Account action will be subject to applicable law and the platform's review procedures.",
                  ),
              ),
              DocumentSection(
                heading = "17. Account Closure and Termination",
                paragraphs =
                  listOf(
                    "A Service Provider may request account closure through the available account settings or support channels, subject to identity verification and applicable procedures.",
                    "Before closure, outstanding bookings, payment matters, complaints and other obligations should be addressed where reasonably possible.",
                    "SkillConnect may terminate or discontinue a provider account in accordance with this Agreement, applicable policies and law.",
                    "Termination does not automatically remove obligations, liabilities or payment matters that arose before termination.",
                    "Certain information may be retained after account closure where required or permitted by applicable law, legitimate recordkeeping needs or dispute-resolution requirements, in accordance with the Privacy Policy.",
                  ),
              ),
              DocumentSection(
                heading = "18. Platform Availability and Technical Limitations",
                paragraphs =
                  listOf(
                    "SkillConnect aims to maintain a useful and reliable platform but does not guarantee uninterrupted availability, error-free operation or continuous access to every feature.",
                    "The platform may be updated, modified, temporarily suspended or discontinued for maintenance, security, technical, business or legal reasons.",
                    "SkillConnect is not responsible for failures caused by internet connectivity, mobile devices, third-party services, payment providers or circumstances beyond its reasonable control, subject to applicable law.",
                  ),
              ),
              DocumentSection(
                heading = "19. Indemnity and Allocation of Responsibility",
                paragraphs =
                  listOf(
                    "To the extent permitted by applicable law, the Service Provider is responsible for losses, claims or liabilities arising from the provider's own unlawful conduct, fraud, negligence, breach of this Agreement, unauthorised activities or failure to fulfil their professional obligations.",
                    "The Service Provider agrees to cooperate in resolving such claims and, where legally appropriate, to indemnify SkillConnect / Orion FX against reasonable direct losses and expenses arising from the provider's established breach or misconduct.",
                    "SkillConnect remains responsible for its own acts, omissions and obligations to the extent required by applicable law.",
                    "Nothing in this Agreement requires a Service Provider to indemnify SkillConnect for losses caused by SkillConnect's own negligence, wilful misconduct, unlawful conduct or breach of a legal duty.",
                  ),
              ),
              DocumentSection(
                heading = "20. Intellectual Property and Platform Use",
                paragraphs =
                  listOf(
                    "SkillConnect's name, logo, branding, software, website, application design and other platform materials are owned by or licensed to their respective rights holders.",
                    "The Service Provider receives a limited, non-exclusive, non-transferable permission to use the platform for legitimate service-provider activities in accordance with applicable policies.",
                    "Providers retain ownership of their original professional content, photographs and materials, subject to rights belonging to other parties.",
                    "By submitting profile information, photographs or service descriptions, the provider grants SkillConnect permission to display and use that material for operating, presenting and promoting the provider's listing and platform services, in accordance with the Privacy Policy and any permissions or settings selected by the provider.",
                    "The provider must not upload material that infringes another person's intellectual property, privacy or legal rights.",
                  ),
              ),
              DocumentSection(
                heading = "21. Changes to This Agreement",
                paragraphs =
                  listOf(
                    "SkillConnect may update this Agreement when necessary due to changes in platform functionality, business practices, security requirements or applicable law.",
                    "Material changes will be communicated through the platform or another appropriate communication channel.",
                    "Where renewed acceptance is required, providers must review and accept the updated Agreement before continuing to use the affected provider features.",
                    "The accepted version and acceptance date may be recorded for account and compliance purposes.",
                  ),
              ),
              DocumentSection(
                heading = "22. Governing Law and Dispute Resolution",
                paragraphs =
                  listOf(
                    "This Agreement is governed by the applicable laws of Pakistan.",
                    "The parties should first attempt to resolve disputes through good-faith communication and the available SkillConnect complaint procedure.",
                    "Where a dispute cannot be resolved, either party may pursue remedies before a competent court or other lawful forum having jurisdiction under applicable Pakistani law.",
                    "Nothing in this Agreement removes any mandatory legal rights available to either party.",
                  ),
              ),
              DocumentSection(
                heading = "23. General Provisions",
                paragraphs =
                  listOf(
                    "If any provision of this Agreement is held invalid or unenforceable, the remaining provisions will continue to apply to the extent legally permitted.",
                    "A failure by SkillConnect to enforce a provision on one occasion does not automatically waive its right to enforce that provision later.",
                    "This Agreement, together with the applicable Terms & Conditions, Privacy Policy and other incorporated platform policies, forms the contractual framework governing provider use of SkillConnect.",
                    "Where a separate signed agreement expressly addresses a specific matter, that agreement will govern that matter to the extent of any inconsistency, subject to applicable law.",
                  ),
              ),
              DocumentSection(
                heading = "24. Electronic Acceptance and Provider Declaration",
                paragraphs =
                  listOf(
                    "By selecting the acceptance checkbox and submitting provider registration, I confirm that:"
                  ),
                bullets =
                  listOf(
                    "I have read and understood this Service Provider Agreement.",
                    "The information and documents I have submitted are accurate and genuine to the best of my knowledge.",
                    "I understand that I am registering as an independent service provider and not automatically becoming an employee of SkillConnect or Orion FX.",
                    "I understand my responsibilities concerning professional qualifications, customer dealings, service charges, safety and accepted bookings.",
                    "I agree to follow the applicable SkillConnect policies and this Agreement.",
                    "I understand that SkillConnect does not guarantee employment, customers, bookings or income.",
                    "I understand that my acceptance may be electronically recorded with the agreement version and date.",
                  ),
                closingParagraphs =
                  listOf(
                    "SkillConnect – Connecting Skills with Opportunities.",
                    "Platform Support: Use the Help & Support section in the application or the official support contact published by SkillConnect.",
                  ),
              ),
            ),
          footerNote = "End of Service Provider Agreement (Version 1.0) • © 2026 SkillConnect – Orion FX.",
        )

      SettingsDocumentType.PROVIDER_CODE_OF_CONDUCT ->
        SkillConnectDocument(
          type = SettingsDocumentType.PROVIDER_CODE_OF_CONDUCT,
          title = "Provider Code of Conduct",
          subtitle = "Standards of Professional Behaviour, Honesty, Safety & Responsibility",
          lastUpdated = "Version ${SkillConnectPlatformInfo.PROVIDER_AGREEMENT_VERSION} • Islamic Republic of Pakistan",
          summaryBanner =
            "The Provider Code of Conduct establishes the minimum standards of professional behaviour, honesty, safety, responsibility and respect expected from every service provider registered with SkillConnect.",
          metadataRows =
            listOf(
              "Version" to SkillConnectPlatformInfo.PROVIDER_AGREEMENT_VERSION,
              "Applicable to" to
                "All registered service providers, technicians, skilled workers, professionals and businesses using SkillConnect",
              "Platform operated by" to "Orion FX",
              "Jurisdiction" to "Islamic Republic of Pakistan",
            ),
          hostedUrl = SkillConnectPlatformInfo.HOSTED_PROVIDER_CODE_OF_CONDUCT_URL,
          hostedActionLabel = "Open Hosted Provider Code of Conduct",
          sections =
            listOf(
              DocumentSection(
                heading = "1. Purpose of This Code",
                paragraphs =
                  listOf(
                    "The Provider Code of Conduct establishes the minimum standards of professional behaviour, honesty, safety, responsibility and respect expected from every service provider registered with SkillConnect.",
                    "Its purpose is to:",
                  ),
                bullets =
                  listOf(
                    "Protect customers and service providers.",
                    "Promote professional, reliable and respectful services.",
                    "Maintain trust and transparency across the platform.",
                    "Prevent fraud, harassment, discrimination, misconduct and unsafe practices.",
                    "Establish clear responsibilities for providers using SkillConnect.",
                  ),
                closingParagraphs =
                  listOf("Every provider must read, understand and follow this Code while using the platform."),
              ),
              DocumentSection(
                heading = "2. Professional Behaviour and Respect",
                paragraphs = listOf("Every provider must:"),
                bullets =
                  listOf(
                    "Treat customers, their families, colleagues and other individuals with courtesy, dignity and respect.",
                    "Communicate professionally and avoid abusive, threatening, insulting or inappropriate language.",
                    "Behave honestly and responsibly during calls, messages, visits and service delivery.",
                    "Respect customers' homes, workplaces, privacy, belongings and personal boundaries.",
                    "Avoid arguments, intimidation, harassment, discrimination or unwanted personal advances.",
                    "Maintain professional boundaries and avoid conduct that may make customers feel uncomfortable or unsafe.",
                    "Respect other service providers and never deliberately damage their reputation through false statements.",
                  ),
              ),
              DocumentSection(
                heading = "3. Honest Registration and Accurate Information",
                paragraphs = listOf("Providers must:"),
                bullets =
                  listOf(
                    "Submit their correct name, contact details, address or service location, experience and professional information.",
                    "Provide genuine photographs and accurate descriptions of their services.",
                    "Never submit fake identity documents, certificates, licences, qualifications or experience records.",
                    "Never use another person's identity, account or professional credentials.",
                    "Immediately inform SkillConnect if their phone number, business details, qualifications or other important profile information changes.",
                    "Keep their profile updated and ensure that listed services match their actual skills and capabilities.",
                    "Not claim to be verified, certified, licensed or professionally qualified unless the relevant status has been genuinely established.",
                  ),
                closingParagraphs =
                  listOf(
                    "False, misleading or fraudulent registration information may result in verification failure, suspension or account termination."
                  ),
              ),
              DocumentSection(
                heading = "4. Skills, Qualifications and Professional Licensing",
                paragraphs = listOf("Every provider must:"),
                bullets =
                  listOf(
                    "Accept only work that they are competent and qualified to perform.",
                    "Maintain any legally required licence, registration, certification or professional authorisation.",
                    "Never claim expertise or qualifications they do not possess.",
                    "Follow applicable laws, technical standards, safety requirements and professional regulations in Pakistan.",
                    "Inform customers honestly when a task requires a specialist, additional expertise or a legally authorised professional.",
                    "Avoid performing work beyond their training or professional competence.",
                  ),
                subSections =
                  listOf(
                    DocumentSubSection(
                      heading = "Special requirements for regulated services:",
                      bullets =
                        listOf(
                          "Doctors and healthcare professionals must hold valid qualifications and applicable PMDC registration or other legally required authorisation.",
                          "Lawyers and advocates must hold valid enrolment with the relevant Bar Council and comply with applicable professional rules.",
                          "Electrical, solar, gas, lift, construction and other regulated technical work must be performed by appropriately qualified or authorised persons where required by law.",
                        ),
                    )
                  ),
                closingParagraphs =
                  listOf(
                    "Providers must not offer services that they are legally prohibited or unqualified to perform.",
                    "SkillConnect may request supporting documents and may restrict or suspend a provider if required credentials cannot be verified.",
                  ),
              ),
              DocumentSection(
                heading = "5. Service Quality and Professional Responsibility",
                paragraphs = listOf("Providers must:"),
                bullets =
                  listOf(
                    "Deliver services with reasonable care, skill and professional attention.",
                    "Complete agreed work according to the scope, price and timeline accepted with the customer.",
                    "Use suitable tools, materials and equipment for the task.",
                    "Explain the nature of the work, expected results, limitations and possible additional costs before proceeding.",
                    "Inform the customer if a delay, technical problem or unexpected issue occurs.",
                    "Avoid unnecessary repairs, false diagnoses, unnecessary replacements or inflated material costs.",
                    "Never deliberately damage customer property or misuse supplied materials.",
                    "Correct or address legitimate workmanship concerns in a fair and reasonable manner, subject to the agreed service terms and applicable law.",
                  ),
                closingParagraphs =
                  listOf("Providers must not promise results that they cannot reasonably deliver."),
              ),
              DocumentSection(
                heading = "6. Booking Acceptance and Customer Communication",
                paragraphs = listOf("Providers must:"),
                bullets =
                  listOf(
                    "Accept bookings only when they are available and capable of completing the requested service.",
                    "Review the customer's service request and location before accepting a booking.",
                    "Confirm the service scope, estimated charges, visit arrangements and expected completion time directly with the customer.",
                    "Respond to customer calls and messages in a reasonable time.",
                    "Notify customers promptly if they cannot attend or complete an accepted booking.",
                    "Avoid accepting multiple bookings that cannot reasonably be fulfilled.",
                    "Never falsely mark a booking as completed, accepted or attended.",
                    "Keep booking-related communication truthful and relevant.",
                  ),
              ),
              DocumentSection(
                heading = "7. Pricing, Charges and Payments",
                paragraphs = listOf("Providers must:"),
                bullets =
                  listOf(
                    "Communicate service charges clearly before starting work.",
                    "Explain labour charges, visit fees, materials, transportation and other applicable costs separately where appropriate.",
                    "Obtain the customer's agreement before carrying out additional work or increasing the agreed price.",
                    "Never demand hidden charges, unauthorised payments, tips or personal benefits.",
                    "Issue a receipt or written payment confirmation when reasonably requested or required by law.",
                    "Never misrepresent SkillConnect subscription fees or platform charges to customers.",
                    "Follow the payment arrangements agreed with the customer and any applicable SkillConnect payment policy.",
                  ),
                subSections =
                  listOf(
                    DocumentSubSection(
                      heading = "SkillConnect provider plans:",
                      bullets =
                        listOf(
                          "Under the Free plan, a provider is entitled to up to five confirmed bookings per applicable monthly period, subject to the platform's current plan rules.",
                          "The Charged/Paid plan provides unlimited confirmed bookings according to its applicable terms and published price.",
                          "Subscription charges, plan limits, introductory offers and any future changes will be communicated through official SkillConnect channels.",
                          "Providers must not attempt to manipulate bookings, accounts or activity to bypass plan limits or applicable fees.",
                        ),
                    )
                  ),
                closingParagraphs =
                  listOf(
                    "SkillConnect may update its plans and charges with appropriate notice, subject to applicable law and the relevant platform terms."
                  ),
              ),
              DocumentSection(
                heading = "8. Attendance, Punctuality and Cancellations",
                paragraphs = listOf("Providers must:"),
                bullets =
                  listOf(
                    "Arrive at the agreed location at the confirmed time or notify the customer of a reasonable delay.",
                    "Keep their contact number reachable around the agreed appointment.",
                    "Cancel or reschedule as early as possible if they cannot attend.",
                    "Give a genuine reason for cancellation when requested.",
                    "Avoid repeatedly accepting and cancelling bookings without reasonable cause.",
                    "Never mark themselves as present or completed when they did not attend or perform the service.",
                    "Respect the customer's right to cancel or reschedule under the agreed booking terms.",
                  ),
                closingParagraphs =
                  listOf("Repeated unexplained cancellations or failure to attend may affect a provider's platform status."),
              ),
              DocumentSection(
                heading = "9. Customer Safety, Property and Privacy",
                paragraphs = listOf("Providers must:"),
                bullets =
                  listOf(
                    "Respect the privacy and personal space of customers and household members.",
                    "Use customer addresses and contact details only for legitimate booking-related purposes.",
                    "Never share, sell, publish or misuse customer information.",
                    "Never photograph, record, livestream or publish a customer's home, family, documents or belongings without proper permission.",
                    "Never enter restricted rooms or areas without permission.",
                    "Never take, borrow, remove or use customer property without clear consent.",
                    "Keep customer keys, access cards, documents and other property secure and return them promptly.",
                    "Avoid bringing unauthorised individuals to a customer's property.",
                    "Immediately report suspected theft, property damage, safety incidents or serious misconduct through appropriate channels.",
                  ),
              ),
              DocumentSection(
                heading = "10. Provider Safety and Right to Refuse Unsafe Work",
                paragraphs =
                  listOf(
                    "SkillConnect recognises that providers also have the right to a safe and respectful working environment.",
                    "Providers may refuse, pause or leave a job when:",
                  ),
                bullets =
                  listOf(
                    "The location appears dangerous or threatening.",
                    "The customer behaves abusively, threatens or harasses them.",
                    "The work involves an unreasonable risk to life, health or safety.",
                    "The customer requests illegal, fraudulent or professionally prohibited work.",
                    "Necessary safety equipment, protective measures or working conditions are not available.",
                    "The agreed scope of work changes substantially without mutual agreement.",
                    "They reasonably believe that the work is beyond their competence or legal authorisation.",
                  ),
                closingParagraphs =
                  listOf(
                    "Providers should communicate the reason where it is safe to do so and report serious incidents to SkillConnect.",
                    "No provider should be penalised merely for refusing genuinely unsafe, unlawful or professionally inappropriate work, subject to a fair review of the circumstances.",
                  ),
              ),
              DocumentSection(
                heading = "11. Prohibited Conduct",
                paragraphs = listOf("The following conduct is strictly prohibited:"),
                bullets =
                  listOf(
                    "Fraud, theft, deception, forgery or misrepresentation.",
                    "Threats, physical violence, intimidation or harassment.",
                    "Sexual harassment, unwanted touching, inappropriate comments or exploitation.",
                    "Discrimination based on gender, religion, ethnicity, disability, age or other protected characteristics.",
                    "Carrying out illegal activities or knowingly assisting a customer in unlawful conduct.",
                    "Demanding bribes, unauthorised commissions or personal favours.",
                    "Using fake reviews, fake bookings, misleading ratings or manipulated feedback.",
                    "Creating multiple accounts to avoid restrictions or misuse platform benefits.",
                    "Sharing account passwords, verification codes or account access with unauthorised persons.",
                    "Misusing customer information, location data, photographs or documents.",
                    "Advertising false qualifications, fake business details or services that are not actually available.",
                    "Damaging, sabotaging or deliberately spreading false information about other providers or SkillConnect.",
                    "Using SkillConnect to promote scams, prohibited products, unlawful services or offensive content.",
                    "Circumventing platform rules, subscription limits or security controls.",
                    "Any conduct that creates a serious risk to customers, providers or the public.",
                  ),
              ),
              DocumentSection(
                heading = "12. Location Sharing and Account Security",
                paragraphs = listOf("Providers must:"),
                bullets =
                  listOf(
                    "Provide accurate service-area and location information.",
                    "Enable location access only through the platform's authorised features and permissions.",
                    "Never manipulate GPS information to mislead customers about availability or distance.",
                    "Keep login credentials, passwords and verification codes confidential.",
                    "Immediately report suspected unauthorised account access.",
                    "Not allow another person to operate under their verified identity without SkillConnect's written approval and any required customer consent.",
                  ),
                closingParagraphs =
                  listOf(
                    "Location sharing should be handled in accordance with the platform's privacy settings and Privacy Policy. Providers should not disclose private customer or provider location information to unauthorised persons."
                  ),
              ),
              DocumentSection(
                heading = "13. Reviews, Ratings and Complaints",
                paragraphs = listOf("Providers must:"),
                bullets =
                  listOf(
                    "Treat customer feedback professionally.",
                    "Never threaten, pressure or bribe customers to give positive reviews.",
                    "Never create fake reviews or ask others to submit dishonest feedback.",
                    "Not retaliate against customers for making genuine complaints.",
                    "Respond honestly and respectfully when a complaint is raised.",
                    "Provide relevant evidence or explanations when SkillConnect requests them during an investigation.",
                    "Report false accusations, abusive behaviour, payment disputes or safety concerns through official support channels.",
                  ),
                closingParagraphs =
                  listOf(
                    "Providers have the right to present their side of a complaint and submit relevant evidence before a final platform decision, subject to urgent safety measures where necessary."
                  ),
              ),
              DocumentSection(
                heading = "14. Direct Arrangements and Platform Integrity",
                paragraphs = listOf("Providers must:"),
                bullets =
                  listOf(
                    "Use SkillConnect honestly and in accordance with its booking and subscription policies.",
                    "Not manipulate booking records, customer requests or platform activity.",
                    "Not falsely claim that SkillConnect guarantees employment, a minimum income or a fixed number of customers.",
                    "Not use SkillConnect's name, logo or branding in misleading advertisements or unauthorised promotions.",
                    "Not falsely represent themselves as SkillConnect employees, agents or official representatives.",
                    "Respect any applicable booking, payment, customer protection and platform communication requirements.",
                  ),
                closingParagraphs =
                  listOf(
                    "Customers and providers may discuss service details and payment arrangements as permitted by the platform's current policies. Nothing in this Code creates a right to bypass an applicable platform fee, booking rule or contractual obligation."
                  ),
              ),
              DocumentSection(
                heading = "15. Cooperation with Verification and Investigations",
                paragraphs = listOf("Providers must:"),
                bullets =
                  listOf(
                    "Cooperate reasonably with identity, qualification and account verification.",
                    "Supply genuine and relevant documents when requested.",
                    "Respond honestly to complaints and investigation requests.",
                    "Preserve relevant booking records, receipts, messages and other evidence.",
                    "Never destroy, alter or fabricate evidence to influence an investigation.",
                    "Report serious safety incidents, suspected fraud or unlawful activity promptly.",
                  ),
                closingParagraphs =
                  listOf(
                    "SkillConnect will handle reports and investigations fairly, while taking reasonable steps to protect the privacy and safety of all parties."
                  ),
              ),
              DocumentSection(
                heading = "16. Enforcement and Disciplinary Action",
                paragraphs =
                  listOf(
                    "If a provider violates this Code, SkillConnect may take proportionate action depending on the seriousness, evidence, history and circumstances of the incident."
                  ),
                subSections =
                  listOf(
                    DocumentSubSection(
                      heading = "Possible actions include:",
                      bullets =
                        listOf(
                          "Advice or a formal warning.",
                          "Request for correction or additional information.",
                          "Temporary restriction of certain platform features.",
                          "Temporary suspension of the provider account.",
                          "Removal or hiding of a provider profile from search results.",
                          "Cancellation or restriction of affected bookings where reasonably necessary.",
                          "Permanent account termination in serious or repeated cases.",
                          "Referral to relevant authorities where required or appropriate under applicable law.",
                        ),
                    )
                  ),
                closingParagraphs =
                  listOf(
                    "Serious misconduct, fraud, threats, violence, exploitation, forged credentials or risks to personal safety may justify immediate protective action.",
                    "Where reasonably practicable, the provider will be informed of the reason for action and given an opportunity to respond or appeal. Urgent restrictions may be applied first where necessary to protect people, evidence or property.",
                  ),
              ),
              DocumentSection(
                heading = "17. Provider Rights and Fair Treatment",
                paragraphs =
                  listOf(
                    "SkillConnect expects providers to follow this Code and also recognises their right to fair treatment.",
                    "Providers have the right to:",
                  ),
                bullets =
                  listOf(
                    "Be treated respectfully by customers and SkillConnect.",
                    "Receive clear information about applicable platform rules, plan limits and charges.",
                    "Refuse unlawful, unsafe or professionally inappropriate work.",
                    "Communicate concerns and report harassment, threats, fraud or misconduct.",
                    "Submit evidence and explain their position in complaints or investigations.",
                    "Request a review of an account restriction or suspension through the available support process.",
                    "Have their personal information handled in accordance with the Privacy Policy and applicable law.",
                    "Receive payment for work according to the arrangements agreed with the customer and applicable law.",
                  ),
              ),
              DocumentSection(
                heading = "18. Independent Service Provider Status",
                paragraphs =
                  listOf(
                    "Unless a separate written agreement or applicable law establishes otherwise, registration with SkillConnect does not by itself make a provider an employee, partner, agent or representative of Orion FX or SkillConnect.",
                    "Providers generally remain responsible for:",
                  ),
                bullets =
                  listOf(
                    "Their professional decisions and service delivery.",
                    "Their tools, equipment and work arrangements.",
                    "Applicable taxes, licences, insurance and legal obligations.",
                    "Their dealings with customers and compliance with relevant laws.",
                  ),
                closingParagraphs =
                  listOf("This section does not remove any rights or responsibilities that may arise under applicable Pakistani law."),
              ),
              DocumentSection(
                heading = "19. Reporting Violations and Seeking Support",
                paragraphs =
                  listOf(
                    "Providers should report serious violations, unsafe conditions, fraud, harassment, threats, suspicious activity or other policy concerns through SkillConnect's official Help & Support facility or the officially published support contact.",
                    "Reports should include relevant details and supporting evidence where available. In an emergency involving immediate danger, providers should contact the appropriate local emergency services or law-enforcement authorities first.",
                  ),
              ),
              DocumentSection(
                heading = "20. Changes to This Code",
                paragraphs =
                  listOf(
                    "SkillConnect may revise this Code to improve safety, service quality, legal compliance and platform operations.",
                    "Material changes will be communicated through appropriate platform channels. Providers may be required to review and accept the updated version before continuing to use relevant provider features.",
                    "The latest published version will apply from its stated effective date, subject to applicable law.",
                  ),
              ),
              DocumentSection(
                heading = "21. Provider Declaration and Acceptance",
                paragraphs =
                  listOf(
                    "By registering as a provider, ticking the acceptance checkbox or continuing to use provider features after being asked to accept this Code, the provider confirms that:"
                  ),
                bullets =
                  listOf(
                    "They have read and understood the Provider Code of Conduct.",
                    "They agree to comply with its requirements.",
                    "They have provided genuine registration and professional information.",
                    "They will treat customers and other individuals respectfully.",
                    "They will perform only work that they are qualified and legally authorised to undertake.",
                    "They will follow applicable safety, privacy, booking and payment rules.",
                    "They understand that violations may result in warnings, restrictions, suspension or termination, subject to applicable policies and law.",
                  ),
                closingParagraphs =
                  listOf(
                    "SkillConnect — Operated by Orion FX",
                    "Document: Provider Code of Conduct • Version: 1.0 • Language: English",
                  ),
              ),
            ),
          footerNote = "End of Provider Code of Conduct (Version 1.0 – English) • © 2026 SkillConnect – Orion FX.",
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

      SettingsDocumentType.HELP_AND_SUPPORT -> getEnglishHelpAndSupport()

      SettingsDocumentType.ABOUT -> getEnglishAbout()
    }
  }

  private fun getEnglishAbout(): SkillConnectDocument =
    SkillConnectDocument(
      type = SettingsDocumentType.ABOUT,
      title = "About Us – SkillConnect",
      subtitle = "Connecting People with Skilled Professionals",
      lastUpdated = "SkillConnect v${SkillConnectPlatformInfo.APP_VERSION}",
      summaryBanner =
        "SkillConnect is a digital service-discovery and connection platform developed to make it easier for individuals, households, and businesses to discover and connect with skilled professionals, independent technicians, and local service providers.",
      metadataRows =
        listOf(
          "Platform" to SkillConnectPlatformInfo.APP_NAME,
          "Application Version" to "SkillConnect v${SkillConnectPlatformInfo.APP_VERSION}",
          "Developer / Operator" to SkillConnectPlatformInfo.DEVELOPER_NAME,
          "Support Email" to SkillConnectPlatformInfo.SUPPORT_EMAIL,
          "Website" to SkillConnectPlatformInfo.WEBSITE_URL,
          "GitHub Repository" to SkillConnectPlatformInfo.GITHUB_REPO_URL,
        ),
      hostedUrl = "${SkillConnectPlatformInfo.WEBSITE_URL}#about",
      hostedActionLabel = "Open About Us on Website",
      sections =
        listOf(
          DocumentSection(
            heading = "Connecting People with Skilled Professionals",
            paragraphs =
              listOf(
                "SkillConnect is a digital service-discovery and connection platform developed to make it easier for individuals, households, and businesses to discover and connect with skilled professionals, independent technicians, and local service providers.",
                "Whether you need an electrician, plumber, AC technician, carpenter, home painter, welder, generator technician, solar expert, IT specialist, mechanic, doctor, teacher, legal advocate, printing service, or another professional, SkillConnect helps you explore relevant service categories and discover service providers in your area.",
                "Our goal is to make finding local services simpler, more accessible, and more convenient while giving skilled individuals and independent professionals an opportunity to showcase their skills, experience, and services to potential customers.",
              ),
          ),
          DocumentSection(
            heading = "Our Mission",
            paragraphs =
              listOf(
                "Our mission is to connect people with relevant service providers through an accessible digital platform, encourage opportunities for skilled individuals, and support the growth of local service businesses and professional services."
              ),
          ),
          DocumentSection(
            heading = "What SkillConnect Offers",
            bullets =
              listOf(
                "Service Discovery: Explore different service categories and find professionals relevant to your requirements.",
                "Local Service Providers: Discover service providers operating in your area, subject to availability and location coverage.",
                "Professional Profiles: View available provider information, skills, experience, service details, and other profile information.",
                "Booking and Communication: Use available platform features to submit service requests and communicate with service providers.",
                "Opportunities for Skilled Individuals: Allow technicians and independent professionals to register, create profiles, and connect with potential customers.",
                "Growing Service Categories: Access a range of services, with additional categories introduced as the platform develops.",
              ),
          ),
          DocumentSection(
            heading = "For Customers",
            paragraphs =
              listOf(
                "SkillConnect helps customers discover service providers for household, technical, professional, and other everyday requirements.",
                "Customers can explore available categories, review the information displayed on provider profiles, and submit booking requests through the platform where the relevant features are available.",
                "Customers are encouraged to discuss service requirements, pricing, timelines, qualifications, and other important details directly with the selected provider before confirming any work.",
              ),
          ),
          DocumentSection(
            heading = "For Service Providers",
            paragraphs =
              listOf(
                "SkillConnect provides an opportunity for technicians, skilled workers, independent professionals, and eligible service businesses to showcase their services and connect with potential customers.",
                "Registered providers may create profiles, describe their skills and experience, select relevant service categories, and use available booking features according to their account plan and applicable platform policies.",
                "Registration does not guarantee employment, a minimum number of bookings, customers, or income.",
              ),
          ),
          DocumentSection(
            heading = "Our Platform's Role and Responsibilities",
            paragraphs =
              listOf(
                "SkillConnect operates as a digital discovery and connection platform. Unless expressly stated otherwise in a separate written agreement, SkillConnect does not directly employ registered service providers and does not itself perform the services offered by them.",
                "Service providers generally operate independently and are responsible for their own services, professional conduct, qualifications, licences, pricing, work arrangements, and compliance with applicable laws.",
                "Customers are responsible for evaluating the suitability of a provider and agreeing on the scope, price, schedule, and conditions of a service before work begins.",
                "SkillConnect may provide platform features for provider registration, profile information, verification, bookings, communication, reviews, complaints, and account management. The availability of these features does not constitute a guarantee of a provider's identity, qualifications, performance, or suitability unless a specific verification is expressly identified by SkillConnect.",
              ),
          ),
          DocumentSection(
            heading = "Professional Qualifications and Verification",
            paragraphs =
              listOf(
                "Certain services may require professional qualifications, licences, registrations, or other legal permissions.",
                "Providers offering regulated professional services, including medical and legal services, must hold the applicable qualifications and valid registrations required by the relevant Pakistani authorities or professional bodies.",
                "SkillConnect may request documents or conduct verification checks according to its policies. Any verification is limited to the checks expressly carried out and communicated by the platform. Customers should independently confirm professional credentials and suitability where necessary.",
              ),
          ),
          DocumentSection(
            heading = "Our Commitment",
            paragraphs =
              listOf(
                "We aim to develop SkillConnect as a useful, transparent, and accessible platform by:"
              ),
            bullets =
              listOf(
                "Improving the service-discovery and booking experience.",
                "Providing clear platform policies and user guidance.",
                "Offering channels for support, complaints, and reporting issues.",
                "Encouraging responsible conduct by customers and service providers.",
                "Protecting user information in accordance with our Privacy Policy.",
                "Improving platform functionality and introducing useful service categories.",
              ),
          ),
          DocumentSection(
            heading = "Important Information",
            paragraphs =
              listOf(
                "SkillConnect facilitates connections between customers and independent service providers. The actual service agreement, work arrangements, pricing, payments, and performance are subject to the arrangements made between the customer and the relevant provider, together with applicable platform terms and policies.",
                "SkillConnect does not guarantee the availability, quality, completion, or outcome of any service. The platform's role and any responsibilities it accepts are governed by its published Terms & Conditions, Terms of Service, Privacy Policy, and other applicable agreements.",
              ),
          ),
          DocumentSection(
            heading = "Contact Us",
            paragraphs =
              listOf(
                "For general information, assistance, feedback, or platform-related enquiries, please contact:"
              ),
            bullets =
              listOf(
                "Platform: SkillConnect",
                "Application Version: SkillConnect v1.0",
                "Developer / Operator: Orion Fx / Orion Fx Services",
                "Support Email: support@skillconnect.orionfx.net",
                "Website: https://orionfxservis.github.io/SkillConnect/",
                "GitHub Repository: https://github.com/orionfxservis/SkillConnect",
              ),
            closingParagraphs =
              listOf("SkillConnect – Connecting People with Skilled Professionals."),
          ),
        ),
      footerNote = "SkillConnect – Connecting People with Skilled Professionals. • © 2026 Orion Fx",
    )

  private fun getUrduAbout(): SkillConnectDocument =
    SkillConnectDocument(
      type = SettingsDocumentType.ABOUT,
      title = "ہمارے بارے میں – SkillConnect",
      subtitle = "ہنر مند پیشہ ور افراد کو لوگوں سے ملانے کا ایک مؤثر ذریعہ",
      lastUpdated = "SkillConnect v${SkillConnectPlatformInfo.APP_VERSION}",
      summaryBanner =
        "SkillConnect ایک ڈیجیٹل سروس ڈسکوری اور رابطہ پلیٹ فارم ہے، جسے اس مقصد کے لیے تیار کیا گیا ہے کہ افراد، گھرانوں اور کاروباری اداروں کے لیے ہنر مند پیشہ ور افراد، آزادانہ طور پر کام کرنے والے ٹیکنیشنز اور مقامی سروس فراہم کرنے والوں کو تلاش کرنا اور ان سے رابطہ کرنا آسان ہو۔",
      metadataRows =
        listOf(
          "پلیٹ فارم" to SkillConnectPlatformInfo.APP_NAME,
          "ایپلی کیشن ورژن" to "SkillConnect v${SkillConnectPlatformInfo.APP_VERSION}",
          "ڈویلپر / آپریٹر" to SkillConnectPlatformInfo.DEVELOPER_NAME,
          "سپورٹ ای میل" to SkillConnectPlatformInfo.SUPPORT_EMAIL,
          "ویب سائٹ" to SkillConnectPlatformInfo.WEBSITE_URL,
        ),
      hostedUrl = "${SkillConnectPlatformInfo.WEBSITE_URL}#about",
      hostedActionLabel = "ویب سائٹ پر ہمارے بارے میں کھولیں",
      sections =
        listOf(
          DocumentSection(
            heading = "ہنر مند پیشہ ور افراد کو لوگوں سے ملانے کا ایک مؤثر ذریعہ",
            paragraphs =
              listOf(
                "SkillConnect ایک ڈیجیٹل سروس ڈسکوری اور رابطہ پلیٹ فارم ہے، جسے اس مقصد کے لیے تیار کیا گیا ہے کہ افراد، گھرانوں اور کاروباری اداروں کے لیے ہنر مند پیشہ ور افراد، آزادانہ طور پر کام کرنے والے ٹیکنیشنز اور مقامی سروس فراہم کرنے والوں کو تلاش کرنا اور ان سے رابطہ کرنا آسان ہو۔",
                "چاہے آپ کو الیکٹریشن، پلمبر، اے سی ٹیکنیشن، کارپینٹر، ہوم پینٹر، ویلڈر، جنریٹر ٹیکنیشن، سولر ماہر، آئی ٹی اسپیشلسٹ، مکینک، ڈاکٹر، استاد، قانونی مشیر، وکیل، پرنٹنگ سروس یا کسی دوسرے پیشہ ور فرد کی ضرورت ہو، SkillConnect آپ کو متعلقہ سروس کیٹیگریز دیکھنے اور اپنے علاقے میں دستیاب سروس فراہم کرنے والوں کو تلاش کرنے میں مدد دیتا ہے۔",
                "ہمارا مقصد خدمات کی تلاش کو آسان، قابلِ رسائی اور زیادہ سہل بنانا ہے، جبکہ ہنر مند افراد اور آزاد پیشہ ور افراد کو اپنی مہارت، تجربے اور خدمات متعارف کروانے اور ممکنہ صارفین سے رابطہ قائم کرنے کا موقع فراہم کرنا بھی ہے۔",
              ),
          ),
          DocumentSection(
            heading = "ہمارا مشن",
            paragraphs =
              listOf(
                "ہمارا مشن ایک آسان اور قابلِ رسائی ڈیجیٹل پلیٹ فارم کے ذریعے لوگوں کو متعلقہ سروس فراہم کرنے والوں سے منسلک کرنا، ہنر مند افراد کے لیے نئے مواقع پیدا کرنے میں مدد دینا اور مقامی خدمات و کاروبار کی ترقی میں معاونت کرنا ہے۔"
              ),
          ),
          DocumentSection(
            heading = "SkillConnect کی اہم سہولیات",
            bullets =
              listOf(
                "خدمات کی تلاش: مختلف سروس کیٹیگریز دیکھیں اور اپنی ضرورت کے مطابق متعلقہ پیشہ ور افراد تلاش کریں۔",
                "مقامی سروس فراہم کرنے والے: اپنے علاقے میں کام کرنے والے دستیاب سروس فراہم کرنے والوں کو تلاش کریں، بشرطیکہ متعلقہ علاقے میں یہ سہولت دستیاب ہو۔",
                "پیشہ ورانہ پروفائلز: سروس فراہم کرنے والوں کی دستیاب معلومات، مہارت، تجربہ، خدمات اور پروفائل کی دیگر تفصیلات دیکھیں۔",
                "بکنگ اور رابطہ: پلیٹ فارم پر دستیاب سہولیات کے ذریعے سروس کی درخواست جمع کروائیں اور سروس فراہم کرنے والوں سے رابطہ کریں۔",
                "ہنر مند افراد کے لیے مواقع: ٹیکنیشنز اور آزاد پیشہ ور افراد کو رجسٹریشن، پروفائل بنانے اور ممکنہ صارفین سے رابطہ قائم کرنے کا موقع فراہم کریں۔",
                "بڑھتی ہوئی سروس کیٹیگریز: مختلف شعبوں کی خدمات سے فائدہ اٹھائیں، جبکہ پلیٹ فارم کی ترقی کے ساتھ نئی کیٹیگریز بھی شامل کی جا سکتی ہیں۔",
              ),
          ),
          DocumentSection(
            heading = "صارفین کے لیے",
            paragraphs =
              listOf(
                "SkillConnect صارفین کو گھریلو، تکنیکی، پیشہ ورانہ اور روزمرہ ضروریات کے لیے متعلقہ سروس فراہم کرنے والوں کو تلاش کرنے میں مدد دیتا ہے۔",
                "صارفین دستیاب کیٹیگریز دیکھ سکتے ہیں، سروس فراہم کرنے والوں کے پروفائلز میں موجود معلومات کا جائزہ لے سکتے ہیں اور جہاں متعلقہ سہولت دستیاب ہو، پلیٹ فارم کے ذریعے بکنگ کی درخواست جمع کروا سکتے ہیں۔",
                "کسی بھی کام کی تصدیق کرنے سے پہلے صارفین کو مشورہ دیا جاتا ہے کہ وہ منتخب سروس فراہم کرنے والے سے کام کی نوعیت، قیمت، مدت، مطلوبہ قابلیت اور دیگر اہم شرائط واضح طور پر طے کر لیں۔",
              ),
          ),
          DocumentSection(
            heading = "سروس فراہم کرنے والوں کے لیے",
            paragraphs =
              listOf(
                "SkillConnect ٹیکنیشنز، ہنر مند کارکنوں، آزاد پیشہ ور افراد اور اہل سروس کاروباروں کو اپنی خدمات متعارف کروانے اور ممکنہ صارفین سے رابطہ قائم کرنے کا موقع فراہم کرتا ہے۔",
                "رجسٹرڈ سروس فراہم کرنے والے اپنی پروفائل بنا سکتے ہیں، اپنی مہارت اور تجربے کی تفصیلات درج کر سکتے ہیں، متعلقہ سروس کیٹیگریز منتخب کر سکتے ہیں اور اپنے اکاؤنٹ پلان اور پلیٹ فارم کی قابلِ اطلاق پالیسیوں کے مطابق بکنگ کی سہولیات استعمال کر سکتے ہیں۔",
                "صرف رجسٹریشن کروانے سے ملازمت، کام، بکنگ، صارفین یا آمدنی کی کسی مخصوص مقدار کی ضمانت نہیں ملتی۔",
              ),
          ),
          DocumentSection(
            heading = "پلیٹ فارم کا کردار اور ذمہ داریاں",
            paragraphs =
              listOf(
                "SkillConnect ایک ڈیجیٹل سروس ڈسکوری اور رابطہ پلیٹ فارم کے طور پر کام کرتا ہے۔ کسی علیحدہ تحریری معاہدے میں واضح طور پر کچھ اور طے نہ کیا گیا ہو تو SkillConnect رجسٹرڈ سروس فراہم کرنے والوں کو براہِ راست ملازمت فراہم نہیں کرتا اور نہ ہی خود ان کی جانب سے پیش کی جانے والی خدمات انجام دیتا ہے۔",
                "سروس فراہم کرنے والے عمومی طور پر آزاد حیثیت سے کام کرتے ہیں اور اپنی خدمات، پیشہ ورانہ رویے، قابلیت، لائسنس، قیمتوں، کام کے انتظامات اور متعلقہ قوانین کی پابندی کے خود ذمہ دار ہوتے ہیں۔",
                "صارفین کی ذمہ داری ہے کہ وہ کسی سروس فراہم کرنے والے کا انتخاب کرتے وقت اس کی موزونیت کا جائزہ لیں اور کام شروع ہونے سے پہلے سروس کی نوعیت، قیمت، وقت اور دیگر شرائط باہمی رضامندی سے طے کریں۔",
                "SkillConnect پلیٹ فارم پر رجسٹریشن، پروفائل کی معلومات، تصدیق، بکنگ، رابطے، ریویوز، شکایات اور اکاؤنٹ مینجمنٹ جیسی سہولیات فراہم کر سکتا ہے۔ تاہم، ان سہولیات کی دستیابی بذاتِ خود کسی سروس فراہم کرنے والے کی شناخت، قابلیت، کارکردگی یا موزونیت کی ضمانت نہیں ہوتی، جب تک SkillConnect کسی مخصوص تصدیقی عمل کو واضح طور پر مکمل شدہ قرار نہ دے۔",
              ),
          ),
          DocumentSection(
            heading = "پیشہ ورانہ قابلیت اور تصدیق",
            paragraphs =
              listOf(
                "بعض خدمات کے لیے پیشہ ورانہ قابلیت، لائسنس، رجسٹریشن یا دیگر قانونی اجازت ناموں کا ہونا ضروری ہو سکتا ہے۔",
                "طبی اور قانونی خدمات سمیت ایسے پیشوں سے وابستہ افراد کو متعلقہ پاکستانی سرکاری اداروں یا پیشہ ورانہ تنظیموں کے مقرر کردہ قوانین کے مطابق مطلوبہ تعلیمی قابلیت اور درست رجسٹریشن یا لائسنس رکھنا ضروری ہے۔",
                "SkillConnect اپنی پالیسیوں کے مطابق سروس فراہم کرنے والوں سے دستاویزات طلب کر سکتا ہے یا ان کی معلومات کی تصدیق کر سکتا ہے۔ کسی بھی تصدیق کی حدود صرف ان اقدامات تک محدود ہوں گی جو پلیٹ فارم نے حقیقتاً انجام دیے ہوں اور جنہیں واضح طور پر بیان کیا گیا ہو۔ صارفین کو ضرورت کے مطابق پیشہ ورانہ اسناد اور قابلیت کی خود بھی تصدیق کرنی چاہیے۔",
              ),
          ),
          DocumentSection(
            heading = "ہمارا عزم",
            paragraphs =
              listOf(
                "ہم SkillConnect کو ایک مفید، شفاف اور قابلِ رسائی پلیٹ فارم بنانے کے لیے درج ذیل امور پر توجہ دیتے ہیں:"
              ),
            bullets =
              listOf(
                "خدمات کی تلاش اور بکنگ کے تجربے کو بہتر بنانا۔",
                "پلیٹ فارم کی واضح پالیسیاں اور صارفین کے لیے رہنمائی فراہم کرنا۔",
                "معاونت، شکایات اور مسائل کی اطلاع دینے کے ذرائع مہیا کرنا۔",
                "صارفین اور سروس فراہم کرنے والوں کے درمیان ذمہ دارانہ رویے کی حوصلہ افزائی کرنا۔",
                "اپنی پرائیویسی پالیسی کے مطابق صارفین کی معلومات کے تحفظ کے لیے اقدامات کرنا۔",
                "پلیٹ فارم کی سہولیات بہتر بنانا اور ضرورت کے مطابق نئی سروس کیٹیگریز متعارف کروانا۔",
              ),
          ),
          DocumentSection(
            heading = "اہم معلومات",
            paragraphs =
              listOf(
                "SkillConnect صارفین اور آزاد سروس فراہم کرنے والوں کے درمیان رابطہ قائم کرنے میں سہولت فراہم کرتا ہے۔ اصل سروس معاہدہ، کام کے انتظامات، قیمتیں، ادائیگی اور خدمات کی انجام دہی صارف اور متعلقہ سروس فراہم کرنے والے کے درمیان طے پانے والے معاملات اور پلیٹ فارم کی قابلِ اطلاق شرائط و پالیسیوں کے تابع ہوں گے۔",
                "SkillConnect کسی بھی سروس کی دستیابی، معیار، تکمیل یا مطلوبہ نتائج کی ضمانت نہیں دیتا۔ پلیٹ فارم کا کردار اور اس کی جانب سے قبول کردہ ذمہ داریاں اس کی شائع شدہ شرائط و ضوابط، سروس کی شرائط، پرائیویسی پالیسی اور دیگر قابلِ اطلاق معاہدوں کے مطابق ہوں گی۔",
              ),
          ),
          DocumentSection(
            heading = "ہم سے رابطہ کریں",
            paragraphs =
              listOf(
                "عمومی معلومات، معاونت، تجاویز، رائے یا پلیٹ فارم سے متعلق سوالات کے لیے درج ذیل ذرائع سے رابطہ کیا جا سکتا ہے:"
              ),
            bullets =
              listOf(
                "پلیٹ فارم: SkillConnect",
                "ایپلی کیشن ورژن: SkillConnect v1.0",
                "ڈویلپر / آپریٹر: Orion Fx / Orion Fx Services",
                "سپورٹ ای میل: support@skillconnect.orionfx.net",
                "ویب سائٹ: https://orionfxservis.github.io/SkillConnect/",
              ),
            closingParagraphs =
              listOf("SkillConnect – لوگوں کو ہنر مند پیشہ ور افراد سے ملانے کا ایک آسان ذریعہ۔"),
          ),
        ),
      footerNote = "SkillConnect – لوگوں کو ہنر مند پیشہ ور افراد سے ملانے کا ایک آسان ذریعہ۔ • © 2026 Orion Fx",
    )

  private fun getEnglishHelpAndSupport(): SkillConnectDocument =
    SkillConnectDocument(
      type = SettingsDocumentType.HELP_AND_SUPPORT,
      title = "Help & Support",
      subtitle = "Integrated In-App Support & User Assistance Guide (English)",
      lastUpdated = "English & اردو Available",
      summaryBanner =
        "Help & Support is an integrated support feature within the SkillConnect application, designed to help customers and service providers resolve technical issues, report problems, and receive assistance with their accounts and platform activities.",
      metadataRows =
        listOf(
          "Platform" to SkillConnectPlatformInfo.APP_NAME,
          "Platform Operator" to "Orion FX / SkillConnect",
          "In-App Channel" to "Support Icon (Text & Voice Messages)",
          "Support Email" to SkillConnectPlatformInfo.SUPPORT_EMAIL,
        ),
      hostedUrl = SkillConnectPlatformInfo.HOSTED_HELP_AND_SUPPORT_URL,
      hostedActionLabel = "Open Hosted Help & Support Page",
      sections =
        listOf(
          DocumentSection(
            heading = "Overview",
            paragraphs =
              listOf(
                "Help & Support is an integrated support feature within the SkillConnect application, designed to help customers and service providers resolve technical issues, report problems, and receive assistance with their accounts and platform activities.",
                "Users can access Help & Support through the dedicated Support icon in the application. It provides a convenient communication channel for submitting queries, reporting issues, and requesting assistance whenever needed.",
              ),
          ),
          DocumentSection(
            heading = "Key Support Services:",
            numberedItems =
              listOf(
                "Account & Registration Assistance: Help with account creation, login, email or mobile verification, profile updates, and account-related issues.",
                "Booking & Service Issues: Assistance with booking requests, booking confirmations, cancellations, service delays, and disputes.",
                "Payment & Subscription Support: Help with payment-related queries, transaction issues, subscription plans, and account upgrades.",
                "Technical Support: Assistance with application errors, loading problems, location services, notifications, and other technical difficulties.",
                "Profile & Verification Support: Guidance regarding profile information, document submission, professional verification, and approval status.",
                "Complaints & Dispute Resolution: A channel for reporting inappropriate behaviour, suspected fraud, service-related complaints, or other platform violations.",
                "Safety & Privacy Concerns: Users can report concerns involving personal information, account security, harassment, or unsafe interactions.",
              ),
          ),
          DocumentSection(
            heading = "How It Works",
            paragraphs =
              listOf(
                "Users can submit their support requests by typing a message or, where available, recording a voice message. They should provide a clear description of the issue and relevant details so the support team can investigate and respond appropriately.",
                "Each submitted request should be recorded and tracked through the support system. Users may receive updates regarding their complaint or support request through the application.",
              ),
            closingParagraphs =
              listOf(
                "Important Notice: SkillConnect aims to provide timely assistance and facilitate communication between users and its support team. However, Help & Support is not an emergency response service. In an emergency or situation involving immediate danger, users should contact the relevant local emergency services or authorities."
              ),
          ),
        ),
      footerNote = "© 2026 SkillConnect – Orion FX. All rights reserved.",
    )

  private fun getUrduHelpAndSupport(): SkillConnectDocument =
    SkillConnectDocument(
      type = SettingsDocumentType.HELP_AND_SUPPORT,
      title = "مدد اور معاونت (Help & Support)",
      subtitle = "اسکل کنیکٹ ایپلی کیشن میں مربوط سپورٹ سسٹم (اردو)",
      lastUpdated = "انگریزی اور اردو دستیاب",
      summaryBanner =
        "مدد اور معاونت SkillConnect ایپلی کیشن میں شامل ایک مربوط سپورٹ سسٹم ہے، جس کا مقصد صارفین اور سروس فراہم کرنے والے افراد کو تکنیکی مسائل حل کرنے، شکایات درج کروانے اور اکاؤنٹ یا ایپلی کیشن سے متعلق ضروری رہنمائی فراہم کرنا ہے۔",
      metadataRows =
        listOf(
          "پلیٹ فارم" to SkillConnectPlatformInfo.APP_NAME,
          "پلیٹ فارم کا منتظم" to "Orion FX / SkillConnect",
          "ایپ میں سہولت" to "Support آئیکن (تحریری اور وائس میسج)",
          "سپورٹ ای میل" to SkillConnectPlatformInfo.SUPPORT_EMAIL,
        ),
      hostedUrl = SkillConnectPlatformInfo.HOSTED_HELP_AND_SUPPORT_UR_URL,
      hostedActionLabel = "مکمل اردو مدد اور معاونت صفحہ کھولیں",
      sections =
        listOf(
          DocumentSection(
            heading = "تعارف",
            paragraphs =
              listOf(
                "مدد اور معاونت SkillConnect ایپلی کیشن میں شامل ایک مربوط سپورٹ سسٹم ہے، جس کا مقصد صارفین اور سروس فراہم کرنے والے افراد کو تکنیکی مسائل حل کرنے، شکایات درج کروانے اور اکاؤنٹ یا ایپلی کیشن سے متعلق ضروری رہنمائی فراہم کرنا ہے۔",
                "صارفین ایپلی کیشن میں موجود مخصوص Support آئیکن کے ذریعے اس سہولت تک رسائی حاصل کر سکتے ہیں۔ اس کے ذریعے صارفین اپنے مسائل، سوالات اور شکایات آسانی سے سپورٹ ٹیم تک پہنچا سکتے ہیں۔",
              ),
          ),
          DocumentSection(
            heading = "اہم معاونتی سہولیات:",
            numberedItems =
              listOf(
                "اکاؤنٹ اور رجسٹریشن میں معاونت: نیا اکاؤنٹ بنانے، لاگ اِن کرنے، ای میل یا موبائل نمبر کی تصدیق، پروفائل اپ ڈیٹ کرنے اور اکاؤنٹ سے متعلق مسائل میں رہنمائی۔",
                "بکنگ اور سروس سے متعلق مسائل: بکنگ کی درخواست، تصدیق، منسوخی، سروس میں تاخیر اور دیگر متعلقہ مسائل کے حل میں معاونت۔",
                "ادائیگی اور سبسکرپشن سپورٹ: ادائیگی، ٹرانزیکشن، سبسکرپشن پلان اور اکاؤنٹ اپ گریڈ سے متعلق سوالات اور مسائل میں مدد۔",
                "تکنیکی معاونت: ایپلی کیشن میں خرابی، لوڈنگ کے مسائل، لوکیشن سروسز، نوٹیفکیشنز اور دیگر تکنیکی مشکلات کے حل میں معاونت۔",
                "پروفائل اور تصدیق سے متعلق معاونت: پروفائل کی معلومات، دستاویزات جمع کروانے، پیشہ ورانہ تصدیق اور منظوری کی صورتحال کے بارے میں رہنمائی۔",
                "شکایات اور تنازعات کا حل: نامناسب رویے، ممکنہ دھوکہ دہی، سروس سے متعلق شکایات یا پلیٹ فارم کے قواعد کی خلاف ورزی کی رپورٹ درج کروانے کی سہولت۔",
                "حفاظت اور رازداری سے متعلق مسائل: ذاتی معلومات کے تحفظ، اکاؤنٹ سیکیورٹی، ہراسانی یا غیر محفوظ رابطوں سے متعلق خدشات رپورٹ کرنے کی سہولت۔",
              ),
          ),
          DocumentSection(
            heading = "یہ سہولت کیسے کام کرتی ہے؟",
            paragraphs =
              listOf(
                "صارفین اپنے مسائل بیان کرنے کے لیے تحریری پیغام بھیج سکتے ہیں یا جہاں یہ سہولت دستیاب ہو، وائس میسج ریکارڈ کر کے بھیج سکتے ہیں۔ بہتر معاونت کے لیے مسئلے کی واضح تفصیل اور متعلقہ معلومات فراہم کرنا ضروری ہے تاکہ سپورٹ ٹیم معاملے کا جائزہ لے کر مناسب جواب دے سکے۔",
                "ہر موصول ہونے والی درخواست کو سپورٹ سسٹم میں ریکارڈ کیا جانا چاہیے تاکہ اس کی پیش رفت کو ٹریک کیا جا سکے۔ صارفین کو اپنی درخواست یا شکایت کی صورتحال سے متعلق اپ ڈیٹس ایپلی کیشن کے ذریعے فراہم کی جا سکتی ہیں۔",
              ),
            closingParagraphs =
              listOf(
                "اہم اطلاع: SkillConnect صارفین کو بروقت معاونت فراہم کرنے اور سپورٹ ٹیم سے رابطے کا مؤثر ذریعہ مہیا کرنے کی کوشش کرتا ہے۔ تاہم، Help & Support کسی ہنگامی صورتحال سے نمٹنے والی سروس نہیں ہے۔ فوری خطرے یا ایمرجنسی کی صورت میں صارفین متعلقہ مقامی ایمرجنسی سروسز یا سرکاری اداروں سے براہِ راست رابطہ کریں۔"
              ),
          ),
        ),
      footerNote = "© 2026 SkillConnect – Orion FX. جملہ حقوق محفوظ ہیں۔",
    )

  private fun getUrduProviderCodeOfConduct(): SkillConnectDocument =
    SkillConnectDocument(
      type = SettingsDocumentType.PROVIDER_CODE_OF_CONDUCT,
      title = "سروس فراہم کرنے والوں کے لیے ضابطۂ اخلاق",
      subtitle = "ورژن 1.0 • اسکل کنیکٹ (پاکستان)",
      lastUpdated = "ورژن: ${SkillConnectPlatformInfo.PROVIDER_CODE_OF_CONDUCT_VERSION} • قانونی دائرۂ اختیار: اسلامی جمہوریہ پاکستان",
      summaryBanner =
        "حصہ دوم: اردو ورژن — سروس فراہم کرنے والوں کے لیے یہ ضابطۂ اخلاق ان بنیادی اصولوں اور معیارات کا تعین کرتا ہے جن پر اسکل کنیکٹ کے ہر رجسٹرڈ سروس فراہم کنندہ کے لیے عمل کرنا ضروری ہے۔",
      metadataRows =
        listOf(
          "ورژن" to SkillConnectPlatformInfo.PROVIDER_CODE_OF_CONDUCT_VERSION,
          "اطلاق" to
            "اسکل کنیکٹ پر رجسٹرڈ تمام سروس فراہم کنندگان، ٹیکنیشنز، ہنرمند افراد، ماہرین اور کاروباری اداروں پر",
          "پلیٹ فارم کا منتظم" to "Orion FX",
          "قانونی دائرۂ اختیار" to "اسلامی جمہوریہ پاکستان",
        ),
      hostedUrl = SkillConnectPlatformInfo.HOSTED_PROVIDER_CODE_OF_CONDUCT_UR_URL,
      hostedActionLabel = "مکمل اردو ضابطۂ اخلاق ویب پر کھولیں",
      sections =
        listOf(
          DocumentSection(
            heading = "1۔ ضابطۂ اخلاق کا مقصد",
            paragraphs =
              listOf(
                "سروس فراہم کرنے والوں کے لیے یہ ضابطۂ اخلاق ان بنیادی اصولوں اور معیارات کا تعین کرتا ہے جن پر اسکل کنیکٹ کے ہر رجسٹرڈ سروس فراہم کنندہ کے لیے عمل کرنا ضروری ہے۔",
                "اس ضابطے کا مقصد:",
              ),
            bullets =
              listOf(
                "صارفین اور سروس فراہم کرنے والوں دونوں کا تحفظ کرنا۔",
                "پیشہ ورانہ، قابلِ اعتماد اور معیاری خدمات کو فروغ دینا۔",
                "پلیٹ فارم پر اعتماد، دیانت داری اور شفافیت برقرار رکھنا۔",
                "دھوکہ دہی، ہراسانی، امتیازی سلوک، بدتمیزی اور غیر محفوظ سرگرمیوں کی روک تھام کرنا۔",
                "اسکل کنیکٹ استعمال کرنے والے سروس فراہم کنندگان کی ذمہ داریاں واضح کرنا۔",
              ),
            closingParagraphs =
              listOf(
                "ہر سروس فراہم کنندہ کے لیے ضروری ہے کہ وہ اس ضابطۂ اخلاق کو پڑھے، سمجھے اور پلیٹ فارم استعمال کرتے ہوئے اس پر عمل کرے۔",
              ),
          ),
          DocumentSection(
            heading = "2۔ پیشہ ورانہ رویہ اور باہمی احترام",
            paragraphs = listOf("ہر سروس فراہم کنندہ کے لیے لازم ہے کہ وہ:"),
            bullets =
              listOf(
                "صارفین، ان کے اہلِ خانہ، ساتھیوں اور دیگر افراد کے ساتھ عزت، شائستگی اور احترام سے پیش آئے۔",
                "گفتگو میں پیشہ ورانہ انداز اختیار کرے اور گالی گلوچ، دھمکی آمیز، توہین آمیز یا نامناسب زبان استعمال نہ کرے۔",
                "فون کال، پیغامات، ملاقات اور کام کے دوران دیانت داری اور ذمہ داری کا مظاہرہ کرے۔",
                "صارفین کے گھروں، دفاتر، ذاتی معاملات، سامان اور نجی حدود کا احترام کرے۔",
                "کسی بھی قسم کی بحث، دھونس، ہراسانی، امتیازی سلوک یا ناپسندیدہ ذاتی پیش قدمی سے گریز کرے۔",
                "ایسا کوئی رویہ اختیار نہ کرے جس سے صارف خود کو غیر محفوظ یا غیر آرام دہ محسوس کرے۔",
                "دوسرے سروس فراہم کنندگان کا احترام کرے اور ان کی ساکھ خراب کرنے کے لیے جھوٹے الزامات یا غلط معلومات نہ پھیلائے۔",
              ),
          ),
          DocumentSection(
            heading = "3۔ رجسٹریشن اور درست معلومات کی فراہمی",
            paragraphs = listOf("سروس فراہم کنندگان کے لیے ضروری ہے کہ وہ:"),
            bullets =
              listOf(
                "اپنا درست نام، رابطہ نمبر، پتہ یا سروس کا علاقہ، تجربہ اور پیشہ ورانہ معلومات فراہم کریں۔",
                "اپنی اصل تصاویر اور خدمات کی درست تفصیلات درج کریں۔",
                "جعلی شناختی دستاویزات، سرٹیفکیٹس، لائسنس، تعلیمی اسناد یا تجربے کے ثبوت جمع نہ کروائیں۔",
                "کسی دوسرے شخص کی شناخت، اکاؤنٹ یا پیشہ ورانہ اسناد استعمال نہ کریں۔",
                "اپنے فون نمبر، کاروباری تفصیلات، قابلیت یا دیگر اہم معلومات میں تبدیلی کی صورت میں اسکل کنیکٹ کو فوری طور پر مطلع کریں۔",
                "اپنے پروفائل کو تازہ ترین رکھیں اور صرف وہی خدمات درج کریں جو حقیقتاً فراہم کر سکتے ہوں۔",
                "خود کو تصدیق شدہ، سند یافتہ، لائسنس یافتہ یا مستند ماہر صرف اسی صورت میں ظاہر کریں جب متعلقہ حیثیت کی حقیقی تصدیق موجود ہو۔",
              ),
            closingParagraphs =
              listOf(
                "غلط، گمراہ کن یا جعلی معلومات فراہم کرنے کی صورت میں رجسٹریشن مسترد، اکاؤنٹ معطل یا مستقل طور پر ختم کیا جا سکتا ہے۔",
              ),
          ),
          DocumentSection(
            heading = "4۔ مہارت، قابلیت اور پیشہ ورانہ لائسنس",
            paragraphs = listOf("ہر سروس فراہم کنندہ کے لیے ضروری ہے کہ وہ:"),
            bullets =
              listOf(
                "صرف وہی کام قبول کرے جسے انجام دینے کی مہارت اور قابلیت رکھتا ہو۔",
                "جہاں قانون کے تحت ضروری ہو، متعلقہ لائسنس، رجسٹریشن، سرٹیفکیٹ یا پیشہ ورانہ اجازت نامہ برقرار رکھے۔",
                "ایسی مہارت یا قابلیت کا دعویٰ نہ کرے جو اس کے پاس موجود نہ ہو۔",
                "پاکستان کے نافذ العمل قوانین، تکنیکی معیار، حفاظتی اصولوں اور پیشہ ورانہ ضوابط کی پابندی کرے۔",
                "اگر کسی کام کے لیے خصوصی مہارت یا قانونی طور پر مجاز ماہر کی ضرورت ہو تو صارف کو واضح طور پر آگاہ کرے۔",
                "اپنی تربیت اور پیشہ ورانہ صلاحیت سے باہر کام کرنے سے گریز کرے۔",
              ),
            subSections =
              listOf(
                DocumentSubSection(
                  heading = "خصوصی پیشہ ورانہ شعبوں کے لیے تقاضے:",
                  bullets =
                    listOf(
                      "ڈاکٹرز اور طبی خدمات فراہم کرنے والے افراد کے پاس متعلقہ تسلیم شدہ قابلیت اور جہاں لازم ہو، پاکستان میڈیکل اینڈ ڈینٹل کونسل (PMDC) کی مؤثر رجسٹریشن یا دیگر قانونی اجازت موجود ہونی چاہیے۔",
                      "وکلاء اور ایڈووکیٹس کے پاس متعلقہ بار کونسل کی مؤثر انرولمنٹ ہونی چاہیے اور انہیں پیشہ ورانہ ضوابط کی پابندی کرنا ہوگی۔",
                      "بجلی، سولر، گیس، لفٹ، تعمیرات اور دیگر ضابطہ بند تکنیکی کام وہاں مناسب طور پر اہل یا مجاز افراد ہی انجام دیں جہاں قانون اس کا تقاضا کرتا ہو۔",
                    ),
                ),
              ),
            closingParagraphs =
              listOf(
                "کوئی بھی فراہم کنندہ ایسی خدمات پیش نہ کرے جنہیں فراہم کرنے کی قانونی اجازت یا مطلوبہ قابلیت اس کے پاس موجود نہ ہو۔",
                "اسکل کنیکٹ متعلقہ دستاویزات طلب کر سکتا ہے اور مطلوبہ قابلیت کی تصدیق نہ ہونے کی صورت میں سروس فراہم کنندہ کا اکاؤنٹ محدود یا معطل کر سکتا ہے۔",
              ),
          ),
          DocumentSection(
            heading = "5۔ خدمات کا معیار اور پیشہ ورانہ ذمہ داری",
            paragraphs = listOf("سروس فراہم کنندگان کے لیے ضروری ہے کہ وہ:"),
            bullets =
              listOf(
                "مناسب احتیاط، مہارت اور پیشہ ورانہ توجہ کے ساتھ خدمات فراہم کریں۔",
                "صارف کے ساتھ طے شدہ کام، قیمت اور وقت کے مطابق سروس مکمل کریں۔",
                "کام کے لیے مناسب اوزار، سامان اور آلات استعمال کریں۔",
                "کام شروع کرنے سے پہلے اس کی نوعیت، متوقع نتیجہ، ممکنہ حدود اور اضافی اخراجات کی وضاحت کریں۔",
                "کسی تاخیر، تکنیکی مسئلے یا غیر متوقع صورتِ حال کی اطلاع صارف کو دیں۔",
                "غیر ضروری مرمت، غلط تشخیص، بلاوجہ سامان کی تبدیلی یا مواد کی قیمت میں غیر مناسب اضافہ نہ کریں۔",
                "جان بوجھ کر صارف کی املاک کو نقصان نہ پہنچائیں اور فراہم کردہ سامان کا غلط استعمال نہ کریں۔",
                "کام کے معیار سے متعلق جائز شکایات کا طے شدہ سروس شرائط اور نافذ العمل قانون کے مطابق مناسب اور منصفانہ حل فراہم کریں۔",
              ),
            closingParagraphs =
              listOf(
                "سروس فراہم کنندہ ایسا نتیجہ دینے کا وعدہ نہ کرے جسے پورا کرنا اس کے لیے حقیقتاً ممکن نہ ہو۔",
              ),
          ),
          DocumentSection(
            heading = "6۔ بکنگ کی منظوری اور صارف سے رابطہ",
            paragraphs = listOf("سروس فراہم کنندگان کے لیے ضروری ہے کہ وہ:"),
            bullets =
              listOf(
                "صرف اسی وقت بکنگ قبول کریں جب وہ دستیاب ہوں اور مطلوبہ کام انجام دینے کی صلاحیت رکھتے ہوں۔",
                "بکنگ قبول کرنے سے پہلے صارف کی درخواست اور سروس کے مقام کا جائزہ لیں۔",
                "کام کی نوعیت، متوقع اخراجات، وزٹ کے انتظامات اور تکمیل کے وقت کی صارف سے تصدیق کریں۔",
                "صارف کی کالز اور پیغامات کا مناسب وقت میں جواب دیں۔",
                "اگر وہ قبول شدہ بکنگ پر نہیں پہنچ سکتے یا کام مکمل نہیں کر سکتے تو صارف کو بروقت اطلاع دیں۔",
                "ایک وقت میں اتنی بکنگ قبول نہ کریں جنہیں حقیقتاً مکمل کرنا ممکن نہ ہو۔",
                "کسی ایسی بکنگ کو مکمل، قبول شدہ یا وزٹ شدہ ظاہر نہ کریں جو حقیقت میں مکمل یا انجام نہ دی گئی ہو۔",
                "بکنگ سے متعلق گفتگو میں درست اور متعلقہ معلومات فراہم کریں۔",
              ),
          ),
          DocumentSection(
            heading = "7۔ قیمت، اخراجات اور ادائیگیاں",
            paragraphs = listOf("سروس فراہم کنندگان کے لیے ضروری ہے کہ وہ:"),
            bullets =
              listOf(
                "کام شروع کرنے سے پہلے سروس کے اخراجات واضح کریں۔",
                "جہاں مناسب ہو، مزدوری، وزٹ فیس، سامان، سفری اخراجات اور دیگر قابلِ اطلاق اخراجات الگ الگ بتائیں۔",
                "اضافی کام کرنے یا طے شدہ قیمت میں اضافہ کرنے سے پہلے صارف کی رضامندی حاصل کریں۔",
                "پوشیدہ اخراجات، غیر مجاز ادائیگی، زبردستی ٹِپ یا ذاتی فائدے کا مطالبہ نہ کریں۔",
                "مناسب درخواست یا قانونی تقاضے کے مطابق رسید یا تحریری ادائیگی کی تصدیق فراہم کریں۔",
                "صارفین کو اسکل کنیکٹ کی سبسکرپشن فیس یا پلیٹ فارم چارجز کے بارے میں غلط معلومات نہ دیں۔",
                "صارف کے ساتھ طے شدہ ادائیگی کے طریقۂ کار اور اسکل کنیکٹ کی قابلِ اطلاق ادائیگی پالیسی کی پابندی کریں۔",
              ),
            subSections =
              listOf(
                DocumentSubSection(
                  heading = "اسکل کنیکٹ کے سروس فراہم کنندگان کے پلان:",
                  bullets =
                    listOf(
                      "فری پلان کے تحت سروس فراہم کنندہ کو متعلقہ ماہانہ مدت میں زیادہ سے زیادہ پانچ تصدیق شدہ بکنگز کی سہولت حاصل ہوگی، جو پلیٹ فارم کے موجودہ پلان کے قواعد سے مشروط ہے۔",
                      "چارجڈ/پیڈ پلان کے تحت شائع شدہ قیمت اور متعلقہ شرائط کے مطابق غیر محدود تصدیق شدہ بکنگز کی سہولت فراہم کی جائے گی۔",
                      "سبسکرپشن فیس، پلان کی حدود، ابتدائی رعایتی پیشکشوں اور مستقبل کی تبدیلیوں کے بارے میں سرکاری اسکل کنیکٹ ذرائع سے اطلاع دی جائے گی۔",
                    ),
                ),
              ),
            closingParagraphs =
              listOf(
                "سروس فراہم کنندہ بکنگز، اکاؤنٹس یا سرگرمی میں ردوبدل کرکے پلان کی حدود یا قابلِ اطلاق فیس سے بچنے کی کوشش نہیں کرے گا۔",
                "اسکل کنیکٹ قابلِ اطلاق قانون اور پلیٹ فارم کی متعلقہ شرائط کے مطابق مناسب پیشگی اطلاع دے کر اپنے پلانز اور فیس میں تبدیلی کر سکتا ہے۔",
              ),
          ),
          DocumentSection(
            heading = "8۔ وقت کی پابندی، حاضری اور بکنگ منسوخی",
            paragraphs = listOf("سروس فراہم کنندگان کے لیے ضروری ہے کہ وہ:"),
            bullets =
              listOf(
                "طے شدہ وقت پر صارف کے مقام پر پہنچیں یا مناسب تاخیر کی صورت میں صارف کو اطلاع دیں۔",
                "طے شدہ ملاقات کے وقت اپنا رابطہ نمبر قابلِ رسائی رکھیں۔",
                "حاضر نہ ہو سکنے کی صورت میں جلد از جلد بکنگ منسوخ یا دوبارہ طے کریں۔",
                "درخواست کیے جانے پر منسوخی کی حقیقی وجہ بتائیں۔",
                "بلاجواز بار بار بکنگ قبول کرکے منسوخ نہ کریں۔",
                "ایسی بکنگ کو حاضری یا مکمل شدہ ظاہر نہ کریں جس میں وہ حاضر نہ ہوئے ہوں یا کام انجام نہ دیا ہو۔",
                "طے شدہ بکنگ شرائط کے مطابق صارف کے منسوخی یا دوبارہ وقت مقرر کرنے کے حق کا احترام کریں۔",
              ),
            closingParagraphs =
              listOf(
                "بغیر وجہ بار بار بکنگ منسوخ کرنے یا حاضر نہ ہونے سے سروس فراہم کنندہ کی پلیٹ فارم پر حیثیت متاثر ہو سکتی ہے۔",
              ),
          ),
          DocumentSection(
            heading = "9۔ صارف کی حفاظت، املاک اور رازداری",
            paragraphs = listOf("سروس فراہم کنندگان کے لیے ضروری ہے کہ وہ:"),
            bullets =
              listOf(
                "صارفین اور ان کے اہلِ خانہ کی ذاتی زندگی اور نجی حدود کا احترام کریں۔",
                "صارف کے پتے اور رابطہ معلومات صرف جائز بکنگ سے متعلق مقاصد کے لیے استعمال کریں۔",
                "صارف کی ذاتی معلومات کسی غیر مجاز شخص کو فراہم، فروخت، شائع یا غلط استعمال نہ کریں۔",
                "صارف کے گھر، اہلِ خانہ، دستاویزات یا سامان کی تصویر، ویڈیو یا براہِ راست نشریات مناسب اجازت کے بغیر نہ بنائیں یا شائع کریں۔",
                "اجازت کے بغیر کسی محدود یا نجی کمرے یا جگہ میں داخل نہ ہوں۔",
                "صارف کی اجازت کے بغیر اس کا سامان نہ لیں، نہ ادھار استعمال کریں اور نہ ہی وہاں سے لے جائیں۔",
                "صارف کی چابیاں، رسائی کارڈ، دستاویزات اور دیگر املاک محفوظ رکھیں اور بروقت واپس کریں۔",
                "صارف کی اجازت کے بغیر کسی غیر متعلقہ یا غیر مجاز شخص کو اس کے گھر یا دفتر نہ لے جائیں۔",
                "چوری، املاک کو نقصان، حفاظتی حادثے یا سنگین بدسلوکی کے شبہ کی صورت میں مناسب ذرائع سے فوری اطلاع دیں۔",
              ),
          ),
          DocumentSection(
            heading = "10۔ سروس فراہم کنندہ کی حفاظت اور غیر محفوظ کام سے انکار کا حق",
            paragraphs =
              listOf(
                "اسکل کنیکٹ اس بات کو تسلیم کرتا ہے کہ سروس فراہم کنندگان کو بھی محفوظ اور باعزت ماحول میں کام کرنے کا حق حاصل ہے۔",
                "سروس فراہم کنندہ درج ذیل حالات میں کام کرنے سے انکار، کام روکنے یا مقام چھوڑنے کا حق رکھتا ہے:",
              ),
            bullets =
              listOf(
                "کام کی جگہ خطرناک یا دھمکی آمیز محسوس ہو۔",
                "صارف بدتمیزی کرے، دھمکائے یا ہراساں کرے۔",
                "کام میں جان، صحت یا حفاظت کو غیر معمولی خطرہ لاحق ہو۔",
                "صارف غیر قانونی، دھوکہ دہی پر مبنی یا پیشہ ورانہ طور پر ممنوع کام کا مطالبہ کرے۔",
                "ضروری حفاظتی آلات، حفاظتی اقدامات یا مناسب کام کرنے کے حالات موجود نہ ہوں۔",
                "باہمی رضامندی کے بغیر کام کی طے شدہ نوعیت میں نمایاں تبدیلی کر دی جائے۔",
                "سروس فراہم کنندہ معقول طور پر سمجھے کہ کام اس کی مہارت یا قانونی اجازت سے باہر ہے۔",
              ),
            closingParagraphs =
              listOf(
                "اگر محفوظ ہو تو سروس فراہم کنندہ کو صارف کو وجہ بتانی چاہیے اور سنگین واقعے کی اطلاع اسکل کنیکٹ کو دینی چاہیے۔",
                "صرف حقیقی طور پر غیر محفوظ، غیر قانونی یا پیشہ ورانہ طور پر نامناسب کام سے انکار کرنے پر کسی سروس فراہم کنندہ کو سزا نہیں دی جانی چاہیے، تاہم حالات کا منصفانہ جائزہ لیا جا سکتا ہے۔",
              ),
          ),
          DocumentSection(
            heading = "11۔ ممنوعہ سرگرمیاں اور غیر مناسب رویہ",
            paragraphs = listOf("درج ذیل سرگرمیاں سختی سے ممنوع ہیں:"),
            bullets =
              listOf(
                "دھوکہ دہی، چوری، جعل سازی، غلط بیانی یا فراڈ۔",
                "دھمکیاں دینا، جسمانی تشدد، خوف زدہ کرنا یا ہراساں کرنا۔",
                "جنسی ہراسانی، ناپسندیدہ جسمانی لمس، نامناسب گفتگو یا کسی کا استحصال کرنا۔",
                "جنس، مذہب، نسل، معذوری، عمر یا دیگر قانونی طور پر محفوظ بنیادوں پر امتیازی سلوک کرنا۔",
                "غیر قانونی سرگرمیوں میں ملوث ہونا یا جان بوجھ کر کسی صارف کو غیر قانونی کام میں مدد فراہم کرنا۔",
                "رشوت، غیر مجاز کمیشن یا ذاتی فائدے کا مطالبہ کرنا۔",
                "جعلی ریویوز، جعلی بکنگز، گمراہ کن ریٹنگز یا تبدیل شدہ فیڈبیک استعمال کرنا۔",
                "پابندیوں سے بچنے یا پلیٹ فارم کی سہولتوں کا غلط استعمال کرنے کے لیے متعدد اکاؤنٹس بنانا۔",
                "اپنے اکاؤنٹ کا پاس ورڈ، تصدیقی کوڈ یا رسائی کسی غیر مجاز شخص کو دینا۔",
                "صارف کی معلومات، مقام، تصاویر یا دستاویزات کا غلط استعمال کرنا۔",
                "جعلی قابلیت، غلط کاروباری تفصیلات یا ایسی خدمات کی تشہیر کرنا جو حقیقت میں دستیاب نہ ہوں۔",
                "دوسرے سروس فراہم کنندگان یا اسکل کنیکٹ کو نقصان پہنچانا، ان کے خلاف سازش کرنا یا جان بوجھ کر جھوٹی معلومات پھیلانا۔",
                "اسکل کنیکٹ کو دھوکہ دہی، ممنوعہ مصنوعات، غیر قانونی خدمات یا توہین آمیز مواد کی تشہیر کے لیے استعمال کرنا۔",
                "پلیٹ فارم کے قواعد، سبسکرپشن کی حدود یا حفاظتی نظام سے بچنے کی کوشش کرنا۔",
                "ایسا کوئی بھی عمل کرنا جس سے صارفین، سروس فراہم کنندگان یا عوام کی حفاظت کو سنگین خطرہ لاحق ہو۔",
              ),
          ),
          DocumentSection(
            heading = "12۔ لوکیشن شیئرنگ اور اکاؤنٹ کی حفاظت",
            paragraphs = listOf("سروس فراہم کنندگان کے لیے ضروری ہے کہ وہ:"),
            bullets =
              listOf(
                "اپنے سروس ایریا اور مقام کی درست معلومات فراہم کریں۔",
                "لوکیشن کی اجازت صرف پلیٹ فارم کی مجاز سہولتوں اور اجازت کے ذریعے فعال کریں۔",
                "صارفین کو دستیابی یا فاصلے کے بارے میں گمراہ کرنے کے لیے GPS معلومات میں جعل سازی نہ کریں۔",
                "اپنے لاگ اِن کی تفصیلات، پاس ورڈ اور تصدیقی کوڈ خفیہ رکھیں۔",
                "اکاؤنٹ تک غیر مجاز رسائی کے شبہ کی صورت میں فوری اطلاع دیں۔",
                "اسکل کنیکٹ کی تحریری منظوری اور جہاں ضروری ہو صارف کی رضامندی کے بغیر کسی دوسرے شخص کو اپنی تصدیق شدہ شناخت کے تحت کام نہ کرنے دیں۔",
              ),
            closingParagraphs =
              listOf(
                "لوکیشن شیئرنگ پلیٹ فارم کی پرائیویسی سیٹنگز اور پرائیویسی پالیسی کے مطابق ہونی چاہیے۔ سروس فراہم کنندگان صارفین یا دوسرے فراہم کنندگان کے نجی مقام کی معلومات غیر مجاز افراد کو فراہم نہ کریں۔",
              ),
          ),
          DocumentSection(
            heading = "13۔ ریویوز، ریٹنگز اور شکایات",
            paragraphs = listOf("سروس فراہم کنندگان کے لیے ضروری ہے کہ وہ:"),
            bullets =
              listOf(
                "صارفین کی رائے اور فیڈبیک کو پیشہ ورانہ انداز میں قبول کریں۔",
                "مثبت ریویو حاصل کرنے کے لیے صارف کو دھمکی نہ دیں، دباؤ نہ ڈالیں اور نہ ہی رشوت یا فائدے کی پیشکش کریں۔",
                "جعلی ریویوز نہ بنائیں اور نہ ہی دوسروں سے غلط معلومات پر مبنی ریویوز لکھوائیں۔",
                "حقیقی شکایت کرنے پر صارف کے خلاف انتقامی کارروائی نہ کریں۔",
                "شکایت موصول ہونے پر دیانت داری اور احترام کے ساتھ جواب دیں۔",
                "تحقیقات کے دوران اسکل کنیکٹ کی درخواست پر متعلقہ ثبوت یا وضاحت فراہم کریں۔",
                "جھوٹے الزامات، بدتمیزی، ادائیگی کے تنازعات یا حفاظتی خدشات کی اطلاع سرکاری سپورٹ ذرائع سے دیں۔",
              ),
            closingParagraphs =
              listOf(
                "سروس فراہم کنندہ کو شکایت کے بارے میں اپنا مؤقف پیش کرنے اور متعلقہ ثبوت جمع کروانے کا حق حاصل ہوگا، تاہم فوری حفاظتی اقدامات کی ضرورت کی صورت میں پہلے عارضی کارروائی کی جا سکتی ہے۔",
              ),
          ),
          DocumentSection(
            heading = "14۔ براہِ راست معاملات اور پلیٹ فارم کے اصولوں کی پابندی",
            paragraphs = listOf("سروس فراہم کنندگان کے لیے ضروری ہے کہ وہ:"),
            bullets =
              listOf(
                "اسکل کنیکٹ کو دیانت داری سے اور اس کی بکنگ و سبسکرپشن پالیسی کے مطابق استعمال کریں۔",
                "بکنگ ریکارڈ، صارف کی درخواست یا پلیٹ فارم کی سرگرمی میں ردوبدل نہ کریں۔",
                "یہ جھوٹا دعویٰ نہ کریں کہ اسکل کنیکٹ ملازمت، کم از کم آمدنی یا صارفین کی مقررہ تعداد کی ضمانت دیتا ہے۔",
                "اسکل کنیکٹ کا نام، لوگو یا برانڈنگ گمراہ کن اشتہارات یا غیر مجاز تشہیر کے لیے استعمال نہ کریں۔",
                "خود کو اسکل کنیکٹ یا Orion FX کا ملازم، ایجنٹ یا سرکاری نمائندہ ظاہر نہ کریں، جب تک باقاعدہ تحریری اجازت موجود نہ ہو۔",
                "بکنگ، ادائیگی، صارفین کے تحفظ اور پلیٹ فارم پر رابطے کے قابلِ اطلاق تقاضوں کی پابندی کریں۔",
              ),
            closingParagraphs =
              listOf(
                "صارف اور سروس فراہم کنندہ پلیٹ فارم کی موجودہ پالیسی کے مطابق خدمات اور ادائیگی کے معاملات پر بات چیت کر سکتے ہیں۔ تاہم اس ضابطے کی کوئی شق پلیٹ فارم کی قابلِ اطلاق فیس، بکنگ کے قواعد یا معاہداتی ذمہ داریوں سے بچنے کا حق فراہم نہیں کرتی۔",
              ),
          ),
          DocumentSection(
            heading = "15۔ تصدیق اور تحقیقات میں تعاون",
            paragraphs = listOf("سروس فراہم کنندگان کے لیے ضروری ہے کہ وہ:"),
            bullets =
              listOf(
                "شناخت، قابلیت اور اکاؤنٹ کی تصدیق کے عمل میں مناسب تعاون کریں۔",
                "درخواست کیے جانے پر اصل اور متعلقہ دستاویزات فراہم کریں۔",
                "شکایات اور تحقیقات کے دوران درست معلومات فراہم کریں۔",
                "بکنگ ریکارڈ، رسیدیں، پیغامات اور دیگر متعلقہ ثبوت محفوظ رکھیں۔",
                "کسی تحقیقات پر اثر انداز ہونے کے لیے ثبوت ضائع، تبدیل یا جعلی تیار نہ کریں۔",
                "سنگین حفاظتی واقعے، مشتبہ فراڈ یا غیر قانونی سرگرمی کی اطلاع فوری دیں۔",
              ),
            closingParagraphs =
              listOf(
                "اسکل کنیکٹ تمام فریقین کی رازداری اور حفاظت کے لیے مناسب اقدامات کرتے ہوئے شکایات اور تحقیقات کو منصفانہ انداز میں دیکھنے کی کوشش کرے گا۔",
              ),
          ),
          DocumentSection(
            heading = "16۔ ضابطے کی خلاف ورزی اور تادیبی کارروائی",
            paragraphs =
              listOf(
                "اگر کوئی سروس فراہم کنندہ اس ضابطۂ اخلاق کی خلاف ورزی کرتا ہے تو اسکل کنیکٹ خلاف ورزی کی نوعیت، سنگینی، دستیاب ثبوت، سابقہ ریکارڈ اور حالات کے مطابق مناسب کارروائی کر سکتا ہے۔",
                "ممکنہ کارروائیوں میں شامل ہیں:",
              ),
            bullets =
              listOf(
                "رہنمائی یا باضابطہ تنبیہ۔",
                "اصلاح یا اضافی معلومات فراہم کرنے کی درخواست۔",
                "پلیٹ فارم کی بعض سہولتوں پر عارضی پابندی۔",
                "سروس فراہم کنندہ کا اکاؤنٹ عارضی طور پر معطل کرنا۔",
                "سرچ نتائج سے پروفائل کو عارضی یا مستقل طور پر ہٹانا۔",
                "ضرورت کے مطابق متاثرہ بکنگز منسوخ یا محدود کرنا۔",
                "سنگین یا بار بار خلاف ورزی کی صورت میں اکاؤنٹ مستقل طور پر ختم کرنا۔",
                "نافذ العمل قانون کے مطابق ضرورت یا مناسب جواز ہونے پر متعلقہ حکام کو معاملہ بھیجنا۔",
              ),
            closingParagraphs =
              listOf(
                "سنگین بدعنوانی، فراڈ، دھمکی، تشدد، استحصال، جعلی اسناد یا انسانی حفاظت کو خطرے کی صورت میں فوری حفاظتی کارروائی کی جا سکتی ہے۔",
                "جہاں عملی طور پر ممکن ہو، سروس فراہم کنندہ کو کارروائی کی وجہ بتائی جائے گی اور اسے اپنا مؤقف پیش کرنے یا اپیل کرنے کا موقع دیا جائے گا۔ تاہم لوگوں، ثبوت یا املاک کے تحفظ کے لیے ضروری ہونے پر فوری پابندی پہلے بھی لگائی جا سکتی ہے۔",
              ),
          ),
          DocumentSection(
            heading = "17۔ سروس فراہم کنندگان کے حقوق اور منصفانہ برتاؤ",
            paragraphs =
              listOf(
                "اسکل کنیکٹ سروس فراہم کنندگان سے اس ضابطے کی پابندی کی توقع رکھتا ہے اور ساتھ ہی ان کے منصفانہ حقوق کو بھی تسلیم کرتا ہے۔",
                "سروس فراہم کنندگان کو یہ حقوق حاصل ہیں:",
              ),
            bullets =
              listOf(
                "صارفین اور اسکل کنیکٹ کی جانب سے عزت اور احترام کے ساتھ پیش آنے کا حق۔",
                "پلیٹ فارم کے قواعد، پلان کی حدود اور اخراجات کے بارے میں واضح معلومات حاصل کرنے کا حق۔",
                "غیر قانونی، غیر محفوظ یا پیشہ ورانہ طور پر نامناسب کام سے انکار کرنے کا حق۔",
                "مسائل، ہراسانی، دھمکی، فراڈ یا بدسلوکی کی اطلاع دینے کا حق۔",
                "شکایت یا تحقیقات کے دوران اپنا مؤقف اور ثبوت پیش کرنے کا حق۔",
                "دستیاب سپورٹ طریقۂ کار کے ذریعے اکاؤنٹ کی پابندی یا معطلی پر نظرثانی کی درخواست دینے کا حق۔",
                "پرائیویسی پالیسی اور نافذ العمل قانون کے مطابق اپنی ذاتی معلومات کے تحفظ کا حق۔",
                "صارف کے ساتھ طے شدہ انتظامات اور قابلِ اطلاق قانون کے مطابق اپنے کام کی ادائیگی حاصل کرنے کا حق۔",
              ),
          ),
          DocumentSection(
            heading = "18۔ آزاد سروس فراہم کنندہ کی حیثیت",
            paragraphs =
              listOf(
                "جب تک کوئی علیحدہ تحریری معاہدہ یا نافذ العمل قانون اس کے برعکس تقاضا نہ کرے، صرف اسکل کنیکٹ پر رجسٹریشن کی بنیاد پر سروس فراہم کنندہ کو Orion FX یا اسکل کنیکٹ کا ملازم، شراکت دار، ایجنٹ یا نمائندہ تصور نہیں کیا جائے گا۔",
                "سروس فراہم کنندہ عمومی طور پر درج ذیل معاملات کا خود ذمہ دار ہوگا:",
              ),
            bullets =
              listOf(
                "اپنی پیشہ ورانہ رائے، فیصلوں اور خدمات کی فراہمی۔",
                "اپنے اوزار، آلات اور کام کے انتظامات۔",
                "قابلِ اطلاق ٹیکس، لائسنس، انشورنس اور قانونی ذمہ داریاں۔",
                "صارفین کے ساتھ اپنے معاملات اور متعلقہ قوانین کی پابندی۔",
              ),
            closingParagraphs =
              listOf(
                "اس شق کا مقصد پاکستان کے نافذ العمل قانون کے تحت پیدا ہونے والے کسی حق یا ذمہ داری کو ختم کرنا نہیں ہے۔",
              ),
          ),
          DocumentSection(
            heading = "19۔ خلاف ورزی کی اطلاع اور مدد حاصل کرنا",
            paragraphs =
              listOf(
                "سروس فراہم کنندگان کو سنگین خلاف ورزی، غیر محفوظ حالات، فراڈ، ہراسانی، دھمکی، مشکوک سرگرمی یا پالیسی سے متعلق دیگر مسائل کی اطلاع اسکل کنیکٹ کے سرکاری ہیلپ اینڈ سپورٹ فیچر یا شائع شدہ سرکاری رابطہ ذرائع کے ذریعے دینی چاہیے۔",
                "جہاں ممکن ہو، اطلاع کے ساتھ متعلقہ تفصیلات اور ثبوت بھی فراہم کیے جائیں۔ اگر کسی ہنگامی صورتِ حال میں فوری جان یا سلامتی کو خطرہ ہو تو پہلے متعلقہ مقامی ہنگامی امدادی ادارے یا قانون نافذ کرنے والے ادارے سے رابطہ کیا جائے۔",
              ),
          ),
          DocumentSection(
            heading = "20۔ ضابطۂ اخلاق میں تبدیلی",
            paragraphs =
              listOf(
                "اسکل کنیکٹ حفاظت، خدمات کے معیار، قانونی تقاضوں اور پلیٹ فارم کے انتظامی امور کو بہتر بنانے کے لیے اس ضابطۂ اخلاق میں تبدیلی کر سکتا ہے۔",
                "اہم تبدیلیوں کے بارے میں پلیٹ فارم کے مناسب ذرائع سے اطلاع دی جائے گی۔ سروس فراہم کنندگان سے متعلقہ سہولتیں استعمال جاری رکھنے سے پہلے تازہ ترین ضابطے کو پڑھنے اور قبول کرنے کا تقاضا کیا جا سکتا ہے۔",
                "تازہ ترین شائع شدہ ورژن اپنی مقررہ مؤثر تاریخ سے نافذ ہوگا، بشرطیکہ وہ نافذ العمل قانون کے مطابق ہو۔",
              ),
          ),
          DocumentSection(
            heading = "21۔ سروس فراہم کنندہ کا اقرار اور منظوری",
            paragraphs =
              listOf(
                "اسکل کنیکٹ پر سروس فراہم کنندہ کے طور پر رجسٹریشن مکمل کرنے، منظوری کے چیک باکس پر نشان لگانے یا اس ضابطے کی منظوری طلب کیے جانے کے بعد متعلقہ فراہم کنندہ کی جانب سے فراہم کنندہ کی سہولتوں کا استعمال جاری رکھنے سے یہ تصدیق ہوگی کہ:",
              ),
            bullets =
              listOf(
                "اس نے سروس فراہم کنندگان کا ضابطۂ اخلاق پڑھ اور سمجھ لیا ہے۔",
                "وہ اس کی تمام قابلِ اطلاق شرائط پر عمل کرنے سے اتفاق کرتا ہے۔",
                "اس نے رجسٹریشن اور پیشہ ورانہ قابلیت سے متعلق درست معلومات فراہم کی ہیں۔",
                "وہ صارفین اور دیگر افراد کے ساتھ عزت اور احترام سے پیش آئے گا۔",
                "وہ صرف وہی کام انجام دے گا جس کے لیے وہ اہل اور قانونی طور پر مجاز ہے۔",
                "وہ حفاظت، رازداری، بکنگ اور ادائیگی کے قابلِ اطلاق قواعد کی پابندی کرے گا۔",
                "وہ سمجھتا ہے کہ خلاف ورزی کی صورت میں متعلقہ پالیسیوں اور قانون کے مطابق تنبیہ، پابندی، معطلی یا اکاؤنٹ ختم کیا جا سکتا ہے۔",
              ),
            closingParagraphs =
              listOf(
                "اسکل کنیکٹ — زیرِ انتظام Orion FX | دستاویز: سروس فراہم کرنے والوں کے لیے ضابطۂ اخلاق | ورژن: 1.0 | زبان: اردو",
              ),
          ),
        ),
      footerNote = "سروس فراہم کرنے والوں کے لیے ضابطۂ اخلاق کا اختتام (ورژن: 1.0 – اردو) • © 2026 SkillConnect – Orion FX.",
    )

  private fun getUrduServiceProviderAgreement(): SkillConnectDocument =
    SkillConnectDocument(
      type = SettingsDocumentType.SERVICE_PROVIDER_AGREEMENT,
      title = "سروس فراہم کرنے والوں کا معاہدہ",
      subtitle = "ورژن 1.0 • اسکل کنیکٹ (پاکستان)",
      lastUpdated = "ورژن: ${SkillConnectPlatformInfo.PROVIDER_AGREEMENT_VERSION} • قانونی دائرہ اختیار: پاکستان",
      summaryBanner =
        "یہ سروس فراہم کرنے والوں کا معاہدہ اسکل کنیکٹ (آپریٹر: اورین ایف ایکس / اسکل کنیکٹ) پر ٹیکنیشنز، ہنرمند کارکنوں، آزاد پیشہ ور ماہرین اور دیگر سروس فراہم کرنے والوں کی رجسٹریشن اور پلیٹ فارم کے استعمال کی شرائط متعین کرتا ہے۔",
      metadataRows =
        listOf(
          "ورژن" to SkillConnectPlatformInfo.PROVIDER_AGREEMENT_VERSION,
          "پلیٹ فارم" to "اسکل کنیکٹ",
          "پلیٹ فارم آپریٹر" to "اورین ایف ایکس / اسکل کنیکٹ",
          "قانونی دائرہ اختیار" to "پاکستان",
        ),
      hostedUrl = SkillConnectPlatformInfo.HOSTED_SERVICE_PROVIDER_AGREEMENT_UR_URL,
      hostedActionLabel = "مکمل اردو معاہدہ ویب پر کھولیں",
      sections =
        listOf(
          DocumentSection(
            heading = "1۔ تعارف اور معاہدے کی منظوری",
            paragraphs =
              listOf(
                "یہ سروس فراہم کرنے والوں کا معاہدہ (\"معاہدہ\") اسکل کنیکٹ پلیٹ فارم پر ٹیکنیشنز، ہنرمند کارکنوں، آزادانہ پیشہ ور ماہرین اور دیگر سروس فراہم کرنے والوں (\"سروس فراہم کرنے والا\"، \"فراہم کنندہ\" یا \"آپ\") کی رجسٹریشن اور پلیٹ فارم کے استعمال کی شرائط متعین کرتا ہے۔",
                "اسکل کنیکٹ ایک ڈیجیٹل پلیٹ فارم ہے جسے اورین ایف ایکس چلاتا ہے۔ اس کا مقصد گاہکوں کو مختلف خدمات فراہم کرنے والے آزادانہ ماہرین اور ہنرمند افراد سے منسلک کرنا ہے۔",
                "سروس فراہم کرنے والے کی حیثیت سے رجسٹریشن کرتے وقت، منظوری کے چیک باکس کو منتخب کرکے اور رجسٹریشن جمع کروانے سے آپ تصدیق کرتے ہیں کہ آپ نے یہ معاہدہ، قابلِ اطلاق شرائط و ضوابط، پرائیویسی پالیسی اور پلیٹ فارم کی دیگر متعلقہ پالیسیوں کو پڑھ اور سمجھ لیا ہے اور ان سے اتفاق کرتے ہیں۔",
                "اگر آپ اس معاہدے سے اتفاق نہیں کرتے تو آپ کو سروس فراہم کرنے والے کی رجسٹریشن مکمل نہیں کرنی چاہیے اور نہ ہی رجسٹرڈ سروس فراہم کرنے والے کی حیثیت سے پلیٹ فارم استعمال کرنا چاہیے۔",
              ),
          ),
          DocumentSection(
            heading = "2۔ اہلیت اور رجسٹریشن",
            paragraphs = listOf("اسکل کنیکٹ پر سروس فراہم کرنے والے کی حیثیت سے رجسٹریشن کے لیے:"),
            bullets =
              listOf(
                "آپ کی عمر کم از کم 18 سال ہونی چاہیے، سوائے ان سرگرمیوں کے جہاں قانون کسی مختلف عمر کی اجازت دیتا ہو۔",
                "آپ کو درست، حقیقی اور مکمل رجسٹریشن معلومات فراہم کرنا ہوں گی۔",
                "جہاں ضروری ہو، درست موبائل نمبر اور ای میل ایڈریس فراہم کرنا ہوگا۔",
                "آپ کو صرف وہی سروس کیٹیگریز منتخب کرنی ہوں گی جن میں آپ حقیقی مہارت اور تجربہ رکھتے ہیں۔",
                "اپنی قابلیت، تجربے اور پیشہ ورانہ معلومات درست طور پر فراہم کرنا ہوں گی۔",
                "جہاں معقول طور پر ضروری اور قانوناً جائز ہو، شناختی دستاویزات، پیشہ ورانہ رجسٹریشن، لائسنس یا دیگر متعلقہ دستاویزات فراہم کرنا ہوں گی۔",
                "کسی دوسرے شخص کی شناخت یا دستاویزات بغیر قانونی اجازت استعمال کرکے رجسٹریشن نہیں کروائی جا سکتی۔",
              ),
            closingParagraphs =
              listOf(
                "اسکل کنیکٹ اکاؤنٹ منظور کرنے سے پہلے فراہم کردہ معلومات کا جائزہ لے سکتا ہے اور مزید تفصیلات طلب کر سکتا ہے۔",
                "رجسٹریشن کی منظوری پلیٹ فارم کی تصدیقی اور اکاؤنٹ پالیسیوں کے تابع ہوگی۔ صرف درخواست جمع کروانے سے اکاؤنٹ کی منظوری یا پروفائل کی عوامی نمائش کی ضمانت نہیں ملتی۔",
              ),
          ),
          DocumentSection(
            heading = "3۔ آزادانہ سروس فراہم کرنے والے کی حیثیت",
            paragraphs =
              listOf(
                "اسکل کنیکٹ ایک ٹیکنالوجی پلیٹ فارم ہے جو گاہکوں کو آزادانہ سروس فراہم کرنے والے افراد سے منسلک کرنے میں مدد دیتا ہے۔",
                "کسی الگ تحریری معاہدے میں واضح طور پر کچھ اور طے نہ کیا گیا ہو تو رجسٹریشن سے اسکل کنیکٹ / اورین ایف ایکس اور سروس فراہم کرنے والے کے درمیان ملازمت، شراکت داری، مشترکہ کاروبار، ایجنسی، فرنچائز یا آجر اور ملازم کا تعلق قائم نہیں ہوتا۔",
                "سروس فراہم کرنے والا:",
              ),
            bullets =
              listOf(
                "آزادانہ طور پر کام کرتا ہے اور اپنی خدمات کا خود ذمہ دار ہوتا ہے۔",
                "خود بخود اسکل کنیکٹ کا ملازم، ایجنٹ یا نمائندہ نہیں بنتا۔",
                "اسکل کنیکٹ کی جانب سے کوئی وعدہ، ضمانت یا معاہدہ کرنے کا مجاز نہیں ہوتا۔",
                "کسی نئی سروس کی درخواست کو قبول یا مسترد کرنے کا فیصلہ خود کر سکتا ہے۔",
                "اپنے ذمے لیے گئے کام کا خود ذمہ دار ہوتا ہے۔",
                "اپنے اوزار، آلات، ٹرانسپورٹ اور کاروباری وسائل کا خود انتظام کرتا ہے، سوائے اس کے کہ الگ سے کچھ طے کیا گیا ہو۔",
                "اپنے قابلِ اطلاق ٹیکس، اجازت ناموں، لائسنس اور قانونی ذمہ داریوں کا خود ذمہ دار ہوتا ہے۔",
              ),
            closingParagraphs =
              listOf(
                "اسکل کنیکٹ ملازمت، مقررہ اوقاتِ کار، کم از کم بکنگ، گاہکوں، آمدنی یا مسلسل کام کے مواقع کی ضمانت نہیں دیتا۔",
                "فریقین کی قانونی حیثیت کا تعین اصل کام کے طریقہ کار اور قابلِ اطلاق قانون کے مطابق ہوگا۔ صرف اس معاہدے میں استعمال ہونے والی عبارت کسی بھی لازمی قانونی حق کو ختم نہیں کرتی۔",
              ),
          ),
          DocumentSection(
            heading = "4۔ سروس فراہم کرنے والوں کے حقوق",
            paragraphs =
              listOf(
                "اسکل کنیکٹ تسلیم کرتا ہے کہ رجسٹرڈ سروس فراہم کرنے والوں کے ساتھ منصفانہ اور عزت کا برتاؤ ہونا چاہیے۔",
                "پلیٹ فارم کی پالیسیوں اور قابلِ اطلاق قوانین کے مطابق سروس فراہم کرنے والوں کو درج ذیل حقوق حاصل ہوں گے:",
              ),
            bullets =
              listOf(
                "اپنی درست پیشہ ورانہ پروفائل بنانے اور برقرار رکھنے کا حق۔",
                "اپنی مہارت، تجربہ، قابلیت اور متعلقہ خدمات کی تفصیلات ظاہر کرنے کا حق۔",
                "پلیٹ فارم پر دستیاب سہولیات کے ذریعے بکنگ کی درخواستیں اور پوچھ گچھ موصول کرنے کا حق۔",
                "بکنگ قبول کرنے سے پہلے کام کی ضروریات کا جائزہ لینے کا حق۔",
                "نئی سروس کی درخواست قبول یا مسترد کرنے کا حق۔",
                "کام شروع کرنے سے پہلے گاہک کے ساتھ سروس چارجز طے کرنے کا حق۔",
                "غیر محفوظ، غیر قانونی، اپنی قابلیت سے باہر یا اپنی مہارت سے زیادہ کام سے انکار کرنے کا حق۔",
                "گاہکوں کی جانب سے عزت اور مناسب رویہ حاصل کرنے کا حق۔",
                "اپنی ذاتی معلومات کی حفاظت اور پلیٹ فارم کی سہولیات کے مطابق لوکیشن شیئرنگ کنٹرول کرنے کا حق۔",
                "ہراسانی، دھمکی، فراڈ، عدم ادائیگی، غیر محفوظ حالات یا دیگر غلط رویے کی شکایت درج کروانے کا حق۔",
                "اکاؤنٹ پر پابندی یا شکایت کے فیصلے پر وضاحت یا نظرثانی کی درخواست دینے کا حق۔",
                "پلیٹ فارم سے متعلق مدد کے لیے اسکل کنیکٹ سپورٹ سے رابطہ کرنے کا حق۔",
              ),
          ),
          DocumentSection(
            heading = "5۔ سروس فراہم کرنے والوں کی ذمہ داریاں",
            paragraphs = listOf("ہر سروس فراہم کرنے والا درج ذیل امور کی پابندی کرنے پر اتفاق کرتا ہے:"),
            bullets =
              listOf(
                "اپنی پروفائل کی معلومات درست اور تازہ رکھنا۔",
                "دیانت داری اور پیشہ ورانہ انداز میں خدمات فراہم کرنا۔",
                "صرف اپنی حقیقی مہارت، تجربے اور قابلیت کے مطابق کام قبول کرنا۔",
                "قانون کے مطابق ضروری لائسنس، اجازت نامے، رجسٹریشن اور سرٹیفکیٹس برقرار رکھنا۔",
                "قابلِ اطلاق قوانین، حفاظتی تقاضوں اور پیشہ ورانہ اصولوں کی پابندی کرنا۔",
                "کام کے لیے مناسب اوزار، آلات اور حفاظتی سامان استعمال کرنا۔",
                "گاہکوں کے ساتھ واضح اور احترام سے بات چیت کرنا۔",
                "کام شروع کرنے سے پہلے درست قیمت اور تمام قابلِ اطلاق اخراجات بتانا۔",
                "اضافی کام یا اضافی اخراجات سے پہلے گاہک کی منظوری حاصل کرنا۔",
                "قبول کی گئی بکنگ ذمہ داری سے مکمل کرنا اور تاخیر یا تبدیلی کی بروقت اطلاع دینا۔",
                "گاہک کی جائیداد اور ذاتی معلومات کی حفاظت کرنا۔",
                "فراڈ، ہراسانی، دھمکی، امتیازی سلوک، بدتمیزی اور غلط بیانی سے گریز کرنا۔",
                "پلیٹ فارم کو غیر قانونی، ممنوعہ یا غیر مجاز سرگرمیوں کے لیے استعمال نہ کرنا۔",
                "جہاں متعلقہ خدمات کے لیے ضروری ہو، اپنے لائسنس، رجسٹریشن یا پیشہ ورانہ اہلیت کی معطلی، منسوخی یا تبدیلی کی اطلاع دینا۔",
              ),
            closingParagraphs =
              listOf("سروس فراہم کرنے والا ایسی قابلیت، تجربے یا پیشہ ورانہ حیثیت کا دعویٰ نہیں کر سکتا جو حقیقت میں اس کے پاس موجود نہ ہو۔"),
          ),
          DocumentSection(
            heading = "6۔ گاہک سے رابطہ اور سروس کی شرائط",
            paragraphs =
              listOf("سروس فراہم کرنے والے کو کام شروع کرنے سے پہلے گاہک کے ساتھ اہم تفصیلات طے کرنی چاہئیں، جن میں شامل ہیں:"),
            bullets =
              listOf(
                "مطلوبہ سروس اور کام کی نوعیت۔",
                "کام مکمل ہونے کا متوقع وقت، جہاں معقول طور پر معلوم ہو۔",
                "مزدوری اور وزٹ فیس۔",
                "سامان، پرزہ جات اور اضافی اخراجات۔",
                "ادائیگی کا طریقہ اور وقت۔",
                "فراہم کنندہ کی جانب سے پیش کی گئی کسی وارنٹی یا اس کی حدود۔",
                "کام کی جگہ تک رسائی اور حفاظتی تقاضے۔",
              ),
            closingParagraphs =
              listOf(
                "کسی بھی اضافی کام یا اخراجات سے پہلے گاہک کو آگاہ کرنا اور اس کی منظوری حاصل کرنا ضروری ہوگا۔",
                "سروس فراہم کرنے والا بکنگ حاصل کرنے کے لیے غیر مجاز چارجز کا مطالبہ نہیں کرے گا، قیمتوں کے بارے میں غلط بیانی نہیں کرے گا اور گمراہ کن معلومات استعمال نہیں کرے گا۔",
              ),
          ),
          DocumentSection(
            heading = "7۔ بکنگ، قبولیت اور منسوخی",
            paragraphs =
              listOf(
                "سروس کی درخواست یا بکنگ کی ابتدائی پوچھ گچھ لازمی طور پر تصدیق شدہ بکنگ نہیں ہوتی۔",
                "بکنگ اسی وقت قبول شدہ سمجھی جائے گی جب پلیٹ فارم کے بکنگ طریقہ کار کے مطابق اس کی متعلقہ تصدیق ریکارڈ یا فراہم کی جائے۔",
                "سروس فراہم کرنے والے کی جانب سے بکنگ قبول کیے جانے کے بعد اسے طے شدہ ذمہ داری پوری کرنے کی معقول کوشش کرنی چاہیے۔",
                "اگر سروس فراہم کرنے والا کسی وجہ سے کام کے لیے حاضر نہیں ہو سکتا یا سروس مکمل نہیں کر سکتا تو اسے جلد از جلد گاہک کو اطلاع دینی چاہیے اور قابلِ اطلاق منسوخی کے طریقہ کار پر عمل کرنا چاہیے۔",
                "بغیر معقول وجہ بار بار بکنگ منسوخ کرنا، غلط دستیابی ظاہر کرنا، جان بوجھ کر کام پر حاضر نہ ہونا یا بکنگ سسٹم کا غلط استعمال اکاؤنٹ کے جائزے یا پابندی کا سبب بن سکتا ہے۔",
                "گاہک بھی قبول شدہ انتظامات کی پابندی کریں گے اور کسی تبدیلی یا منسوخی کی صورت میں بروقت اطلاع دیں گے۔",
                "منسوخی کی فیس، رقم کی واپسی یا بکنگ سے متعلق دیگر شرائط پلیٹ فارم کی متعلقہ پالیسیوں اور گاہک و سروس فراہم کرنے والے کے درمیان طے شدہ معاہدے کے مطابق ہوں گی، بشرطیکہ وہ قابلِ اطلاق قانون کے مطابق ہوں۔",
              ),
          ),
          DocumentSection(
            heading = "8۔ سروس چارجز، پلیٹ فارم فیس اور ادائیگیاں",
            paragraphs =
              listOf(
                "سروس فراہم کرنے والا گاہک کے ساتھ سروس کی قیمت اور معاوضہ طے کرنے کا خود ذمہ دار ہوگا، سوائے اس صورت میں جب پلیٹ فارم کی جانب سے کسی مخصوص قیمت یا ادائیگی کا طریقہ واضح طور پر فراہم کیا گیا ہو۔",
                "کام شروع کرنے سے پہلے مزدوری، وزٹ فیس، سامان، ٹرانسپورٹ اور دیگر قابلِ اطلاق اخراجات واضح کرنا ضروری ہوگا۔",
                "اسکل کنیکٹ سبسکرپشن پلانز، پلیٹ فارم چارجز، تشہیری فیس یا دیگر تجارتی سہولیات متعارف کروا سکتا ہے۔ فراہم کنندہ پر لاگو ہونے والی فیس، حدود، ادائیگی کی آخری تاریخ اور پلان کی سہولیات پلیٹ فارم یا علیحدہ قیمتوں کی پالیسی کے ذریعے واضح کی جائیں گی۔",
                "سروس فراہم کرنے والا مناسب طور پر ظاہر کی گئی اور قابلِ اطلاق پلیٹ فارم فیس متعلقہ پلان اور ادائیگی کی شرائط کے مطابق ادا کرنے پر اتفاق کرتا ہے۔",
                "جب تک اسکل کنیکٹ کسی مخصوص ادائیگی کی سہولت واضح طور پر فراہم نہ کرے، پلیٹ فارم کسی سروس فراہم کرنے والے کی ذاتی آمدنی، گاہک کی ادائیگی یا سروس چارجز کو اپنی جانب سے یقینی ادائیگی ظاہر نہیں کرے گا۔",
                "اگر اسکل کنیکٹ کسی ادائیگی کو وصول یا پراسیس کرتا ہے تو متعلقہ ادائیگی کی شرائط، کٹوتیوں، رقم کی منتقلی اور ریفنڈ کے اصول علیحدہ طور پر واضح کیے جائیں گے۔",
                "سروس فراہم کرنے والے گمراہ کن ادائیگی کے دعوے، جعلی ادائیگی کے ثبوت یا پلیٹ فارم کے ادائیگی کے طریقہ کار کو غیر مجاز طور پر بائی پاس کرنے کے طریقے استعمال نہیں کریں گے۔",
              ),
          ),
          DocumentSection(
            heading = "9۔ کارکنوں کا تحفظ اور غیر محفوظ کام سے انکار کا حق",
            paragraphs =
              listOf(
                "اسکل کنیکٹ آزادانہ طور پر کام کرنے والے سروس فراہم کرنے والوں کی ذاتی حفاظت اور عزت کی اہمیت کو تسلیم کرتا ہے۔",
                "سروس فراہم کرنے والا درج ذیل صورتوں میں کام کرنے سے انکار یا جاری کام روک سکتا ہے:",
              ),
            bullets =
              listOf(
                "کام کی جگہ غیر محفوظ ہو یا وہاں سنگین خطرہ موجود ہو۔",
                "گاہک کی جانب سے دھمکی، ہراسانی یا بدسلوکی کی جائے۔",
                "مطلوبہ کام غیر قانونی ہو۔",
                "کام اس کی قابلیت یا پیشہ ورانہ مہارت سے باہر ہو۔",
                "ضروری حفاظتی سامان یا مناسب حفاظتی حالات دستیاب نہ ہوں۔",
                "گاہک ایسا کام کرنے کا مطالبہ کرے جس سے لوگوں یا جائیداد کو غیر معقول خطرہ ہو۔",
              ),
            closingParagraphs =
              listOf(
                "جہاں ممکن ہو، سروس فراہم کرنے والے کو کام سے انکار یا روکنے کی وجہ بتانی چاہیے اور ضرورت پڑنے پر اسکل کنیکٹ کو اطلاع دینی چاہیے۔",
                "سروس فراہم کرنے والوں کو مناسب حفاظتی اقدامات کرنے، ضروری حفاظتی سامان استعمال کرنے اور اپنی قابلیت سے باہر کام کرنے سے گریز کرنے کی ترغیب دی جاتی ہے۔",
                "اسکل کنیکٹ حفاظتی واقعات کی موصول ہونے والی شکایات کا جائزہ لے سکتا ہے اور پلیٹ فارم کے مطابق مناسب کارروائی کر سکتا ہے۔ تاہم اسکل کنیکٹ ہنگامی امدادی ادارہ نہیں ہے اور کسی صارف کی جسمانی حفاظت کی مکمل ضمانت نہیں دے سکتا۔",
                "ہنگامی صورتِ حال میں متعلقہ ہنگامی اداروں سے براہِ راست رابطہ کریں۔",
              ),
          ),
          DocumentSection(
            heading = "10۔ گاہکوں کا رویہ اور سروس فراہم کرنے والوں کا تحفظ",
            paragraphs =
              listOf(
                "اسکل کنیکٹ گاہکوں سے توقع کرتا ہے کہ وہ سروس فراہم کرنے والوں کے ساتھ عزت اور قانون کے مطابق برتاؤ کریں گے۔",
                "گاہک درج ذیل کام نہیں کر سکتے:",
              ),
            bullets =
              listOf(
                "سروس فراہم کرنے والے کو دھمکانا، ہراساں کرنا یا جسمانی نقصان پہنچانا۔",
                "غیر قانونی، غیر محفوظ یا غیر مجاز کام کا مطالبہ کرنا۔",
                "مناسب طور پر فراہم کی گئی طے شدہ سروس کی ادائیگی سے انکار کرنا۔",
                "سروس کی ضروریات کے بارے میں غلط معلومات دینا یا اہم حفاظتی خطرات جان بوجھ کر چھپانا۔",
                "سروس فراہم کرنے والے کے ساتھ غیر قانونی امتیازی سلوک کرنا۔",
                "فراہم کنندہ کے رابطے، تصاویر، دستاویزات یا لوکیشن معلومات کا غلط استعمال کرنا۔",
                "جھوٹی یا بدنیتی پر مبنی شکایات درج کروانا۔",
              ),
            closingParagraphs =
              listOf(
                "سروس فراہم کرنے والوں کو چاہیے کہ وہ ایسے واقعات کی اطلاع پلیٹ فارم کے سپورٹ ذرائع سے دیں اور جہاں محفوظ اور قانونی طور پر ممکن ہو متعلقہ ثبوت محفوظ رکھیں۔",
                "اسکل کنیکٹ موصول ہونے والی شکایات کا جائزہ لے سکتا ہے اور اپنی پالیسیوں کے مطابق مناسب کارروائی کر سکتا ہے۔",
              ),
          ),
          DocumentSection(
            heading = "11۔ تصدیق اور پیشہ ورانہ قابلیت",
            paragraphs =
              listOf(
                "اسکل کنیکٹ شناختی دستاویزات، قابلیت، لائسنس، پیشہ ورانہ رجسٹریشن، تجربے کے ریکارڈ اور دیگر متعلقہ معلومات طلب اور جانچ سکتا ہے۔",
                "سروس فراہم کرنے والا اسکل کنیکٹ کو اس مقصد کے لیے قانوناً دستیاب معلومات اور ذرائع کے ذریعے مناسب تصدیقی اقدامات کرنے کی اجازت دیتا ہے۔",
                "فراہم کنندہ اس بات کو یقینی بنائے گا کہ اس کی فراہم کردہ تمام دستاویزات اور معلومات حقیقی اور تازہ ہوں۔",
                "اسکل کنیکٹ کی جانب سے دکھایا جانے والا کوئی تصدیقی نشان صرف ان مخصوص جانچ پڑتال کی نمائندگی کرے گا جو حقیقتاً مکمل کی گئی ہوں۔ اسے کسی فرد کی مکمل شناخت، قابلیت، پیشہ ورانہ مہارت، رویے، مالی حیثیت یا سروس کے معیار کی ضمانت نہیں سمجھا جائے گا۔",
                "تمام ضروری پیشہ ورانہ قابلیت، رجسٹریشن اور لائسنس برقرار رکھنا سروس فراہم کرنے والے کی اپنی ذمہ داری ہوگی۔",
              ),
          ),
          DocumentSection(
            heading = "12۔ ضابطہ شدہ پیشہ ورانہ خدمات کے خصوصی تقاضے",
            paragraphs =
              listOf(
                "ضابطہ شدہ پیشوں میں کام کرنے والے سروس فراہم کرنے والوں کو اپنے شعبے سے متعلق قابلِ اطلاق قوانین اور پیشہ ورانہ تقاضوں کی پابندی کرنا ہوگی۔",
                "مثالیں:",
              ),
            bullets =
              listOf(
                "ڈاکٹرز اور طبی ماہرین: پاکستان میں جہاں ضروری ہو، متعلقہ پیشہ ورانہ قابلیت اور پاکستان میڈیکل اینڈ ڈینٹل کونسل (PMDC) کی درست رجسٹریشن۔",
                "وکلاء اور ایڈووکیٹس: متعلقہ بار کونسل کی انرولمنٹ اور پریکٹس کے قانونی تقاضے۔",
                "الیکٹریکل، تعمیراتی اور تکنیکی ماہرین: جہاں قانوناً ضروری ہو متعلقہ اجازت نامے، سرٹیفکیٹس اور حفاظتی تقاضے۔",
                "دیگر ضابطہ شدہ خدمات: قانون کے مطابق ضروری رجسٹریشن، لائسنس یا پیشہ ورانہ منظوری۔",
              ),
            closingParagraphs =
              listOf(
                "اگر ضروری دستاویزات موجود نہ ہوں، ان کی مدت ختم ہو چکی ہو، وہ غیر معتبر ہوں یا ان کے جعلی ہونے کا معقول شبہ ہو تو اسکل کنیکٹ پروفائل کو محدود، مسترد یا ہٹا سکتا ہے۔",
                "سروس فراہم کرنے والے اپنی قانونی اجازت اور پیشہ ورانہ دائرہ کار سے باہر خدمات پیش نہیں کریں گے۔",
              ),
          ),
          DocumentSection(
            heading = "13۔ رازداری، ذاتی معلومات اور لوکیشن",
            paragraphs =
              listOf(
                "سروس فراہم کرنے والا اس بات سے اتفاق کرتا ہے کہ اسکل کنیکٹ پر رجسٹریشن اور استعمال کے دوران متعلقہ ذاتی معلومات، رابطے کی تفصیلات، پروفائل، تصدیقی دستاویزات اور لوکیشن معلومات ہماری پرائیویسی پالیسی اور قابلِ اطلاق قوانین کے مطابق جمع اور استعمال کی جا سکتی ہیں۔",
                "اسکل کنیکٹ ایسی معلومات کو جائز پلیٹ فارم مقاصد کے لیے استعمال کرے گا، جن میں اکاؤنٹ کا انتظام، تصدیق، سروس کی تلاش، بکنگ کی سہولیات، سیکیورٹی اور سپورٹ شامل ہیں۔",
                "سروس فراہم کرنے والے کو چاہیے کہ:",
              ),
            bullets =
              listOf(
                "اپنے لاگ اِن کی تفصیلات اور تصدیقی کوڈ خفیہ رکھے۔",
                "غیر مجاز افراد کے ساتھ اپنے اکاؤنٹ کی رسائی شیئر نہ کرے۔",
                "پلیٹ فارم کی سہولیات کے لیے ضرورت کے مطابق لوکیشن کی اجازت دے۔",
                "حساس ذاتی معلومات عوامی طور پر شیئر کرنے سے گریز کرے۔",
                "گاہکوں کی ذاتی معلومات کو غیر مجاز مقاصد کے لیے جمع، استعمال یا ظاہر نہ کرے۔",
                "اکاؤنٹ کے غیر مجاز استعمال یا معلومات کے افشا ہونے کی صورت میں فوری اطلاع دے۔",
              ),
            closingParagraphs =
              listOf(
                "مناسب اجازت کے بغیر درست اور براہِ راست لوکیشن عوامی طور پر ظاہر نہیں کی جانی چاہیے۔ لوکیشن کی نمائش اور شیئرنگ پلیٹ فارم کی پرائیویسی سیٹنگز اور پالیسیوں کے مطابق ہوگی۔",
                "مزید تفصیلات اسکل کنیکٹ کی پرائیویسی پالیسی میں موجود ہیں۔",
              ),
          ),
          DocumentSection(
            heading = "14۔ گاہک کی جائیداد اور پیشہ ورانہ رویہ",
            paragraphs =
              listOf(
                "سروس فراہم کرنے والے کو کام کے دوران گاہک کی جائیداد، جگہ، آلات اور دیگر سامان کا مناسب خیال رکھنا ہوگا۔",
                "بغیر قانونی اجازت گاہک کی کسی چیز کو لے جانا، نقصان پہنچانا، غلط استعمال کرنا یا اپنے پاس رکھنا منع ہوگا۔",
                "گاہک کی جانب سے دی گئی چابیاں، رسائی کارڈز، دستاویزات یا دیگر سامان ذمہ داری سے سنبھالنا اور طے شدہ طریقے سے واپس کرنا ضروری ہوگا۔",
                "سروس فراہم کرنے والے پلیٹ فارم کی بکنگ سے متعلق کسی غیر قانونی فائدے، رشوت یا غیر مجاز کمیشن کا مطالبہ یا قبول نہیں کریں گے۔",
              ),
          ),
          DocumentSection(
            heading = "15۔ شکایات، تحقیقات اور تنازعات",
            paragraphs =
              listOf(
                "گاہک اور سروس فراہم کرنے والے اسکل کنیکٹ کے دستیاب سپورٹ ذرائع کے ذریعے شکایات درج کروا سکتے ہیں۔",
                "اسکل کنیکٹ درج ذیل اقدامات کر سکتا ہے:",
              ),
            bullets =
              listOf(
                "شکایت اور دستیاب معلومات کا جائزہ لینا۔",
                "متعلقہ فریقین سے وضاحت یا ثبوت طلب کرنا۔",
                "پرائیویسی قواعد اور قابلِ اطلاق قانون کے مطابق بکنگ ریکارڈ، پیغامات اور متعلقہ پلیٹ فارم سرگرمی کا جائزہ لینا۔",
                "جہاں مناسب ہو فریقین کے درمیان رابطے میں مدد کرنا۔",
                "پالیسی کی خلاف ورزی ثابت ہونے یا معقول طور پر مشتبہ ہونے پر مناسب پلیٹ فارم کارروائی کرنا۔",
              ),
            closingParagraphs =
              listOf(
                "تمام گاہکوں اور سروس فراہم کرنے والوں سے توقع کی جاتی ہے کہ وہ جائز تحقیقات میں دیانت داری سے تعاون کریں گے۔",
                "اسکل کنیکٹ اس بات کی ضمانت نہیں دیتا کہ ہر اختلاف، ادائیگی کا تنازع، کام کے معیار کی شکایت یا ذاتی معاملہ لازماً حل ہو جائے گا۔",
                "تمام فریق اپنے معاہدوں اور ذمہ داریوں کے خود ذمہ دار رہیں گے۔ اس معاہدے کی کوئی بات کسی فریق کے قانونی حقوق یا قابلِ اطلاق قانون کے تحت چارہ جوئی کے حق کو ختم نہیں کرتی۔",
              ),
          ),
          DocumentSection(
            heading = "16۔ اکاؤنٹ پر پابندی، معطلی اور خاتمہ",
            paragraphs =
              listOf("اگر اسکل کنیکٹ کے پاس معقول وجوہات ہوں کہ سروس فراہم کرنے والے نے درج ذیل میں سے کوئی عمل کیا ہے تو اس کا اکاؤنٹ محدود، معطل یا ختم کیا جا سکتا ہے:"),
            bullets =
              listOf(
                "غلط یا جعلی معلومات فراہم کرنا۔",
                "کسی دوسرے شخص کی شناخت یا دستاویزات کا غیر قانونی استعمال کرنا۔",
                "جعلی قابلیت یا غیر مؤثر پیشہ ورانہ دستاویزات ظاہر کرنا۔",
                "فراڈ، ہراسانی، دھمکی، تشدد یا سنگین بدسلوکی کرنا۔",
                "بار بار قبول شدہ بکنگ یا پلیٹ فارم پالیسیوں کی خلاف ورزی کرنا۔",
                "گاہکوں کی معلومات یا پلیٹ فارم سہولیات کا غلط استعمال کرنا۔",
                "غیر قانونی یا ممنوعہ سرگرمیوں میں ملوث ہونا۔",
                "سنگین حفاظتی، رازداری یا سیکیورٹی خطرہ پیدا کرنا۔",
                "مناسب اطلاع کے باوجود قابلِ اطلاق پلیٹ فارم فیس یا اکاؤنٹ کی ذمہ داری پوری نہ کرنا، جہاں متعلقہ ہو۔",
              ),
            closingParagraphs =
              listOf(
                "جہاں معقول طور پر ممکن ہو، اسکل کنیکٹ اکاؤنٹ پر پابندی کی وجہ بتائے گا اور وضاحت یا نظرثانی کی درخواست دینے کا موقع فراہم کرے گا۔",
                "سنگین حفاظتی، فراڈ، رازداری، سیکیورٹی یا قانونی خدشات کی صورت میں فوری عارضی پابندی لگائی جا سکتی ہے۔",
                "اکاؤنٹ کے متعلق تمام کارروائیاں قابلِ اطلاق قانون اور پلیٹ فارم کے جائزہ لینے کے طریقہ کار کے تابع ہوں گی۔",
              ),
          ),
          DocumentSection(
            heading = "17۔ اکاؤنٹ بند کرنا اور معاہدے کا خاتمہ",
            paragraphs =
              listOf(
                "سروس فراہم کرنے والا دستیاب اکاؤنٹ سیٹنگز یا سپورٹ ذرائع کے ذریعے اکاؤنٹ بند کرنے کی درخواست دے سکتا ہے، بشرطیکہ شناخت کی تصدیق اور متعلقہ طریقہ کار مکمل کیا جائے۔",
                "اکاؤنٹ بند کرنے سے پہلے زیرِ التوا بکنگ، ادائیگیوں، شکایات اور دیگر ذمہ داریوں کو جہاں معقول طور پر ممکن ہو نمٹانا چاہیے۔",
                "اسکل کنیکٹ اس معاہدے، قابلِ اطلاق پالیسیوں اور قانون کے مطابق کسی سروس فراہم کرنے والے کا اکاؤنٹ ختم کر سکتا ہے۔",
                "اکاؤنٹ بند ہونے سے پہلے پیدا ہونے والی ذمہ داریاں، واجب الادا ادائیگیاں یا قانونی معاملات خود بخود ختم نہیں ہوں گے۔",
                "اکاؤنٹ بند ہونے کے بعد بھی کچھ معلومات قابلِ اطلاق قانون، جائز ریکارڈ رکھنے کی ضرورت یا تنازعات کے حل کے لیے پرائیویسی پالیسی کے مطابق محفوظ رکھی جا سکتی ہیں۔",
              ),
          ),
          DocumentSection(
            heading = "18۔ پلیٹ فارم کی دستیابی اور تکنیکی حدود",
            paragraphs =
              listOf(
                "اسکل کنیکٹ ایک مفید اور قابلِ اعتماد پلیٹ فارم فراہم کرنے کی کوشش کرتا ہے، تاہم ہر وقت بلا تعطل دستیابی، غلطی سے پاک آپریشن یا تمام سہولیات کی مسلسل فراہمی کی ضمانت نہیں دیتا۔",
                "تکنیکی دیکھ بھال، سیکیورٹی، کاروباری یا قانونی وجوہات کی بنا پر پلیٹ فارم کو اپ ڈیٹ، تبدیل، عارضی طور پر بند یا ختم کیا جا سکتا ہے۔",
                "قابلِ اطلاق قانون کے تابع، انٹرنیٹ کنکشن، موبائل ڈیوائسز، تھرڈ پارٹی سروسز، ادائیگی فراہم کرنے والوں یا اسکل کنیکٹ کے معقول اختیار سے باہر حالات کی وجہ سے پیدا ہونے والی خرابیوں کا ذمہ دار اسکل کنیکٹ نہیں ہوگا۔",
              ),
          ),
          DocumentSection(
            heading = "19۔ تلافی اور ذمہ داریوں کی تقسیم",
            paragraphs =
              listOf(
                "قابلِ اطلاق قانون کی اجازت کی حد تک، سروس فراہم کرنے والا اپنے غیر قانونی عمل، فراڈ، غفلت، اس معاہدے کی خلاف ورزی، غیر مجاز سرگرمی یا پیشہ ورانہ ذمہ داری پوری نہ کرنے کے نتیجے میں پیدا ہونے والے نقصانات، دعووں یا ذمہ داریوں کا خود ذمہ دار ہوگا۔",
                "سروس فراہم کرنے والا ایسے دعووں کے حل میں تعاون کرے گا اور جہاں قانوناً مناسب ہو، اپنی ثابت شدہ خلاف ورزی یا بدعملی کے نتیجے میں اسکل کنیکٹ / اورین ایف ایکس کو ہونے والے معقول براہِ راست نقصان اور اخراجات کی تلافی کرے گا۔",
                "اسکل کنیکٹ اپنی غلطی، کوتاہی اور ان ذمہ داریوں کا خود ذمہ دار رہے گا جن کی ادائیگی یا تکمیل قابلِ اطلاق قانون کے تحت ضروری ہو۔",
                "اس معاہدے کی کوئی بات سروس فراہم کرنے والے کو اس بات کا پابند نہیں کرتی کہ وہ اسکل کنیکٹ کی اپنی غفلت، دانستہ بدعملی، غیر قانونی عمل یا قانونی ذمہ داری کی خلاف ورزی سے ہونے والے نقصان کی تلافی کرے۔",
              ),
          ),
          DocumentSection(
            heading = "20۔ دانشورانہ ملکیت اور پلیٹ فارم کا استعمال",
            paragraphs =
              listOf(
                "اسکل کنیکٹ کا نام، لوگو، برانڈنگ، سافٹ ویئر، ویب سائٹ، ایپلیکیشن ڈیزائن اور دیگر پلیٹ فارم مواد متعلقہ مالکان کی ملکیت یا لائسنس کے تحت ہیں۔",
                "سروس فراہم کرنے والے کو پلیٹ فارم کو جائز سروس فراہم کرنے کے مقاصد کے لیے استعمال کرنے کی محدود، غیر خصوصی اور ناقابلِ منتقلی اجازت دی جاتی ہے، بشرطیکہ وہ متعلقہ پالیسیوں کی پابندی کرے۔",
                "سروس فراہم کرنے والے اپنی اصل پیشہ ورانہ تحریروں، تصاویر اور مواد کی ملکیت برقرار رکھیں گے، بشرطیکہ ان پر کسی دوسرے فریق کا حق نہ ہو۔",
                "پروفائل کی معلومات، تصاویر یا سروس کی تفصیلات فراہم کرنے سے سروس فراہم کرنے والا اسکل کنیکٹ کو ان مواد کو پروفائل کی نمائش، پلیٹ فارم چلانے اور سروس فراہم کرنے والے کی لسٹنگ کی تشہیر کے لیے استعمال کرنے کی اجازت دیتا ہے، بشرطیکہ یہ استعمال پرائیویسی پالیسی اور فراہم کنندہ کی منتخب کردہ اجازتوں اور سیٹنگز کے مطابق ہو۔",
                "سروس فراہم کرنے والا ایسا مواد اپ لوڈ نہیں کرے گا جو کسی دوسرے شخص کے دانشورانہ ملکیت، رازداری یا قانونی حقوق کی خلاف ورزی کرتا ہو۔",
              ),
          ),
          DocumentSection(
            heading = "21۔ معاہدے میں تبدیلیاں",
            paragraphs =
              listOf(
                "اسکل کنیکٹ پلیٹ فارم کی سہولیات، کاروباری طریقہ کار، سیکیورٹی تقاضوں یا قابلِ اطلاق قانون میں تبدیلی کی وجہ سے اس معاہدے کو اپ ڈیٹ کر سکتا ہے۔",
                "اہم تبدیلیوں کی اطلاع پلیٹ فارم یا کسی مناسب رابطے کے ذریعے دی جائے گی۔",
                "جہاں نئی منظوری ضروری ہو، سروس فراہم کرنے والے کو متعلقہ سہولیات استعمال جاری رکھنے سے پہلے اپ ڈیٹ شدہ معاہدہ پڑھ کر قبول کرنا ہوگا۔",
                "منظور شدہ معاہدے کا ورژن اور منظوری کی تاریخ اکاؤنٹ اور ریکارڈ کے مقاصد کے لیے محفوظ کی جا سکتی ہے۔",
              ),
          ),
          DocumentSection(
            heading = "22۔ قابلِ اطلاق قانون اور تنازعات کا حل",
            paragraphs =
              listOf(
                "یہ معاہدہ پاکستان کے قابلِ اطلاق قوانین کے تحت ہوگا۔",
                "کسی تنازع کی صورت میں فریقین کو پہلے باہمی اچھے رویے، بات چیت اور اسکل کنیکٹ کے دستیاب شکایتی طریقہ کار کے ذریعے معاملہ حل کرنے کی کوشش کرنی چاہیے۔",
                "اگر تنازع حل نہ ہو سکے تو کوئی بھی فریق پاکستان کے قابلِ اطلاق قوانین کے تحت اختیار رکھنے والی مجاز عدالت یا قانونی فورم سے رجوع کر سکتا ہے۔",
                "اس معاہدے کی کوئی بات کسی فریق کے لازمی قانونی حقوق کو ختم نہیں کرتی۔",
              ),
          ),
          DocumentSection(
            heading = "23۔ عمومی شرائط",
            paragraphs =
              listOf(
                "اگر اس معاہدے کی کوئی شق غیر مؤثر یا ناقابلِ نفاذ قرار دی جائے تو باقی شقیں قانون کی اجازت کی حد تک نافذ العمل رہیں گی۔",
                "کسی موقع پر اسکل کنیکٹ کی جانب سے کسی شق پر عمل درآمد نہ کروانے کا مطلب یہ نہیں ہوگا کہ مستقبل میں اس شق پر عمل درآمد کا حق ختم ہو گیا ہے۔",
                "یہ معاہدہ، قابلِ اطلاق شرائط و ضوابط، پرائیویسی پالیسی اور پلیٹ فارم کی دیگر شامل کردہ پالیسیوں کے ساتھ مل کر اسکل کنیکٹ کے سروس فراہم کرنے والوں کے استعمال کا معاہداتی فریم ورک تشکیل دیتا ہے۔",
                "اگر کسی مخصوص معاملے کے لیے الگ دستخط شدہ معاہدے میں واضح طور پر کوئی مختلف شرط طے کی گئی ہو تو قابلِ اطلاق قانون کے تابع اس مخصوص معاملے میں وہ معاہدہ نافذ ہوگا۔",
              ),
          ),
          DocumentSection(
            heading = "24۔ الیکٹرانک منظوری اور سروس فراہم کرنے والے کا اقرار",
            paragraphs =
              listOf("رجسٹریشن کے دوران منظوری کے چیک باکس کو منتخب کرکے درخواست جمع کروانے سے میں تصدیق کرتا / کرتی ہوں کہ:"),
            bullets =
              listOf(
                "میں نے سروس فراہم کرنے والوں کا یہ معاہدہ پڑھ اور سمجھ لیا ہے۔",
                "میری فراہم کردہ معلومات اور دستاویزات میرے علم کے مطابق درست اور حقیقی ہیں۔",
                "میں سمجھتا / سمجھتی ہوں کہ میں ایک آزادانہ سروس فراہم کرنے والے کی حیثیت سے رجسٹر ہو رہا / رہی ہوں اور اس سے خود بخود اسکل کنیکٹ یا اورین ایف ایکس کا ملازم نہیں بن رہا / رہی۔",
                "میں اپنی پیشہ ورانہ قابلیت، گاہکوں سے معاملات، سروس چارجز، حفاظت اور قبول شدہ بکنگ سے متعلق اپنی ذمہ داریوں کو سمجھتا / سمجھتی ہوں۔",
                "میں اسکل کنیکٹ کی قابلِ اطلاق پالیسیوں اور اس معاہدے کی پابندی کرنے پر اتفاق کرتا / کرتی ہوں۔",
                "میں سمجھتا / سمجھتی ہوں کہ اسکل کنیکٹ ملازمت، گاہکوں، بکنگ یا آمدنی کی ضمانت نہیں دیتا۔",
                "میں سمجھتا / سمجھتی ہوں کہ میری منظوری کا ریکارڈ معاہدے کے ورژن اور تاریخ کے ساتھ الیکٹرانک طور پر محفوظ کیا جا سکتا ہے۔",
              ),
            closingParagraphs =
              listOf(
                "اسکل کنیکٹ — ہنر کو مواقع سے جوڑنے کا ذریعہ۔",
                "پلیٹ فارم سپورٹ: ایپلیکیشن میں موجود Help & Support سیکشن یا اسکل کنیکٹ کے شائع کردہ آفیشل سپورٹ رابطے کے ذریعے رابطہ کریں۔",
              ),
          ),
        ),
      footerNote = "سروس فراہم کرنے والوں کے معاہدے کا اختتام (ورژن 1.0 – اردو) • © 2026 SkillConnect – Orion FX.",
    )

  private fun getUrduTermsAndConditions(): SkillConnectDocument =
    SkillConnectDocument(
      type = SettingsDocumentType.TERMS_CONDITIONS,
      title = "شرائط و ضوابط",
      subtitle = "لوگوں کو ہنر مند پیشہ ور افراد سے ملانے کا ایک مؤثر ذریعہ",
      lastUpdated = "مؤثر ہونے کی تاریخ: 7 دسمبر 2026 • ورژن: 1.1",
      summaryBanner =
        "یہ شرائط و ضوابط (ورژن 1.1) SkillConnect موبائل ایپلی کیشن، ویب سائٹ کی سہولیات اور متعلقہ پلیٹ فارم سروسز تک رسائی اور ان کے استعمال پر لاگو ہوں گے۔",
      metadataRows =
        listOf(
          "پلیٹ فارم" to SkillConnectPlatformInfo.APP_NAME,
          "ڈویلپر / پلیٹ فارم آپریٹر" to SkillConnectPlatformInfo.DEVELOPER_NAME,
          "ایپلی کیشن" to "SkillConnect اینڈرائیڈ موبائل ایپلی کیشن",
          "ویب سائٹ" to SkillConnectPlatformInfo.WEBSITE_URL,
          "سپورٹ ای میل" to SkillConnectPlatformInfo.SUPPORT_EMAIL,
          "مؤثر ہونے کی تاریخ" to "7 دسمبر 2026",
          "دستاویز کا ورژن" to "1.1",
        ),
      hostedUrl = SkillConnectPlatformInfo.HOSTED_TERMS_CONDITIONS_UR_URL,
      hostedActionLabel = "آن لائن شرائط و ضوابط کھولیں",
      sections =
        listOf(
          DocumentSection(
            heading = "1. تعارف اور شرائط کی منظوری",
            paragraphs =
              listOf(
                "SkillConnect میں خوش آمدید۔",
                "SkillConnect ایک ڈیجیٹل سروس ڈسکوری اور رابطہ پلیٹ فارم ہے، جس کا مقصد صارفین کو آزادانہ طور پر کام کرنے والے ٹیکنیشنز، ہنر مند کارکنوں، پیشہ ورانہ خدمات فراہم کرنے والے افراد اور قانونی پیشہ ور افراد، بشمول وکلاء، کو تلاش کرنے اور ان سے رابطہ قائم کرنے میں مدد فراہم کرنا ہے۔",
                "یہ شرائط و ضوابط SkillConnect موبائل ایپلی کیشن، ویب سائٹ کی سہولیات اور متعلقہ پلیٹ فارم سروسز تک رسائی اور ان کے استعمال پر لاگو ہوں گے۔",
                "اکاؤنٹ بنانے، متعلقہ منظوری کے آپشن کو منتخب کرنے یا ایسی سہولیات استعمال کرنے کے ذریعے جن کے لیے الگ سے منظوری ضروری نہ ہو، آپ ان شرائط اور SkillConnect کی دیگر قابلِ اطلاق پالیسیوں کی پابندی کرنے سے اتفاق کرتے ہیں۔",
                "جہاں واضح اور باقاعدہ منظوری ضروری ہو، مثلاً اکاؤنٹ رجسٹریشن یا کسی اہم پالیسی میں تبدیلی کے بعد، وہاں آپ کی منظوری پلیٹ فارم کے متعلقہ طریقۂ کار کے ذریعے ریکارڈ کی جائے گی۔",
                "اگر آپ ان شرائط سے اتفاق نہیں کرتے تو آپ کو متعلقہ SkillConnect سروسز کے لیے رجسٹریشن یا ان کا استعمال نہیں کرنا چاہیے۔",
                "ان شرائط کو SkillConnect کی پرائیویسی پالیسی، قابلِ اطلاق سروس کی شرائط اور جہاں ضروری ہو، سروس فراہم کنندہ کے معاہدے اور سروس فراہم کنندگان کے ضابطۂ اخلاق کے ساتھ پڑھا جانا چاہیے۔",
              ),
          ),
          DocumentSection(
            heading = "2. اہم اصطلاحات اور تعریفیں",
            paragraphs = listOf("ان شرائط میں درج ذیل اصطلاحات کے معنی یہ ہوں گے:"),
            bullets =
              listOf(
                "SkillConnect / پلیٹ فارم: SkillConnect موبائل ایپلی کیشن، ویب سائٹ کی سہولیات اور متعلقہ ڈیجیٹل سروسز۔",
                "آپریٹر / ہم / ہمارا: Orion Fx / Orion Fx Services، جو SkillConnect کا ڈویلپر اور آپریٹر ہے۔",
                "صارف: کوئی بھی شخص جو SkillConnect تک رسائی حاصل کرے یا اسے استعمال کرے۔",
                "کسٹمر / صارفِ خدمات: ایسا صارف جو خدمات تلاش کرے، درخواست دے یا بکنگ کروائے۔",
                "سروس فراہم کنندہ: کوئی ٹیکنیشن، ہنر مند کارکن، پیشہ ور فرد، کاروبار یا دیگر اہل فرد جو SkillConnect پر رجسٹر ہو۔",
                "وکیل / قانونی پیشہ ور: ایسا آزاد قانونی پیشہ ور جو قانونی مشاورت یا قانونی نمائندگی کی خدمات فراہم کرنے کے لیے رجسٹر ہو۔",
                "ایڈمنسٹریٹر: ایسا مجاز فرد جو ایڈمن کنسول کے ذریعے پلیٹ فارم کا انتظام کرتا ہو۔",
                "بکنگ: SkillConnect کے ذریعے کسٹمر کی جانب سے کسی سروس فراہم کنندہ کو بھیجی جانے والی خدمات کی درخواست۔",
                "پلیٹ فارم فیس: SkillConnect کی جانب سے کسی قابلِ اطلاق سبسکرپشن، اکاؤنٹ پلان یا پلیٹ فارم سہولت کے عوض وصول کی جانے والی فیس۔",
                "سروس چارجز: وہ رقم جو کوئی آزاد سروس فراہم کنندہ اپنے کام، سامان، مشاورت یا دیگر خدمات کے عوض وصول کرتا ہے۔",
                "پالیسیاں: پرائیویسی پالیسی، شرائط و ضوابط، سروس کی شرائط، سروس فراہم کنندہ کا معاہدہ، سروس فراہم کنندگان کا ضابطۂ اخلاق اور پلیٹ فارم کی دیگر قابلِ اطلاق پالیسیاں۔",
              ),
          ),
          DocumentSection(
            heading = "3. اہلیت اور اکاؤنٹ رجسٹریشن",
            paragraphs = listOf("SkillConnect پر رجسٹریشن اور استعمال کے لیے ضروری ہے کہ آپ:"),
            numberedItems =
              listOf(
                "کم از کم 18 سال کی عمر کے ہوں۔",
                "رجسٹریشن کے دوران درست اور مکمل معلومات فراہم کریں۔",
                "ضرورت کے مطابق درست موبائل نمبر یا ای میل ایڈریس استعمال کریں۔",
                "اپنے اکاؤنٹ کی معلومات کو تازہ ترین رکھیں۔",
                "اپنے لاگ اِن کی تفصیلات اور پاس ورڈ کو محفوظ رکھیں۔",
                "کسی دوسرے شخص کا اکاؤنٹ استعمال نہ کریں، سوائے اس صورت میں جب آپ کو قانونی طور پر اس کی اجازت حاصل ہو۔",
                "تصدیق یا قانونی تقاضوں کے لیے معقول طور پر طلب کی جانے والی اضافی معلومات یا دستاویزات فراہم کریں۔",
                "قابلِ اطلاق قوانین اور ان شرائط کی پابندی کریں۔",
              ),
            subSections =
              listOf(
                DocumentSubSection(
                  heading = "آپ درج ذیل کام نہیں کر سکتے:",
                  bullets =
                    listOf(
                      "قانونی اجازت کے بغیر کسی دوسرے شخص کی شناخت استعمال کرتے ہوئے اکاؤنٹ بنانا۔",
                      "غلط، نامکمل یا گمراہ کن معلومات فراہم کرنا۔",
                      "تشہیری سہولیات یا پلیٹ فارم کی مقررہ حدود کا غلط فائدہ اٹھانے کے لیے متعدد اکاؤنٹس بنانا۔",
                      "کسی دوسرے شخص، پیشہ ور فرد، کمپنی یا ادارے کی نقالی کرنا۔",
                      "SkillConnect کو غیر قانونی سرگرمیوں کے لیے استعمال کرنا۔",
                      "پلیٹ فارم کی اجازت کے بغیر اپنا اکاؤنٹ فروخت کرنا، منتقل کرنا یا کسی دوسرے شخص کے ساتھ شیئر کرنا۔",
                    ),
                )
              ),
            closingParagraphs =
              listOf(
                "آپ اپنے اکاؤنٹ کی سیکیورٹی برقرار رکھنے اور کسی بھی مشتبہ غیر مجاز رسائی کی فوری اطلاع دینے کے ذمہ دار ہیں۔",
                "SkillConnect صارفین کے تحفظ اور پلیٹ فارم کی سیکیورٹی کے لیے ضرورت کے مطابق اضافی تصدیق طلب کر سکتا ہے۔",
              ),
          ),
          DocumentSection(
            heading = "4. صارفین کے اکاؤنٹ کی اقسام",
            paragraphs = listOf("SkillConnect مختلف اقسام کے صارفین کو سہولت فراہم کرتا ہے، جن میں شامل ہیں:"),
            subSections =
              listOf(
                DocumentSubSection(
                  heading = "4.1 کسٹمرز",
                  paragraphs = listOf("کسٹمرز SkillConnect کو درج ذیل مقاصد کے لیے استعمال کر سکتے ہیں:"),
                  bullets =
                    listOf(
                      "دستیاب سروس کیٹیگریز دیکھنا۔",
                      "قریبی سروس فراہم کرنے والوں کو تلاش کرنا۔",
                      "سروس فراہم کرنے والوں کے عوامی پروفائلز اور دستیاب ریٹنگز دیکھنا۔",
                      "دستیاب خدمات اور چارجز کی معلومات حاصل کرنا۔",
                      "سروس کی بکنگ کی درخواست بھیجنا۔",
                      "بکنگ سے متعلق رابطہ اور گفتگو کرنا۔",
                      "حقیقی تجربے کی بنیاد پر ریویو اور شکایت جمع کروانا۔",
                      "ہیلپ اینڈ سپورٹ سے رابطہ کرنا۔",
                    ),
                  highlightNote =
                    "کسٹمرز کو حقیقی ضروریات کے مطابق درخواستیں بھیجنی چاہئیں، ایمانداری سے رابطہ کرنا چاہیے اور سروس فراہم کرنے والوں کے ساتھ احترام سے پیش آنا چاہیے۔",
                ),
                DocumentSubSection(
                  heading = "4.2 ٹیکنیشنز اور سروس فراہم کرنے والے",
                  paragraphs =
                    listOf(
                      "سروس فراہم کرنے والے SkillConnect کے ذریعے اپنی اہل خدمات پیش کرنے کے لیے رجسٹریشن کر سکتے ہیں۔ وہ درج ذیل امور کے ذمہ دار ہوں گے:"
                    ),
                  bullets =
                    listOf(
                      "درست ذاتی اور پیشہ ورانہ معلومات فراہم کرنا۔",
                      "مناسب سروس کیٹیگریز منتخب کرنا۔",
                      "اپنی قابلیت اور تجربے کی حقیقی تفصیلات دینا۔",
                      "مطلوبہ تصدیقی دستاویزات جمع کروانا۔",
                      "اپنی سروس کی قیمتوں اور دستیابی کو درست رکھنا۔",
                      "کسٹمر کی درخواستوں کا دیانت داری سے جواب دینا۔",
                      "پیشہ ورانہ اور ذمہ دارانہ انداز میں خدمات فراہم کرنا۔",
                      "اپنی پروفائل میں متعلقہ تبدیلیوں کی صورت میں معلومات اپ ڈیٹ کرنا۔",
                      "سروس فراہم کنندہ کے معاہدے اور ضابطۂ اخلاق کی پابندی کرنا۔",
                    ),
                  highlightNote =
                    "سروس فراہم کرنے والے ایسی قابلیت، لائسنس، سرٹیفکیٹ، رجسٹریشن یا تجربے کا دعویٰ نہیں کر سکتے جو ان کے پاس موجود نہ ہو۔ صرف رجسٹریشن کروانے سے ملازمت، کسٹمرز، بکنگ، آمدنی یا کام کی کسی مخصوص مقدار کی ضمانت نہیں ملتی۔",
                ),
                DocumentSubSection(
                  heading = "4.3 وکلاء اور قانونی پیشہ ور افراد",
                  paragraphs =
                    listOf(
                      "وکلاء SkillConnect پر رجسٹریشن کر کے اپنی قانونی خدمات کو صارفین کے لیے قابلِ تلاش بنا سکتے ہیں۔ وہ درج ذیل امور کے ذمہ دار ہوں گے:"
                    ),
                  bullets =
                    listOf(
                      "درست بار کونسل انرولمنٹ اور پیشہ ورانہ تفصیلات فراہم کرنا۔",
                      "تمام ضروری پیشہ ورانہ رجسٹریشنز برقرار رکھنا۔",
                      "صرف ان خدمات کی پیشکش کرنا جن کی قانونی طور پر اجازت ہو۔",
                      "اپنی قانونی پریکٹس کے شعبوں کے بارے میں درست معلومات فراہم کرنا۔",
                      "قابلِ اطلاق پیشہ ورانہ قوانین اور اخلاقی ضوابط کی پابندی کرنا۔",
                      "کلائنٹ کی رازداری اور پیشہ ورانہ طرزِ عمل برقرار رکھنا۔",
                      "قانونی نتائج یا کامیابی کی گمراہ کن ضمانتیں نہ دینا۔",
                    ),
                  highlightNote =
                    "SkillConnect پیشہ ورانہ رجسٹریشن کی تصدیق کے لیے معاون دستاویزات طلب کر سکتا ہے۔ SkillConnect پر رجسٹریشن بذاتِ خود اس بات کا ثبوت نہیں کہ کسی وکیل کو قانون کی پریکٹس کرنے کی مکمل اجازت حاصل ہے۔",
                ),
              ),
          ),
          DocumentSection(
            heading = "5. سروس فراہم کرنے والوں کی تصدیق اور منظوری",
            paragraphs =
              listOf(
                "SkillConnect ٹیکنیشنز، سروس فراہم کرنے والوں اور وکلاء کے لیے تصدیقی طریقۂ کار متعارف کروا سکتا ہے۔ اس تصدیق میں درج ذیل معلومات یا دستاویزات کا جائزہ شامل ہو سکتا ہے:"
              ),
            bullets =
              listOf(
                "شناختی معلومات۔",
                "جہاں ضروری ہو، شناختی کارڈ (CNIC) کی تفصیلات۔",
                "پیشہ ورانہ سرٹیفکیٹس۔",
                "بار کونسل انرولمنٹ کی تفصیلات۔",
                "متعلقہ لائسنس اور رجسٹریشن۔",
                "دیگر معاون دستاویزات۔",
              ),
            subSections =
              listOf(
                DocumentSubSection(
                  heading = "تصدیقی صورتحال اور شرائط",
                  paragraphs =
                    listOf(
                      "سروس فراہم کرنے والے کے اکاؤنٹ کی تصدیقی صورتحال مختلف ہو سکتی ہے، مثلاً زیرِ التوا، زیرِ جائزہ، منظور شدہ یا مسترد شدہ۔ درج ذیل شرائط لاگو ہوں گی:"
                    ),
                  bullets =
                    listOf(
                      "1. دستاویزات جمع کروانے سے منظوری کی ضمانت نہیں ملتی۔",
                      "2. صرف مجاز ایڈمنسٹریٹرز یا نامزد تصدیقی عملہ ہی تصدیقی درخواست منظور یا مسترد کر سکتا ہے۔",
                      "3. تصدیق شدہ بیج اس بات کی نشاندہی کرتا ہے کہ SkillConnect کی جانب سے مخصوص تصدیقی اقدامات مکمل کیے گئے ہیں۔",
                      "4. تصدیق شدہ بیج مستقبل کے پیشہ ورانہ رویے، سروس کے معیار، کارکردگی یا کسی نامعلوم مسئلے کی عدم موجودگی کی ضمانت نہیں دیتا۔",
                      "5. SkillConnect اضافی معلومات یا تازہ دستاویزات طلب کر سکتا ہے۔",
                      "6. گمراہ کن، جعلی، زائد المیعاد یا غیر معتبر دستاویزات کی صورت میں درخواست مسترد یا اکاؤنٹ محدود کیا جا سکتا ہے۔",
                      "7. اگر متعلقہ معلومات غلط، زائد المیعاد یا غیر معتبر ثابت ہوں تو SkillConnect تصدیقی حیثیت ختم یا معطل کر سکتا ہے۔",
                    ),
                )
              ),
            closingParagraphs =
              listOf(
                "تصدیقی طریقۂ کار پیشہ ورانہ کیٹیگری اور مطلوبہ دستاویزات کے مطابق مختلف ہو سکتا ہے۔",
                "صارفین کو سروس حاصل کرنے سے پہلے ضرورت کے مطابق متعلقہ پیشہ ور فرد کی شناخت، اسناد، لائسنس اور موزونیت کی خود بھی تصدیق کرنی چاہیے۔",
              ),
          ),
          DocumentSection(
            heading = "6. سروس کیٹیگریز اور سروس فراہم کرنے والوں کی پروفائلز",
            paragraphs =
              listOf("SkillConnect میں درج ذیل سمیت مختلف سروس کیٹیگریز دستیاب ہو سکتی ہیں:"),
            bullets =
              listOf(
                "الیکٹریشنز، مکینکس، پلمبرز، کارپینٹرز، پینٹرز۔",
                "سی سی ٹی وی ماہرین اور انسٹالرز، سولر ٹیکنیشنز اور انسٹالرز، اے سی ٹیکنیشنز۔",
                "آئی ٹی ماہرین، موبائل ریپیئر ٹیکنیشنز، جنریٹر ٹیکنیشنز، لفٹ ٹیکنیشنز۔",
                "سول انجینئرز، آرکیٹیکٹس، نیٹ ورک ٹیکنیشنز، تعمیراتی کارکن، عمومی مزدور۔",
                "ڈاکٹرز اور طبی پیشہ ور افراد، اساتذہ اور ٹیوٹرز، پرنٹنگ اور ایڈورٹائزنگ سروسز، مالی اور بیرونی ماحول کی دیکھ بھال کرنے والے افراد۔",
                "وکلاء اور قانونی پیشہ ور افراد، اور دیگر کیٹیگریز جو مستقبل میں پلیٹ فارم پر شامل کی جا سکتی ہیں۔",
              ),
            closingParagraphs =
              listOf(
                "SkillConnect پلیٹ فارم کی ترقی کے ساتھ سروس کیٹیگریز شامل، تبدیل، منظم، محدود یا ختم کر سکتا ہے۔",
                "سروس فراہم کرنے والے اس بات کے ذمہ دار ہیں کہ وہ صرف ایسی کیٹیگریز منتخب کریں جو ان کی حقیقی مہارت اور قانونی طور پر فراہم کی جا سکنے والی خدمات کی درست نمائندگی کرتی ہوں۔",
                "SkillConnect ایسی پروفائلز کو چھپا، محدود یا ختم کر سکتا ہے جن میں گمراہ کن، نامناسب، غیر قانونی یا ممنوعہ معلومات موجود ہوں۔",
              ),
          ),
          DocumentSection(
            heading = "7. بکنگ کے اصول اور سروس کے انتظامات",
            paragraphs =
              listOf(
                "کسٹمرز ایپلی کیشن کے ذریعے دستیاب سروس فراہم کرنے والوں کو بکنگ کی درخواست بھیج سکتے ہیں۔ بکنگ کے عمل میں درج ذیل مراحل شامل ہو سکتے ہیں:"
              ),
            numberedItems =
              listOf(
                "سروس کیٹیگری منتخب کرنا۔",
                "سروس فراہم کرنے والے کا انتخاب کرنا۔",
                "مطلوبہ سروس کی تفصیلات فراہم کرنا۔",
                "بکنگ کی درخواست بھیجنا۔",
                "سروس فراہم کرنے والے کا جواب موصول ہونا۔",
                "سروس کے انتظامات کی تصدیق ہونا۔",
                "بکنگ مکمل کرنا، وقت تبدیل کرنا یا منسوخ کرنا۔",
              ),
            subSections =
              listOf(
                DocumentSubSection(
                  heading = "کام شروع ہونے سے پہلے باہمی رضامندی",
                  paragraphs =
                    listOf(
                      "بکنگ کی درخواست بھیجنے کا مطلب یہ نہیں کہ سروس فراہم کرنے والے نے درخواست قبول کر لی ہے۔ بکنگ کو اسی وقت تصدیق شدہ تصور کیا جائے گا جب ایپلی کیشن میں دکھائے گئے بکنگ اسٹیٹس اور تصدیقی طریقۂ کار کے مطابق اس کی تصدیق ہو جائے۔",
                      "کام شروع ہونے سے پہلے کسٹمر اور سروس فراہم کرنے والے کو درج ذیل امور واضح طور پر باہمی رضامندی سے طے کر لینے چاہئیں:",
                    ),
                  bullets =
                    listOf(
                      "کام کی نوعیت اور دائرۂ کار۔",
                      "سروس چارجز اور اضافی اخراجات۔",
                      "سامان، آلات اور آمدورفت کے تقاضے۔",
                      "کام شروع کرنے اور مکمل کرنے کا متوقع وقت۔",
                      "ادائیگی کے انتظامات۔",
                      "منسوخی کی شرائط اور دیگر متعلقہ معاملات۔",
                    ),
                )
              ),
            closingParagraphs =
              listOf(
                "جب تک کسی علیحدہ تحریری معاہدے میں واضح طور پر کچھ اور طے نہ کیا گیا ہو، سروس کا معاہدہ کسٹمر اور آزاد سروس فراہم کرنے والے کے درمیان ہوگا۔",
                "SkillConnect بکنگ کی درخواستوں اور متعلقہ رابطے میں سہولت فراہم کرتا ہے، لیکن خود بخود کسٹمر اور سروس فراہم کرنے والے کے درمیان ہونے والے علیحدہ معاہدے کا فریق نہیں بنتا۔",
                "دونوں فریقین کو درست معلومات فراہم کرنی چاہئیں اور بکنگ کے پورے عمل کے دوران ایمانداری سے رابطہ برقرار رکھنا چاہیے۔",
              ),
          ),
          DocumentSection(
            heading = "8. منسوخی، شکایات اور تنازعات",
            paragraphs =
              listOf(
                "اگر کسی بکنگ کو منسوخ، دوبارہ شیڈول یا تبدیل کرنے کی ضرورت ہو تو کسٹمر اور سروس فراہم کرنے والے کو بروقت ایک دوسرے سے رابطہ کرنا چاہیے۔",
                "SkillConnect بکنگ منسوخی، شکایت جمع کروانے اور تنازعات کے جائزے کے لیے سہولیات فراہم کر سکتا ہے۔ صارفین درج ذیل کام نہیں کر سکتے:",
              ),
            bullets =
              listOf(
                "جھوٹی شکایات درج کروانا۔",
                "بغیر حقیقی ضرورت کے بار بار بکنگ کرنا۔",
                "بکنگ قبول کرنے کے بعد بغیر مناسب اطلاع کے جان بوجھ کر غیر حاضر رہنا۔",
                "کسی دوسرے صارف کو ہراساں کرنے کے لیے منسوخی کی سہولت کا غلط استعمال کرنا۔",
                "کسی تنازع کے دوران گمراہ کن ثبوت جمع کروانا۔",
                "شکایات کے ذریعے کسی دوسرے شخص کو دھمکانا یا غیر منصفانہ دباؤ ڈالنا۔",
              ),
            closingParagraphs =
              listOf(
                "اگر کوئی تنازع رپورٹ کیا جائے تو SkillConnect اپنی پرائیویسی پالیسی اور قابلِ اطلاق قوانین کے مطابق دستیاب بکنگ کی معلومات، پیغامات، شکایات اور دیگر متعلقہ ریکارڈ کا جائزہ لے سکتا ہے۔",
                "دستیاب معلومات کی بنیاد پر SkillConnect مناسب پلیٹ فارم کارروائی کر سکتا ہے۔ جہاں ممکن اور مناسب ہو، فیصلہ کرنے سے پہلے متعلقہ فریقین سے اضافی معلومات یا ثبوت طلب کیے جا سکتے ہیں۔",
                "صرف شکایت درج ہونے سے یہ ثابت نہیں ہوتا کہ کسی صارف نے ان شرائط کی خلاف ورزی کی ہے۔ SkillConnect پلیٹ فارم سے متعلق شکایات کو منصفانہ طریقے سے دیکھنے کی کوشش کرے گا، تاہم ہر تنازع کے حل یا کسی مخصوص نتیجے کی ضمانت نہیں دیتا۔",
                "یہ شق صارفین کو اپنے قانونی حقوق استعمال کرنے یا متعلقہ حکام سے رجوع کرنے سے نہیں روکتی۔",
              ),
          ),
          DocumentSection(
            heading = "9. سروس چارجز، پلیٹ فارم فیس اور ادائیگیاں",
            paragraphs =
              listOf(
                "سروس فراہم کرنے والے اپنی خدمات کے چارجز اور اضافی اخراجات کے بارے میں درست معلومات فراہم کرنے کے ذمہ دار ہیں۔",
                "کام شروع ہونے سے پہلے کسٹمر کو سروس فراہم کرنے والے کے ساتھ حتمی قیمت، کام کی نوعیت، سامان، آمدورفت، مشاورت اور دیگر متعلقہ اخراجات کی تصدیق کر لینی چاہیے۔",
                "جہاں SkillConnect کی جانب سے ادائیگی والے پلانز، سبسکرپشنز، بکنگ چارجز، اشتہاری چارجز یا دیگر پلیٹ فارم فیس متعارف کروائی جائیں:",
              ),
            bullets =
              listOf(
                "متعلقہ چارجز کی معلومات پلیٹ فارم پر فراہم کی جائیں گی۔",
                "صارفین کو خریداری سے پہلے قیمت اور شرائط کا جائزہ لینا ہوگا۔",
                "ادائیگی صرف معاونت یافتہ طریقوں کے ذریعے کی جانی چاہیے۔",
                "ادائیگی کی حیثیت متعلقہ ادائیگی کے تصدیقی عمل سے مشروط ہوگی۔",
                "جہاں ریفنڈ قابلِ اطلاق ہو، اسے شائع شدہ ادائیگی اور ریفنڈ پالیسی اور قابلِ اطلاق قوانین کے مطابق نمٹایا جائے گا۔",
                "صارفین درست ادائیگی کی معلومات فراہم کرنے کے ذمہ دار ہیں۔",
              ),
            closingParagraphs =
              listOf(
                "صارفین ادائیگی کے ریکارڈ میں ردوبدل، جعلی ادائیگی کے ثبوت یا جائز پلیٹ فارم چارجز سے بچنے کی کوشش نہیں کر سکتے۔",
                "جب تک SkillConnect کی جانب سے ادائیگی کا کوئی مخصوص انتظام واضح طور پر متعارف نہ کروایا جائے، کسٹمر اور آزاد سروس فراہم کرنے والے کے درمیان براہِ راست طے ہونے والے سروس چارجز، SkillConnect کی پلیٹ فارم فیس سے الگ ہوں گے۔",
                "اگر SkillConnect ایسا ادائیگی کا نظام متعارف کرواتا ہے جس سے سروس کی ادائیگی کا طریقہ تبدیل ہو تو اس کی مناسب وضاحت فراہم کی جائے گی۔ SkillConnect کی سبسکرپشن یا پلیٹ فارم سہولت کے لیے کی گئی ادائیگی، کسٹمر اور آزاد سروس فراہم کرنے والے کے درمیان طے ہونے والی سروس کی رقم سے الگ ہوگی۔",
              ),
          ),
          DocumentSection(
            heading = "10. مفت اور بامعاوضہ اکاؤنٹ پلانز",
            paragraphs =
              listOf(
                "SkillConnect اہل سروس فراہم کرنے والوں کے لیے مختلف اکاؤنٹ پلانز فراہم کر سکتا ہے۔",
                "نئے سروس فراہم کرنے والے اکاؤنٹس کو ابتدا میں Free پلان کی سہولت دی جا سکتی ہے، جس میں ہر متعلقہ مہینے کے دوران تصدیق شدہ بکنگز یا کالز کی ایک محدود تعداد شامل ہو سکتی ہے۔ پلیٹ فارم اضافی سہولیات یا زیادہ بکنگ کی حد فراہم کرنے کے لیے Charged یا Paid پلان سمیت بامعاوضہ یا اپ گریڈ شدہ پلان متعارف کروا سکتا ہے۔ درج ذیل شرائط لاگو ہوں گی:",
              ),
            numberedItems =
              listOf(
                "پلان کی سہولیات، قیمتیں اور استعمال کی حدود ایپلی کیشن یا متعلقہ خریداری کے صفحے پر ظاہر کی جائیں گی۔",
                "Free پلان کی استعمال کی حدود پلیٹ فارم کے ذریعے نافذ کی جا سکتی ہیں۔",
                "Paid پلان کی سہولیات کامیاب ادائیگی اور ایکٹیویشن کے بعد دستیاب ہوں گی۔",
                "SkillConnect مناسب اطلاع کے ساتھ پلان کی قیمتوں، سہولیات اور حدود میں تبدیلی کر سکتا ہے۔",
                "صارفین کو اکاؤنٹ کی معلومات میں ردوبدل کر کے پلان کی حدود سے بچنے کی اجازت نہیں ہوگی۔",
                "تشہیری آفرز اپنی مقررہ مدت اور شرائط کے مطابق ہوں گی۔",
                "تجدید، منسوخی اور ریفنڈ کی شرائط متعلقہ خریداری سے پہلے یا اس کے دوران واضح کی جائیں گی۔",
              ),
            closingParagraphs =
              listOf(
                "عارضی مفت رجسٹریشن یا تشہیری آفرز سے مستقبل میں مستقل طور پر مفت سہولیات حاصل کرنے کا حق پیدا نہیں ہوتا۔",
                "SkillConnect کسی بھی اکاؤنٹ پلان کے تحت بکنگ، کالز، کسٹمرز یا آمدنی کی کم از کم تعداد کی ضمانت نہیں دیتا۔",
                "کسی موجودہ بامعاوضہ پلان میں اہم تبدیلی کی صورت میں متعلقہ شرائط اور قابلِ اطلاق قوانین کے مطابق صارفین کو اطلاع دی جائے گی۔",
              ),
          ),
          DocumentSection(
            heading = "11. لوکیشن اور GPS شیئرنگ",
            paragraphs =
              listOf(
                "SkillConnect قریبی سروس فراہم کرنے والوں کی تلاش، فاصلے کا اندازہ لگانے، دستیابی معلوم کرنے اور بکنگ سے متعلق سہولیات کے لیے لوکیشن کی معلومات استعمال کر سکتا ہے۔ صارفین کو درج ذیل اصولوں کی پابندی کرنی ہوگی:"
              ),
            bullets =
              listOf(
                "متعلقہ سہولت استعمال کرتے وقت اپنی مرضی سے لوکیشن کی اجازت دینا۔",
                "جہاں ضروری ہو، سروس کی درست جگہ فراہم کرنا۔",
                "اجازت کے بغیر کسی دوسرے شخص کی لوکیشن شیئر نہ کرنا۔",
                "لوکیشن شیئرنگ کی سہولیات کو ذمہ داری سے استعمال کرنا۔",
                "لوکیشن کی معلومات کو کسی دوسرے شخص کو ہراساں کرنے، دھمکانے یا غیر مجاز نگرانی کے لیے استعمال نہ کرنا۔",
              ),
            closingParagraphs =
              listOf(
                "سروس فراہم کرنے والے اپنی دستیابی اور لوکیشن شیئرنگ کی ترتیبات کو درست رکھنے کے ذمہ دار ہیں۔",
                "علاقے کی عمومی یا اندازاً لوکیشن ظاہر ہونے کا مطلب یہ نہیں کہ سروس فراہم کرنے والے کا درست رہائشی پتہ یا موجودہ مقام بھی عوامی طور پر ظاہر کیا جا رہا ہے۔",
                "درست لوکیشن کی معلومات متعلقہ اجازتوں، سہولت کی ترتیبات اور SkillConnect کی پرائیویسی پالیسی کے مطابق استعمال کی جائیں گی۔",
                "لوکیشن کی اجازتوں اور معلومات کے استعمال پر SkillConnect کی پرائیویسی پالیسی بھی لاگو ہوگی۔",
              ),
          ),
          DocumentSection(
            heading = "12. ریویوز اور ریٹنگز",
            paragraphs =
              listOf(
                "کسٹمرز کو حقیقی سروس کے تجربے کی بنیاد پر ریٹنگ اور ریویو جمع کروانے کی اجازت دی جا سکتی ہے۔ ریویوز کے لیے ضروری ہے کہ وہ:"
              ),
            bullets =
              listOf(
                "ایماندارانہ ہوں اور حقیقی تجربے پر مبنی ہوں۔",
                "بدزبانی، دھمکی آمیز یا امتیازی زبان سے پاک ہوں۔",
                "جھوٹے الزامات یا جان بوجھ کر گمراہ کن معلومات پر مشتمل نہ ہوں۔",
                "کسی دوسرے شخص کی نجی معلومات ظاہر نہ کریں۔",
                "اشتہارات، اسپیم یا غیر متعلقہ تشہیری مواد پر مشتمل نہ ہوں۔",
                "قابلِ اطلاق قوانین کی پابندی کریں۔",
              ),
            closingParagraphs =
              listOf(
                "صارفین ریٹنگ حاصل کرنے کے لیے جعلی ریویوز خرید یا تیار نہیں کر سکتے، ان میں ردوبدل نہیں کر سکتے اور نہ ہی کسی کو دھمکا سکتے ہیں۔",
                "SkillConnect ان ریویوز کا جائزہ لے سکتا ہے، انہیں ہٹا سکتا ہے یا محدود کر سکتا ہے جو ان شرائط یا قابلِ اطلاق قوانین کی خلاف ورزی کرتے ہوں۔",
                "ریویو جمع کروانے والے شخص کی رائے یا تجربے کی نمائندگی کرتا ہے اور ضروری نہیں کہ وہ SkillConnect کے خیالات کی عکاسی کرے۔",
              ),
          ),
          DocumentSection(
            heading = "13. صارفین کا رویہ اور ممنوعہ سرگرمیاں",
            paragraphs =
              listOf(
                "تمام صارفین کو SkillConnect کو قانونی، ذمہ دارانہ اور باعزت انداز میں استعمال کرنا ہوگا۔ درج ذیل سرگرمیاں ممنوع ہیں:"
              ),
            numberedItems =
              listOf(
                "دھوکہ دہی، فراڈ، نقالی یا شناخت کی چوری۔",
                "جعلی یا گمراہ کن دستاویزات اپ لوڈ کرنا۔",
                "ہراسانی، دھمکیاں، بدسلوکی یا امتیازی رویہ اختیار کرنا۔",
                "غیر قانونی، توہین آمیز یا نقصان دہ مواد شائع کرنا۔",
                "کسی دوسرے شخص کی ذاتی معلومات کا غلط استعمال کرنا۔",
                "اکاؤنٹس یا پلیٹ فارم سسٹمز تک غیر مجاز رسائی کی کوشش کرنا۔",
                "ایپلی کیشن کی سیکیورٹی یا فعالیت میں مداخلت کرنا۔",
                "صارفین کو اسپیم یا غیر مطلوبہ تشہیری پیغامات بھیجنا۔",
                "ریویوز، ریٹنگز، بکنگز یا ادائیگی کے ریکارڈ میں ردوبدل کرنا۔",
                "SkillConnect کو غیر قانونی خدمات یا سرگرمیوں کے لیے استعمال کرنا۔",
                "اپنی پیشہ ورانہ قابلیت کے بارے میں غلط معلومات فراہم کرنا۔",
                "بغیر اجازت یا قانونی جواز کے صارفین کی معلومات جمع کرنا۔",
                "اکاؤنٹ کی پابندیوں یا سیکیورٹی نظام کو بائی پاس کرنے کی کوشش کرنا۔",
                "نقصان دہ سافٹ ویئر یا فائلیں اپ لوڈ کرنا۔",
                "پلیٹ فارم کو غیر قانونی لین دین یا سرگرمیوں میں سہولت فراہم کرنے کے لیے استعمال کرنا۔",
              ),
            closingParagraphs =
              listOf(
                "SkillConnect رپورٹ کی گئی خلاف ورزیوں کی تحقیقات کر سکتا ہے اور ان شرائط اور قابلِ اطلاق پالیسیوں کے مطابق مناسب کارروائی کر سکتا ہے۔"
              ),
          ),
          DocumentSection(
            heading = "14. آزاد سروس فراہم کرنے والے اور پیشہ ورانہ ذمہ داری",
            paragraphs =
              listOf(
                "SkillConnect پر درج ٹیکنیشنز، سروس فراہم کرنے والے اور وکلاء آزاد پیشہ ور افراد ہیں۔",
                "جب تک کسی علیحدہ تحریری معاہدے میں واضح طور پر کچھ اور طے نہ کیا گیا ہو، SkillConnect پر رجسٹریشن سے کوئی سروس فراہم کرنے والا Orion Fx کا ملازم، ایجنٹ، پارٹنر یا نمائندہ نہیں بن جاتا۔ ہر سروس فراہم کرنے والا درج ذیل امور کا خود ذمہ دار ہوگا:",
              ),
            bullets =
              listOf(
                "اپنی خدمات کے معیار اور حفاظت کا۔",
                "اپنی پیشہ ورانہ قابلیت اور قانونی اجازت کا۔",
                "کسٹمرز کے ساتھ اپنے رویے کا۔",
                "طے شدہ چارجز اور سروس کے وعدوں کا۔",
                "قابلِ اطلاق قوانین اور پیشہ ورانہ تقاضوں کی پابندی کا۔",
                "اپنی جانب سے دی گئی وارنٹی یا ضمانتوں کا۔",
                "اپنے ٹیکس، کاروباری اخراجات اور قانونی ذمہ داریوں کا، جہاں قابلِ اطلاق ہو۔",
              ),
            closingParagraphs =
              listOf(
                "کسٹمرز کو کسی معاہدے میں داخل ہونے سے پہلے سروس فراہم کرنے والے کی شناخت، قابلیت، خدمات کی نوعیت اور چارجز کی تصدیق کر لینی چاہیے۔",
                "اس شق کا مقصد ایسی کسی ذمہ داری کو ختم کرنا نہیں ہے جو قابلِ اطلاق قانون یا علیحدہ تحریری معاہدے کے تحت SkillConnect پر عائد ہوتی ہو۔",
              ),
          ),
          DocumentSection(
            heading = "15. قانونی خدمات اور وکلاء سے متعلق وضاحت",
            paragraphs =
              listOf(
                "SkillConnect ایک ایسا پلیٹ فارم فراہم کرتا ہے جہاں صارفین آزاد وکلاء اور قانونی پیشہ ور افراد کو تلاش کر سکتے ہیں اور ان سے رابطہ قائم کر سکتے ہیں۔ SkillConnect:"
              ),
            bullets =
              listOf(
                "خود کوئی لا فرم نہیں ہے۔",
                "براہِ راست قانونی مشورہ فراہم نہیں کرتا۔",
                "عدالت میں کسٹمرز کی نمائندگی نہیں کرتا۔",
                "قانونی مقدمات کے نتائج کی ضمانت نہیں دیتا۔",
                "صرف رجسٹریشن یا پلیٹ فارم کے استعمال سے وکیل اور کلائنٹ کے درمیان قانونی تعلق قائم نہیں کرتا۔",
              ),
            closingParagraphs =
              listOf(
                "قانونی مشاورت، نمائندگی، پیشہ ورانہ رائے یا معاہدہ متعلقہ کسٹمر اور وکیل کے درمیان ہوگا۔",
                "صارفین کو کسی وکیل کی خدمات حاصل کرنے سے پہلے اس کی بار کونسل رجسٹریشن، پیشہ ورانہ حیثیت اور موزونیت کی خود تصدیق کرنی چاہیے۔",
                "وکلاء قابلِ اطلاق پیشہ ورانہ قوانین، ضوابط اور اخلاقی ذمہ داریوں کی پابندی کے خود ذمہ دار ہیں۔ SkillConnect وکیل کے آزادانہ پیشہ ورانہ فیصلے یا قانونی مشورے میں مداخلت نہیں کرتا۔",
              ),
          ),
          DocumentSection(
            heading = "16. رازداری اور ذاتی معلومات",
            paragraphs =
              listOf(
                "صارفین کی ذاتی معلومات SkillConnect کی پرائیویسی پالیسی کے مطابق استعمال کی جائیں گی۔ SkillConnect درج ذیل سہولیات فراہم کرنے کے لیے متعلقہ معلومات استعمال کر سکتا ہے:"
              ),
            bullets =
              listOf(
                "اکاؤنٹ رجسٹریشن اور تصدیق۔",
                "سروس فراہم کرنے والوں کی تلاش اور پروفائل مینجمنٹ۔",
                "بکنگ اور رابطے کی سہولیات۔",
                "شناخت اور پیشہ ورانہ تصدیق۔",
                "کسٹمر سپورٹ اور شکایات کا انتظام۔",
                "ادائیگی اور سبسکرپشن کا انتظام۔",
                "پلیٹ فارم کی سیکیورٹی، فراڈ سے بچاؤ اور سروس میں بہتری۔",
              ),
            closingParagraphs =
              listOf(
                "صارفین SkillConnect کے ذریعے حاصل کی گئی کسی دوسرے صارف کی ذاتی معلومات کو مناسب اجازت یا قانونی جواز کے بغیر استعمال، نقل، شائع یا افشا نہیں کر سکتے۔",
                "پرائیویسی پالیسی میں وضاحت کی گئی ہے کہ ذاتی معلومات کس طرح جمع، استعمال، محفوظ، شیئر اور حذف کی جاتی ہیں، نیز صارفین کے متعلقہ حقوق اور رازداری سے متعلق طریقۂ کار کیا ہیں۔",
                "صارفین کو ذاتی معلومات یا لوکیشن کی اجازت درکار کرنے والی سہولیات استعمال کرنے سے پہلے پرائیویسی پالیسی کا جائزہ لینا چاہیے۔",
              ),
          ),
          DocumentSection(
            heading = "17. اکاؤنٹ کی معطلی، پابندیاں اور خاتمہ",
            paragraphs =
              listOf(
                "SkillConnect معقول ضرورت کے تحت کسی اکاؤنٹ کو محدود، معطل یا ختم کر سکتا ہے، بشمول درج ذیل صورتوں میں:"
              ),
            bullets =
              listOf(
                "صارف ان شرائط یا پلیٹ فارم کی قابلِ اطلاق پالیسیوں کی خلاف ورزی کرے۔",
                "غلط شناخت یا پیشہ ورانہ معلومات فراہم کی جائیں۔",
                "دھوکہ دہی یا فراڈ کی سرگرمی سامنے آئے۔",
                "صارف بکنگ، ادائیگی یا پلیٹ فارم کی سہولیات کا غلط استعمال کرے۔",
                "ہراسانی، دھمکی یا سنگین بدسلوکی کی شکایت موصول ہو۔",
                "تصدیق کے تقاضے پورے نہ کیے جائیں۔",
                "پلیٹ فارم تک رسائی جاری رکھنے سے سیکیورٹی، قانونی یا انتظامی خطرہ پیدا ہو۔",
                "صارف بار بار پلیٹ فارم کی پابندیوں سے بچنے کی کوشش کرے۔",
              ),
            closingParagraphs =
              listOf(
                "صورتحال کے مطابق کارروائی میں تنبیہ، اضافی معلومات طلب کرنا، عارضی پابندی، پروفائل کی معطلی، اکاؤنٹ کی معطلی یا اکاؤنٹ ختم کرنا شامل ہو سکتا ہے۔",
                "جہاں مناسب اور قانونی طور پر ممکن ہو، حتمی فیصلہ کرنے سے پہلے متاثرہ صارف کو اس کی وضاحت فراہم کی جائے گی اور جواب دینے کا معقول موقع دیا جائے گا۔ جہاں اپیل کی سہولت دستیاب ہو، صارف ہیلپ اینڈ سپورٹ کے ذریعے اپیل جمع کروا سکتا ہے۔",
                "سنگین حفاظتی، فراڈ، سیکیورٹی یا قانونی خطرات سے نمٹنے کے لیے SkillConnect ضرورت کے مطابق فوری عارضی حفاظتی کارروائی کر سکتا ہے۔ جہاں مناسب ہو، ایسی کارروائی کا بعد میں جائزہ لیا جا سکتا ہے۔",
                "صرف شکایت موصول ہونے سے خود بخود خلاف ورزی ثابت نہیں ہوتی۔ صارف دستیاب ایپلی کیشن سہولت یا ویب سائٹ پر شائع شدہ اکاؤنٹ ڈیلیٹ کرنے کے طریقۂ کار کے ذریعے اپنا اکاؤنٹ حذف کرنے کی درخواست دے سکتا ہے۔ اکاؤنٹ کی معطلی یا خاتمے سے وہ ذمہ داریاں یا واجبات ختم نہیں ہوں گے جو اکاؤنٹ ختم ہونے سے پہلے پیدا ہو چکے ہوں۔",
              ),
          ),
          DocumentSection(
            heading = "18. پلیٹ فارم کی دستیابی اور تبدیلیاں",
            paragraphs =
              listOf(
                "SkillConnect ایک قابلِ اعتماد پلیٹ فارم فراہم کرنے کی کوشش کرتا ہے، تاہم مسلسل اور ہر وقت بلا تعطل یا غلطیوں سے پاک سروس کی ضمانت نہیں دیتا۔ درج ذیل وجوہات کی بنا پر سروس عارضی طور پر متاثر یا بند ہو سکتی ہے:"
              ),
            bullets =
              listOf(
                "مرمت یا تکنیکی دیکھ بھال۔",
                "تکنیکی خرابیاں۔",
                "انٹرنیٹ یا نیٹ ورک کی رکاوٹیں۔",
                "تھرڈ پارٹی سروسز کی بندش۔",
                "سیکیورٹی کے واقعات۔",
                "اپ ڈیٹس اور بہتری کے اقدامات۔",
                "ایسے حالات جو ہمارے معقول اختیار سے باہر ہوں۔",
              ),
            closingParagraphs =
              listOf(
                "SkillConnect پلیٹ فارم کے انتظام، سیکیورٹی، قانونی تقاضوں یا بہتری کے لیے ضرورت کے مطابق سہولیات شامل، تبدیل، معطل یا ختم کر سکتا ہے۔",
                "جہاں کوئی اہم تبدیلی موجودہ صارفین کو نمایاں طور پر متاثر کرتی ہو، وہاں SkillConnect مناسب اطلاع فراہم کرنے کی معقول کوشش کرے گا۔",
              ),
          ),
          DocumentSection(
            heading = "19. دانشورانہ ملکیت اور صارفین کا فراہم کردہ مواد",
            paragraphs =
              listOf(
                "SkillConnect کا نام، لوگو، ایپلی کیشن ڈیزائن، سافٹ ویئر، پلیٹ فارم کا مواد اور متعلقہ برانڈنگ اپنے متعلقہ مالکان کی ملکیت ہیں یا قانونی اجازت کے تحت استعمال کیے جاتے ہیں۔ صارفین درج ذیل کام نہیں کر سکتے:"
              ),
            bullets =
              listOf(
                "اجازت کے بغیر پلیٹ فارم کے محفوظ شدہ مواد کو نقل یا دوبارہ شائع کرنا۔",
                "قانون کی اجازت کے علاوہ سافٹ ویئر کو ریورس انجینئر کرنا یا اس کا سورس کوڈ حاصل کرنے کی کوشش کرنا۔",
                "بغیر اجازت SkillConnect کی برانڈنگ استعمال کرنا۔",
                "ایپلی کیشن کے غیر مجاز تبدیل شدہ ورژن تقسیم کرنا۔",
                "دوسرے صارفین یا تیسرے فریق کے دانشورانہ ملکیت کے حقوق کی خلاف ورزی کرنا۔",
              ),
            closingParagraphs =
              listOf(
                "صارفین کی جانب سے قانونی طور پر جمع کروائی گئی معلومات اور مواد کی ملکیت انہی صارفین کے پاس رہے گی، بشرطیکہ کسی دوسرے شخص یا حقوق کے مالک کے حقوق متاثر نہ ہوں۔",
                "پروفائل کی معلومات، تصاویر، سروس کی تفصیلات، ریویوز یا دیگر مواد جمع کروانے کے ذریعے صارف SkillConnect کو ایک محدود، غیر خصوصی اور رائلٹی سے پاک اجازت دیتا ہے کہ وہ اس مواد کو پلیٹ فارم چلانے، محفوظ رکھنے، دکھانے، دوبارہ پیش کرنے اور بہتر بنانے کے لیے ضرورت کے مطابق استعمال، محفوظ اور پراسیس کر سکے۔ یہ اجازت صرف SkillConnect کی سہولیات فراہم کرنے اور پلیٹ فارم چلانے کے مقاصد تک محدود ہوگی اور اس سے صارف کے مواد کی ملکیت پلیٹ فارم کو منتقل نہیں ہوگی۔",
                "صارف اس بات کی تصدیق کرتا ہے کہ اس کے پاس اپنے فراہم کردہ مواد کو جمع کروانے اور شیئر کرنے کے لیے ضروری حقوق یا اجازت موجود ہے۔ SkillConnect ایسے مواد کو ہٹا یا محدود کر سکتا ہے جو ان شرائط، قابلِ اطلاق پالیسیوں یا کسی دوسرے شخص کے حقوق کی خلاف ورزی کرتا ہو۔ جہاں مناسب ہو، صارفین قابلِ اطلاق قانونی اور انتظامی تقاضوں کے تابع اپنے فراہم کردہ مواد کی درستگی یا اسے ہٹانے کی درخواست کر سکتے ہیں۔",
              ),
          ),
          DocumentSection(
            heading = "20. پلیٹ فارم کی ذمہ داری کی حدود",
            paragraphs =
              listOf(
                "SkillConnect ایک ایسا ٹیکنالوجی پلیٹ فارم فراہم کرتا ہے جو صارفین کو آزاد سروس فراہم کرنے والوں کی تلاش اور ان سے رابطہ قائم کرنے میں مدد دیتا ہے۔ قابلِ اطلاق قانون کی اجازت کی حد تک:"
              ),
            bullets =
              listOf(
                "SkillConnect آزاد پیشہ ور افراد کی جانب سے فراہم کردہ خدمات کے معیار، حفاظت، دستیابی یا نتائج کی ضمانت نہیں دیتا۔",
                "SkillConnect اس بات کی ضمانت نہیں دیتا کہ ہر کسٹمر کو اس کی ضرورت کے مطابق موزوں سروس فراہم کرنے والا ضرور ملے گا۔",
                "تصدیق مستقبل کے رویے یا سروس کی کارکردگی کی ضمانت نہیں ہوتی۔",
                "SkillConnect پلیٹ فارم کی مسلسل یا غلطیوں سے پاک دستیابی کی ضمانت نہیں دیتا۔",
                "SkillConnect خود بخود کسٹمر اور سروس فراہم کرنے والے کے درمیان براہِ راست طے پانے والے معاہدے کا فریق نہیں بنتا۔",
                "SkillConnect صارفین کی جانب سے فراہم کردہ ہر پروفائل، ریویو یا سروس کی تفصیل کی مکمل درستگی کی ضمانت نہیں دیتا۔",
              ),
            closingParagraphs =
              listOf(
                "SkillConnect ان ذمہ داریوں کا پابند رہے گا جنہیں وہ ان شرائط یا کسی علیحدہ تحریری معاہدے کے تحت واضح طور پر قبول کرتا ہے، یا جنہیں قابلِ اطلاق قانون کے تحت ختم یا محدود نہیں کیا جا سکتا۔",
                "ان شرائط کی کوئی شق ایسے صارف حقوق، قانونی تحفظات یا دیگر قانونی چارہ جوئی کے ذرائع کو ختم یا محدود نہیں کرے گی جنہیں قابلِ اطلاق قانون کے تحت ختم یا محدود کرنا ممکن نہ ہو۔",
              ),
          ),
          DocumentSection(
            heading = "21. صارفین کی ذمہ داری اور قانونی تلافی",
            paragraphs =
              listOf(
                "صارفین SkillConnect استعمال کرتے وقت اپنے اعمال، فراہم کردہ معلومات، مواد اور رویے کے خود ذمہ دار ہیں۔",
                "قابلِ اطلاق قانون کی اجازت کی حد تک، صارف درج ذیل امور کے براہِ راست نتیجے میں پیدا ہونے والے نقصانات، دعووں، ذمہ داریوں یا معقول اخراجات کا ذمہ دار ہو سکتا ہے:",
              ),
            bullets =
              listOf(
                "صارف کا غیر قانونی طرزِ عمل یا دھوکہ دہی کی سرگرمی۔",
                "ان شرائط کی سنگین خلاف ورزی۔",
                "کسی دوسرے شخص کی دانشورانہ ملکیت یا قانونی حقوق کی خلاف ورزی۔",
                "جان بوجھ کر کسی دوسرے شخص کی ذاتی معلومات کا غلط استعمال۔",
                "صارف کی جانب سے جان بوجھ کر غلط یا گمراہ کن معلومات فراہم کرنا۔",
              ),
            closingParagraphs =
              listOf(
                "اس شق کے تحت کسی ذمہ داری کا تعین صارف کے طرزِ عمل، متعلقہ حالات اور قابلِ اطلاق قانون کے مطابق کیا جائے گا۔",
                "یہ شق SkillConnect کے اپنے غیر قانونی طرزِ عمل، ایسی غفلت جس کی ذمہ داری قانونی طور پر ختم نہیں کی جا سکتی، یا ایسی ذمہ داریوں کے لیے صارف کو تلافی کا پابند نہیں بناتی جنہیں قانونی طور پر صارف کو منتقل کرنا ممکن نہ ہو۔",
              ),
          ),
          DocumentSection(
            heading = "22. ان شرائط میں تبدیلیاں",
            paragraphs =
              listOf("SkillConnect وقتاً فوقتاً ان شرائط و ضوابط میں تبدیلی کر سکتا ہے تاکہ درج ذیل امور کا احاطہ کیا جا سکے:"),
            bullets =
              listOf(
                "نئی سہولیات اور سروسز۔",
                "بکنگ یا ادائیگی کے طریقۂ کار میں تبدیلیاں۔",
                "نئی سروس فراہم کرنے والی کیٹیگریز۔",
                "سیکیورٹی میں بہتری۔",
                "قابلِ اطلاق قوانین میں تبدیلیاں۔",
                "انتظامی یا کاروباری ضروریات۔",
              ),
            closingParagraphs =
              listOf(
                "اپ ڈیٹ شدہ شرائط ایپلی کیشن یا پلیٹ فارم کے کسی مناسب حصے میں نئے ورژن نمبر اور مؤثر ہونے کی تاریخ کے ساتھ شائع کی جائیں گی۔",
                "اہم تبدیلیوں کی صورت میں SkillConnect متاثرہ صارفین کو اطلاع دینے کی معقول کوشش کرے گا۔ جہاں ضروری ہو، صارفین سے کہا جائے گا کہ وہ متاثرہ سہولیات کا استعمال جاری رکھنے سے پہلے نئی شرائط کا جائزہ لیں اور باقاعدہ منظوری دیں۔",
                "پچھلے ورژنز اور منظوری کا متعلقہ ریکارڈ قانونی، سیکیورٹی اور آڈٹ کے مقاصد کے لیے پرائیویسی پالیسی اور قابلِ اطلاق قانون کے مطابق محفوظ رکھا جا سکتا ہے۔",
              ),
          ),
          DocumentSection(
            heading = "23. قابلِ اطلاق قانون اور تنازعات کا حل",
            paragraphs =
              listOf(
                "یہ شرائط و ضوابط پاکستان کے قابلِ اطلاق قوانین کے مطابق نافذ العمل ہونے کے لیے مرتب کی گئی ہیں، تاہم لازمی قانونی تحفظات اور دائرۂ اختیار سے متعلق تقاضے برقرار رہیں گے۔",
                "صارفین کو مشورہ دیا جاتا ہے کہ پلیٹ فارم سے متعلق شکایات سب سے پہلے SkillConnect کے ہیلپ اینڈ سپورٹ سسٹم کے ذریعے جمع کروائیں تاکہ دستیاب شکایتی طریقۂ کار کے تحت معاملے کا جائزہ لیا جا سکے۔",
                "اگر پلیٹ فارم کے ذریعے کوئی تنازع حل نہ ہو سکے تو متعلقہ فریقین پاکستان کے قابلِ اطلاق قوانین کے تحت مجاز اتھارٹی یا عدالت سے رجوع کر سکتے ہیں۔",
                "یہ شق کسی صارف کو قابلِ اطلاق قانون کے تحت حاصل قانونی حقوق، صارف تحفظ یا دیگر قانونی چارہ جوئی کے ذرائع استعمال کرنے سے نہیں روکتی۔",
              ),
          ),
          DocumentSection(
            heading = "24. رابطے کی معلومات",
            paragraphs =
              listOf(
                "ان شرائط و ضوابط سے متعلق سوالات، شکایات، وضاحت یا معاونت کے لیے درج ذیل ذرائع سے رابطہ کریں:"
              ),
            bullets =
              listOf(
                "پلیٹ فارم: ${SkillConnectPlatformInfo.APP_NAME}",
                "ڈویلپر / آپریٹر: ${SkillConnectPlatformInfo.DEVELOPER_NAME}",
                "ای میل: ${SkillConnectPlatformInfo.SUPPORT_EMAIL}",
                "ویب سائٹ: ${SkillConnectPlatformInfo.WEBSITE_URL}",
                "ایپلی کیشن میں سپورٹ: SkillConnect → Help & Support",
              ),
            closingParagraphs =
              listOf(
                "پرائیویسی سے متعلق درخواستوں کے لیے SkillConnect کی پرائیویسی پالیسی دیکھیں یا ہماری سپورٹ ٹیم سے رابطہ کریں۔"
              ),
          ),
        ),
      footerNote = "شرائط و ضوابط کا اختتام • © 2026 SkillConnect – Orion Fx۔ جملہ حقوق محفوظ ہیں۔",
    )

  private fun canonicalDocumentText(doc: SkillConnectDocument): String = buildString {
    append(doc.type.name).append('\n')
    append(doc.title).append('\n')
    append(doc.lastUpdated).append('\n')
    doc.sections.forEach { section ->
      append(section.heading).append('\n')
      section.paragraphs.forEach { append(it).append('\n') }
      section.bullets.forEach { append(it).append('\n') }
      section.numberedItems.forEach { append(it).append('\n') }
      section.subSections.forEach { sub ->
        append(sub.heading).append('\n')
        sub.paragraphs.forEach { append(it).append('\n') }
        sub.bullets.forEach { append(it).append('\n') }
        if (!sub.highlightNote.isNullOrBlank()) append(sub.highlightNote).append('\n')
      }
      section.closingParagraphs.forEach { append(it).append('\n') }
    }
  }

  fun documentHashSha256(type: SettingsDocumentType, language: String = "en"): String {
    val canonical =
      if (language == "en_ur" &&
        (type == SettingsDocumentType.SERVICE_PROVIDER_AGREEMENT ||
          type == SettingsDocumentType.PROVIDER_CODE_OF_CONDUCT)
      ) {
        canonicalDocumentText(getDocument(type, "en")) +
          "\n---UR---\n" +
          canonicalDocumentText(getDocument(type, "ur"))
      } else {
        canonicalDocumentText(getDocument(type, language))
      }
    val digest =
      java.security.MessageDigest.getInstance("SHA-256")
        .digest(canonical.toByteArray(Charsets.UTF_8))
    return digest.joinToString("") { "%02x".format(it) }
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
  initialLanguage: String = "en",
  onDismiss: () -> Unit,
) {
  val supportsUrdu =
    documentType == SettingsDocumentType.ABOUT ||
      documentType == SettingsDocumentType.TERMS_CONDITIONS ||
      documentType == SettingsDocumentType.SERVICE_PROVIDER_AGREEMENT ||
      documentType == SettingsDocumentType.PROVIDER_CODE_OF_CONDUCT ||
      documentType == SettingsDocumentType.HELP_AND_SUPPORT
  var selectedLanguage by
    remember(documentType, initialLanguage) {
      mutableStateOf(if (supportsUrdu && initialLanguage == "ur") "ur" else "en")
    }
  val activeLang = if (supportsUrdu) selectedLanguage else "en"
  val doc = remember(documentType, activeLang) { SkillConnectDocuments.getDocument(documentType, activeLang) }
  val isDelete = documentType == SettingsDocumentType.DELETE_ACCOUNT
  var deleteConfirmInput by remember(documentType) { mutableStateOf("") }
  val uriHandler = LocalUriHandler.current

  val headerIcon: ImageVector =
    when (documentType) {
      SettingsDocumentType.PRIVACY_POLICY -> Icons.Rounded.VerifiedUser
      SettingsDocumentType.TERMS_CONDITIONS -> Icons.Rounded.Description
      SettingsDocumentType.TERMS_SERVICE -> Icons.Rounded.Assignment
      SettingsDocumentType.SERVICE_PROVIDER_AGREEMENT -> Icons.Rounded.Assignment
      SettingsDocumentType.PROVIDER_CODE_OF_CONDUCT -> Icons.Rounded.VerifiedUser
      SettingsDocumentType.HELP_AND_SUPPORT -> Icons.AutoMirrored.Rounded.HelpOutline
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

      if (supportsUrdu) {
        Row(
          modifier = Modifier.fillMaxWidth(),
          horizontalArrangement = Arrangement.spacedBy(8.dp),
          verticalAlignment = Alignment.CenterVertically,
        ) {
          FilterChip(
            selected = activeLang == "en",
            onClick = { selectedLanguage = "en" },
            label = { Text("English", fontWeight = FontWeight.SemiBold) },
            modifier = Modifier.testTag("doc_lang_en_chip"),
          )
          FilterChip(
            selected = activeLang == "ur",
            onClick = { selectedLanguage = "ur" },
            label = { Text("اردو", fontWeight = FontWeight.SemiBold) },
            modifier = Modifier.testTag("doc_lang_ur_chip"),
          )
        }
      }

      val docLayoutDirection =
        if (activeLang == "ur") LayoutDirection.Rtl else LayoutDirection.Ltr
      CompositionLocalProvider(LocalLayoutDirection provides docLayoutDirection) {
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

        if (documentType == SettingsDocumentType.ABOUT || documentType == SettingsDocumentType.HELP_AND_SUPPORT) {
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
              Text(
                if (activeLang == "ur") "سپورٹ چیٹ کھولیں (Support Chat)"
                else "Open In-App Support Chat"
              )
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

@Composable
fun ProviderPolicyUpdateDialog(
  needsAgreement: Boolean,
  needsCodeOfConduct: Boolean,
  agreementVersion: String = SkillConnectPlatformInfo.PROVIDER_AGREEMENT_VERSION,
  codeOfConductVersion: String = SkillConnectPlatformInfo.PROVIDER_CODE_OF_CONDUCT_VERSION,
  isBusy: Boolean,
  onAcceptPolicies: (acceptAgreement: Boolean, acceptConduct: Boolean, language: String) -> Unit,
  onDismiss: () -> Unit,
) {
  var agreeChecked by remember(needsAgreement, agreementVersion) { mutableStateOf(false) }
  var conductChecked by remember(needsCodeOfConduct, codeOfConductVersion) { mutableStateOf(false) }
  var docSheetToInspect by remember { mutableStateOf<SettingsDocumentType?>(null) }
  var docInitialLang by remember { mutableStateOf("en") }
  var recordedLanguage by remember { mutableStateOf("en_ur") }

  val canConfirm =
    !isBusy &&
      (!needsAgreement || agreeChecked) &&
      (!needsCodeOfConduct || conductChecked)

  AlertDialog(
    onDismissRequest = onDismiss,
    title = {
      Text(
        text = "Provider Policy Update Required",
        fontWeight = FontWeight.Bold,
      )
    },
    text = {
      Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
        Text(
          text =
            "Before continuing to use Service Provider features, please review and separately accept our updated provider legal policies (English & Urdu available).",
          style = MaterialTheme.typography.bodySmall,
          lineHeight = 18.sp,
          color = MaterialTheme.colorScheme.onSurfaceVariant,
        )

        if (needsAgreement) {
          Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
            Row(
              modifier =
                Modifier.fillMaxWidth()
                  .clip(RoundedCornerShape(10.dp))
                  .clickable { agreeChecked = !agreeChecked }
                  .padding(vertical = 2.dp),
              verticalAlignment = Alignment.Top,
            ) {
              Checkbox(
                checked = agreeChecked,
                onCheckedChange = { agreeChecked = it },
                modifier = Modifier.testTag("policy_dialog_agreement_checkbox"),
              )
              Text(
                text =
                  "I have read and agree to the Service Provider Agreement (Version $agreementVersion).",
                style = MaterialTheme.typography.bodySmall,
                modifier = Modifier.weight(1f).padding(top = 8.dp),
              )
            }
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
              OutlinedButton(
                onClick = {
                  docInitialLang = "en"
                  recordedLanguage = "en"
                  docSheetToInspect = SettingsDocumentType.SERVICE_PROVIDER_AGREEMENT
                },
                shape = RoundedCornerShape(10.dp),
                modifier = Modifier.weight(1f),
              ) {
                Text("Read Agreement (EN)", fontSize = 11.sp)
              }
              OutlinedButton(
                onClick = {
                  docInitialLang = "ur"
                  recordedLanguage = "ur"
                  docSheetToInspect = SettingsDocumentType.SERVICE_PROVIDER_AGREEMENT
                },
                shape = RoundedCornerShape(10.dp),
                modifier = Modifier.weight(1f),
              ) {
                Text("اردو معاہدہ", fontSize = 11.sp)
              }
            }
          }
        }

        if (needsCodeOfConduct) {
          Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
            Row(
              modifier =
                Modifier.fillMaxWidth()
                  .clip(RoundedCornerShape(10.dp))
                  .clickable { conductChecked = !conductChecked }
                  .padding(vertical = 2.dp),
              verticalAlignment = Alignment.Top,
            ) {
              Checkbox(
                checked = conductChecked,
                onCheckedChange = { conductChecked = it },
                modifier = Modifier.testTag("policy_dialog_conduct_checkbox"),
              )
              Text(
                text =
                  "I have read and agree to the Provider Code of Conduct (Version $codeOfConductVersion). (میں نے ضابطۂ اخلاق پڑھ لیا ہے اور اس سے اتفاق کرتا/کرتی ہوں۔)",
                style = MaterialTheme.typography.bodySmall,
                modifier = Modifier.weight(1f).padding(top = 8.dp),
              )
            }
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
              OutlinedButton(
                onClick = {
                  docInitialLang = "en"
                  recordedLanguage = "en"
                  docSheetToInspect = SettingsDocumentType.PROVIDER_CODE_OF_CONDUCT
                },
                shape = RoundedCornerShape(10.dp),
                modifier = Modifier.weight(1f),
              ) {
                Text("Code of Conduct (EN)", fontSize = 11.sp)
              }
              OutlinedButton(
                onClick = {
                  docInitialLang = "ur"
                  recordedLanguage = "ur"
                  docSheetToInspect = SettingsDocumentType.PROVIDER_CODE_OF_CONDUCT
                },
                shape = RoundedCornerShape(10.dp),
                modifier = Modifier.weight(1f),
              ) {
                Text("اردو ضابطۂ اخلاق", fontSize = 11.sp)
              }
            }
          }
        }
      }
    },
    confirmButton = {
      Button(
        onClick = {
          onAcceptPolicies(
            needsAgreement && agreeChecked,
            needsCodeOfConduct && conductChecked,
            recordedLanguage,
          )
        },
        enabled = canConfirm,
        modifier = Modifier.testTag("policy_dialog_accept_button"),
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
        onClick = onDismiss,
        enabled = !isBusy,
        modifier = Modifier.testTag("policy_dialog_later_button"),
      ) {
        Text("Not Now")
      }
    },
  )

  docSheetToInspect?.let { docType ->
    SettingsDocumentSheet(
      documentType = docType,
      isSignedIn = true,
      initialLanguage = docInitialLang,
      onSwitchDocument = { docSheetToInspect = it },
      onDismiss = { docSheetToInspect = null },
    )
  }
}
