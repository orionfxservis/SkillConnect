package com.example.ui.screens

import android.content.Intent
import android.net.Uri
import android.util.Base64
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.collectIsDraggedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.GenericShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.automirrored.rounded.MenuBook
import androidx.compose.material.icons.outlined.Air
import androidx.compose.material.icons.outlined.Build
import androidx.compose.material.icons.outlined.ElectricBolt
import androidx.compose.material.icons.outlined.GridView
import androidx.compose.material.icons.outlined.Hardware
import androidx.compose.material.icons.outlined.ImagesearchRoller
import androidx.compose.material.icons.outlined.LocalFireDepartment
import androidx.compose.material.icons.outlined.Notifications
import androidx.compose.material.icons.outlined.Settings
import androidx.compose.material.icons.rounded.Call
import androidx.compose.material.icons.rounded.ChevronLeft
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.GpsFixed
import androidx.compose.material.icons.rounded.KeyboardArrowDown
import androidx.compose.material.icons.rounded.LocationOn
import androidx.compose.material.icons.rounded.MyLocation
import androidx.compose.material.icons.rounded.Payments
import androidx.compose.material.icons.rounded.Radar
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.Star
import androidx.compose.material.icons.rounded.Verified
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Badge
import androidx.compose.material3.BadgedBox
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.AsyncImage
import coil.decode.SvgDecoder
import coil.request.ImageRequest
import com.example.R
import com.example.data.ImageEncodingHelper
import java.net.URLDecoder
import com.example.data.LocationHelper
import com.example.model.BookingStatus
import com.example.model.Coordinates
import com.example.model.PromoBannerEntity
import com.example.model.ServiceBooking
import com.example.model.ServiceCategories
import com.example.model.ServiceCategory
import com.example.model.SubscriptionFeatureFlags
import com.example.model.TechnicianProfile
import com.example.model.UiState
import com.example.model.UserProfile
import com.example.ui.TechnicianWithDistance
import com.example.ui.theme.AuthLoginBlue
import com.example.ui.theme.BrandMint
import com.example.ui.theme.CategoryTileBg
import com.example.ui.theme.CategoryTileBorder
import com.example.ui.theme.DeepTeal
import com.example.ui.theme.DeepTealDark
import com.example.ui.theme.EmeraldContainer
import com.example.ui.theme.EmeraldLive
import com.example.ui.theme.LightBackground
import com.example.ui.theme.OnEmeraldContainer
import com.example.ui.theme.greenThemeTextFieldColors
import com.example.ui.theme.StarGold
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

