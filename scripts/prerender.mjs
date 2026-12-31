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

function renderPage({ path, title, description, headExtra = '', bodyHtml, ogType = 'article' }) {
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
    `<meta property="og:type" content="${esc(ogType)}" />`,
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

// --- Clinic info shared by home / department / main pages ---
const BOOKING = 'https://booking.naver.com/booking/13/bizes/384022';
const clinicSummary =
  '서울특별시 중구 무교로 16 대한체육회관 7층 경희무교로한의원. 통증·근골격계·운동부상을 초음파로 확인하고 진료 방향을 안내합니다. 평일 09:30–19:00, 점심시간에도 진료합니다. 토요일은 격주 휴진이오니 미리 문의 후 예약해주세요. 1/2, 1/16, 1/30 토요일 휴진.';
const clinicSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  '@id': `${SITE}/#clinic`,
  name: '경희무교로한의원',
  url: SITE,
  telephone: '070-7759-7779',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '무교로 16 대한체육회관 7층',
    addressLocality: '중구',
    addressRegion: '서울특별시',
    postalCode: '04522',
    addressCountry: 'KR',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:30',
      closes: '19:00',
    },
  ],
  medicalSpecialty: ['통증', '근골격계 질환', '운동부상'],
  employee: {
    '@type': 'Person',
    name: '성기원',
    jobTitle: '한의사',
    description: '경희무교로한의원 대표원장, RMSK(미국 근골격초음파 자격)',
  },
  potentialAction: {
    '@type': 'ReserveAction',
    target: BOOKING,
    name: '네이버 예약하기',
  },
  sameAs: ['https://blog.naver.com/mgrdoc', 'https://www.instagram.com/seongki11'],
};
const clinicInfoHtml = `<section><h2>경희무교로한의원 안내</h2>
<p>${esc(clinicSummary)}</p>
<p>대표원장 성기원 한의사, RMSK(미국 근골격초음파 자격). 전화 070-7759-7779.</p>
<p><a href="${BOOKING}">네이버 예약하기</a> · <a href="/contact">찾아오시는 길</a> · <a href="/timetable">진료시간표</a></p></section>`;

