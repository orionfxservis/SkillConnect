package com.example.ui.screens

import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableDoubleStateOf
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.example.data.EmailAuthService
import com.example.model.Coordinates
import com.example.model.ProviderVerificationDoc
import com.example.model.ServiceCategories
import com.example.model.ServiceCategory
import com.example.model.TechnicianProfile
import com.example.model.TechnicianRegistrationInput
import com.example.model.UserProfile
import com.google.firebase.Firebase
import com.google.firebase.auth.auth
import kotlin.math.roundToLong

val WizardStepTitles =
  listOf(
    "Personal Info",
    "Professional Details",
    "Location & Area",
    "Charges & Schedule",
    "Documents & Submit",
  )

val GenderOptions = listOf("Male", "Female")

val QualificationPresets =
  listOf(
    "TEVTA / NAVTTC Certified",
    "DAE Diploma",
    "Technical Trade Course",
    "B.E. / BS Engineering",
    "Matric / Practical Master",
  )

val PakistanCities =
  listOf(
    "Karachi",
    "Lahore",
    "Islamabad",
    "Rawalpindi",
    "Faisalabad",
    "Multan",
    "Peshawar",
    "Quetta",
    "Hyderabad",
    "Sialkot",
    "Gujranwala",
  )

val SuggestedAreasByCity =
  mapOf(
    "Karachi" to listOf("Gulshan-e-Iqbal", "DHA", "Clifton", "PECHS", "Johar", "North Nazimabad", "Saddar"),
    "Lahore" to listOf("DHA", "Gulberg", "Model Town", "Johar Town", "Bahria Town", "Wapda Town"),
    "Islamabad" to listOf("F-6 / F-7", "F-10 / F-11", "G-9 / G-11", "E-11", "DHA / Bahria"),
    "Rawalpindi" to listOf("Saddar", "Chaklala", "Satellite Town", "Bahria Town", "Peshawar Road"),
  )

val AllWeekDays = listOf("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun")

val WorkingHourPresets =
  listOf(
    "08:00 AM - 08:00 PM",
    "09:00 AM - 06:00 PM",
    "10:00 AM - 10:00 PM",
    "24 Hours Available",
  )