private val HeaderCurveShape =
  GenericShape { size, _ ->
    val curveDepth = size.height * 0.085f
    moveTo(0f, 0f)
    lineTo(size.width, 0f)
    lineTo(size.width, size.height - curveDepth)
    quadraticTo(size.width * 0.5f, size.height + curveDepth * 0.75f, 0f, size.height - curveDepth)
    close()
  }

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun DiscoverScreen(
  techniciansState: UiState<List<TechnicianWithDistance>>,
  myTechnicianState: UiState<TechnicianProfile?>,
  bookingsState: UiState<List<ServiceBooking>>,
  userProfile: UserProfile?,
  guestArea: String = "Karachi, Sindh",
  categories: List<ServiceCategory>,
  userCoordinates: Coordinates?,
  hasLocationPermission: Boolean,
  selectedCategoryId: String?,
  selectedSubcategory: String?,
  availableOnly: Boolean,
  verifiedOnly: Boolean,
  searchQuery: String,
  onRequestLocation: () -> Unit,
  onSaveArea: (String) -> Unit,
  onSelectCategory: (String?) -> Unit,
  onSelectSubcategory: (String?) -> Unit,
  onToggleAvailableOnly: () -> Unit,
  onToggleVerifiedOnly: () -> Unit,
  onSearchQueryChange: (String) -> Unit,
  onOpenTechnician: (String) -> Unit,
  onOpenCategory: (String) -> Unit = onSelectCategory,
  onOpenPriorityService: (String, String) -> Unit = { categoryId, _ -> onOpenCategory(categoryId) },
  onOpenMap: () -> Unit,
  onOpenProHub: () -> Unit,
  onOpenBooking: (String) -> Unit,
  onOpenSubscription: () -> Unit = {},
  banners: List<PromoBannerEntity> = emptyList(),
  registeredSkillPersonsCount: Int = 0,
  isSignedIn: Boolean = false,
  isRegistered: Boolean = false,
  onOpenAuthAction: () -> Unit = {},
  modifier: Modifier = Modifier,
) {
  val context = LocalContext.current
  val scope = rememberCoroutineScope()
  val discoverListState = rememberLazyListState()
  var showLocationDialog by remember { mutableStateOf(false) }
  var showNotificationsSheet by remember { mutableStateOf(false) }
  var showIntroGuideDialog by remember { mutableStateOf(false) }

  val isEnrolled = (myTechnicianState as? UiState.Success)?.data != null
  val activeBookings =
    (bookingsState as? UiState.Success)?.data?.filter {
      it.bookingStatus !in setOf(BookingStatus.COMPLETED, BookingStatus.CANCELLED)
    } ?: emptyList()

  val orderedCategories =
    remember(categories) {
      categories.sortedWith(compareBy<ServiceCategory> { it.sortOrder }.thenBy { it.name })
    }

  val defaultHomeSlides =
    remember(isEnrolled, orderedCategories) {
      val firstCategoryId = orderedCategories.firstOrNull()?.id ?: "home_technical"
      listOf(
        HeroBannerSlideUi(
          eyebrow = "",
          title = "Skilled Help.\nJust a Tap Away!",
          subtitle = "Find verified professionals\nnear your location",
          ctaLabel = "Explore Now",
          drawableRes = R.drawable.img_hero_technician,
          ctaAction = "cat:$firstCategoryId",
        ),
        HeroBannerSlideUi(
          eyebrow = "",
          title = if (isEnrolled) "Manage Your\nPro Dispatch!" else "Are You a\nSkilled Pro?",
          subtitle =
            if (isEnrolled) "Share live GPS & accept\nnearby client requests"
            else "Enroll free & grow your\nlocal service bookings",
          ctaLabel = if (isEnrolled) "Open Pro Hub" else "Join Pro Hub",
          drawableRes = R.drawable.img_hero_technician,
          ctaAction = "prohub",
        ),
        HeroBannerSlideUi(
          eyebrow = "",
          title = "Live GPS\nDispatch Radar",
          subtitle = "Track available pros near you\nwith zero payment gates",
          ctaLabel = "Open Map",
          drawableRes = R.drawable.img_hero_dispatch,
          ctaAction = "map",
        ),
      )
    }

  val homeSlides =
    remember(banners, defaultHomeSlides) {
      val remoteHome =
        banners
          .filter { it.active && it.placement.equals("HOME", ignoreCase = true) }
          .sortedWith(compareBy<PromoBannerEntity> { it.sortOrder }.thenBy { it.bannerId.ifBlank { it.id } })
      if (remoteHome.isEmpty()) {
        defaultHomeSlides
      } else {
        remoteHome.mapIndexed { idx, entity ->
          val fallback = defaultHomeSlides[idx % defaultHomeSlides.size]
          HeroBannerSlideUi(
            eyebrow = entity.eyebrow.trim(),
            title = entity.headline.ifBlank { fallback.title },
            subtitle = entity.description.ifBlank { fallback.subtitle },
            ctaLabel = entity.ctaLabel.ifBlank { fallback.ctaLabel },
            drawableRes = resolvePromoDrawableRes(entity.imageData, fallback.drawableRes),
            imageData = entity.imageData,
            ctaAction = entity.ctaAction.ifBlank { fallback.ctaAction },
          )
        }
      }
    }

  val pagerState = rememberPagerState(pageCount = { homeSlides.size })
  val isBannerDragged by pagerState.interactionSource.collectIsDraggedAsState()
  val currentBannerDragged by rememberUpdatedState(isBannerDragged)
  var lastBannerInteractionMs by remember { mutableLongStateOf(System.currentTimeMillis()) }

  LaunchedEffect(homeSlides.size) {
    if (homeSlides.isNotEmpty() && pagerState.currentPage >= homeSlides.size) {
      pagerState.scrollToPage(0)
    }
  }

  LaunchedEffect(isBannerDragged) {
    if (isBannerDragged) {
      lastBannerInteractionMs = System.currentTimeMillis()
    }
  }

  LaunchedEffect(pagerState, homeSlides.size, searchQuery.isBlank()) {
    if (homeSlides.size <= 1 || searchQuery.isNotBlank()) return@LaunchedEffect
    while (true) {
      delay(400L)
      val now = System.currentTimeMillis()
      if (currentBannerDragged || pagerState.isScrollInProgress) {
        lastBannerInteractionMs = now
        continue
      }
      if (now - lastBannerInteractionMs >= 4000L) {
        val nextPage = (pagerState.currentPage + 1) % homeSlides.size
        pagerState.animateScrollToPage(nextPage)
        lastBannerInteractionMs = System.currentTimeMillis()
      }
    }
  }

  Box(modifier = modifier.fillMaxSize().background(LightBackground)) {
    Column(
      modifier = Modifier.fillMaxSize().widthIn(max = 760.dp).align(Alignment.TopCenter),
    ) {
      // Fixed Curved Emerald-Teal Top Header (bleeds edge-to-edge under status bar)
      CurvedBrandHeader(
        areaLabel =
          userProfile?.defaultArea?.takeIf { it.isNotBlank() }
            ?: guestArea.ifBlank {
              if (userCoordinates != null) "Current GPS Area" else "Karachi, Sindh"
            },
        hasGps = userCoordinates != null,
        notificationCount = activeBookings.size,
        isSignedIn = isSignedIn,
        isRegistered = isRegistered,
        searchQuery = searchQuery,
        onSearchQueryChange = onSearchQueryChange,
        onOpenLocationPicker = { showLocationDialog = true },
        onRequestLocation = onRequestLocation,
        onOpenNotifications = { showNotificationsSheet = true },
        onOpenAuthAction = onOpenAuthAction,
      )

      if (searchQuery.isNotBlank()) {
        // Scrollable Search Results when actively searching
        LazyColumn(
          modifier = Modifier.fillMaxWidth().weight(1f),
          contentPadding = PaddingValues(bottom = 20.dp),
        ) {
          item {
            Row(
              modifier =
                Modifier.fillMaxWidth()
                  .padding(start = 16.dp, end = 16.dp, top = 8.dp, bottom = 6.dp),
              horizontalArrangement = Arrangement.SpaceBetween,
              verticalAlignment = Alignment.CenterVertically,
            ) {
              Text(
                text = "Matching Professionals",
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.onBackground,
              )
              TextButton(onClick = { onSearchQueryChange("") }) {
                Text("Clear", color = DeepTeal)
              }
            }
          }

          when (techniciansState) {
            is UiState.Loading -> {
              item {
                Box(
                  modifier = Modifier.fillMaxWidth().padding(vertical = 32.dp),
                  contentAlignment = Alignment.Center,
                ) {
                  CircularProgressIndicator()
                }
              }
            }
            is UiState.Error -> {
              item {
                ErrorCard(
                  message = techniciansState.message,
                  modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp),
                )
              }
            }
            is UiState.Success -> {
              val list = techniciansState.data
              if (list.isEmpty()) {
                item {
                  EmptyDirectoryCard(
                    hasFilters = true,
                    onResetFilters = {
                      onSelectCategory(null)
                      if (availableOnly) onToggleAvailableOnly()
                      if (verifiedOnly) onToggleVerifiedOnly()
                      onSearchQueryChange("")
                    },
                    onOpenProHub = onOpenProHub,
                    modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp),
                  )
                }
              } else {
                items(list, key = { it.technician.userId }) { item ->
                  TechnicianDirectoryCard(
                    entry = item,
                    categories = categories,
                    onCallClick = {
                      runCatching {
                        val dialIntent =
                          Intent(Intent.ACTION_DIAL).apply {
                            data = Uri.parse("tel:${item.technician.contactPhone}")
                          }
                        context.startActivity(dialIntent)
                      }
                    },
                    onBookClick = { onOpenTechnician(item.technician.userId) },
                    modifier = Modifier.padding(horizontal = 16.dp, vertical = 6.dp),
                  )
                }
              }
            }
          }
        }
      } else {
        // Scrollable Home Discovery: Intro Guide, Registered Count, 7 Priority Services + مزید سروسز, and 11 Main Categories
        LazyColumn(
          state = discoverListState,
          modifier = Modifier.fillMaxWidth().weight(1f),
          contentPadding = PaddingValues(top = 6.dp, bottom = 6.dp),
          verticalArrangement = Arrangement.spacedBy(6.dp),
        ) {
          item(key = "intro_guide") {
            // Prominent Bilingual Introductory Guide Button (English & Urdu)
            Surface(
              onClick = { showIntroGuideDialog = true },
              shape = RoundedCornerShape(12.dp),
              color = Color(0xFFFFFBEB),
              border = BorderStroke(1.dp, Color(0xFFF59E0B).copy(alpha = 0.55f)),
              shadowElevation = 1.dp,
              modifier =
                Modifier.fillMaxWidth()
                  .padding(horizontal = 16.dp)
                  .testTag("introductory_guide_button"),
            ) {
              Row(
                modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 5.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
              ) {
                Row(
                  verticalAlignment = Alignment.CenterVertically,
                  horizontalArrangement = Arrangement.spacedBy(8.dp),
                  modifier = Modifier.weight(1f),
                ) {
                  Icon(
                    imageVector = Icons.AutoMirrored.Rounded.MenuBook,
                    contentDescription = "Introductory Guide",
                    tint = Color(0xFFB45309),
                    modifier = Modifier.size(18.dp),
                  )
                  Text(
                    text = "Introductory Guide • تعارفی رہنما",
                    style = MaterialTheme.typography.labelLarge,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF78350F),
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                  )
                }
                Spacer(modifier = Modifier.width(8.dp))
                Surface(
                  shape = RoundedCornerShape(50),
                  color = DeepTeal,
                ) {
                  Row(
                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp),
                  ) {
                    Text(
                      text = "Read • پڑھیں",
                      fontSize = 11.sp,
                      fontWeight = FontWeight.Bold,
                      color = Color.White,
                      maxLines = 1,
                      softWrap = false,
                    )
                    Icon(
                      imageVector = Icons.AutoMirrored.Rounded.ArrowForward,
                      contentDescription = null,
                      tint = Color.White,
                      modifier = Modifier.size(13.dp),
                    )
                  }
                }
              }
            }
          }

          item(key = "registered_pros_badge") {
            Surface(
              shape = RoundedCornerShape(12.dp),
              color = EmeraldContainer,
              border = BorderStroke(1.dp, DeepTeal.copy(alpha = 0.16f)),
              modifier =
                Modifier.fillMaxWidth()
                  .padding(horizontal = 16.dp)
                  .testTag("registered_skill_persons_badge"),
            ) {
              Row(
                modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 5.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
              ) {
                Row(
                  verticalAlignment = Alignment.CenterVertically,
                  horizontalArrangement = Arrangement.spacedBy(8.dp),
                ) {
                  Icon(
                    imageVector = Icons.Rounded.Verified,
                    contentDescription = null,
                    tint = DeepTeal,
                    modifier = Modifier.size(18.dp),
                  )
                  Text(
                    text = "Registered Skill Persons",
                    style = MaterialTheme.typography.labelLarge,
                    fontWeight = FontWeight.Bold,
                    color = OnEmeraldContainer,
                  )
                }
                Surface(
                  shape = RoundedCornerShape(50),
                  color = DeepTeal,
                ) {
                  Text(
                    text = registeredSkillPersonsCount.toString(),
                    style = MaterialTheme.typography.labelLarge,
                    fontWeight = FontWeight.ExtraBold,
                    color = Color.White,
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 3.dp),
                  )
                }
              }
            }
          }

          item(key = "priority_services_section") {
            PriorityServicesSection(
              onSelectPriorityService = { shortcut ->
                onOpenPriorityService(shortcut.categoryId, shortcut.subcategory)
              },
              onExploreMoreServices = {
                scope.launch { discoverListState.animateScrollToItem(3) }
              },
              modifier = Modifier.padding(horizontal = 16.dp, vertical = 2.dp),
            )
          }

          item(key = "all_categories_header") {
            Row(
              modifier =
                Modifier.fillMaxWidth()
                  .padding(start = 16.dp, end = 16.dp, top = 2.dp)
                  .testTag("all_categories_header"),
              horizontalArrangement = Arrangement.SpaceBetween,
              verticalAlignment = Alignment.CenterVertically,
            ) {
              Surface(
                shape = RoundedCornerShape(50),
                color = EmeraldContainer,
              ) {
                Text(
                  text = "${orderedCategories.size} کیٹیگریز",
                  style = MaterialTheme.typography.labelMedium,
                  fontWeight = FontWeight.SemiBold,
                  color = OnEmeraldContainer,
                  modifier = Modifier.padding(horizontal = 10.dp, vertical = 3.dp),
                )
              }
              Text(
                text = "تمام سروس کیٹیگریز",
                style = MaterialTheme.typography.titleMedium,
                fontSize = 15.5.sp,
                fontWeight = FontWeight.Bold,
                color = Color(0xFF0F172A),
                textAlign = TextAlign.End,
              )
            }
          }

          items(
            items = orderedCategories,
            key = { it.id },
          ) { cat ->
            MainCategoryListCard(
              category = cat,
              selected = selectedCategoryId == cat.id,
              onClick = { onOpenCategory(cat.id) },
              modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp),
            )
          }
        }

        // Fixed Hero Banner Carousel + Dot Indicators at the bottom of Categories
        Column(modifier = Modifier.padding(top = 2.dp, bottom = 5.dp)) {
          HorizontalPager(
            state = pagerState,
            contentPadding = PaddingValues(horizontal = 16.dp),
            pageSpacing = 12.dp,
            userScrollEnabled = homeSlides.size > 1,
            modifier = Modifier.fillMaxWidth().height(128.dp).testTag("home_promo_pager"),
          ) { page ->
            val slide = homeSlides[page]
            HeroPromoSlide(
              eyebrow = slide.eyebrow,
              title = slide.title,
              subtitle = slide.subtitle,
              ctaLabel = slide.ctaLabel,
              drawableRes = slide.drawableRes,
              imageData = slide.imageData,
              onCtaClick = {
                lastBannerInteractionMs = System.currentTimeMillis()
                val action = slide.ctaAction.trim().lowercase()
                when {
                  action == "map" -> onOpenMap()
                  action == "prohub" -> onOpenProHub()
                  action == "subscription" ->
                    if (SubscriptionFeatureFlags.PRO_PLAN_ENABLED) onOpenSubscription()
                    else onOpenCategory(orderedCategories.firstOrNull()?.id ?: "home_technical")
                  action.startsWith("cat:") ->
                    onOpenCategory(action.removePrefix("cat:").ifBlank { "home_technical" })
                  else -> onOpenCategory(orderedCategories.firstOrNull()?.id ?: "home_technical")
                }
              },
            )
          }

          Spacer(modifier = Modifier.height(6.dp))

          // Carousel Page Indicator Dots
          Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.Center,
            verticalAlignment = Alignment.CenterVertically,
          ) {
            repeat(homeSlides.size) { index ->
              val selected = pagerState.currentPage == index
              Box(
                modifier =
                  Modifier.padding(horizontal = 4.dp)
                    .size(width = if (selected) 10.dp else 8.dp, height = 8.dp)
                    .clip(CircleShape)
                    .background(
                      if (selected) DeepTeal else MaterialTheme.colorScheme.outline
                    )
                    .clickable {
                      lastBannerInteractionMs = System.currentTimeMillis()
                      scope.launch { pagerState.animateScrollToPage(index) }
                    }
                    .testTag("home_promo_dot_${index + 1}")
              )
            }
          }
        }
      }
    }
  }


  // Area / City Quick Picker Dialog
  if (showLocationDialog) {
    val activeArea = userProfile?.defaultArea?.takeIf { it.isNotBlank() } ?: guestArea
    var areaDraft by remember(activeArea) {
      mutableStateOf(activeArea)
    }
    AlertDialog(
      onDismissRequest = { showLocationDialog = false },
      title = { Text("Your Service Area") },
      text = {
        Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
          Text(
            text = "Set your neighborhood or city to discover nearby technicians.",
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
          )
          OutlinedTextField(
            value = areaDraft,
            onValueChange = { areaDraft = it },
            label = { Text("City / Area (e.g. Clifton, Karachi)") },
            singleLine = true,
            shape = RoundedCornerShape(12.dp),
            colors = greenThemeTextFieldColors(),
            modifier = Modifier.fillMaxWidth().testTag("location_area_input"),
          )
          OutlinedButton(
            onClick = {
              onRequestLocation()
              showLocationDialog = false
            },
            shape = RoundedCornerShape(12.dp),
            modifier = Modifier.fillMaxWidth(),
          ) {
            Icon(Icons.Rounded.MyLocation, contentDescription = null, modifier = Modifier.size(18.dp))
            Spacer(Modifier.width(8.dp))
            Text("Use Current Device GPS")
          }
        }
      },
      confirmButton = {
        Button(
          onClick = {
            if (areaDraft.trim().isNotEmpty()) {
              onSaveArea(areaDraft.trim())
            }
            showLocationDialog = false
          }
        ) {
          Text("Save Area")
        }
      },
      dismissButton = {
        TextButton(onClick = { showLocationDialog = false }) { Text("Cancel") }
      },
    )
  }

  // Active Booking Notifications Bottom Sheet
  if (showNotificationsSheet) {
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    ModalBottomSheet(
      onDismissRequest = { showNotificationsSheet = false },
      sheetState = sheetState,
    ) {
      Column(
        modifier = Modifier.fillMaxWidth().padding(horizontal = 18.dp).padding(bottom = 26.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp),
      ) {
        Text(
          text = "Live Dispatch Updates",
          style = MaterialTheme.typography.titleLarge,
          fontWeight = FontWeight.Bold,
        )
        if (activeBookings.isEmpty()) {
          Text(
            text = "No active dispatch requests right now. Book any nearby technician to track live status here.",
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
          )
        } else {
          activeBookings.forEach { booking ->
            Surface(
              shape = RoundedCornerShape(14.dp),
              color = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.6f),
              modifier =
                Modifier.fillMaxWidth()
                  .clip(RoundedCornerShape(14.dp))
                  .clickable {
                    showNotificationsSheet = false
                    onOpenBooking(booking.id)
                  },
            ) {
              Row(
                modifier = Modifier.padding(12.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
              ) {
                Column(modifier = Modifier.weight(1f)) {
                  Text(booking.serviceTitle, style = MaterialTheme.typography.titleSmall)
                  Text(
                    text = "${booking.technicianName} • ${booking.bookingStatus.label}",
                    style = MaterialTheme.typography.bodySmall,
                    color = DeepTeal,
                  )
                }
                Icon(Icons.AutoMirrored.Rounded.ArrowForward, contentDescription = null, tint = DeepTeal)
              }
            }
          }
        }
      }
    }
  }

  // Bilingual Introductory Guide Dialog (English & Urdu)
  if (showIntroGuideDialog) {
    IntroductoryGuideDialog(onDismiss = { showIntroGuideDialog = false })
  }
}

