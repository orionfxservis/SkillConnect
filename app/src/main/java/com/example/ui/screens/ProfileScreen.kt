package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.relocation.BringIntoViewRequester
import androidx.compose.foundation.relocation.bringIntoViewRequester
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.automirrored.rounded.HelpOutline
import androidx.compose.material.icons.automirrored.rounded.KeyboardArrowRight
import androidx.compose.material.icons.automirrored.rounded.Logout
import androidx.compose.material.icons.rounded.AdminPanelSettings
import androidx.compose.material.icons.rounded.Assignment
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.Build
import androidx.compose.material.icons.rounded.CalendarMonth
import androidx.compose.material.icons.rounded.Description
import androidx.compose.material.icons.rounded.Info
import androidx.compose.material.icons.rounded.MyLocation
import androidx.compose.material.icons.rounded.Person
import androidx.compose.material.icons.rounded.PersonOutline
import androidx.compose.material.icons.rounded.PersonRemove
import androidx.compose.material.icons.rounded.ReportProblem
import androidx.compose.material.icons.rounded.Settings
import androidx.compose.material.icons.rounded.SupportAgent
import androidx.compose.material.icons.rounded.VerifiedUser
import androidx.compose.material.icons.rounded.WorkspacePremium
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.ImageEncodingHelper
import com.example.model.ProviderSubscriptionStatus
import com.example.model.ServiceCategories
import com.example.model.ServiceCategory
import com.example.model.ServiceComplaint
import com.example.model.SubscriptionFeatureFlags
import com.example.model.SubscriptionTier
import com.example.model.TechnicianProfile
import com.example.model.UiState
import com.example.model.UserProfile
import com.example.model.VerificationStatus
import com.example.ui.TechnicianWithDistance
import com.example.ui.theme.AmberContainer
import com.example.ui.theme.EmeraldContainer
import com.example.ui.theme.OnAmberContainer
import com.example.ui.theme.OnEmeraldContainer

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun ProfileScreen(
  isSignedIn: Boolean,
  guestArea: String,
  userProfileState: UiState<UserProfile?>,
  myTechnicianProfile: TechnicianProfile?,
  savedTechnicians: List<TechnicianWithDistance>,
  categories: List<ServiceCategory>,
  myComplaintsState: UiState<List<ServiceComplaint>>,
  isAdmin: Boolean,
  isBusy: Boolean,
  onUpdateGuestArea: (String) -> Unit,
  onRequestLocation: () -> Unit,
  onSignInWithGoogle: () -> Unit,
  onEnrollTechnicianClick: () -> Unit,
  onSaveProfile: (displayName: String, phoneNumber: String, defaultArea: String) -> Unit,
  onOpenBookings: () -> Unit,
  onOpenSubscription: () -> Unit,
  subscriptionStatus: ProviderSubscriptionStatus = ProviderSubscriptionStatus(),
  onOpenTechnician: (String) -> Unit,
  onToggleSavedTechnician: (String) -> Unit,
  onOpenProHub: () -> Unit,
  onOpenSuperAdmin: () -> Unit,
  onOpenSupport: () -> Unit = {},
  onOpenAppealSupport: () -> Unit = onOpenSupport,
  supportUnreadCount: Int = 0,
  onDeleteAccount: () -> Unit = {},
  onSignOut: () -> Unit,
  authPromptNonce: Int = 0,
  preferLoginTab: Boolean = false,
  modifier: Modifier = Modifier,
) {
  var showSavedSheet by remember { mutableStateOf(false) }
  var showSettingsSheet by remember { mutableStateOf(false) }
  var activeDocumentSheet by remember { mutableStateOf<SettingsDocumentType?>(null) }
  val scope = rememberCoroutineScope()
  val authCardBringIntoView = remember { BringIntoViewRequester() }
  val profile = (userProfileState as? UiState.Success)?.data

  LaunchedEffect(authPromptNonce, isSignedIn) {
    if (authPromptNonce > 0 && !isSignedIn) {
      delay(120L)
      authCardBringIntoView.bringIntoView()
    }
  }

  val isEnrolledProvider = myTechnicianProfile != null || profile?.enrolledTechnician == true
  val roleLabel =
    when {
      !isSignedIn -> "Customer"
      isAdmin -> "Super Admin"
      isEnrolledProvider -> "Service Provider"
      else -> "Customer"
    }

  Box(modifier = modifier.fillMaxSize()) {
    if (isSignedIn && userProfileState is UiState.Loading) {
      Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
        CircularProgressIndicator()
      }
      return@Box
    }

    if (isSignedIn && userProfileState is UiState.Error) {
      ErrorCard(message = userProfileState.message, modifier = Modifier.padding(16.dp))
      return@Box
    }

    BoxWithConstraints(
      modifier = Modifier.fillMaxSize(),
    ) {
      val viewportHeight = maxHeight
      Column(
        modifier =
          Modifier.fillMaxWidth()
            .heightIn(min = viewportHeight)
            .widthIn(max = 680.dp)
            .align(Alignment.TopCenter)
            .imePadding()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 16.dp, vertical = 14.dp),
        verticalArrangement =
          if (isSignedIn) Arrangement.spacedBy(10.dp, Alignment.CenterVertically)
          else Arrangement.spacedBy(10.dp),
      ) {
        Row(
          modifier = Modifier.fillMaxWidth(),
          horizontalArrangement = Arrangement.SpaceBetween,
          verticalAlignment = Alignment.CenterVertically,
        ) {
          Text(
            text = "Profile & Account",
            style = MaterialTheme.typography.headlineSmall,
            fontWeight = FontWeight.Bold,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
            modifier = Modifier.weight(1f),
          )
          Spacer(modifier = Modifier.width(8.dp))
          Surface(
            shape = RoundedCornerShape(50),
            color = if (isAdmin) MaterialTheme.colorScheme.primaryContainer else EmeraldContainer,
            modifier = Modifier.testTag("profile_role_badge"),
          ) {
            Text(
              text = roleLabel,
              style = MaterialTheme.typography.labelMedium,
              fontWeight = FontWeight.SemiBold,
              color = if (isAdmin) MaterialTheme.colorScheme.onPrimaryContainer else OnEmeraldContainer,
              modifier = Modifier.padding(horizontal = 12.dp, vertical = 5.dp),
            )
          }
        }

        if (isSignedIn && profile?.suspended == true) {
          Surface(
            color = MaterialTheme.colorScheme.errorContainer,
            shape = RoundedCornerShape(14.dp),
            modifier = Modifier.fillMaxWidth(),
          ) {
            Column(
              modifier = Modifier.padding(12.dp),
              verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
              Text(
                text = "Your account has been flagged/suspended by Super Admin. You can submit an explanation or appeal for review.",
                color = MaterialTheme.colorScheme.onErrorContainer,
                style = MaterialTheme.typography.bodySmall,
              )
              OutlinedButton(
                onClick = onOpenAppealSupport,
                shape = RoundedCornerShape(10.dp),
                modifier = Modifier.fillMaxWidth().testTag("profile_appeal_suspension_button"),
              ) {
                Text(
                  text = "Submit Account Appeal",
                  color = MaterialTheme.colorScheme.onErrorContainer,
                )
              }
            }
          }
        }

        IdentitySummaryCard(
          isSignedIn = isSignedIn,
          profile = profile,
          technicianProfile = myTechnicianProfile,
        )

        if (isSignedIn) {
          ProfileSubscriptionBannerSection(
            subscriptionStatus = subscriptionStatus,
            onOpenSubscription = onOpenSubscription,
          )
        }

      Text(
        text = "Account Settings",
        style = MaterialTheme.typography.titleSmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
      )
      Card(
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
      ) {
        Column(modifier = Modifier.fillMaxWidth()) {
          AccountMenuRow(
            icon = Icons.Rounded.PersonOutline,
            title = "My Profile",
            subtitle =
              if (!isSignedIn) "Sign in to save name, phone & neighborhood"
              else "Update multi-step profile, photo, CNIC & skills",
            onClick = {
              if (!isSignedIn) {
                scope.launch { authCardBringIntoView.bringIntoView() }
              } else if (isEnrolledProvider) {
                onOpenProHub()
              } else {
                onEnrollTechnicianClick()
              }
            },
            modifier = Modifier.testTag("menu_my_profile"),
          )

          HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
          AccountMenuRow(
            icon = Icons.Rounded.CalendarMonth,
            title = "My Bookings",
            subtitle = "Track requested, active & completed service jobs",
            onClick = onOpenBookings,
            modifier = Modifier.testTag("menu_my_bookings"),
          )

          HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
          AccountMenuRow(
            icon = Icons.Rounded.WorkspacePremium,
            title = "My Subscription",
            subtitle =
              when {
                !isSignedIn && !SubscriptionFeatureFlags.PRO_PLAN_ENABLED ->
                  "Free Plan • Unlimited service bookings"
                !isSignedIn ->
                  "Service Booking Plans • Free & Pro (Rs. 499/mo)"
                SubscriptionFeatureFlags.PRO_PLAN_ENABLED &&
                  subscriptionStatus.tier == SubscriptionTier.PRO ->
                  "Pro Plan • Unlimited bookings (Rs. 499/month)"
                !SubscriptionFeatureFlags.PRO_PLAN_ENABLED ->
                  "Free Plan • ${subscriptionStatus.confirmedThisMonth} confirmed this month (${subscriptionStatus.totalHistoryCount} total)"
                else ->
                  "Free Plan • ${subscriptionStatus.confirmedThisMonth}/5 confirmed this month"
              },
            onClick = onOpenSubscription,
            modifier = Modifier.testTag("menu_my_subscription"),
          )

          HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
          AccountMenuRow(
            icon = Icons.Rounded.Bookmark,
            title = "Saved Professionals",
            subtitle =
              if (!isSignedIn) "Sign in to bookmark reliable technicians"
              else "${savedTechnicians.size} saved technician(s)",
            onClick = { showSavedSheet = true },
            modifier = Modifier.testTag("menu_saved_professionals"),
          )
        }
      }

      if (!isSignedIn) {
        Box(modifier = Modifier.bringIntoViewRequester(authCardBringIntoView)) {
          GuestAuthStepperCard(
            categories = categories,
            onSignInWithGoogle = onSignInWithGoogle,
            authPromptNonce = authPromptNonce,
            preferLoginTab = preferLoginTab,
          )
        }
      }

      ProviderEnrolBannerCard(
        isEnrolledProvider = isEnrolledProvider,
        myTechnicianProfile = myTechnicianProfile,
        categories = categories,
        onClick = {
          when {
            !isSignedIn -> scope.launch { authCardBringIntoView.bringIntoView() }
            isEnrolledProvider -> onOpenProHub()
            else -> onEnrollTechnicianClick()
          }
        },
      )

      if (isSignedIn && isAdmin) {
        Button(
          onClick = onOpenSuperAdmin,
          shape = RoundedCornerShape(14.dp),
          modifier = Modifier.fillMaxWidth().height(52.dp).testTag("open_super_admin_button"),
        ) {
          Icon(Icons.Rounded.AdminPanelSettings, contentDescription = null, modifier = Modifier.size(20.dp))
          Spacer(modifier = Modifier.width(8.dp))
          Text("Open Super Admin Console")
        }
      }

      val preferredAreaLabel =
        if (isSignedIn) profile?.defaultArea?.ifBlank { guestArea } ?: guestArea else guestArea
      Card(
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
      ) {
        Column(modifier = Modifier.fillMaxWidth()) {
          Row(
            modifier =
              Modifier.fillMaxWidth()
                .padding(start = 16.dp, end = 12.dp, top = 12.dp, bottom = 4.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween,
          ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
              Icon(
                imageVector = Icons.Rounded.Settings,
                contentDescription = null,
                tint = MaterialTheme.colorScheme.primary,
                modifier = Modifier.size(20.dp),
              )
              Spacer(modifier = Modifier.width(8.dp))
              Text(
                text = "Settings",
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold,
              )
            }

            Box(
              modifier =
                Modifier.defaultMinSize(minHeight = 48.dp)
                  .clip(RoundedCornerShape(50))
                  .clickable { showSettingsSheet = true }
                  .testTag("menu_settings"),
              contentAlignment = Alignment.Center,
            ) {
              Surface(
                shape = RoundedCornerShape(50),
                color = EmeraldContainer.copy(alpha = 0.7f),
              ) {
                Row(
                  verticalAlignment = Alignment.CenterVertically,
                  modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp),
                ) {
                  Icon(
                    imageVector = Icons.Rounded.MyLocation,
                    contentDescription = "Area and GPS Settings",
                    tint = OnEmeraldContainer,
                    modifier = Modifier.size(14.dp),
                  )
                  Spacer(modifier = Modifier.width(4.dp))
                  Text(
                    text = preferredAreaLabel,
                    style = MaterialTheme.typography.labelSmall,
                    fontWeight = FontWeight.SemiBold,
                    color = OnEmeraldContainer,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                  )
                }
              }
            }
          }

          SettingsSectionLabel(text = "LEGAL & POLICIES")
          AccountMenuRow(
            icon = Icons.Rounded.Info,
            title = "About Us",
            subtitle = "How SkillConnect works & Orion FX platform details",
            onClick = { activeDocumentSheet = SettingsDocumentType.ABOUT },
            modifier = Modifier.testTag("menu_legal_about_us"),
          )
          HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
          AccountMenuRow(
            icon = Icons.Rounded.VerifiedUser,
            title = "Privacy Policy",
            subtitle = "How SkillConnect collects and protects your information",
            onClick = { activeDocumentSheet = SettingsDocumentType.PRIVACY_POLICY },
            modifier = Modifier.testTag("menu_privacy_policy"),
          )
          HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
          AccountMenuRow(
            icon = Icons.Rounded.Description,
            title = "Terms & Conditions",
            subtitle = "Rules for using SkillConnect",
            onClick = { activeDocumentSheet = SettingsDocumentType.TERMS_CONDITIONS },
            modifier = Modifier.testTag("menu_terms_conditions"),
          )
          HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
          AccountMenuRow(
            icon = Icons.Rounded.Assignment,
            title = "Terms of Service",
            subtitle = "Service bookings and platform responsibilities",
            onClick = { activeDocumentSheet = SettingsDocumentType.TERMS_SERVICE },
            modifier = Modifier.testTag("menu_terms_service"),
          )
          HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
          AccountMenuRow(
            icon = Icons.Rounded.Assignment,
            title = "Service Provider Agreement",
            subtitle = "Independent technician & professional terms (v1.0 • EN / اردو)",
            onClick = { activeDocumentSheet = SettingsDocumentType.SERVICE_PROVIDER_AGREEMENT },
            modifier = Modifier.testTag("menu_service_provider_agreement"),
          )
          HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
          AccountMenuRow(
            icon = Icons.Rounded.VerifiedUser,
            title = "Provider Code of Conduct",
            subtitle = "Safety, conduct & customer property standards (EN / اردو)",
            onClick = { activeDocumentSheet = SettingsDocumentType.PROVIDER_CODE_OF_CONDUCT },
            modifier = Modifier.testTag("menu_provider_code_of_conduct"),
          )
          HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
          AccountMenuRow(
            icon = Icons.AutoMirrored.Rounded.HelpOutline,
            title = "Help & Support Guide (EN / اردو)",
            subtitle = "Support services, how it works & safety notice",
            onClick = { activeDocumentSheet = SettingsDocumentType.HELP_AND_SUPPORT },
            modifier = Modifier.testTag("menu_help_support_guide"),
          )

          HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
          SettingsSectionLabel(text = "SUPPORT & INFORMATION")
          AccountMenuRow(
            icon = Icons.Rounded.SupportAgent,
            title = "Help & Support",
            subtitle = "Send a message, screenshot or PDF",
            badgeCount = supportUnreadCount,
            onClick = onOpenSupport,
            modifier = Modifier.testTag("menu_help_support"),
          )
          HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
          AccountMenuRow(
            icon = Icons.Rounded.PersonRemove,
            title = "Delete Account",
            subtitle = "Request permanent account deletion",
            isDestructive = true,
            onClick = { activeDocumentSheet = SettingsDocumentType.DELETE_ACCOUNT },
            modifier = Modifier.testTag("menu_delete_account"),
          )
          HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
          AccountMenuRow(
            icon = Icons.Rounded.Info,
            title = "About SkillConnect",
            subtitle = "Application information and developer details",
            onClick = { activeDocumentSheet = SettingsDocumentType.ABOUT },
            modifier = Modifier.testTag("menu_about_skillconnect"),
          )
        }
      }

      val myComplaints = (myComplaintsState as? UiState.Success)?.data ?: emptyList()
      if (isSignedIn && myComplaints.isNotEmpty()) {
        FiledReportsCard(myComplaints = myComplaints)
      }

      if (isSignedIn) {
        OutlinedButton(
          onClick = onSignOut,
          shape = RoundedCornerShape(14.dp),
          modifier = Modifier.fillMaxWidth().height(50.dp).testTag("sign_out_button"),
        ) {
          Icon(Icons.AutoMirrored.Rounded.Logout, contentDescription = "Sign Out", modifier = Modifier.size(18.dp))
          Spacer(modifier = Modifier.width(8.dp))
          Text("Sign Out")
        }
      }
    }
    }
  }

  if (showSavedSheet) {
    SavedProfessionalsSheet(
      isSignedIn = isSignedIn,
      savedTechnicians = savedTechnicians,
      categories = categories,
      onSignInWithGoogle = {
        scope.launch { authCardBringIntoView.bringIntoView() }
      },
      onOpenTechnician = onOpenTechnician,
      onToggleSavedTechnician = onToggleSavedTechnician,
      onDismiss = { showSavedSheet = false },
    )
  }

  if (showSettingsSheet) {
    val initialArea =
      if (isSignedIn) profile?.defaultArea?.ifBlank { guestArea } ?: guestArea
      else guestArea
    ProfileSettingsSheet(
      initialArea = initialArea,
      onSaveArea = { areaInput ->
        if (isSignedIn) {
          onSaveProfile(profile?.displayName ?: "", profile?.phoneNumber ?: "", areaInput)
        } else {
          onUpdateGuestArea(areaInput)
        }
      },
      onRequestLocation = onRequestLocation,
      onDismiss = { showSettingsSheet = false },
    )
  }

  activeDocumentSheet?.let { docType ->
    SettingsDocumentSheet(
      documentType = docType,
      isSignedIn = isSignedIn,
      accountRoleLabel = roleLabel,
      isEnrolledProvider = isEnrolledProvider,
      userEmail = profile?.email.orEmpty(),
      termsAcceptedVersion = profile?.termsAcceptedVersion.orEmpty(),
      termsAcceptedAtMillis = profile?.termsAcceptedAt?.toDate()?.time,
      isBusy = isBusy,
      onSwitchDocument = { activeDocumentSheet = it },
      onOpenSupport = onOpenSupport,
      onConfirmDeleteAccount = onDeleteAccount,
      onDismiss = { activeDocumentSheet = null },
    )
  }
}

