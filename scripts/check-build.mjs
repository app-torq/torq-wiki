import fs from 'node:fs';
import path from 'node:path';

const buildDir = path.resolve('build');

if (!fs.existsSync(buildDir)) {
  console.error('build/ directory not found. Run `npm run build` first.');
  process.exit(1);
}

const requiredFiles = [
  'index.html',
  'docs/intro/index.html',
  'docs/getting-started/installation/index.html',
  'docs/operations/data-and-backups/index.html',
  'blog/index.html',
  'blog/welcome-to-the-torq-wiki/index.html',
  'impressum/index.html',
  'datenschutz/index.html',
  '_headers',
  'robots.txt',
  'sitemap.xml',
];

const errors = [];

for (const rel of requiredFiles) {
  const full = path.join(buildDir, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing required build output: ${rel}`);
  }
}

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const forbiddenSnippets = [
  'undraw_docusaurus',
  'tutorial-basics',
  'tutorial-extras',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'googletagmanager.com',
  'raw.githubusercontent.com',
  ':::tip',
  ':::note',
  ':::info',
  ':::warning',
  ':::danger',
  ':::important',
];

const htmlFiles = walkHtml(buildDir);
for (const file of htmlFiles) {
  const rel = path.relative(buildDir, file);
  const html = fs.readFileSync(file, 'utf8');

  if (!/href=["']?\/impressum\/?["']?/.test(html)) {
    errors.push(`Missing /impressum link in ${rel}`);
  }
  if (!/href=["']?\/datenschutz\/?["']?/.test(html)) {
    errors.push(`Missing /datenschutz link in ${rel}`);
  }

  for (const snippet of forbiddenSnippets) {
    if (html.includes(snippet)) {
      errors.push(`Forbidden reference "${snippet}" found in ${rel}`);
    }
  }
}

if (errors.length > 0) {
  console.error('Build verification failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`check-build passed (${htmlFiles.length} HTML pages verified).`);
