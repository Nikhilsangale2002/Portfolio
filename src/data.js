// Images and copy shared by the sections. Copy comes from the approved design canvas.
import ccStore1 from './assets/carecaller-v2/store-1.webp'
import ccStore3 from './assets/carecaller-v2/store-3.webp'
import ccHome from './assets/carecaller-v2/home.webp'
import ccCall from './assets/carecaller-v2/call.webp'
import ccLive from './assets/carecaller-v2/live-call.webp'
import ccHistory from './assets/carecaller-v2/history.webp'
import ccConversation from './assets/carecaller-v2/conversation.webp'
import ccRoutines from './assets/carecaller-v2/routines.webp'
import ccAdmin from './assets/carecaller-v2/admin.webp'
import ccIcon from './assets/carecaller/icon.webp'
import ccWebHome from './assets/carecaller-web/home.webp'
import ccWebFeatures from './assets/carecaller-web/features.webp'
import ccWebCompanions from './assets/carecaller-web/companions.webp'
import bkLanding from './assets/bookmarked/landing.webp'
import bkHome from './assets/bookmarked/home.webp'
import bkBook from './assets/bookmarked/book.webp'
import bkExplore from './assets/bookmarked/explore.webp'
import bkMyBooks from './assets/bookmarked/mybooks.webp'
import bkAuthor from './assets/bookmarked/author.webp'
import rcPhone1 from './assets/reclaim/phone-1.webp'
import rcPhone2 from './assets/reclaim/phone-2.webp'
import rcIcon from './assets/reclaim/reclaim-icon.jpg'
import rcCover from './assets/reclaim-web/cover.webp'
import rcResold from './assets/reclaim-web/resold.webp'
import rcRepaired from './assets/reclaim-web/repaired.webp'
import rcRecycled from './assets/reclaim-web/recycled.webp'

export const img = {
  ccStore1, ccStore3, ccHome, ccCall, ccLive, ccHistory, ccConversation, ccRoutines, ccAdmin, ccIcon,
  ccWebHome, ccWebFeatures, ccWebCompanions,
  bkLanding, bkHome, bkBook, bkExplore, bkMyBooks, bkAuthor,
  rcPhone1, rcPhone2, rcIcon, rcCover, rcResold, rcRepaired, rcRecycled,
}

export const LINKS = {
  email: 'nikhilsangale121@gmail.com',
  github: 'https://github.com/nikhilsangale2002',
  linkedin: 'https://www.linkedin.com/in/nikhil-sangale-053921292',
  ccAppStore: 'https://apps.apple.com/in/app/carecaller/id6784682705',
  ccSite: 'https://carecaller.in/',
  rcSite: 'https://www.reclaim.world/',
  rcAppStore: 'https://apps.apple.com/in/app/reclaim/id6744350699',
  rcPlay: 'https://play.google.com/store/apps/details?id=com.world.Reclaim',
  rcChrome: 'https://chromewebstore.google.com/detail/reclaim/loihekpmijphnlhoegfphgpnegohefkl',
}


// kind sets the tile shape in the hero wall: phone screen, web page or square photo
const P = (src) => ({ src, kind: 'phone' })
const W = (src) => ({ src, kind: 'web' })
const S = (src) => ({ src, kind: 'sq' })
export const WALL = [
  [P(ccLive), W(bkBook), S(rcResold), P(ccHistory)],
  [W(bkLanding), P(ccStore1), W(rcCover), W(bkMyBooks)],
  [P(rcPhone1), W(bkExplore), P(ccConversation), S(rcRepaired)],
  [W(ccAdmin), P(ccHome), W(bkAuthor), P(rcPhone2)],
  [P(ccRoutines), S(rcRecycled), W(bkHome), P(ccCall)],
  [W(bkLanding), P(ccStore3), W(ccAdmin), W(bkBook)],
  [P(ccConversation), W(rcCover), P(ccLive), W(bkExplore)],
  [W(bkMyBooks), P(rcPhone1), P(ccHistory), S(rcResold)],
]

export const TRAIL_PHOTOS = [ccLive, bkLanding, ccHome, bkBook, ccStore1, bkHome, ccHistory, bkExplore, ccRoutines, bkAuthor, ccConversation, rcPhone2]

export const LATEST = [
  { date: 'Dec 1', title: 'Trial conversion and notification preferences', src: ccHome },
  { date: 'Nov 30', title: 'Consent and data controls', src: ccHistory },
  { date: 'Nov 27', title: 'Post-call feedback', src: ccConversation },
]

export const CC_SCREENS = [
  { src: ccStore1, alt: 'App Store: Talk it out. Any hour.' },
  { src: ccHome, alt: 'Home' },
  { src: ccCall, alt: 'Pick a companion' },
  { src: ccLive, alt: 'Live call' },
  { src: ccHistory, alt: 'History' },
  { src: ccConversation, alt: 'Conversation transcript' },
  { src: ccRoutines, alt: 'Routines' },
  { src: ccStore3, alt: 'App Store: Not a chatbot. A real call.' },
]

export const CC_SITE = [
  { label: 'Home', slug: 'home', src: ccWebHome },
  { label: 'Features', slug: 'features', src: ccWebFeatures },
  { label: 'Companions', slug: 'companions', src: ccWebCompanions },
]