@Composable
private fun CurvedBrandHeader(
  areaLabel: String,
  hasGps: Boolean,
  notificationCount: Int,
  isSignedIn: Boolean,
  isRegistered: Boolean,
  searchQuery: String,
  onSearchQueryChange: (String) -> Unit,
  onOpenLocationPicker: () -> Unit,
  onRequestLocation: () -> Unit,
  onOpenNotifications: () -> Unit,
  onOpenAuthAction: () -> Unit,
) {
  Box(
    modifier =
      Modifier.fillMaxWidth()
        .clip(HeaderCurveShape)
        .background(
          Brush.linearGradient(
            colors = listOf(Color(0xFF032D22), Color(0xFF064835), Color(0xFF0D7A44))
          )
        )
  ) {
    // Rich sweeping emerald wave on bottom-right matching SkillConnect brand banner
    Canvas(modifier = Modifier.matchParentSize()) {
      val backWave =
        Path().apply {
          moveTo(size.width * 0.25f, size.height)
          quadraticTo(
            size.width * 0.68f,
            size.height * 0.40f,
            size.width,
            size.height * 0.44f,
          )
          lineTo(size.width, size.height)
          close()
        }
      drawPath(path = backWave, color = Color(0xFF1AA653).copy(alpha = 0.45f))

      val frontWave =
        Path().apply {
          moveTo(0f, size.height * 0.88f)
          quadraticTo(
            size.width * 0.56f,
            size.height * 0.62f,
            size.width,
            size.height * 0.82f,
          )
          lineTo(size.width, size.height)
          lineTo(0f, size.height)
          close()
        }
      drawPath(path = frontWave, color = Color(0xFF28C365).copy(alpha = 0.36f))
    }

    Column(
      modifier =
        Modifier.fillMaxWidth()
          .statusBarsPadding()
          .padding(start = 14.dp, end = 12.dp, top = 4.dp, bottom = 16.dp),
      verticalArrangement = Arrangement.spacedBy(7.dp),
    ) {
      // Brand Row (Logo on left + SkillConnect name) + Register Now / Login Pill + Notification Bell
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically,
      ) {
        Row(
          verticalAlignment = Alignment.CenterVertically,
          modifier = Modifier.weight(1f),
        ) {
          SkillConnectLogoMark(modifier = Modifier.size(44.dp))
          Spacer(modifier = Modifier.width(8.dp))
          Column(modifier = Modifier.weight(1f, fill = false)) {
            Text(
              text =
                buildAnnotatedString {
                  withStyle(SpanStyle(color = Color.White, fontWeight = FontWeight.Bold)) {
                    append("Skill")
                  }
                  withStyle(SpanStyle(color = StarGold, fontWeight = FontWeight.Bold)) {
                    append("Connect")
                  }
                },
              fontSize = 21.sp,
              lineHeight = 24.sp,
              maxLines = 1,
              overflow = TextOverflow.Ellipsis,
            )
            Text(
              text = "Find • Hire • Get It Done",
              fontSize = 11.sp,
              lineHeight = 14.sp,
              color = Color.White.copy(alpha = 0.9f),
              maxLines = 1,
              overflow = TextOverflow.Ellipsis,
            )
          }
        }

        Spacer(modifier = Modifier.width(6.dp))

        Row(
          verticalAlignment = Alignment.CenterVertically,
          horizontalArrangement = Arrangement.spacedBy(2.dp),
        ) {
          val (authLabel, authBg, authBorder) =
            when {
              isSignedIn ->
                Triple(
                  "Connected",
                  AuthLoginBlue,
                  Color(0xFF93C5FD).copy(alpha = 0.8f),
                )
              isRegistered ->
                Triple(
                  "Login",
                  Color(0xFF27B75E),
                  BrandMint.copy(alpha = 0.65f),
                )
              else ->
                Triple(
                  "Register Now",
                  Color(0xFFDC2626),
                  Color(0xFFFCA5A5).copy(alpha = 0.75f),
                )
            }

          Surface(
            onClick = onOpenAuthAction,
            shape = RoundedCornerShape(50),
            color = authBg,
            border = BorderStroke(width = 1.dp, color = authBorder),
            shadowElevation = 2.dp,
            modifier = Modifier.testTag("header_auth_action_button"),
          ) {
            Text(
              text = authLabel,
              color = Color.White,
              fontSize = 12.sp,
              fontWeight = FontWeight.Bold,
              maxLines = 1,
              softWrap = false,
              modifier = Modifier.padding(horizontal = 12.dp, vertical = 7.dp),
            )
          }

          IconButton(
            onClick = onOpenNotifications,
            modifier = Modifier.size(48.dp).testTag("notifications_button"),
          ) {
            BadgedBox(
              badge = {
                if (notificationCount > 0) {
                  Badge(containerColor = Color(0xFFEF4444), contentColor = Color.White) {
                    Text(notificationCount.toString())
                  }
                }
              }
            ) {
              Icon(
                imageVector = Icons.Outlined.Notifications,
                contentDescription = "Notifications",
                tint = Color.White,
                modifier = Modifier.size(26.dp),
              )
            }
          }
        }
      }

      // Location Selector Pill + Circular GPS Target Button
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically,
      ) {
        Surface(
          shape = RoundedCornerShape(50),
          color = Color.White,
          shadowElevation = 2.dp,
          modifier =
            Modifier.clip(RoundedCornerShape(50))
              .clickable(onClick = onOpenLocationPicker)
              .testTag("location_area_pill"),
        ) {
          Row(
            modifier = Modifier.padding(horizontal = 14.dp, vertical = 9.dp),
            verticalAlignment = Alignment.CenterVertically,
          ) {
            Icon(
              imageVector = Icons.Rounded.LocationOn,
              contentDescription = null,
              tint = EmeraldLive,
              modifier = Modifier.size(18.dp),
            )
            Spacer(modifier = Modifier.width(6.dp))
            Text(
              text = areaLabel,
              style = MaterialTheme.typography.labelLarge,
              color = Color(0xFF0F172A),
              maxLines = 1,
              overflow = TextOverflow.Ellipsis,
              modifier = Modifier.widthIn(max = 220.dp),
            )
            Spacer(modifier = Modifier.width(4.dp))
            Icon(
              imageVector = Icons.Rounded.KeyboardArrowDown,
              contentDescription = "Change area",
              tint = Color(0xFF334155),
              modifier = Modifier.size(18.dp),
            )
          }
        }

        Surface(
          shape = CircleShape,
          color = Color.White,
          shadowElevation = 2.dp,
          modifier =
            Modifier.size(44.dp)
              .clip(CircleShape)
              .clickable(onClick = onRequestLocation)
              .testTag("gps_status_pill"),
        ) {
          Box(contentAlignment = Alignment.Center) {
            Icon(
              imageVector =
                if (hasGps) Icons.Rounded.GpsFixed else Icons.Rounded.MyLocation,
              contentDescription = "Sync Live GPS",
              tint = DeepTealDark,
              modifier = Modifier.size(22.dp),
            )
          }
        }
      }

      // Crisp Pill Search Bar
      Surface(
        shape = RoundedCornerShape(50),
        color = Color.White,
        shadowElevation = 2.dp,
        modifier = Modifier.fillMaxWidth().height(44.dp),
      ) {
        Row(
          modifier = Modifier.fillMaxSize().padding(horizontal = 16.dp),
          verticalAlignment = Alignment.CenterVertically,
        ) {
          Icon(
            imageVector = Icons.Rounded.Search,
            contentDescription = "Search",
            tint = Color(0xFF64748B),
            modifier = Modifier.size(20.dp),
          )
          Spacer(modifier = Modifier.width(10.dp))
          Box(modifier = Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
            if (searchQuery.isEmpty()) {
              Text(
                text = "Search electrician, plumber, AC repair...",
                style = MaterialTheme.typography.bodyMedium,
                color = Color(0xFF64748B),
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
              )
            }
            BasicTextField(
              value = searchQuery,
              onValueChange = onSearchQueryChange,
              singleLine = true,
              textStyle = MaterialTheme.typography.bodyMedium.copy(color = Color(0xFF0F172A)),
              cursorBrush = SolidColor(DeepTeal),
              modifier = Modifier.fillMaxWidth().testTag("search_technicians_input"),
            )
          }
          if (searchQuery.isNotEmpty()) {
            IconButton(
              onClick = { onSearchQueryChange("") },
              modifier = Modifier.size(32.dp),
            ) {
              Icon(
                imageVector = Icons.Rounded.Close,
                contentDescription = "Clear search",
                tint = Color(0xFF64748B),
                modifier = Modifier.size(18.dp),
              )
            }
          }
        }
      }
    }
  }
}

