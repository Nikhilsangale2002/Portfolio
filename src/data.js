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


export const TRAIL_PHOTOS = [ccLive, bkLanding, ccHome, bkBook, ccStore1, bkHome, ccHistory, bkExplore, ccRoutines, bkAuthor, ccConversation, rcPhone2]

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
  'I built the Go relay that streams audio between the app and Gemini Live. The first token comes back in about 433ms on average (309ms at best), and nothing on the audio path waits on Postgres or Redis.',
  'Calls run on Opus over WebRTC and fall back to WebSocket. You can talk over the AI, and a dropped call reconnects.',
  'Billing is per second. Time lost to a bad connection is not charged, and row locks stop a call from being billed twice.',
  'Razorpay (9 currencies) and Apple In-App Purchase feed one credit ledger, and every payment is verified on the server.',
  'All six companions remember you. They keep saved facts and call summaries, and search older calls with pgvector.',
  'I run production on AWS (EC2, RDS, S3) with Docker Compose, behind Cloudflare and Nginx. API uptime is 99.9%.',
  'I set up the CI/CD, Sentry, Prometheus and Grafana, and wrote 2,300+ automated tests across the backend, relay and app.',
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
  'I built the FastAPI backend (150+ API operations) and the Next.js frontend for search, reviews, clubs and the assistant.',
  'The assistant is a RAG system that answers from our own catalogue. It merges pgvector, full-text and typo-tolerant search with Reciprocal Rank Fusion, then gives Gemini the top 12 books.',
  'Chat is a LangGraph workflow with streamed replies. Every book it cites is checked against the catalogue.',
  'I wrote an evaluation pipeline with an LLM judge. On 24 test questions, correct citations went from 87% to 100%.',
  'FastAPI, Next.js and Celery run as a modular monolith in Docker behind Nginx. I also designed the multi-AZ AWS setup, with ECS Fargate, RDS and blue/green releases.',
  '1,800+ tests in pytest, Vitest and Playwright run in GitHub Actions, along with dependency, secret and container scans.',
]

export const RC_POINTS = [
  'I used Gemini Vision and OCR to read product details from several photos at once, with a confidence score on each result. It cut manual data entry by 60%.',
  'I built 100+ Flask REST APIs and the React frontend, split into 6 services that deploy separately.',
  'I wrote the Chrome extension (Manifest V3), which pulls product data from 900+ store domains using JSON-LD, Microdata and the DOM.',
  'It ran on AWS EC2 with Docker Compose and Nginx, at 99.9% uptime and under 100ms of API routing overhead.',
]

export const BOOK = [
  { title: 'CareCaller Ads Agent', sub: 'Daily social posts, approved on Telegram', year: '2026', overview: 'An agent that makes one photo and one video a day for CareCaller. It picks the topic, writes the script, and adds the voice, captions and thumbnail.', points: ['Every post comes to Telegram first, and nothing goes out until the owner taps Approve. Reply with a change and the agent edits it.', 'Approved posts are published to Instagram and YouTube, with a results report each week.', 'Covered by 151 automated tests.'], tags: 'Python · Claude Code · Three.js · FFmpeg · Kokoro TTS', link: '' },
  { title: 'KavachAI', sub: 'Real-time fraud detection platform', year: '2026', overview: 'Scores financial transactions in under 50ms with a hybrid Rule + ML + LLM pipeline: instant approve, review or block, with natural-language explanations for flagged ones.', points: ['XGBoost scoring with async Gemini explanations via Celery, AUC ~0.98, MLflow-tracked retraining.', 'FastAPI, Kafka, Redis, Postgres; rate limiting, API keys and multi-tenant isolation.', 'Next.js analyst dashboard: live monitoring, case review, billing, API keys.'], tags: 'FastAPI · Kafka · Redis · XGBoost · Gemini', link: '' },
  { title: 'HireLens', sub: 'AI recruitment platform', year: '2025', overview: 'Automates hiring from resume parsing to a secure, anti-cheat AI interview, cutting total hiring time by 70%.', points: ['Gemini resume parsing, candidate scoring and interview question generation.', 'Anti-cheat interviews: device fingerprinting, tab-switch detection, session checks.', 'Flask + JWT + Redis token bucket; Docker and Nginx on AWS EC2 at 99.9% uptime.'], tags: 'Next.js · Flask · Docker · MySQL · Redis', link: 'https://github.com/Nikhilsangale2002/Hirelens' },
  { title: 'ScrapeMind AI', sub: 'Universal AI scraper engine', year: '2025', overview: 'A Chrome extension and FastAPI backend that extracts structured product data from 500+ stores, with an AI fallback.', points: ['Manifest V3 extension with Gemini at 85%+ extraction confidence.', 'Token bucket and sliding window limits per user and endpoint.', 'RabbitMQ with dead-letter retries; 40+ Prometheus metrics; zero-downtime deploys.'], tags: 'FastAPI · Gemini · RabbitMQ · Prometheus', link: 'https://github.com/Nikhilsangale2002/ScraperMind-AI' },
  { title: 'ATS Resume Scoring', sub: 'Offline AI/NLP scoring system', year: '2025', overview: 'Scores resumes against job descriptions with local AI only: no API keys, fully offline, under 3 seconds per resume.', points: ['7-category weighted engine, from skills to semantic match.', 'PDF/DOCX parsing with fallbacks, spaCy skills, Sentence Transformers.', 'JWT, Redis sliding window, Celery workers; 100+ requests a minute.'], tags: 'FastAPI · Next.js · spaCy · Redis', link: 'https://github.com/Nikhilsangale2002/Resume_ATS_System' },
  { title: 'Portfolio', sub: 'This website', year: '2026', overview: 'The site you are reading: letters that follow you, screens that fall, a phone that turns as you scroll, and this book.', points: ['React + Vite, Tailwind, Framer Motion, Lenis smooth scroll.', 'Liquid glass nav with an SVG lens filter.', 'PostHog analytics on project and contact clicks.'], tags: 'React · Vite · Framer Motion · PostHog', link: 'https://github.com/Nikhilsangale2002/Portfolio' },
]

export const SKILLS = [
  ['Frontend', 'React, Next.js, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, Flutter (Android and iOS)'],
  ['Backend & data', 'Python (Flask, FastAPI), Go (Fiber), REST APIs, PostgreSQL, MySQL, Redis'],
  ['AI / GenAI', 'Gemini (Vision, Live API), GPT-4 Realtime, LangGraph, LangChain, RAG, LLM evaluation, pgvector, hybrid and semantic search, prompt engineering, NLP, Sentence Transformers'],
  ['Cloud & DevOps', 'AWS (EC2, ECS Fargate, S3, CloudFront, RDS, SES), GCP, Docker, Nginx, GitHub Actions, Cloudflare'],
  ['Monitoring & queues', 'Prometheus, Grafana, Sentry, Redis Queue, Celery'],
  ['Other', 'WebRTC, WebSocket, Firebase Auth, Razorpay, Git, Linux, Postman, Agile/Scrum, Jira, Google Analytics, PostHog'],
]
