import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'subdomain-deploy');

const ROOT_HTML_FILES = fs
  .readdirSync(ROOT)
  .filter((f) => f.endsWith('.html'))
  .sort();

const INCLUDE_FILES = [
  ...ROOT_HTML_FILES,
  'manifest.webmanifest',
  'sw.js',
  'robots.txt',
  'sitemap.xml',
  '.htaccess'
];

const INCLUDE_DIRS = [
  'pages',
  'karachi',
  'business-partners',
  'admin',
  'assets/css',
  'assets/js',
  'assets/icons',
  'assets/blogs',
  'assets/team_members',
  'assets/images/blogs',
  'assets/images/mobile'
];

// Recreate clean output folder
fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

let copiedFiles = 0;
let totalBytes = 0;

function copyFileClean(relPath) {
  const src = path.join(ROOT, relPath);
  if (!fs.existsSync(src)) return;
  const dst = path.join(OUT_DIR, relPath);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
  const stat = fs.statSync(dst);
  copiedFiles++;
  totalBytes += stat.size;
}

function copyDirClean(relDir) {
  const srcDir = path.join(ROOT, relDir);
  if (!fs.existsSync(srcDir)) return;
  for (const ent of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (ent.name.startsWith('.DS_Store')) continue;
    const relChild = path.join(relDir, ent.name);
    if (ent.isDirectory()) copyDirClean(relChild);
    else copyFileClean(relChild);
  }
}

for (const file of INCLUDE_FILES) copyFileClean(file);
for (const dir of INCLUDE_DIRS) copyDirClean(dir);

const mb = (totalBytes / (1024 * 1024)).toFixed(2);
console.log(`Prepared subdomain-deploy/: ${copiedFiles} files (${mb} MB total)`);