@Composable
private fun SkillConnectLogoMark(modifier: Modifier = Modifier) {
  Surface(
    shape = RoundedCornerShape(12.dp),
    color = Color.Transparent,
    border = BorderStroke(1.dp, Color.White.copy(alpha = 0.25f)),
    modifier = modifier,
  ) {
    Image(
      painter = painterResource(id = R.drawable.skillconnect_logo),
      contentDescription = "SkillConnect logo",
      contentScale = ContentScale.Crop,
      modifier = Modifier.fillMaxSize().clip(RoundedCornerShape(12.dp)),
    )
  }
}

private data class HeroBannerSlideUi(
  val eyebrow: String,
  val title: String,
  val subtitle: String,
  val ctaLabel: String,
  val drawableRes: Int,
  val imageData: String = "",
  val ctaAction: String,
)

@Composable
private fun HeroPromoSlide(
  title: String,
  subtitle: String,
  ctaLabel: String,
  drawableRes: Int,
  onCtaClick: () -> Unit,
  eyebrow: String = "",
  imageData: String = "",
) {
  Card(
    shape = RoundedCornerShape(16.dp),
    elevation = CardDefaults.cardElevation(defaultElevation = 3.dp),
    modifier = Modifier.fillMaxWidth().height(128.dp),
  ) {
    Box(
      modifier =
        Modifier.fillMaxSize()
          .background(
            Brush.horizontalGradient(
              colors = listOf(Color(0xFF0C343A), Color(0xFF144E54))
            )
          )
    ) {
      // Bright un-dimmed Technician Portrait clipped cleanly on right curve
      val rightArcShape = remember {
        GenericShape { size, _ ->
          moveTo(size.width * 0.22f, 0f)
          lineTo(size.width, 0f)
          lineTo(size.width, size.height)
          lineTo(0f, size.height)
          quadraticTo(size.width * 0.04f, size.height * 0.36f, size.width * 0.22f, 0f)
          close()
        }
      }

      PromoBannerArtwork(
        imageData = imageData,
        fallbackRes = drawableRes,
        contentDescription = title,
        modifier =
          Modifier.fillMaxHeight()
            .width(148.dp)
            .align(Alignment.CenterEnd)
            .clip(rightArcShape),
      )

      Column(
        modifier = Modifier.fillMaxSize().padding(horizontal = 14.dp, vertical = 8.dp),
        verticalArrangement = Arrangement.SpaceBetween,
      ) {
        Column(modifier = Modifier.fillMaxWidth(0.58f)) {
          if (eyebrow.isNotBlank()) {
            Text(
              text = eyebrow,
              fontSize = 9.5.sp,
              fontWeight = FontWeight.Bold,
              color = StarGold,
              maxLines = 1,
              overflow = TextOverflow.Ellipsis,
            )
            Spacer(modifier = Modifier.height(1.dp))
          }
          Text(
            text = title,
            fontSize = if (eyebrow.isNotBlank()) 14.5.sp else 16.sp,
            fontWeight = FontWeight.Bold,
            color = Color.White,
            lineHeight = if (eyebrow.isNotBlank()) 17.sp else 18.5.sp,
            maxLines = 2,
            overflow = TextOverflow.Ellipsis,
          )
          Spacer(modifier = Modifier.height(2.dp))
          Text(
            text = subtitle,
            fontSize = 10.5.sp,
            color = Color.White.copy(alpha = 0.92f),
            lineHeight = 13.sp,
            maxLines = 2,
            overflow = TextOverflow.Ellipsis,
          )
        }

        Button(
          onClick = onCtaClick,
          shape = RoundedCornerShape(50),
          colors =
            ButtonDefaults.buttonColors(
              containerColor = Color(0xFF27B75E),
              contentColor = Color.White,
            ),
          contentPadding = PaddingValues(horizontal = 12.dp, vertical = 2.dp),
          modifier = Modifier.height(30.dp).testTag("hero_cta_button"),
        ) {
          Text(
            text = ctaLabel,
            style = MaterialTheme.typography.labelLarge,
            fontWeight = FontWeight.SemiBold,
            maxLines = 1,
            softWrap = false,
          )
          Spacer(modifier = Modifier.width(6.dp))
          Icon(
            imageVector = Icons.AutoMirrored.Rounded.ArrowForward,
            contentDescription = null,
            modifier = Modifier.size(16.dp),
          )
        }
      }
    }
  }
}