@Composable
private fun IdentitySummaryCard(
  isSignedIn: Boolean,
  profile: UserProfile?,
  technicianProfile: TechnicianProfile?,
) {
  val photoDataUrl = technicianProfile?.profilePhotoData.orEmpty()
  val avatarBitmap =
    remember(photoDataUrl) {
      if (photoDataUrl.isNotBlank()) ImageEncodingHelper.decodeDataUrlToImageBitmap(photoDataUrl)
      else null
    }
  val displayName =
    if (!isSignedIn) {
      "Guest User"
    } else {
      technicianProfile?.fullName?.takeIf { it.isNotBlank() }
        ?: profile?.displayName?.ifBlank { "SkillConnect Member" }
        ?: "SkillConnect Member"
    }
  val secondaryText =
    if (!isSignedIn) {
      "Login or create your account"
    } else {
      profile?.email?.ifBlank { profile.defaultArea } ?: ""
    }

  Card(
    shape = RoundedCornerShape(20.dp),
    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
  ) {
    Row(
      modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 12.dp),
      verticalAlignment = Alignment.CenterVertically,
      horizontalArrangement = Arrangement.SpaceBetween,
    ) {
      Column(modifier = Modifier.weight(1f)) {
        Text(
          text = displayName,
          style = MaterialTheme.typography.titleMedium,
          fontWeight = FontWeight.Bold,
          maxLines = 1,
          overflow = TextOverflow.Ellipsis,
        )
        if (secondaryText.isNotBlank()) {
          Text(
            text = secondaryText,
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
          )
        }
      }

      Spacer(modifier = Modifier.width(12.dp))

      Box(
        modifier =
          Modifier.size(48.dp)
            .clip(CircleShape)
            .background(MaterialTheme.colorScheme.primaryContainer)
            .border(1.5.dp, MaterialTheme.colorScheme.primary.copy(alpha = 0.45f), CircleShape),
        contentAlignment = Alignment.Center,
      ) {
        if (avatarBitmap != null) {
          Image(
            bitmap = avatarBitmap,
            contentDescription = "$displayName profile photo",
            contentScale = ContentScale.Crop,
            modifier = Modifier.fillMaxSize().clip(CircleShape),
          )
        } else {
          Icon(
            Icons.Rounded.Person,
            contentDescription = "User profile image",
            tint = MaterialTheme.colorScheme.onPrimaryContainer,
            modifier = Modifier.size(26.dp),
          )
        }
      }
    }
  }
}

