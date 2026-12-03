SkillConnect Direct APK Download Guide (Bypassing GitHub's 25MB Browser Upload Limit)
======================================================================================

GitHub's web "Upload files" button only allows files smaller than 25 MB,
while full Android APKs are typically ~30-45 MB.

Use EITHER option below — both start downloading SkillConnect.apk directly
on click or QR scan without opening the GitHub repository page:

OPTION 1 (Easiest in Browser — Supports APKs up to 2 GB):
1. Open: https://github.com/orionfxservis/SkillConnect/releases/new
2. Enter Tag: v1.0 (or any release tag) and Title: SkillConnect v1.0
3. Rename your APK to exactly:  SkillConnect.apk
4. Drag & drop SkillConnect.apk into the "Attach binaries" box at the bottom
5. Click "Publish release"
-> Done! The website buttons & QR code automatically download from:
   https://github.com/orionfxservis/SkillConnect/releases/latest/download/SkillConnect.apk

OPTION 2 (Push via Git / GitHub Desktop — Supports up to 100 MB):
1. Copy your APK here as:  assets/Android_APK/SkillConnect.apk
2. Commit & push using GitHub Desktop or `git push` (not the browser upload button).
-> The website automatically detects assets/Android_APK/SkillConnect.apk and downloads it directly.