@Composable
internal fun ServiceCategoryIcon(
  category: ServiceCategory,
  modifier: Modifier = Modifier,
  tint: Color = category.tint,
) {
  val context = LocalContext.current
  val payload =
    remember(category.iconData) {
      val raw = category.iconData.trim()
      when {
        raw.isEmpty() -> null
        raw.startsWith("https://") || raw.startsWith("http://") -> raw
        raw.startsWith("<svg", ignoreCase = true) -> raw.toByteArray(Charsets.UTF_8)
        raw.startsWith("data:image/", ignoreCase = true) &&
          raw.contains(";base64,", ignoreCase = true) -> {
          val b64 = raw.substringAfter(";base64,")
          runCatching { Base64.decode(b64, Base64.DEFAULT) }
            .getOrNull()
            ?.takeIf { it.isNotEmpty() }
        }
        raw.startsWith("data:image/svg+xml", ignoreCase = true) && raw.contains(",") -> {
          val encoded = raw.substringAfter(",")
          val decoded = runCatching { URLDecoder.decode(encoded, "UTF-8") }.getOrDefault(encoded)
          decoded.toByteArray(Charsets.UTF_8)
        }
        else -> null
      }
    }
  var decodeFailed by remember(category.iconData) { mutableStateOf(false) }

  if (payload != null && !decodeFailed) {
    val request =
      remember(payload, context) {
        ImageRequest.Builder(context)
          .data(payload)
          .decoderFactory(SvgDecoder.Factory())
          .crossfade(false)
          .build()
      }
    AsyncImage(
      model = request,
      contentDescription = category.name,
      contentScale = ContentScale.Fit,
      onError = { decodeFailed = true },
      modifier = modifier,
    )
  } else {
    Icon(
      imageVector = category.icon,
      contentDescription = category.name,
      tint = tint,
      modifier = modifier,
    )
  }
}