@Stable
class ProWizardState(
  existingTech: TechnicianProfile?,
  existingVerify: ProviderVerificationDoc?,
  categories: List<ServiceCategory>,
  userProfile: UserProfile?,
  userCoordinates: Coordinates?,
) {
  var currentStep by mutableIntStateOf(0)
  var highestStepReached by mutableIntStateOf(if (existingTech != null) 4 else 0)
  var showOtpDialog by mutableStateOf(false)
  var validationError by mutableStateOf<String?>(null)

  // Step 1: Personal Information (Section A)
  var fullName by mutableStateOf(existingTech?.fullName ?: userProfile?.displayName ?: "")
  var contactPhone by mutableStateOf(existingTech?.contactPhone ?: userProfile?.phoneNumber ?: "")
  var email by mutableStateOf(
    existingTech?.email?.takeIf { it.isNotBlank() }
      ?: userProfile?.email?.takeIf { it.isNotBlank() }
      ?: Firebase.auth.currentUser?.email?.takeIf { it.isNotBlank() }
      ?: EmailAuthService.lastSignUpEmail
      ?: ""
  )
  var gender by mutableStateOf(
    existingTech?.gender?.takeIf { it in GenderOptions } ?: ""
  )
  var ageText by mutableStateOf(
    existingTech?.age?.takeIf { it > 0L }?.toString() ?: ""
  )
  var profilePhotoData by mutableStateOf(existingTech?.profilePhotoData ?: "")
  var cnicNumber by mutableStateOf(existingVerify?.cnicNumber ?: "")

  private val initialCategory: ServiceCategory =
    ServiceCategories.byId(
      existingTech?.categoryId?.takeIf { it.isNotBlank() }
        ?: EmailAuthService.lastSignUpCategoryId?.takeIf { it.isNotBlank() }
        ?: "home_technical",
      categories,
    )

  // Category (selectable in Section A dropdown & synced with Step 2)
  var categoryId by mutableStateOf(initialCategory.id)
  var additionalCategoryIds by mutableStateOf(
    (existingTech?.additionalCategoryIds ?: emptyList())
      .map { ServiceCategories.byId(it, categories).id }
      .filter { it != initialCategory.id }
      .distinct()
  )
  var subcategory by mutableStateOf(
    existingTech?.subcategory
      ?.takeIf { stored ->
        stored.isNotBlank() && initialCategory.subcategories.any { it.equals(stored, ignoreCase = true) }
      }
      ?.let { stored ->
        initialCategory.subcategories.firstOrNull { it.equals(stored, ignoreCase = true) } ?: stored
      }
      ?: ServiceCategories.legacySubcategoryForId(existingTech?.categoryId)
      ?: initialCategory.subcategories.firstOrNull().orEmpty()
  )
  var professionalTitle by mutableStateOf(existingTech?.professionalTitle ?: "")
  var expertise by mutableStateOf(existingTech?.expertise ?: "")
  var yearsText by mutableStateOf((existingTech?.yearsExperience ?: 3L).toString())
  var qualification by mutableStateOf(existingTech?.qualification ?: "")
  var bio by mutableStateOf(existingTech?.bio ?: "")
  var portfolioImages by mutableStateOf(existingTech?.portfolioImages ?: emptyList())

  // Step 3: Location & Service Area
  var city by mutableStateOf(existingTech?.city?.ifBlank { "Karachi" } ?: "Karachi")
  var workingArea by mutableStateOf(
    existingTech?.workingArea?.ifBlank { null }
      ?: userProfile?.defaultArea?.ifBlank { null }
      ?: "Karachi"
  )
  var radiusKm by mutableFloatStateOf((existingTech?.serviceRadiusKm ?: 10L).toFloat())
  var preferredAreas by mutableStateOf(existingTech?.preferredAreas ?: emptyList())
  var customAreaInput by mutableStateOf("")
  var travelToCustomer by mutableStateOf(existingTech?.travelToCustomer ?: true)
  var lat by mutableDoubleStateOf(existingTech?.latitude ?: userCoordinates?.latitude ?: 0.0)
  var lng by mutableDoubleStateOf(existingTech?.longitude ?: userCoordinates?.longitude ?: 0.0)

  // Step 4: Charges & Availability (Section D)
  var visitCharge by mutableStateOf(editablePkrValue(existingTech?.visitCharge))
  var hourlyCharge by mutableStateOf(editablePkrValue(existingTech?.hourlyCharge))
  var dailyCharge by mutableStateOf(editablePkrValue(existingTech?.dailyCharge))
  var serviceChargeNote by mutableStateOf(existingTech?.serviceChargeNote ?: "")
  var workingDays by mutableStateOf(
    existingTech?.workingDays ?: listOf("Mon", "Tue", "Wed", "Thu", "Fri", "Sat")
  )
  var availabilityHours by mutableStateOf(
    existingTech?.availabilityHours ?: "08:00 AM - 08:00 PM"
  )
  var emergencyAvailable by mutableStateOf(existingTech?.emergencyAvailable ?: false)
  var availableNow by mutableStateOf(existingTech?.availableNow ?: true)
  var listed by mutableStateOf(existingTech?.listed ?: true)

  // Step 5: Documents & Consent
  var cnicPhotoData by mutableStateOf(existingVerify?.cnicPhotoData ?: "")
  var cnicBackPhotoData by mutableStateOf(existingVerify?.cnicBackPhotoData ?: "")
  var certificatePhotoData by mutableStateOf(existingVerify?.certificatePhotoData ?: "")
  var serviceProviderAgreementAccepted by mutableStateOf(existingTech?.serviceProviderAgreementAccepted ?: false)
  var codeOfConductAccepted by mutableStateOf(existingTech?.codeOfConductAccepted ?: false)
  var termsAccepted by mutableStateOf(existingTech?.termsAccepted ?: false)
  var privacyPolicyAccepted by mutableStateOf(existingTech?.privacyPolicyAccepted ?: false)
  var verificationConsent by mutableStateOf(existingTech?.verificationConsent ?: false)
  var selectedAgreementLang by mutableStateOf("en_ur")

  fun selectCategory(cat: ServiceCategory) {
    val previousSub = subcategory
    categoryId = cat.id
    additionalCategoryIds = additionalCategoryIds.filter { it != cat.id }
    val nextSub =
      cat.subcategories.firstOrNull { it.equals(previousSub, ignoreCase = true) }
        ?: cat.subcategories.firstOrNull().orEmpty()
    subcategory = nextSub

    val allKnownCategoryAndSubNames =
      ServiceCategories.defaults.flatMap { listOf(it.name) + it.subcategories }
    if (
      professionalTitle.isBlank() ||
        professionalTitle.equals(previousSub, ignoreCase = true) ||
        allKnownCategoryAndSubNames.any { it.equals(professionalTitle.trim(), ignoreCase = true) }
    ) {
      professionalTitle = nextSub.ifBlank { cat.name }
    }
    if (
      expertise.isBlank() ||
        expertise.equals(previousSub, ignoreCase = true) ||
        allKnownCategoryAndSubNames.any { it.equals(expertise.trim(), ignoreCase = true) }
    ) {
      expertise = nextSub.ifBlank { cat.name }
    }
    validationError = null
  }

  fun selectSubcategory(sub: String) {
    val previousSub = subcategory
    subcategory = sub
    val allKnownSubNames = ServiceCategories.defaults.flatMap { it.subcategories }
    if (
      professionalTitle.isBlank() ||
        professionalTitle.equals(previousSub, ignoreCase = true) ||
        allKnownSubNames.any { it.equals(professionalTitle.trim(), ignoreCase = true) }
    ) {
      professionalTitle = sub
    }
    if (
      expertise.isBlank() ||
        expertise.equals(previousSub, ignoreCase = true) ||
        allKnownSubNames.any { it.equals(expertise.trim(), ignoreCase = true) }
    ) {
      expertise = sub
    }
    validationError = null
  }

  fun validateQuickUpdate(): String? =
    when {
      categoryId.trim().isEmpty() -> "Please select a service category."
      fullName.trim().length < 2 -> "Enter your full name (at least 2 characters)."
      contactPhone.trim().length < 5 -> "Enter a valid mobile number (e.g. +92300...)."
      ageText.isNotBlank() && (ageText.toLongOrNull() !in 14L..100L) ->
        "Enter a valid age between 14 and 100."
      else -> null
    }

  fun validateStep(step: Int): String? =
    when (step) {
      0 ->
        when {
          categoryId.trim().isEmpty() -> "Please select a service category."
          fullName.trim().length < 2 -> "Enter your full name (at least 2 characters)."
          contactPhone.trim().length < 5 -> "Enter a valid mobile number (e.g. +92300...)."
          profilePhotoData.isBlank() -> "Please upload or capture your profile photograph."
          gender !in GenderOptions -> "Please select your gender (Male or Female)."
          ageText.isNotBlank() && (ageText.toLongOrNull() !in 14L..100L) ->
            "Enter a valid age between 14 and 100."
          else -> null
        }
      1 ->
        when {
          categoryId.trim().isEmpty() -> "Please select a main category."
          subcategory.trim().length < 2 -> "Please select or enter a subcategory."
          professionalTitle.trim().length < 2 -> "Enter your professional title."
          expertise.trim().length < 2 -> "Select or enter your skills & expertise."
          yearsText.toLongOrNull() == null -> "Enter your years of experience."
          bio.trim().length < 5 -> "Enter your work description (at least 5 characters)."
          else -> null
        }
      2 ->
        when {
          city.trim().length < 2 -> "Select or enter your current city."
          workingArea.trim().length < 2 -> "Enter your area or town (e.g. Gulshan-e-Iqbal)."
          lat == 0.0 && lng == 0.0 -> "Tap 'Detect Current Location' to pin your GPS coordinates."
          radiusKm < 1f -> "Select your service coverage radius."
          else -> null
        }
      3 ->
        when {
          visitCharge.trim().isEmpty() -> "Enter your visiting charges in PKR (e.g. 500)."
          workingDays.isEmpty() -> "Select at least one working day."
          availabilityHours.trim().length < 2 -> "Select your working hours."
          else -> null
        }
      4 ->
        when {
          !serviceProviderAgreementAccepted -> "Please read and accept the Service Provider Agreement."
          !codeOfConductAccepted -> "Please read and accept the Provider Code of Conduct."
          !termsAccepted -> "Please read and accept Terms & Conditions to register."
          !privacyPolicyAccepted -> "Please read and accept the Privacy Policy."
          !verificationConsent -> "Please confirm identity verification consent."
          else -> null
        }
      else -> null
    }

  fun firstInvalidStep(): Int? {
    for (s in 0..4) {
      if (validateStep(s) != null) return s
    }
    return null
  }

  fun toRegistrationInput(
    selectedCategory: ServiceCategory,
    isPhoneVerified: Boolean,
    userCoordinates: Coordinates?,
  ): TechnicianRegistrationInput {
    val finalLat = if (lat != 0.0) lat else (userCoordinates?.latitude ?: 0.0)
    val finalLng = if (lng != 0.0) lng else (userCoordinates?.longitude ?: 0.0)
    val resolvedSub = subcategory.trim().ifBlank { selectedCategory.subcategories.firstOrNull().orEmpty() }
    val resolvedTitle = professionalTitle.trim().ifBlank { resolvedSub.ifBlank { selectedCategory.name } }
    val resolvedExpertise = expertise.trim().ifBlank { resolvedSub.ifBlank { selectedCategory.name } }
    val resolvedArea = workingArea.trim().ifBlank { city.trim().ifBlank { "Karachi" } }
    val resolvedHours = availabilityHours.trim().ifBlank { "09:00 AM - 07:00 PM" }
    return TechnicianRegistrationInput(
      fullName = fullName,
      email = email,
      gender = gender,
      age = ageText.trim().toLongOrNull()?.coerceIn(0L, 120L) ?: 0L,
      categoryId = selectedCategory.id,
      additionalCategoryIds = additionalCategoryIds.filter { it != selectedCategory.id },
      subcategory = resolvedSub,
      professionalTitle = resolvedTitle,
      expertise = resolvedExpertise,
      bio = bio,
      qualification = qualification,
      yearsExperience = (yearsText.toLongOrNull() ?: 1L).coerceIn(0L, 70L),
      contactPhone = contactPhone,
      phoneVerified = isPhoneVerified,
      visitCharge = normalizePkrForSave(visitCharge),
      hourlyCharge = normalizePkrForSave(hourlyCharge),
      dailyCharge = normalizePkrForSave(dailyCharge),
      serviceChargeNote = serviceChargeNote,
      workingDays = workingDays.ifEmpty { listOf("Mon", "Tue", "Wed", "Thu", "Fri", "Sat") },
      availabilityHours = resolvedHours,
      emergencyAvailable = emergencyAvailable,
      city = city.trim().ifBlank { "Karachi" },
      workingArea = resolvedArea,
      preferredAreas = preferredAreas,
      travelToCustomer = travelToCustomer,
      serviceRadiusKm = radiusKm.roundToLong().coerceIn(1L, 200L),
      availableNow = availableNow,
      listed = listed,
      termsAccepted = termsAccepted,
      serviceProviderAgreementAccepted = serviceProviderAgreementAccepted,
      codeOfConductAccepted = codeOfConductAccepted,
      privacyPolicyAccepted = privacyPolicyAccepted,
      providerAgreementVersion = SkillConnectPlatformInfo.PROVIDER_AGREEMENT_VERSION,
      codeOfConductVersion = SkillConnectPlatformInfo.PROVIDER_CODE_OF_CONDUCT_VERSION,
      acceptedDocLanguage = selectedAgreementLang,
      verificationConsent = verificationConsent,
      profilePhotoData = profilePhotoData,
      portfolioImages = portfolioImages,
      cnicNumber = cnicNumber,
      cnicPhotoData = cnicPhotoData,
      cnicBackPhotoData = cnicBackPhotoData,
      certificatePhotoData = certificatePhotoData,
      latitude = finalLat,
      longitude = finalLng,
    )
  }

  private fun editablePkrValue(stored: String?): String =
    stored
      ?.trim()
      ?.replace(Regex("^(PKR|Rs\\.?)\\s*", RegexOption.IGNORE_CASE), "")
      ?.trim()
      .orEmpty()

  private fun normalizePkrForSave(raw: String): String {
    val trimmed = raw.trim()
    if (trimmed.isEmpty()) return ""
    return if (trimmed.startsWith("PKR", ignoreCase = true) || trimmed.startsWith("Rs", ignoreCase = true)) {
      trimmed
    } else {
      "PKR $trimmed"
    }
  }
}

@Composable
fun rememberProWizardState(
  existingTech: TechnicianProfile?,
  existingVerify: ProviderVerificationDoc?,
  categories: List<ServiceCategory>,
  userProfile: UserProfile?,
  userCoordinates: Coordinates?,
): ProWizardState {
  val state =
    remember(existingTech?.userId, existingVerify?.userId) {
      ProWizardState(
        existingTech = existingTech,
        existingVerify = existingVerify,
        categories = categories,
        userProfile = userProfile,
        userCoordinates = userCoordinates,
      )
    }
  return state
}