@Composable
private fun ProviderEnrolBannerCard(
  isEnrolledProvider: Boolean,
  myTechnicianProfile: TechnicianProfile?,
  categories: List<ServiceCategory>,
  onClick: () -> Unit,
) {
  Card(
    onClick = onClick,
    shape = RoundedCornerShape(20.dp),
    colors = CardDefaults.cardColors(containerColor = EmeraldContainer.copy(alpha = 0.78f)),
    border = BorderStroke(1.dp, MaterialTheme.colorScheme.primary.copy(alpha = 0.35f)),
    modifier = Modifier.fillMaxWidth().testTag("open_pro_hub_card"),
  ) {
    Column(
      modifier = Modifier.fillMaxWidth().padding(18.dp),
      verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
      Row(
        modifier = Modifier.fillMaxWidth(),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween,
      ) {
        Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.weight(1f)) {
          Box(
            modifier =
              Modifier.size(46.dp)
                .clip(CircleShape)
                .background(MaterialTheme.colorScheme.primary),
            contentAlignment = Alignment.Center,
          ) {
            Icon(
              imageVector = Icons.Rounded.Build,
              contentDescription = null,
              tint = MaterialTheme.colorScheme.onPrimary,
              modifier = Modifier.size(24.dp),
            )
          }
          Spacer(modifier = Modifier.width(12.dp))
          Column {
            Text(
              text = if (isEnrolledProvider) "Service Provider Hub" else "Become a Service Provider",
              style = MaterialTheme.typography.titleMedium,
              fontWeight = FontWeight.Bold,
              color = OnEmeraldContainer,
            )
            if (myTechnicianProfile != null) {
              val resolvedCategory = ServiceCategories.byId(myTechnicianProfile.categoryId, categories)
              val resolvedSub =
                myTechnicianProfile.subcategory.takeIf { it.isNotBlank() }
                  ?: ServiceCategories.legacySubcategoryForId(myTechnicianProfile.categoryId)
              Text(
                text =
                  if (!resolvedSub.isNullOrBlank()) "${resolvedCategory.name} • $resolvedSub"
                  else resolvedCategory.name,
                style = MaterialTheme.typography.labelMedium,
                fontWeight = FontWeight.SemiBold,
                color = OnEmeraldContainer.copy(alpha = 0.9f),
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
              )
              Spacer(modifier = Modifier.height(2.dp))
              val statusText =
                when (myTechnicianProfile.verificationEnum) {
                  VerificationStatus.APPROVED ->
                    if (myTechnicianProfile.verifiedBadge) "Approved & Verified" else "Approved"
                  VerificationStatus.PENDING -> "Verification Pending"
                  VerificationStatus.REJECTED -> "Needs Attention"
                }
              val statusBg =
                if (myTechnicianProfile.verificationEnum == VerificationStatus.PENDING) AmberContainer
                else MaterialTheme.colorScheme.surface
              Surface(shape = RoundedCornerShape(50), color = statusBg) {
                Text(
                  text = statusText,
                  style = MaterialTheme.typography.labelSmall,
                  color =
                    if (myTechnicianProfile.verificationEnum == VerificationStatus.PENDING)
                      OnAmberContainer
                    else OnEmeraldContainer,
                  modifier = Modifier.padding(horizontal = 8.dp, vertical = 2.dp),
                )
              }
            }
          }
        }
        Icon(
          imageVector = Icons.AutoMirrored.Rounded.ArrowForward,
          contentDescription = "Open Technical Registration",
          tint = OnEmeraldContainer,
        )
      }

      Text(
        text =
          if (isEnrolledProvider)
            "Manage your 4-stage verification status, Availability ON/OFF switch, live GPS location sharing & rates."
          else
            "Are you an electrician, plumber, mechanic or other skilled professional? Register your skills and get discovered by customers near you.",
        style = MaterialTheme.typography.bodySmall,
        color = OnEmeraldContainer.copy(alpha = 0.9f),
      )

      Button(
        onClick = onClick,
        shape = RoundedCornerShape(14.dp),
        modifier = Modifier.fillMaxWidth().height(50.dp).testTag("enroll_technician_button"),
      ) {
        Text(
          text =
            if (isEnrolledProvider) "Manage Provider Profile & GPS"
            else "Enrol as Technical Person",
          fontWeight = FontWeight.SemiBold,
        )
      }
    }
  }
}