private sealed class PriorityGridEntry {
  data class Service(val shortcut: com.example.model.PriorityServiceShortcut, val icon: ImageVector) :
    PriorityGridEntry()

  data object MoreServices : PriorityGridEntry()
}

private fun priorityIconFor(id: String): ImageVector =
  when (id) {
    "electrician" -> Icons.Outlined.ElectricBolt
    "plumber" -> Icons.Outlined.Build
    "ac_technician" -> Icons.Outlined.Air
    "carpenter" -> Icons.Outlined.Hardware
    "painter" -> Icons.Outlined.ImagesearchRoller
    "welder" -> Icons.Outlined.LocalFireDepartment
    "generator" -> Icons.Outlined.Settings
    else -> Icons.Outlined.Build
  }

private data class PriorityCardPalette(
  val borderColor: Color,
  val surfaceBg: Color,
  val iconBg: Color,
  val iconTint: Color,
)

private fun priorityPaletteFor(id: String): PriorityCardPalette =
  when (id) {
    "electrician" ->
      PriorityCardPalette(
        borderColor = Color(0xFFD97706),
        surfaceBg = Color(0xFFFFFBEB),
        iconBg = Color(0xFFFEF3C7),
        iconTint = Color(0xFFB45309),
      )
    "plumber" ->
      PriorityCardPalette(
        borderColor = Color(0xFF0284C7),
        surfaceBg = Color(0xFFF0F9FF),
        iconBg = Color(0xFFE0F2FE),
        iconTint = Color(0xFF0369A1),
      )
    "ac_technician" ->
      PriorityCardPalette(
        borderColor = Color(0xFF0891B2),
        surfaceBg = Color(0xFFECFEFF),
        iconBg = Color(0xFFCFFAFE),
        iconTint = Color(0xFF0E7490),
      )
    "carpenter" ->
      PriorityCardPalette(
        borderColor = Color(0xFFC2410C),
        surfaceBg = Color(0xFFFFF7ED),
        iconBg = Color(0xFFFFEDD5),
        iconTint = Color(0xFF9A3412),
      )
    "painter" ->
      PriorityCardPalette(
        borderColor = Color(0xFF7C3AED),
        surfaceBg = Color(0xFFF5F3FF),
        iconBg = Color(0xFFEDE9FE),
        iconTint = Color(0xFF6D28D9),
      )
    "welder" ->
      PriorityCardPalette(
        borderColor = Color(0xFFDC2626),
        surfaceBg = Color(0xFFFEF2F2),
        iconBg = Color(0xFFFEE2E2),
        iconTint = Color(0xFFB91C1C),
      )
    "generator" ->
      PriorityCardPalette(
        borderColor = Color(0xFF059669),
        surfaceBg = Color(0xFFECFDF5),
        iconBg = Color(0xFFD1FAE5),
        iconTint = Color(0xFF047857),
      )
    else ->
      PriorityCardPalette(
        borderColor = Color(0xFF4F46E5),
        surfaceBg = Color(0xFFEEF2FF),
        iconBg = Color(0xFFE0E7FF),
        iconTint = Color(0xFF4338CA),
      )
  }

@Composable
private fun PriorityServicesSection(
  onSelectPriorityService: (com.example.model.PriorityServiceShortcut) -> Unit,
  onExploreMoreServices: () -> Unit,
  modifier: Modifier = Modifier,
) {
  val entries =
    remember {
      ServiceCategories.priorityHomeServices.map { shortcut ->
        PriorityGridEntry.Service(shortcut = shortcut, icon = priorityIconFor(shortcut.id))
      } + PriorityGridEntry.MoreServices
    }

  Column(
    modifier = modifier.fillMaxWidth().testTag("priority_services_section"),
    verticalArrangement = Arrangement.spacedBy(6.dp),
  ) {
    Text(
      text = "فوری دستیاب سروسز",
      style = MaterialTheme.typography.titleMedium,
      fontSize = 15.5.sp,
      fontWeight = FontWeight.Bold,
      color = Color(0xFF0F172A),
      textAlign = TextAlign.End,
      modifier = Modifier.fillMaxWidth(),
    )

    BoxWithConstraints(modifier = Modifier.fillMaxWidth()) {
      val columnCount = if (maxWidth >= 560.dp) 4 else 3
      val rows = remember(entries, columnCount) { entries.chunked(columnCount) }

      Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(7.dp),
      ) {
        rows.forEach { rowItems ->
          Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(7.dp),
          ) {
            rowItems.forEach { entry ->
              when (entry) {
                is PriorityGridEntry.Service -> {
                  PriorityServiceCard(
                    labelUr = entry.shortcut.labelUr,
                    icon = entry.icon,
                    palette = remember(entry.shortcut.id) { priorityPaletteFor(entry.shortcut.id) },
                    onClick = { onSelectPriorityService(entry.shortcut) },
                    modifier = Modifier.weight(1f).testTag(entry.shortcut.testTag),
                  )
                }
                PriorityGridEntry.MoreServices -> {
                  PriorityServiceCard(
                    labelUr = "مزید سروسز",
                    icon = Icons.Outlined.GridView,
                    palette = remember { priorityPaletteFor("more") },
                    onClick = onExploreMoreServices,
                    modifier = Modifier.weight(1f).testTag("priority_more_services"),
                  )
                }
              }
            }
            val emptySlots = columnCount - rowItems.size
            repeat(emptySlots) {
              Spacer(modifier = Modifier.weight(1f))
            }
          }
        }
      }
    }
  }
}

