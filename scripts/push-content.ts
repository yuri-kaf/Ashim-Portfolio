/**
 * Pushes the repo's content into the live store, the same way a dashboard
 * save would, and nothing else:
 *
 *   - projects      replaced by content/projects.ts (the real case studies)
 *   - repo posts    the stored copy of every content/posts/*.md post is
 *                   replaced by the file, so edits made in the repo (fixes,
 *                   schedule dates) reach the site. Posts written only in the
 *                   dashboard are left as they are.
 *   - placeholders  the two seed posts that were never real are removed
 *   - social        replaced by the seed's links
 *
 * With --faqs-only it touches nothing but FAQs: each service's `faqs` from the
 * seed (matched by slug) and the page FAQs (home, services, about).
 *
 * Usage (bundled first so the TypeScript content imports resolve):
 *   npx esbuild scripts/push-content.ts --bundle --platform=node --format=esm --outfile=/tmp/push-content.mjs
 *   node /tmp/push-content.mjs <password-file> <backup-dir> [--apply]
 *
 * Without --apply it logs in, backs up the live document and prints what
 * would change. The password is read from a file so it never appears in a
 * shell history or a process list.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { INITIAL_DATA } from '../constants';
import { REAL_PROJECTS } from '../content/projects';
import { REPO_POSTS } from '../content/posts.generated';

const BASE = (process.env.PORTFOLIO_BASE ?? 'https://www.ashimkafle.com.np').replace(/\/$/, '');
const PLACEHOLDER_POSTS = new Set(['the-future-of-minimalist-design', 'why-red-is-the-color-of-2025']);

const args = process.argv.slice(2).filter((arg) => arg !== '--');
const apply = args.includes('--apply');
const faqsOnly = args.includes('--faqs-only');
const [passwordFile, backupDir] = args.filter((arg) => !arg.startsWith('--'));
if (!passwordFile || !backupDir) {
  console.error('Usage: node push-content.mjs <password-file> <backup-dir> [--apply] (see the header)');
  process.exit(1);
}

const password = (await readFile(passwordFile, 'utf8')).replace(/\r?\n$/, '');

const login = await fetch(`${BASE}/api/auth/login`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ password }),
});
if (login.status !== 200) {
  console.error(`Login failed: ${login.status} ${await login.text()}`);
  process.exit(1);
}
const cookie = (login.headers.get('set-cookie') ?? '').split(';')[0];

const live = await (await fetch(`${BASE}/api/content`, { cache: 'no-store' })).json();
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const backup = join(backupDir, `portfolio-content-${stamp}.json`);
await writeFile(backup, JSON.stringify(live, null, 2));
console.log(`Backed up the live document to ${backup}`);

const repoBySlug = new Map(REPO_POSTS.map((post) => [post.slug, post]));
const blogs = (live.blogs as Array<{ slug: string; id: string }>)
  .filter((post) => !PLACEHOLDER_POSTS.has(post.slug))
  .map((post) => repoBySlug.get(post.slug) ?? post);
for (const post of REPO_POSTS) {
  if (!blogs.some((entry) => entry.slug === post.slug)) blogs.push(post);
}

const seedFaqs = new Map(INITIAL_DATA.services.map((service) => [service.slug, service.faqs]));
const next = faqsOnly
  ? {
      ...live,
      services: (live.services as Array<{ slug: string; faqs: unknown[] }>).map((service) => ({
        ...service,
        faqs: seedFaqs.get(service.slug) ?? service.faqs,
      })),
      pageFaqs: INITIAL_DATA.pageFaqs,
    }
  : { ...live, projects: REAL_PROJECTS, blogs, social: INITIAL_DATA.social };

if (faqsOnly) {
  for (const service of next.services as Array<{ slug: string; faqs: unknown[] }>) {
    const was = live.services.find((s: { slug: string }) => s.slug === service.slug);
    console.log(`  ${service.slug}: ${was?.faqs?.length ?? 0} -> ${service.faqs.length} FAQs`);
  }
  for (const [page, faqs] of Object.entries(INITIAL_DATA.pageFaqs)) {
    console.log(`  page ${page}: ${live.pageFaqs?.[page]?.length ?? 'none'} -> ${faqs.length} FAQs`);
  }
}

if (!faqsOnly) {
  console.log('\nProjects:', live.projects.map((p: { slug: string }) => p.slug).join(', '));
  console.log('     -> ', REAL_PROJECTS.map((p) => p.slug).join(', '));
  console.log('\nPosts removed:', live.blogs.filter((p: { slug: string }) => PLACEHOLDER_POSTS.has(p.slug)).map((p: { slug: string }) => p.slug).join(', ') || 'none');
  for (const post of blogs as Array<{ slug: string; published?: boolean; date?: string }>) {
    const was = live.blogs.find((p: { slug: string }) => p.slug === post.slug);
    const from = was ? `${was.published === false ? 'draft' : 'live'} ${was.date || 'undated'}` : 'new';
    console.log(`  ${post.slug}: ${from} -> ${post.published === false ? 'draft' : 'published'} ${post.date || 'undated'}`);
  }
  console.log('\nSocial:', next.social.map((s: { url: string }) => s.url).join(', '));
}

if (!apply) {
  console.log('\nDry run. Re-run with --apply to write.');
  process.exit(0);
}

// Code that predates pageFaqs strips it on write. The new code's GET always
// includes it (the sanitizer fills it in), so its absence means not deployed.
if (faqsOnly && !live.pageFaqs) {
  console.error('The FAQ code is not live yet (/api/content has no pageFaqs). Deploy first.');
  process.exit(1);
}

// The old code strips fields it does not know (agencies) and the case-study
// images ship with the deploy, so writing before the deploy is live would
// store a half-broken document.
const probe = await fetch(`${BASE}${REAL_PROJECTS[0].image}`, { method: 'HEAD' });
if (probe.status !== 200 || !(probe.headers.get('content-type') ?? '').includes('image')) {
  console.error(`The new deploy is not live yet (${REAL_PROJECTS[0].image} -> ${probe.status}). Deploy first.`);
  process.exit(1);
}

const put = await fetch(`${BASE}/api/content`, {
  method: 'PUT',
  headers: { 'content-type': 'application/json', cookie },
  body: JSON.stringify(next),
});
const result = await put.json().catch(() => ({}));
if (put.status !== 200) {
  console.error(`Write failed: ${put.status} ${JSON.stringify(result)}`);
  process.exit(1);
}
const stored = result.data;
if (faqsOnly && !stored.pageFaqs) console.warn('Warning: pageFaqs was stripped; is the new code deployed?');
const missingAgencies = stored.projects.filter((p: { agencies?: string[] }) => !p.agencies?.length).length;
console.log(`\nWritten. ${stored.projects.length} projects, ${stored.blogs.length} posts stored.`);
if (missingAgencies) console.warn(`Warning: ${missingAgencies} projects lost their agencies; is the new code deployed?`);