@Composable
private fun FiledReportsCard(myComplaints: List<ServiceComplaint>) {
  Card(
    shape = RoundedCornerShape(18.dp),
    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
  ) {
    Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
      Row(verticalAlignment = Alignment.CenterVertically) {
        Icon(
          Icons.Rounded.ReportProblem,
          contentDescription = null,
          tint = MaterialTheme.colorScheme.primary,
          modifier = Modifier.size(18.dp),
        )
        Spacer(modifier = Modifier.width(8.dp))
        Text(text = "My Filed Reports (${myComplaints.size})", style = MaterialTheme.typography.titleSmall)
      }
      myComplaints.forEach { complaint ->
        Surface(
          shape = RoundedCornerShape(12.dp),
          color = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.45f),
          modifier = Modifier.fillMaxWidth(),
        ) {
          Column(modifier = Modifier.padding(10.dp)) {
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
              Text(
                text = "${complaint.reportedTechName} • ${complaint.reason}",
                style = MaterialTheme.typography.labelLarge,
              )
              Text(
                text = complaint.statusEnum.label,
                style = MaterialTheme.typography.labelSmall,
                color = MaterialTheme.colorScheme.primary,
              )
            }
            Text(
              text = complaint.description,
              style = MaterialTheme.typography.bodySmall,
              color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
            if (complaint.adminResolution.isNotBlank()) {
              Text(
                text = "Resolution: ${complaint.adminResolution}",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.primary,
              )
            }
          }
        }
      }
    }
  }
}