@Composable
private fun PriorityServiceCard(
  labelUr: String,
  icon: ImageVector,
  palette: PriorityCardPalette,
  onClick: () -> Unit,
  modifier: Modifier = Modifier,
) {
  Surface(
    shape = RoundedCornerShape(12.dp),
    color = palette.surfaceBg,
    border = BorderStroke(1.5.dp, palette.borderColor),
    shadowElevation = 1.5.dp,
    modifier =
      modifier
        .heightIn(min = 54.dp)
        .clip(RoundedCornerShape(12.dp))
        .clickable(onClick = onClick),
  ) {
    Column(
      modifier = Modifier.fillMaxWidth().padding(horizontal = 4.dp, vertical = 5.dp),
      horizontalAlignment = Alignment.CenterHorizontally,
      verticalArrangement = Arrangement.Center,
    ) {
      Box(
        modifier =
          Modifier
            .size(25.dp)
            .clip(RoundedCornerShape(8.dp))
            .background(palette.iconBg),
        contentAlignment = Alignment.Center,
      ) {
        Icon(
          imageVector = icon,
          contentDescription = labelUr,
          tint = palette.iconTint,
          modifier = Modifier.size(16.dp),
        )
      }
      Spacer(modifier = Modifier.height(3.dp))
      Text(
        text = labelUr,
        fontSize = 11.5.sp,
        lineHeight = 14.sp,
        fontWeight = FontWeight.Bold,
        color = Color(0xFF0F172A),
        textAlign = TextAlign.Center,
        maxLines = 1,
        softWrap = true,
        overflow = TextOverflow.Ellipsis,
      )
    }
  }
}

@Composable
private fun MainCategoryListCard(
  category: ServiceCategory,
  selected: Boolean,
  onClick: () -> Unit,
  modifier: Modifier = Modifier,
) {
  val hasCustomIcon = category.iconData.isNotBlank()
  Surface(
    shape = RoundedCornerShape(12.dp),
    color = if (selected) EmeraldContainer else Color.White,
    border =
      if (selected) BorderStroke(1.5.dp, DeepTeal)
      else BorderStroke(1.dp, CategoryTileBorder),
    shadowElevation = 0.5.dp,
    modifier =
      modifier
        .heightIn(min = 54.dp)
        .clip(RoundedCornerShape(12.dp))
        .clickable(onClick = onClick)
        .testTag("category_chip_${category.id}"),
  ) {
    Row(
      modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 7.dp),
      verticalAlignment = Alignment.CenterVertically,
      horizontalArrangement = Arrangement.spacedBy(10.dp),
    ) {
      Icon(
        imageVector = Icons.Rounded.ChevronLeft,
        contentDescription = null,
        tint = Color(0xFF475569),
        modifier = Modifier.size(18.dp),
      )
      Column(
        modifier = Modifier.weight(1f),
        horizontalAlignment = Alignment.End,
        verticalArrangement = Arrangement.Center,
      ) {
        Text(
          text = category.name,
          fontSize = 13.sp,
          lineHeight = 17.sp,
          fontWeight = FontWeight.Bold,
          color = Color(0xFF0F172A),
          textAlign = TextAlign.End,
          maxLines = 2,
          softWrap = true,
          overflow = TextOverflow.Ellipsis,
        )
        Spacer(modifier = Modifier.height(1.dp))
        Text(
          text = "مزید متعلقہ سروسز دریافت کریں",
          fontSize = 10.5.sp,
          lineHeight = 13.sp,
          fontWeight = FontWeight.Medium,
          color = Color(0xFF64748B),
          textAlign = TextAlign.End,
          maxLines = 1,
          overflow = TextOverflow.Ellipsis,
        )
      }
      Box(
        modifier =
          Modifier.size(32.dp)
            .clip(RoundedCornerShape(9.dp))
            .background(if (hasCustomIcon) Color.Transparent else category.containerBg),
        contentAlignment = Alignment.Center,
      ) {
        ServiceCategoryIcon(
          category = category,
          tint = category.tint,
          modifier = Modifier.size(if (hasCustomIcon) 26.dp else 18.dp),
        )
      }
    }
  }
}