export const CC_POINTS = [
  'Cross-call AI memory: Vertex AI extracts facts and a last-call summary, injected into the next call with zero added latency.',
  'Razorpay (9-currency live FX) and Apple IAP settled into one idempotent, row-locked ledger.',
  'Call reliability: auto-reconnect with backoff, dead-air billing exclusion, TTFT monitoring, hold and resume.',
  'Recordings and speaker-attributed transcripts, routines that ring on schedule, consent and data controls, post-call feedback.',
  'Sentry across 3 services, Prometheus + Grafana alerting, 175+ backend tests and a full Go suite.',
]

export const BK_PAGES = [
  { label: 'Landing', src: bkLanding },
  { label: 'Home', src: bkHome },
  { label: 'Book', src: bkBook },
  { label: 'Explore', src: bkExplore },
  { label: 'My Books', src: bkMyBooks },
  { label: 'Author', src: bkAuthor },
]

export const BK_POINTS = [
  'Planned and built in seven stages: discover, join, come back, read, together, account and system.',
  'Book pages with a 3D cover, live reading progress and an on-screen adaptations tab.',
  'AI book companion that talks a book through at your page, without spoilers past it.',
  'Shelves, a yearly reading challenge, taste onboarding, clubs and community; one design and motion system across every page.',
]

export const RC_POINTS = [
  'Gemini Vision + OCR fusion with confidence scoring cut manual data entry by 60%.',
  '100+ Flask REST APIs and a React frontend across 6 microservices.',
  'Manifest V3 Chrome extension scraping 900+ domains (JSON-LD, Microdata, DOM).',
  'AWS EC2 + Docker Compose + Nginx at 99.9% uptime, sub-100ms routing overhead.',
]

export const BOOK = [
  { title: 'KavachAI', sub: 'Real-time fraud detection platform', year: '2026', overview: 'Scores financial transactions in under 50ms with a hybrid Rule + ML + LLM pipeline: instant approve, review or block, with natural-language explanations for flagged ones.', points: ['XGBoost scoring with async Gemini explanations via Celery, AUC ~0.98, MLflow-tracked retraining.', 'FastAPI, Kafka, Redis, Postgres; rate limiting, API keys and multi-tenant isolation.', 'Next.js analyst dashboard: live monitoring, case review, billing, API keys.'], tags: 'FastAPI · Kafka · Redis · XGBoost · Gemini', link: '' },
  { title: 'HireLens', sub: 'AI recruitment platform', year: '2025', overview: 'Automates hiring from resume parsing to a secure, anti-cheat AI interview, cutting total hiring time by 70%.', points: ['Gemini resume parsing, candidate scoring and interview question generation.', 'Anti-cheat interviews: device fingerprinting, tab-switch detection, session checks.', 'Flask + JWT + Redis token bucket; Docker and Nginx on AWS EC2 at 99.9% uptime.'], tags: 'Next.js · Flask · Docker · MySQL · Redis', link: 'https://github.com/Nikhilsangale2002/Hirelens' },
  { title: 'ScrapeMind AI', sub: 'Universal AI scraper engine', year: '2025', overview: 'A Chrome extension and FastAPI backend that extracts structured product data from 500+ stores, with an AI fallback.', points: ['Manifest V3 extension with Gemini at 85%+ extraction confidence.', 'Token bucket and sliding window limits per user and endpoint.', 'RabbitMQ with dead-letter retries; 40+ Prometheus metrics; zero-downtime deploys.'], tags: 'FastAPI · Gemini · RabbitMQ · Prometheus', link: 'https://github.com/Nikhilsangale2002/ScraperMind-AI' },
  { title: 'ATS Resume Scoring', sub: 'Offline AI/NLP scoring system', year: '2025', overview: 'Scores resumes against job descriptions with local AI only: no API keys, fully offline, under 3 seconds per resume.', points: ['7-category weighted engine, from skills to semantic match.', 'PDF/DOCX parsing with fallbacks, spaCy skills, Sentence Transformers.', 'JWT, Redis sliding window, Celery workers; 100+ requests a minute.'], tags: 'FastAPI · Next.js · spaCy · Redis', link: 'https://github.com/Nikhilsangale2002/Resume_ATS_System' },
  { title: 'Portfolio', sub: 'This website', year: '2026', overview: 'The site you are reading: water that fills as you scroll, letters that follow you, screens that fall, and this book.', points: ['React + Vite, Tailwind, Framer Motion, Lenis smooth scroll.', 'Liquid glass nav with an SVG lens filter.', 'PostHog analytics on resume, project and contact clicks.'], tags: 'React · Vite · Framer Motion · PostHog', link: 'https://github.com/Nikhilsangale2002/Portfolio' },
]

export const SKILLS = [
  ['Frontend', 'React, Next.js, JavaScript, Tailwind CSS, Flutter'],
  ['Backend & data', 'Python (Flask, FastAPI), Go (Fiber), REST, WebSocket, WebRTC, PostgreSQL, pgvector, MySQL, Redis'],
  ['AI / GenAI', 'Gemini (Vision, Live), GPT-4o Realtime, RAG, prompt engineering, NLP, embeddings, Sentence Transformers'],
  ['Cloud & DevOps', 'AWS (EC2, S3, SES, SNS, RDS, CloudWatch), Docker, Nginx, GitHub Actions, Cloudflare'],
  ['Monitoring', 'Prometheus, Grafana, Sentry, AWS CloudWatch'],
]