// --- Department pages ---
const departmentPages = [
  ['/departments/spine-disk', '척추/디스크 클리닉',
    '목·허리 디스크(추간판탈출증), 척추관협착증, 급성 요추염좌, 거북목·일자목 등 척추 관련 통증 진료 안내.',
    ['목/허리 디스크 (추간판탈출증)', '척추관협착증', '급성 요추염좌', '거북목/일자목']],
  ['/departments/joint-pain', '관절/통증 클리닉',
    '테니스·골프엘보, 손목터널증후군, 방아쇠수지, 무릎·고관절 통증 등 부위별 관절 통증 진료 안내.',
    ['팔꿈치 (테니스/골프엘보)', '손목 (손목터널증후군 / 건초염)', '손가락 (방아쇠수지 / 관절염)', '무릎 (퇴행성 관절염 / 연골·인대 손상)', '고관절 (대전자 점액낭염 / 고관절염)']],
  ['/departments/shoulder', '어깨 관절 클리닉',
    '오십견(유착성 관절낭염), 회전근개 파열, 어깨 충돌 증후군, 석회성 건염 등 어깨 통증 진료 안내.',
    ['오십견 (유착성 관절낭염)', '회전근개 파열', '어깨 충돌 증후군', '석회성 건염 / 점액낭염', '견쇄관절 질환']],
  ['/departments/myofascial-pain', '근막통증증후군 클리닉',
    '쉬어도 풀리지 않는 만성 뻐근함, 통증 유발점과 신경 포착을 확인하는 근막통증 진료 안내.',
    ['통증 유발점(Trigger Point)', '목·어깨·등 통증', '승모근·견갑거근·능형근 관련 통증']],
  ['/departments/traffic-accident', '교통사고 클리닉',
    '교통사고 후 목·허리 통증, 손발 저림 등 후유증 진료와 자동차 보험 적용 안내.',
    ['편타성 손상(Whiplash Injury)', '목·허리 근골격계 통증', '손발 저림 등 신경계 증상', '자동차 보험 적용 안내']],
  ['/departments/respiratory', '보폐고 엔오(NO) 클리닉',
    '비염·축농증 등 만성 코 질환과 기침 등 호흡기 증상 진료 안내.',
    ['만성 코 질환 (비염/축농증)', '기침', '목소리·호흡기 불편감']],
  ['/departments/diet', '비만/다이어트 클리닉',
    '체질 개선을 목표로 하는 다이어트 진료 안내. 엔오슬림환 관련 상담.',
    ['체질개선 다이어트', '엔오슬림환 상담']],
  ['/enoslim-guide', '엔오슬림환 복용 가이드',
    '엔오슬림환 복용 방법 안내. 식사 30분 전 복용을 권장하며, 속쓰림이 있다면 식후 복용을 안내합니다.',
    ['복용법: 식사 30분 전 권장', '속쓰림이 있다면 식후 복용']],
  ['/departments/immune-boosting', '면역력 강화 클리닉',
    '공진단·경옥고 등 면역력 강화 프로그램 안내. 만성 피로, 수험생, 노년층 건강 상담.',
    ['공진단', '경옥고', '면역부스팅 프로그램 안내']],
  ['/departments/injections', '약침치료 클리닉',
    '태반약침, PDRN 약침, N약침, 초음파 유도하 하이드로다이섹션 등 약침 치료 안내.',
    ['태반약침', 'PDRN 약침', 'N약침(엔오약침)', '초음파 유도하 하이드로다이섹션']],
  ['/departments/injections/placenta', '태반약침',
    '태반약침 안내. 만성 피로, 갱년기 증상 등 상담 후 진료 방향을 안내합니다.',
    ['만성 피로 상담', '갱년기 증상 상담']],
  ['/departments/injections/pdrn', 'PDRN 약침',
    '초음파 유도하 PDRN 약침 치료 안내. 관절·인대·힘줄 손상과 만성 통증 진료 방향을 안내합니다.',
    ['초음파 유도하 정밀 시술', '관절·인대·힘줄 손상', '만성 통증 및 염증']],
  ['/departments/injections/n-injection', 'N약침(엔오약침)',
    '산화질소(NO)를 활용한 N약침 안내. 혈류와 염증 관련 진료 방향을 상담합니다.',
    ['산화질소(NO) 활용', '혈류·염증 관련 상담']],
  ['/departments/injections/hydrodissection', '초음파 유도하 하이드로다이섹션',
    '초음파로 확인하며 유착과 압박 부위를 분리하는 하이드로다이섹션 치료 안내. RMSK(미국 근골격초음파 자격) 보유 원장이 진료합니다.',
    ['초음파 유도하 정확한 타겟팅', '비수술적 치료', '신경 압박 부위 확인']],
  ['/non-covered-notice', '비급여 진료비용 고시',
    '의료법 제45조에 따라 고시하는 경희무교로한의원 비급여 진료비용 안내.',
    ['비급여 항목과 가격 고시']],
];
for (const [path, name, description, topics] of departmentPages) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': `${SITE}${path}`,
    name: `${name} | 경희무교로한의원`,
    description,
    url: `${SITE}${path}`,
    inLanguage: 'ko-KR',
    isPartOf: { '@type': 'WebSite', name: '경희무교로한의원', url: SITE },
    about: { '@id': `${SITE}/#clinic` },
    provider: { '@id': `${SITE}/#clinic` },
  };
  renderPage({
    path,
    title: `${name} | 경희무교로한의원`,
    description,
    ogType: 'website',
    headExtra: [jsonLd(clinicSchema), jsonLd(schema)].join('\n  '),
    bodyHtml: `<main><h1>${esc(name)}</h1><p>${esc(description)}</p>
<section><h2>진료 분야</h2><ul>${topics.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></section>
<p>초음파로 통증의 원인을 확인하고, 손상된 조직의 회복을 돕는 맞춤 치료를 설계합니다.</p>
${clinicInfoHtml}</main>`,
  });
}

// --- Home page ---
const homeDescription =
  '시청역·광화문 무교동 경희무교로한의원. 점심시간에도 진료합니다. 직장인 목·어깨 통증과 운동부상을 초음파로 확인하고 진료 방향을 안내합니다. 조직 재생력을 높입니다.';
