// Prerenders static HTML for blog posts (and basic meta pages) after `vite build`,
// so AI/search crawlers can read title, meta description, body text and
// BlogPosting/FAQPage JSON-LD without executing JavaScript.
// React replaces the prerendered #root content on load, so the SPA is unchanged.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE = 'https://mgrdoc.com';

// --- Extract blogPosts array literal from src/data.js (it is JSON-shaped) ---
function loadBlogPosts() {
  const src = readFileSync(join(root, 'src/data.js'), 'utf8');
  const marker = 'export const blogPosts = ';
  const start = src.indexOf(marker);
  if (start === -1) throw new Error('blogPosts not found in src/data.js');
  const open = src.indexOf('[', start);
  let depth = 0, inStr = false, esc = false;
  for (let j = open; j < src.length; j++) {
    const c = src[j];
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === '"') inStr = false;
    } else if (c === '"') inStr = true;
    else if (c === '[' || c === '{') depth++;
    else if (c === ']' || c === '}') {
      depth--;
      if (depth === 0) return JSON.parse(src.slice(open, j + 1));
    }
  }
  throw new Error('blogPosts array is not closed');
}

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsonLd = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

function isoDate(date = '') {
  const p = date.split('.').map((x) => x.trim()).filter(Boolean);
  return p.length === 3 ? `${p[0]}-${p[1].padStart(2, '0')}-${p[2].padStart(2, '0')}` : date;
}

const template = readFileSync(join(dist, 'index.html'), 'utf8');

function renderPage({ path, title, description, headExtra = '', bodyHtml }) {
  let html = template;
  html = html.replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(
    /<meta name="description" content=".*?" \/>/,
    `<meta name="description" content="${esc(description)}" />`
  );
  const head = [
    `<link rel="canonical" href="${SITE}${path}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${SITE}${path}" />`,
    `<meta property="og:type" content="article" />`,
    headExtra,
  ].join('\n  ');
  html = html.replace('</head>', `  ${head}\n</head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
  const out = join(dist, path, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  return out;
}

function blockHtml(block, post) {
  if (block.type === 'text') {
    return `<p>${esc(block.content).replace(/\n/g, '<br />')}</p>`;
  }
  if (block.type === 'image') {
    return `<figure><img src="${esc(block.content)}" alt="${esc(post.title)}" loading="lazy" /></figure>`;
  }
  if (block.type === 'link') {
    return `<p><a href="${esc(block.content)}" target="_blank" rel="noopener noreferrer">${esc(block.label || block.content)}</a></p>`;
  }
  if (block.type === 'video') {
    return `<figure><video controls preload="metadata" poster="${esc(block.poster || post.image || '')}"><source src="${esc(block.content)}" type="video/mp4" /></video></figure>`;
  }
  if (block.type === 'youtube') {
    return `<p><a href="https://www.youtube.com/watch?v=${esc(block.content)}">YouTube 영상 보기</a></p>`;
  }
  return '';
}

const posts = loadBlogPosts();

// --- Blog post pages ---
for (const post of posts) {
  const iso = isoDate(post.date);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE}/blog/${post.id}` },
    headline: post.title,
    image: post.image ? [`${SITE}${post.image}`] : undefined,
    datePublished: iso,
    dateModified: iso,
    author: {
      '@type': 'Person',
      name: '성기원',
      jobTitle: '한의사',
      description: '경희무교로한의원 대표원장, RMSK(미국 근골격초음파 자격)',
      worksFor: { '@type': 'Organization', name: '경희무교로한의원', url: SITE },
    },
    publisher: {
      '@type': 'Organization',
      name: '경희무교로한의원',
      logo: { '@type': 'ImageObject', url: `${SITE}/assets/logo_final.png` },
    },
    description: post.preview,
  };
  const faqSchema =
    post.faq && post.faq.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faq.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }
      : null;

  const faqHtml =
    post.faq && post.faq.length > 0
      ? `<section><h2>자주 묻는 질문</h2>${post.faq
          .map((item) => `<h3>Q. ${esc(item.q)}</h3><p>${esc(item.a)}</p>`)
          .join('')}</section>`
      : '';

  const bodyHtml = `<main><article>
    <p><a href="/blog">블로그 목록으로 돌아가기</a></p>
    <h1>${esc(post.title)}</h1>
    <p><time datetime="${esc(iso)}">${esc(post.date)}</time> | 경희무교로한의원</p>
    ${(post.blocks || []).map((b) => blockHtml(b, post)).join('\n')}
    ${faqHtml}
    <p><a href="https://booking.naver.com/booking/13/bizes/384022">네이버 예약하기</a></p>
  </article></main>`;

  renderPage({
    path: `/blog/${post.id}`,
    title: `${post.title} | 경희무교로한의원`,
    description: post.preview || '',
    headExtra: [jsonLd(schema), faqSchema ? jsonLd(faqSchema) : ''].filter(Boolean).join('\n  '),
    bodyHtml,
  });
}

// --- Blog list page ---
renderPage({
  path: '/blog',
  title: '블로그 | 경희무교로한의원',
  description:
    '경희무교로한의원 블로그. 통증·근골격계·운동부상의 증상 자가 체크와 초음파 확인, 치료 방향을 질문·답변 형태로 정리했습니다.',
  bodyHtml: `<main><h1>경희무교로한의원 블로그</h1><ul>${posts
    .map(
      (p) =>
        `<li><a href="/blog/${p.id}">${esc(p.title)}</a> <time datetime="${esc(isoDate(p.date))}">${esc(p.date)}</time><p>${esc(p.preview || '')}</p></li>`
    )
    .join('')}</ul></main>`,
});

// --- Main pages: title/meta/canonical + heading summary for crawlers ---
const clinicSummary =
  '서울특별시 중구 무교로 16 대한체육회관 7층 경희무교로한의원. 통증·근골격계·운동부상을 초음파로 확인하고 진료 방향을 안내합니다. 평일 09:30–19:00, 토요일은 격주 휴진이오니 미리 문의 후 예약해주세요.';
const mainPages = [
  ['/doctor', '의료진 소개', '경희무교로한의원 대표원장 성기원 한의사 소개. RMSK(미국 근골격초음파 자격).'],
  ['/departments', '진료과목', '경희무교로한의원 진료과목 안내. 통증, 근골격계 질환, 운동부상, 체질개선 등.'],
  ['/contact', '찾아오시는 길', '경희무교로한의원 오시는 길. 서울특별시 중구 무교로 16 대한체육회관 7층.'],
  ['/timetable', '진료시간표', '경희무교로한의원 진료시간 안내. 평일 09:30–19:00, 토요일은 격주 휴진이오니 미리 문의 후 예약해주세요.'],
  ['/faq', '자주 묻는 질문', '경희무교로한의원 진료와 예약에 관한 자주 묻는 질문.'],
];
for (const [path, name, description] of mainPages) {
  renderPage({
    path,
    title: `${name} | 경희무교로한의원`,
    description,
    bodyHtml: `<main><h1>${esc(name)}</h1><p>${esc(description)}</p><p>${esc(clinicSummary)}</p></main>`,
  });
}

console.log(`Prerendered ${posts.length} blog posts + blog list + ${mainPages.length} main pages.`);

// Runs automatically via `npm run build` in the GitHub Pages workflow.