@Composable
fun TechnicianDirectoryCard(
  entry: TechnicianWithDistance,
  categories: List<ServiceCategory> = ServiceCategories.defaults,
  highlighted: Boolean = false,
  onCallClick: () -> Unit = {},
  onBookClick: () -> Unit,
  modifier: Modifier = Modifier,
) {
  val tech = entry.technician
  val category = ServiceCategories.byId(tech.categoryId, categories)
  val avatarBitmap =
    remember(tech.profilePhotoData) {
      ImageEncodingHelper.decodeDataUrlToImageBitmap(tech.profilePhotoData)
    }

  Card(
    shape = RoundedCornerShape(20.dp),
    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
    border =
      BorderStroke(
        width = if (highlighted) 2.dp else 1.dp,
        color =
          if (highlighted) DeepTeal
          else MaterialTheme.colorScheme.outlineVariant,
      ),
    elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
    modifier =
      modifier
        .fillMaxWidth()
        .clip(RoundedCornerShape(20.dp))
        .clickable(onClick = onBookClick)
        .testTag("technician_card_${tech.userId}"),
  ) {
    Column(modifier = Modifier.padding(14.dp)) {
      Row(
        modifier = Modifier.fillMaxWidth(),
        verticalAlignment = Alignment.CenterVertically,
      ) {
        // Circular Profile Avatar
        if (avatarBitmap != null) {
          Image(
            bitmap = avatarBitmap,
            contentDescription = tech.fullName,
            contentScale = ContentScale.Crop,
            modifier = Modifier.size(64.dp).clip(CircleShape),
          )
        } else {
          Box(
            modifier =
              Modifier.size(64.dp)
                .clip(CircleShape)
                .background(category.tint.copy(alpha = 0.14f)),
            contentAlignment = Alignment.Center,
          ) {
            ServiceCategoryIcon(
              category = category,
              tint = category.tint,
              modifier = Modifier.size(32.dp),
            )
          }
        }

        Spacer(modifier = Modifier.width(12.dp))

        // Name, Trade + Exp, Star Rating
        Column(modifier = Modifier.weight(1f)) {
          Row(verticalAlignment = Alignment.CenterVertically) {
            Text(
              text = tech.fullName,
              style = MaterialTheme.typography.titleMedium,
              fontWeight = FontWeight.Bold,
              color = MaterialTheme.colorScheme.onSurface,
              maxLines = 1,
              overflow = TextOverflow.Ellipsis,
              modifier = Modifier.weight(1f, fill = false),
            )
            if (tech.verifiedBadge) {
              Spacer(modifier = Modifier.width(5.dp))
              Icon(
                imageVector = Icons.Rounded.Verified,
                contentDescription = "Verified Professional",
                tint = EmeraldLive,
                modifier = Modifier.size(17.dp),
              )
            }
          }

          Spacer(modifier = Modifier.height(2.dp))

          Text(
            text = "${category.name} • ${tech.yearsExperience} Years Exp.",
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
          )

          Spacer(modifier = Modifier.height(4.dp))

          Row(verticalAlignment = Alignment.CenterVertically) {
            Icon(
              imageVector = Icons.Rounded.Star,
              contentDescription = "Rating",
              tint = StarGold,
              modifier = Modifier.size(16.dp),
            )
            Spacer(modifier = Modifier.width(4.dp))
            Text(
              text = if (tech.reviewCount > 0) "${tech.averageRating}" else "New",
              style = MaterialTheme.typography.labelLarge,
              fontWeight = FontWeight.Bold,
              color = MaterialTheme.colorScheme.onSurface,
            )
            Spacer(modifier = Modifier.width(4.dp))
            Text(
              text = "(${tech.reviewCount} reviews)",
              style = MaterialTheme.typography.bodySmall,
              color = MaterialTheme.colorScheme.onSurfaceVariant,
              maxLines = 1,
            )
          }
        }

        Spacer(modifier = Modifier.width(8.dp))

        // Distance Pill + Available Status
        Column(horizontalAlignment = Alignment.End) {
          Surface(
            shape = RoundedCornerShape(10.dp),
            color = EmeraldContainer,
          ) {
            Row(
              modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
              verticalAlignment = Alignment.CenterVertically,
            ) {
              Icon(
                imageVector = Icons.Rounded.LocationOn,
                contentDescription = null,
                tint = EmeraldLive,
                modifier = Modifier.size(14.dp),
              )
              Spacer(modifier = Modifier.width(3.dp))
              Text(
                text =
                  if (entry.distanceKm >= 0.0) LocationHelper.formatDistance(entry.distanceKm).removeSuffix(" away")
                  else tech.workingArea.take(10),
                style = MaterialTheme.typography.labelMedium,
                fontWeight = FontWeight.SemiBold,
                color = OnEmeraldContainer,
                maxLines = 1,
              )
            }
          }

          Spacer(modifier = Modifier.height(8.dp))

          Row(verticalAlignment = Alignment.CenterVertically) {
            Box(
              modifier =
                Modifier.size(8.dp)
                  .clip(CircleShape)
                  .background(if (tech.availableNow) EmeraldLive else Color(0xFF94A3B8))
            )
            Spacer(modifier = Modifier.width(5.dp))
            Text(
              text = if (tech.availableNow) "Available Now" else "Offline",
              style = MaterialTheme.typography.labelSmall,
              fontWeight = FontWeight.Medium,
              color = if (tech.availableNow) OnEmeraldContainer else MaterialTheme.colorScheme.onSurfaceVariant,
              maxLines = 1,
            )
          }
        }
      }

      Spacer(modifier = Modifier.height(12.dp))

      // Bottom Row: Visit Fee on Left + Crisp Fixed-Alignment "Call" & "Book Now" Buttons
      Row(
        modifier = Modifier.fillMaxWidth(),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(8.dp),
      ) {
        Row(
          modifier = Modifier.weight(1f),
          verticalAlignment = Alignment.CenterVertically,
        ) {
          Icon(
            imageVector = Icons.Rounded.Payments,
            contentDescription = null,
            tint = DeepTeal,
            modifier = Modifier.size(16.dp),
          )
          Spacer(modifier = Modifier.width(4.dp))
          Text(
            text =
              if (tech.visitCharge.isNotBlank()) "${tech.visitCharge} (Visit)"
              else "Free Quote",
            style = MaterialTheme.typography.labelMedium,
            fontWeight = FontWeight.SemiBold,
            color = MaterialTheme.colorScheme.onSurface,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
          )
        }

        OutlinedButton(
          onClick = onCallClick,
          shape = RoundedCornerShape(10.dp),
          border = BorderStroke(1.2.dp, EmeraldLive),
          colors = ButtonDefaults.outlinedButtonColors(contentColor = DeepTeal),
          contentPadding = PaddingValues(horizontal = 12.dp, vertical = 0.dp),
          modifier = Modifier.height(42.dp).testTag("card_call_${tech.userId}"),
        ) {
          Icon(
            imageVector = Icons.Rounded.Call,
            contentDescription = null,
            tint = EmeraldLive,
            modifier = Modifier.size(16.dp),
          )
          Spacer(modifier = Modifier.width(5.dp))
          Text(
            text = "Call",
            style = MaterialTheme.typography.labelLarge,
            fontWeight = FontWeight.SemiBold,
            maxLines = 1,
            softWrap = false,
          )
        }

        Button(
          onClick = onBookClick,
          shape = RoundedCornerShape(10.dp),
          colors =
            ButtonDefaults.buttonColors(
              containerColor = DeepTeal,
              contentColor = Color.White,
            ),
          contentPadding = PaddingValues(horizontal = 14.dp, vertical = 0.dp),
          modifier = Modifier.height(42.dp).testTag("card_book_${tech.userId}"),
        ) {
          Text(
            text = "Book Now",
            style = MaterialTheme.typography.labelLarge,
            fontWeight = FontWeight.Bold,
            maxLines = 1,
            softWrap = false,
          )
        }
      }
    }
  }
}


@Composable
private fun EmptyDirectoryCard(
  hasFilters: Boolean,
  onResetFilters: () -> Unit,
  onOpenProHub: () -> Unit,
  modifier: Modifier = Modifier,
) {
  Card(
    shape = RoundedCornerShape(18.dp),
    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
    elevation = CardDefaults.cardElevation(defaultElevation = 1.dp),
    modifier = modifier.fillMaxWidth(),
  ) {
    Row(
      modifier = Modifier.fillMaxWidth().padding(16.dp),
      verticalAlignment = Alignment.CenterVertically,
      horizontalArrangement = Arrangement.spacedBy(12.dp),
    ) {
      Box(
        modifier =
          Modifier.size(48.dp)
            .clip(CircleShape)
            .background(EmeraldContainer),
        contentAlignment = Alignment.Center,
      ) {
        Icon(
          imageVector = Icons.Rounded.Radar,
          contentDescription = null,
          tint = DeepTeal,
          modifier = Modifier.size(26.dp),
        )
      }
      Column(modifier = Modifier.weight(1f)) {
        Text(
          text =
            if (hasFilters) "No matching professionals"
            else "No enrolled pros in this area yet",
          style = MaterialTheme.typography.titleSmall,
          fontWeight = FontWeight.Bold,
          color = MaterialTheme.colorScheme.onSurface,
        )
        Spacer(modifier = Modifier.height(2.dp))
        Text(
          text =
            if (hasFilters) "Reset filters to see all nearby technicians."
            else "Technicians can enroll free via Pro Hub to appear live here.",
          style = MaterialTheme.typography.bodySmall,
          color = MaterialTheme.colorScheme.onSurfaceVariant,
        )
        Spacer(modifier = Modifier.height(10.dp))
        if (hasFilters) {
          OutlinedButton(
            onClick = onResetFilters,
            shape = RoundedCornerShape(10.dp),
            contentPadding = PaddingValues(horizontal = 14.dp, vertical = 6.dp),
            modifier = Modifier.height(36.dp),
          ) {
            Text("Show All", maxLines = 1, softWrap = false)
          }
        } else {
          Button(
            onClick = onOpenProHub,
            shape = RoundedCornerShape(10.dp),
            colors = ButtonDefaults.buttonColors(containerColor = DeepTeal, contentColor = Color.White),
            contentPadding = PaddingValues(horizontal = 14.dp, vertical = 6.dp),
            modifier = Modifier.height(36.dp),
          ) {
            Text("Enroll as Pro", maxLines = 1, softWrap = false)
          }
        }
      }
    }
  }
}

@Composable
fun ErrorCard(message: String, modifier: Modifier = Modifier) {
  Surface(
    color = MaterialTheme.colorScheme.errorContainer,
    shape = RoundedCornerShape(16.dp),
    modifier = modifier.fillMaxWidth(),
  ) {
    Text(
      text = message,
      color = MaterialTheme.colorScheme.onErrorContainer,
      style = MaterialTheme.typography.bodyMedium,
      modifier = Modifier.padding(16.dp),
    )
  }
}