@Composable
private fun SettingsSectionLabel(text: String) {
  Text(
    text = text,
    style = MaterialTheme.typography.labelSmall,
    fontWeight = FontWeight.SemiBold,
    letterSpacing = 0.6.sp,
    color = MaterialTheme.colorScheme.onSurfaceVariant,
    modifier = Modifier.padding(start = 16.dp, end = 16.dp, top = 10.dp, bottom = 4.dp),
  )
}

@Composable
private fun AccountMenuRow(
  icon: ImageVector,
  title: String,
  subtitle: String,
  badgeCount: Int = 0,
  isDestructive: Boolean = false,
  onClick: () -> Unit,
  modifier: Modifier = Modifier,
) {
  Row(
    modifier =
      modifier
        .fillMaxWidth()
        .defaultMinSize(minHeight = 48.dp)
        .clickable(onClick = onClick)
        .padding(horizontal = 14.dp, vertical = 10.dp),
    verticalAlignment = Alignment.CenterVertically,
  ) {
    Box(
      modifier =
        Modifier.size(34.dp)
          .clip(CircleShape)
          .background(
            if (isDestructive) MaterialTheme.colorScheme.errorContainer.copy(alpha = 0.45f)
            else MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.5f)
          ),
      contentAlignment = Alignment.Center,
    ) {
      Icon(
        imageVector = icon,
        contentDescription = null,
        tint = if (isDestructive) MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.primary,
        modifier = Modifier.size(18.dp),
      )
    }
    Spacer(modifier = Modifier.width(12.dp))
    Column(modifier = Modifier.weight(1f)) {
      Text(text = title, style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.SemiBold)
      Text(
        text = subtitle,
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
        maxLines = 1,
        overflow = TextOverflow.Ellipsis,
      )
    }
    if (badgeCount > 0) {
      Surface(
        shape = CircleShape,
        color = MaterialTheme.colorScheme.primary,
        modifier = Modifier.padding(end = 6.dp),
      ) {
        Text(
          text = if (badgeCount > 99) "99+" else badgeCount.toString(),
          style = MaterialTheme.typography.labelSmall,
          color = MaterialTheme.colorScheme.onPrimary,
          fontWeight = FontWeight.Bold,
          modifier = Modifier.padding(horizontal = 7.dp, vertical = 2.dp),
        )
      }
    }
    Icon(
      imageVector = Icons.AutoMirrored.Rounded.KeyboardArrowRight,
      contentDescription = null,
      tint = MaterialTheme.colorScheme.onSurfaceVariant,
    )
  }
}
