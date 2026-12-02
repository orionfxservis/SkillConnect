package com.example.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.MenuBook
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.Info
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDirection
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.example.ui.theme.CategoryTileBorder
import com.example.ui.theme.DeepTeal
import com.example.ui.theme.DeepTealDark
import com.example.ui.theme.EmeraldContainer
import com.example.ui.theme.LightBackground
import com.example.ui.theme.OnEmeraldContainer
import com.example.ui.theme.StarGold

private enum class GuideLanguageTab {
  URDU,
  ENGLISH,
}

@Composable
fun IntroductoryGuideDialog(
  onDismiss: () -> Unit,
) {
  var selectedLang by remember { mutableStateOf(GuideLanguageTab.URDU) }
  val listState = rememberLazyListState()

  LaunchedEffect(selectedLang) {
    listState.scrollToItem(0)
  }

  val isUrdu = selectedLang == GuideLanguageTab.URDU
  val sections =
    if (isUrdu) IntroductoryGuideUrduContent.sections
    else IntroductoryGuideEnglishContent.sections
  val titleText =
    if (isUrdu) IntroductoryGuideUrduContent.WINDOW_TITLE
    else IntroductoryGuideEnglishContent.WINDOW_TITLE

  Dialog(
    onDismissRequest = onDismiss,
    properties = DialogProperties(usePlatformDefaultWidth = false),
  ) {
    Surface(
      shape = RoundedCornerShape(24.dp),
      color = LightBackground,
      tonalElevation = 6.dp,
      shadowElevation = 12.dp,
      modifier =
        Modifier.fillMaxWidth(0.95f)
          .fillMaxHeight(0.90f)
          .widthIn(max = 700.dp)
          .testTag("introductory_guide_dialog"),
    ) {
      Column(modifier = Modifier.fillMaxSize()) {
        // Emerald Header Bar
        Box(
          modifier =
            Modifier.fillMaxWidth()
              .background(
                Brush.linearGradient(
                  colors = listOf(Color(0xFF032D22), Color(0xFF064835), Color(0xFF0D7A44))
                )
              )
              .padding(start = 16.dp, end = 8.dp, top = 12.dp, bottom = 12.dp),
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
              Surface(
                shape = RoundedCornerShape(12.dp),
                color = Color.White.copy(alpha = 0.16f),
                modifier = Modifier.size(40.dp),
              ) {
                Box(contentAlignment = Alignment.Center) {
                  Icon(
                    imageVector = Icons.AutoMirrored.Rounded.MenuBook,
                    contentDescription = null,
                    tint = StarGold,
                    modifier = Modifier.size(22.dp),
                  )
                }
              }
              Spacer(modifier = Modifier.width(10.dp))
              Column {
                Text(
                  text = titleText,
                  color = Color.White,
                  fontSize = 15.5.sp,
                  fontWeight = FontWeight.Bold,
                  maxLines = 2,
                  overflow = TextOverflow.Ellipsis,
                )
                Text(
                  text = "English & اردو Guide • Find • Hire • Get It Done",
                  color = Color.White.copy(alpha = 0.88f),
                  fontSize = 11.sp,
                  maxLines = 1,
                  overflow = TextOverflow.Ellipsis,
                )
              }
            }

            IconButton(
              onClick = onDismiss,
              modifier = Modifier.size(48.dp).testTag("intro_guide_close_icon"),
            ) {
              Icon(
                imageVector = Icons.Rounded.Close,
                contentDescription = "Close Guide",
                tint = Color.White,
              )
            }
          }
        }

        // Bilingual Language Switcher (اردو + English / English)
        Surface(
          color = Color(0xFFF3F7F5),
          modifier = Modifier.fillMaxWidth(),
        ) {
          Row(
            modifier = Modifier.fillMaxWidth().padding(horizontal = 14.dp, vertical = 10.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
          ) {
            Surface(
              onClick = { selectedLang = GuideLanguageTab.URDU },
              shape = RoundedCornerShape(12.dp),
              color = if (isUrdu) DeepTeal else Color.White,
              border =
                BorderStroke(
                  1.dp,
                  if (isUrdu) DeepTeal else CategoryTileBorder,
                ),
              modifier = Modifier.weight(1f).height(42.dp).testTag("intro_guide_tab_urdu"),
            ) {
              Box(contentAlignment = Alignment.Center) {
                Text(
                  text = "اردو + English",
                  color = if (isUrdu) Color.White else DeepTealDark,
                  fontSize = 13.sp,
                  fontWeight = FontWeight.Bold,
                  maxLines = 1,
                )
              }
            }

            Surface(
              onClick = { selectedLang = GuideLanguageTab.ENGLISH },
              shape = RoundedCornerShape(12.dp),
              color = if (!isUrdu) DeepTeal else Color.White,
              border =
                BorderStroke(
                  1.dp,
                  if (!isUrdu) DeepTeal else CategoryTileBorder,
                ),
              modifier = Modifier.weight(1f).height(42.dp).testTag("intro_guide_tab_english"),
            ) {
              Box(contentAlignment = Alignment.Center) {
                Text(
                  text = "English",
                  color = if (!isUrdu) Color.White else DeepTealDark,
                  fontSize = 13.sp,
                  fontWeight = FontWeight.Bold,
                  maxLines = 1,
                )
              }
            }
          }
        }

        HorizontalDivider(color = CategoryTileBorder)

        // Scrollable 27-section Guide Content with proper RTL/LTR direction
        CompositionLocalProvider(
          LocalLayoutDirection provides if (isUrdu) LayoutDirection.Rtl else LayoutDirection.Ltr
        ) {
          LazyColumn(
            state = listState,
            modifier = Modifier.fillMaxWidth().weight(1f).testTag("intro_guide_list"),
            contentPadding = PaddingValues(horizontal = 14.dp, vertical = 12.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
          ) {
            items(
              items = sections,
              key = { "${selectedLang.name}_${it.numberLabel}_${it.title}" },
            ) { section ->
              GuideSectionCard(section = section, isUrdu = isUrdu)
            }
          }
        }

        HorizontalDivider(color = CategoryTileBorder)

        // Bottom Dismiss Button
        Row(
          modifier = Modifier.fillMaxWidth().background(Color.White).padding(12.dp),
          horizontalArrangement = Arrangement.End,
        ) {
          Button(
            onClick = onDismiss,
            shape = RoundedCornerShape(14.dp),
            colors =
              ButtonDefaults.buttonColors(
                containerColor = DeepTeal,
                contentColor = Color.White,
              ),
            modifier = Modifier.fillMaxWidth().height(48.dp).testTag("intro_guide_close_button"),
          ) {
            Text(
              text = if (isUrdu) "بند کریں • Close" else "Close Guide",
              fontSize = 14.sp,
              fontWeight = FontWeight.Bold,
            )
          }
        }
      }
    }
  }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun GuideSectionCard(
  section: GuideSection,
  isUrdu: Boolean,
) {
  val bodyLineHeight = if (isUrdu) 23.sp else 20.sp
  val textDir = if (isUrdu) TextDirection.ContentOrRtl else TextDirection.ContentOrLtr

  Card(
    shape = RoundedCornerShape(16.dp),
    colors = CardDefaults.cardColors(containerColor = Color.White),
    border = BorderStroke(1.dp, CategoryTileBorder),
    elevation = CardDefaults.cardElevation(defaultElevation = 1.dp),
    modifier = Modifier.fillMaxWidth(),
  ) {
    Column(
      modifier = Modifier.fillMaxWidth().padding(14.dp),
      verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
      // Section Badge + Heading
      Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        modifier = Modifier.fillMaxWidth(),
      ) {
        Surface(
          shape = RoundedCornerShape(8.dp),
          color = EmeraldContainer,
          border = BorderStroke(1.dp, DeepTeal.copy(alpha = 0.25f)),
        ) {
          Text(
            text = section.numberLabel,
            color = OnEmeraldContainer,
            fontSize = 12.sp,
            fontWeight = FontWeight.ExtraBold,
            modifier = Modifier.padding(horizontal = 9.dp, vertical = 4.dp),
          )
        }
        Text(
          text = section.title,
          style =
            MaterialTheme.typography.titleMedium.copy(
              textDirection = textDir,
              lineHeight = if (isUrdu) 24.sp else 21.sp,
            ),
          fontWeight = FontWeight.Bold,
          color = DeepTealDark,
          modifier = Modifier.weight(1f),
        )
      }

      // Paragraphs
      section.paragraphs.forEach { para ->
        Text(
          text = para,
          style =
            MaterialTheme.typography.bodyMedium.copy(
              fontSize = 13.5.sp,
              lineHeight = bodyLineHeight,
              textDirection = textDir,
            ),
          color = Color(0xFF1E293B),
          modifier = Modifier.fillMaxWidth(),
        )
      }

      // Structured Term + Description items (Home Screen features / Settings entries)
      if (section.featureItems.isNotEmpty()) {
        Column(
          modifier = Modifier.fillMaxWidth(),
          verticalArrangement = Arrangement.spacedBy(6.dp),
        ) {
          section.featureItems.forEach { item ->
            Surface(
              shape = RoundedCornerShape(10.dp),
              color = Color(0xFFF7FAF8),
              border = BorderStroke(1.dp, Color(0xFFE2EDE7)),
              modifier = Modifier.fillMaxWidth(),
            ) {
              Column(
                modifier = Modifier.fillMaxWidth().padding(horizontal = 10.dp, vertical = 8.dp),
                verticalArrangement = Arrangement.spacedBy(3.dp),
              ) {
                CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                  Surface(
                    shape = RoundedCornerShape(6.dp),
                    color = EmeraldContainer,
                  ) {
                    Text(
                      text = item.term,
                      color = DeepTealDark,
                      fontSize = 12.sp,
                      fontWeight = FontWeight.Bold,
                      modifier = Modifier.padding(horizontal = 8.dp, vertical = 2.dp),
                    )
                  }
                }
                Text(
                  text = item.detail,
                  style =
                    MaterialTheme.typography.bodySmall.copy(
                      fontSize = 13.sp,
                      lineHeight = if (isUrdu) 22.sp else 19.sp,
                      textDirection = textDir,
                    ),
                  color = Color(0xFF334155),
                  modifier = Modifier.fillMaxWidth(),
                )
              }
            }
          }
        }
      }

      // Bullet list
      section.bullets.forEach { bullet ->
        GuideBulletRow(text = bullet, isUrdu = isUrdu)
      }

      // English chip list (rendered cleanly in LTR pills)
      if (section.chips.isNotEmpty()) {
        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
          FlowRow(
            horizontalArrangement = Arrangement.spacedBy(6.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp),
            modifier = Modifier.fillMaxWidth(),
          ) {
            section.chips.forEach { chipText ->
              Surface(
                shape = RoundedCornerShape(50),
                color = EmeraldContainer.copy(alpha = 0.72f),
                border = BorderStroke(1.dp, DeepTeal.copy(alpha = 0.18f)),
              ) {
                Text(
                  text = chipText,
                  fontSize = 11.5.sp,
                  fontWeight = FontWeight.SemiBold,
                  color = OnEmeraldContainer,
                  modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
                )
              }
            }
          }
        }
      }

      // Subgroups (Steps 1-4, Categories 1-10, etc.)
      section.subGroups.forEach { sub ->
        Surface(
          shape = RoundedCornerShape(12.dp),
          color = Color(0xFFF8FBFA),
          border = BorderStroke(1.dp, Color(0xFFE2ECE6)),
          modifier = Modifier.fillMaxWidth(),
        ) {
          Column(
            modifier = Modifier.fillMaxWidth().padding(10.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp),
          ) {
            Text(
              text = sub.heading,
              style =
                MaterialTheme.typography.titleSmall.copy(
                  fontSize = 13.5.sp,
                  lineHeight = if (isUrdu) 22.sp else 19.sp,
                  textDirection = textDir,
                ),
              fontWeight = FontWeight.Bold,
              color = DeepTeal,
              modifier = Modifier.fillMaxWidth(),
            )
            if (sub.body.isNotBlank()) {
              Text(
                text = sub.body,
                style =
                  MaterialTheme.typography.bodySmall.copy(
                    fontSize = 13.sp,
                    lineHeight = bodyLineHeight,
                    textDirection = textDir,
                  ),
                color = Color(0xFF334155),
                modifier = Modifier.fillMaxWidth(),
              )
            }
            if (sub.chips.isNotEmpty()) {
              CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                FlowRow(
                  horizontalArrangement = Arrangement.spacedBy(6.dp),
                  verticalArrangement = Arrangement.spacedBy(6.dp),
                  modifier = Modifier.fillMaxWidth(),
                ) {
                  sub.chips.forEach { chipText ->
                    Surface(
                      shape = RoundedCornerShape(50),
                      color = Color.White,
                      border = BorderStroke(1.dp, DeepTeal.copy(alpha = 0.25f)),
                    ) {
                      Text(
                        text = chipText,
                        fontSize = 11.5.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = DeepTealDark,
                        modifier = Modifier.padding(horizontal = 9.dp, vertical = 4.dp),
                      )
                    }
                  }
                }
              }
            }
            sub.bullets.forEach { b ->
              GuideBulletRow(text = b, isUrdu = isUrdu)
            }
            if (sub.footerNote.isNotBlank()) {
              Text(
                text = sub.footerNote,
                style =
                  MaterialTheme.typography.bodySmall.copy(
                    fontSize = 12.5.sp,
                    lineHeight = if (isUrdu) 21.sp else 18.sp,
                    textDirection = textDir,
                  ),
                color = Color(0xFF475569),
                fontWeight = FontWeight.Medium,
                modifier = Modifier.fillMaxWidth(),
              )
            }
          }
        }
      }

      // Highlight Note Box
      if (section.highlightNote.isNotBlank()) {
        Surface(
          shape = RoundedCornerShape(12.dp),
          color = Color(0xFFFEF9C3),
          border = BorderStroke(1.dp, Color(0xFFFACC15).copy(alpha = 0.65f)),
          modifier = Modifier.fillMaxWidth(),
        ) {
          Row(
            modifier = Modifier.fillMaxWidth().padding(horizontal = 10.dp, vertical = 8.dp),
            verticalAlignment = Alignment.Top,
            horizontalArrangement = Arrangement.spacedBy(8.dp),
          ) {
            Icon(
              imageVector = Icons.Rounded.Info,
              contentDescription = null,
              tint = Color(0xFFB45309),
              modifier = Modifier.size(18.dp).padding(top = 2.dp),
            )
            Text(
              text = section.highlightNote,
              style =
                MaterialTheme.typography.bodySmall.copy(
                  fontSize = 13.sp,
                  lineHeight = if (isUrdu) 22.sp else 19.sp,
                  textDirection = textDir,
                ),
              fontWeight = FontWeight.Medium,
              color = Color(0xFF78350F),
              modifier = Modifier.weight(1f),
            )
          }
        }
      }

      // Closing Tagline Banner
      if (section.tagline.isNotBlank()) {
        Surface(
          shape = RoundedCornerShape(12.dp),
          color = EmeraldContainer,
          border = BorderStroke(1.dp, DeepTeal.copy(alpha = 0.2f)),
          modifier = Modifier.fillMaxWidth(),
        ) {
          Text(
            text = section.tagline,
            style =
              MaterialTheme.typography.labelLarge.copy(
                fontSize = 13.5.sp,
                lineHeight = 22.sp,
                textDirection = textDir,
              ),
            fontWeight = FontWeight.Bold,
            color = DeepTealDark,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 10.dp),
          )
        }
      }
    }
  }
}

@Composable
private fun GuideBulletRow(
  text: String,
  isUrdu: Boolean,
) {
  val textDir = if (isUrdu) TextDirection.ContentOrRtl else TextDirection.ContentOrLtr
  Row(
    modifier = Modifier.fillMaxWidth(),
    verticalAlignment = Alignment.Top,
    horizontalArrangement = Arrangement.spacedBy(8.dp),
  ) {
    Text(
      text = "•",
      fontSize = 15.sp,
      fontWeight = FontWeight.Bold,
      color = DeepTeal,
      modifier = Modifier.padding(top = 1.dp),
    )
    Text(
      text = text,
      style =
        MaterialTheme.typography.bodySmall.copy(
          fontSize = 13.5.sp,
          lineHeight = if (isUrdu) 22.sp else 19.sp,
          textDirection = textDir,
        ),
      color = Color(0xFF1E293B),
      modifier = Modifier.weight(1f),
    )
  }
}