renderPage({
  path: '/',
  title: '경희무교로한의원 - 바른 진단, 바른 치료',
  description: homeDescription,
  ogType: 'website',
  headExtra: jsonLd(clinicSchema),
  bodyHtml: `<main>
<p>무교동·시청역 통증·운동부상 진료</p>
<h1>조직 재생력을 높입니다</h1>
<p>오래된 통증, 원인부터 확인하세요. 초음파로 통증의 원인을 확인하고, 손상된 조직의 회복을 돕는 맞춤 치료를 설계합니다.</p>
<p>통증 해소 및 운동능력 향상</p>
<p>엉킨 조직의 유착과 압박을 풀어, 통증은 지우고 운동 능력은 높이는 치료.</p>
<p>운동하다 다쳤을 때, 오래된 통증일 때 — 아픈 이유부터 확인하세요.</p>
<section><h2>처음 오셔도 어렵지 않습니다</h2><ol>
<li>예약하고 오세요 — 네이버 예약이나 전화로 편한 시간을 잡아 주세요. 시청역·무교동 대한체육회관 7층입니다.</li>
<li>원인을 확인합니다 — 언제, 어떤 동작에서 아픈지 듣고, 초음파로 힘줄·인대·관절 주변 조직 상태를 함께 살펴봅니다.</li>
<li>방향을 함께 정합니다 — 확인한 내용을 바탕으로 치료 방향과 집에서 할 관리를 안내합니다. 무리한 치료를 권하지 않습니다.</li>
</ol><p><a href="/blog">내 증상 확인하기</a></p></section>
<section><h2>어디가 불편하신가요?</h2><ul>${[
    ['/departments/joint-pain', '관절/관절염'],
    ['/departments/spine-disk', '척추/디스크'],
    ['/departments/shoulder', '어깨/회전근개'],
    ['/departments/myofascial-pain', '근막통증'],
    ['/departments/traffic-accident', '교통사고치료'],
    ['/departments/respiratory', '호흡기/면역'],
    ['/departments/diet', '비만/다이어트'],
    ['/departments/immune-boosting', '면역부스팅'],
    ['/departments/injections', '통증 집중 진료'],
  ]
    .map(([p, n]) => `<li><a href="${p}">${esc(n)}</a></li>`)
    .join('')}</ul>
<p><a href="/departments">진료과목 전체 보기</a> · <a href="/doctor">의료진 소개</a> · <a href="/blog">블로그</a></p></section>
${clinicInfoHtml}
</main>`,
});

// --- Main pages: title/meta/canonical + heading summary for crawlers ---
const mainPages = [
  ['/doctor', '의료진 소개', '경희무교로한의원 대표원장 성기원 한의사 소개. RMSK(미국 근골격초음파 자격).'],
  ['/departments', '진료과목', '경희무교로한의원 진료과목 안내. 통증, 근골격계 질환, 운동부상, 체질개선 등.'],
  ['/contact', '찾아오시는 길', '경희무교로한의원 오시는 길. 서울특별시 중구 무교로 16 대한체육회관 7층.'],
  ['/timetable', '진료시간표', '경희무교로한의원 진료시간 안내. 평일 09:30–19:00, 토요일은 격주 휴진이오니 미리 문의 후 예약해주세요. 1/2, 1/16, 1/30 토요일 휴진.'],
  ['/faq', '자주 묻는 질문', '경희무교로한의원 진료와 예약에 관한 자주 묻는 질문.'],
];
for (const [path, name, description] of mainPages) {
  const deptList =
    path === '/departments'
      ? `<ul>${departmentPages.map(([p, n]) => `<li><a href="${p}">${esc(n)}</a></li>`).join('')}</ul>`
      : '';
  renderPage({
    path,
    title: `${name} | 경희무교로한의원`,
    description,
    ogType: 'website',
    headExtra: jsonLd(clinicSchema),
    bodyHtml: `<main><h1>${esc(name)}</h1><p>${esc(description)}</p>${deptList}${clinicInfoHtml}</main>`,
  });
}

console.log(
  `Prerendered home + ${departmentPages.length} department pages + ${posts.length} blog posts + blog list + ${mainPages.length} main pages.`
);

// Runs automatically via `npm run build` in the GitHub Pages workflow.
