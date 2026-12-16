import signalShot from '@/assets/signal.webp';
import zeissShot from '@/assets/eiss.webp';
import iotiShot from '@/assets/ioti.webp';
import { SIGNAL_HREF } from './portfolio';

/**
 * The case studies behind `/work`.
 *
 * Two kinds, told two ways. A client project is work Anadi delivered while
 * employed: the end client is named, and the page describes his part of it, not the
 * company's. Neither the employer nor dates are shown, by Anadi's choice. A
 * personal project is self-initiated, and its page is the arc of a real problem,
 * what had to be learned to solve it, what was built, and what it taught.
 *
 * `status` is the publishing gate. A `pending` study is written in full but
 * only renders under `npm run dev`, the same rule notes drafts follow, because
 * it is waiting on something only Anadi can confirm: his role, a store link. `pending` lists exactly what, and any
 * unconfirmed fact in the copy is an `[Add …]` placeholder rather than a guess.
 * Client projects carry no metrics at all; results are described in words.
 */

export type Kind = 'client' | 'personal';
export type Platform = 'Web' | 'Mobile' | 'AI';

export type Decision = { head: string; body: string };

export type Study = {
  slug: string;
  kind: Kind;
  platform: Platform;
  status: 'live' | 'pending';
  /** What publishing waits on. Rendered as a dev-only banner. */
  pending?: string[];

  /** The project's own name, for the card and the context strip. */
  name: string;
  /** The page's H1: the result or the real-world problem, not the project name. */
  title: string;
  /** `<title>`. Kept under ~60 characters. */
  seoTitle: string;
  /** Meta description and the card's standfirst. */
  description: string;
  /** One line under the card title: what came of it. */
  result: string;
  /** The card's few words. The study page tells the rest. */
  short: string;

  /** Client projects only. The employer it was delivered at is deliberately not shown. */
  client?: string;

  role: string;
  /** Personal projects only; client projects carry no dates. */
  timeline?: string;
  platformLabel: string;
  stack: string[];
  link?: { href: string; label: string };
  /** The product this study is about, as its own site's JSON-LD entity. */
  product?: { name: string; url: string; id: string };

  /** The problem, and who has it. 2–3 sentences, split into paragraphs. */
  problem: string[];
  /** Personal projects only: what had to be learned to solve it. */
  learned?: string[];
  /** What was built, and the decisions worth defending, each with its reason. */
  built: string[];
  decisions: Decision[];
  /** Public material only. `note` says where it's from. */
  proof?: { src: string; alt: string; note: string };
  /** A table of facts, for studies whose proof is data rather than a picture. */
  proofTable?: { caption: string; head: [string, string, string]; rows: [string, string, string][] };
  /** Verified results, or the change described in words. Never an estimate. */
  results: string[];
  /** Personal projects only: what it taught, what would change. */
  lessons?: string[];

  cta: { lead: string; label: string; href: string };
};

/** The soft CTA every client project ends on. */
const CLIENT_CTA = {
  lead: 'Have an app like this that needs to hold up in production?',
  label: 'Find my first bug — free',
  href: '/audit?type=app',
};

export const studies: Study[] = [
  /* --- personal --------------------------------------------------------- */

  {
    slug: 'wrapper-test',
    kind: 'personal',
    platform: 'AI',
    status: 'live',
    name: 'The Wrapper Test',
    title: 'Can a founder tell a real AI product from a thin wrapper?',
    seoTitle: 'The Wrapper Test: a diagnostic for AI products',
    description:
      'A free 13-question diagnostic that scores an AI product on defensibility, failure design, cost floor and evaluation, and writes back a nine-section breakdown.',
    result: 'A free, 13-question diagnostic with a written nine-section breakdown and shareable scores.',
    short: '13 questions. A score you can check.',
    role: 'Solo: questions, scoring, build',
    timeline: 'Sep 2026',
    platformLabel: 'Web',
    stack: ['React', 'TypeScript', 'vite-react-ssg', 'Vercel Functions', 'Resend', 'Vitest'],
    link: { href: '/teardown', label: 'Take the Wrapper Test' },
    problem: [
      'A lot of AI products are a prompt around someone else’s model. The founders building them often can’t tell whether theirs is one of those, and the people they ask either sell them something or tell them it’s fine.',
      'The useful question is narrower than “is it good”: what does the product do that the model alone doesn’t, what happens when the model is wrong, what does each request cost at the floor, and how would anyone know it got worse.',
    ],
    learned: [
      'How to turn a judgement call into a scoring model someone can check: thirteen questions, each weighted 0–3, rolled up into four axes and nine sections, with the thresholds printed on the result so a score can be argued with.',
      'How to keep “I don’t know” honest. Every question has a fourth option that scores zero but is reported separately, because an unknown is a finding in its own right and folding it into a low score hides it.',
      'How to prerender share pages from a pure function, so a link to a result carries its own title and card image without a server.',
    ],
    built: [
      'A single page at /teardown. The intro and first question are in the prerendered HTML, so the proposition is readable before any JavaScript runs. Answers stay in the browser until the reader asks for the report by email.',
    ],
    decisions: [
      {
        head: 'Scoring is arithmetic only',
        body: 'The scoring module returns numbers and never a sentence. That keeps its tests pure and leaves one place in the code where words reach a reader, which is the one place the tone rules have to be enforced.',
      },
      {
        head: 'Diagnose, never prescribe',
        body: 'The breakdown says what the answers show, not what to do about it. A test fails the build if any finding uses advice phrasing like “you should” or “make sure”. Advice without the context of the product is guessing.',
      },
      {
        head: 'The server re-scores, it never trusts',
        body: 'The email function takes the raw answers, thirteen small integers, validates them exhaustively and re-runs the same modules the browser ran. There is one implementation of the scoring in the system, not two that can drift.',
      },
      {
        head: 'The gate is a courtesy, not a lock',
        body: 'The report is computed in the browser from data already in the bundle. Moving it server-side to protect something given away for free would cost a round trip on every reveal.',
      },
      {
        head: 'Forty prerendered result pages',
        body: 'One per reachable score, resolved from the scorer at build time, each with its own title and share card. They are noindex: forty near-duplicates would dilute the pages worth finding.',
      },
    ],
    results: [
      'Live and free at anadithakur.in/teardown, with no account.',
      'Scoring, report and email payload are covered by unit tests, including the no-prescriptions rule.',
    ],
    lessons: [
      'Writing the thresholds onto the result page changed how I wrote the questions. Once the reader can check the arithmetic, every weight has to be defensible.',
    ],
    cta: { lead: 'Thirteen questions, about three minutes.', label: 'Take the Wrapper Test', href: '/teardown' },
  },

  {
    slug: 'production-kit',
    kind: 'personal',
    platform: 'AI',
    status: 'live',
    name: 'The Production Kit',
    title: 'The production rules AI coding tools skip, written down',
    seoTitle: 'The Production Kit: rules AI coding tools skip',
    description:
      'Rules, Claude Code skills, templates and checklists that make Claude Code, Cursor, Lovable and Bolt write React, Next.js and Supabase code that survives real users.',
    result: 'Seven Claude Code skills, rules for four AI tools, and a sample RLS audit. Free download.',
    short: 'The rules AI coding tools skip.',
    role: 'Solo: rules, skills, templates, delivery',
    timeline: 'Sep 2026',
    platformLabel: 'Web',
    stack: ['Claude Code skills', 'Cursor rules', 'React', 'Next.js', 'Supabase', 'Stripe', 'Resend'],
    link: { href: '/products/production-kit', label: 'Get the kit' },
    problem: [
      'People building with AI tools ship what the tool writes, and the tools skip the same things: row-level security, where keys live, auth redirects, server-side checks. Nothing in the demo shows it.',
      'The fixes are well known to anyone who has shipped a production app. They just aren’t written anywhere the AI tool reads.',
    ],
    learned: [
      'How each tool takes instructions: CLAUDE.md and skills for Claude Code, .mdc rules that load automatically in Cursor, project-knowledge files and step-by-step prompts for Lovable and Bolt.',
      'How to write a rule a model follows rather than acknowledges: specific, testable, with the check that proves it was done.',
      'Selling and delivering digital files: Stripe Checkout, a webhook, signed download links and release versioning.',
    ],
    built: [
      'Project rules for Claude Code, Cursor, Lovable and Bolt covering security, Supabase RLS, auth, environment variables, deployment, database changes, errors, performance, SEO and UI quality.',
      'Seven Claude Code skills: RLS audit, pre-deploy check, auth flow fix, AI visibility, safe change, plan feature and slop check. Drop-in templates for Vite + React and Next.js, plus checklists and SQL.',
    ],
    decisions: [
      {
        head: 'Every rule ships with its check',
        body: 'The RLS audit skill does not stop at writing policies. It tests as a logged-out visitor and as a second user, because a policy that looks right and leaks is the common case.',
      },
      {
        head: 'The same rules in four formats',
        body: 'One set of rules, adapted to how each tool loads instructions. Someone who switches from Lovable to Cursor keeps the same guardrails.',
      },
      {
        head: 'Free, and no email',
        body: 'It was sold as five packs, then made a free download with no sign-up. The people most likely to use it are founders building with AI tools, the same people who might need a rescue later; a paywall kept them out.',
      },
    ],
    proofTable: {
      caption: 'From the sample RLS audit in the kit: a hole closing, and one normal action still working.',
      head: ['Test', 'Before', 'After'],
      rows: [
        ['Logged-out visitor reads tasks', '3 rows', '0 rows'],
        ['Logged-out visitor deletes Ben’s project', 'deleted', 'permission denied'],
        ['Ben makes himself admin', 'admin', 'permission denied'],
        ['Ben uploads into Asha’s folder', 'allowed', 'blocked by row-level security'],
        ['Asha renames her own project', '1 row changed', '1 row changed'],
      ],
    },
    results: ['A free download at anadithakur.in/products/production-kit, versioned, with no account.'],
    lessons: [
      'Writing rules for a model is writing for a reader who does exactly what the words say, so every rule ends in a check that shows whether it was followed.',
      'Paid packs and checkout were built before anyone had asked to pay. In September 2026 the kit went free.',
    ],
    cta: { lead: 'One download, no sign-up.', label: 'Get the Production Kit', href: '/products/production-kit' },
  },

  {
    slug: 'signal',
    kind: 'personal',
    platform: 'AI',
    status: 'live',
    name: 'Signal · AI Lead Radar',
    title: 'A lead score you can argue with',
    seoTitle: 'Signal: lead scoring that shows its reasons',
    description:
      'Signal finds companies showing buying signals, scores them 0–100 with a written rationale, and drafts outreach for a person to review. Next.js, Express, FastAPI, Groq and Supabase.',
    result: 'Scores leads 0–100 with a written rationale, and drafts outreach for a person to review.',
    short: 'Leads scored, with the reasons.',
    role: 'Solo: product, pipeline, interface',
    timeline: 'Jun – Jul 2026',
    platformLabel: 'Web',
    stack: ['Next.js 14', 'Node.js · Express', 'Python · FastAPI', 'Groq · Llama 3.3 70B', 'Supabase', 'Vercel · Render'],
    link: SIGNAL_HREF ? { href: SIGNAL_HREF, label: 'Open Signal (login required)' } : undefined,
    problem: [
      'Founders doing their own outbound lose hours on leads that were never a fit, then write each first email from scratch.',
      'Lead tools hand over a list and a confidence percentage nobody can question. You either trust the number or throw the list away.',
    ],
    learned: [
      'Python and FastAPI, to run scraping, enrichment and scoring as a service separate from the web app.',
      'Where a language model belongs in a pipeline and where it doesn’t: Llama 3.3 on Groq writes the pain-point analysis and the drafts, and plain rules do the scoring.',
      'Contact enrichment without spamming: finding a decision-maker through LinkedIn search results and the company’s own site, and checking an email address before trusting it.',
    ],
    built: [
      'A Python signal engine that pulls companies from five sources (LinkedIn, job boards, Crunchbase, remote job boards and Google Maps), merges duplicates, finds a decision-maker, and scores each lead 0–100.',
      'A Next.js dashboard and an Express API on top: leads, an outreach queue, scrape logs and a cron history, with each lead moving through seven stages from new to client. Scrapes, analysis and draft generation run on a daily schedule and can be triggered by hand.',
    ],
    decisions: [
      {
        head: 'Rules score, the model writes',
        body: 'The 0–100 score comes from plain rules across company size, hiring urgency, operational complexity and growth signals, with a written rationale naming what matched. The same lead always gets the same score, and a wrong one can be traced to the rule that produced it. The language model is kept to writing.',
      },
      {
        head: 'Agreement between sources counts',
        body: 'A company that turns up on two or three independent sources gets a bonus. One job post can be noise; the same company hiring on LinkedIn and listed on Crunchbase is a pattern.',
      },
      {
        head: 'An unverified email is never used',
        body: 'Pattern-guessed addresses like first.last@ are only returned once a verification service confirms them. Without verification, a guess is a spam risk, so it is dropped rather than shown.',
      },
      {
        head: 'It drafts, a person sends',
        body: 'Cold emails, LinkedIn notes and follow-ups are generated for leads above a score threshold and wait in a queue. Sending, and marking a lead contacted, is done by a person.',
      },
      {
        head: 'Failures stay visible',
        body: 'Scrapers break. Every scrape and scheduled run is logged with its outcome, and a history view shows the ones that failed, instead of a pipeline that loses data quietly.',
      },
    ],
    proof: { src: signalShot, alt: 'Signal’s lead table: companies with a 0–100 score and the signal behind it.', note: 'Signal’s lead table.' },
    results: [
      'Signal has not been used for live outreach yet, so there are no reply rates or pipeline numbers to report.',
      'What it does today: every lead carries a score and the rationale behind it, and every draft waits for a person to review it.',
    ],
    lessons: [
      'It is slower per lead than tools that don’t explain themselves. That trade was made on purpose.',
    ],
    cta: { lead: 'Thinking about an AI system like this for your business?', label: 'Talk to ANTA', href: 'https://theanta.com' },
  },

  {
    slug: 'reel-rig',
    kind: 'personal',
    platform: 'AI',
    status: 'live',
    name: 'Reel Rig',
    title: 'Short-form video in my own voice, for nothing a month',
    seoTitle: 'How I built Reel Rig, a script-to-reel maker for Mac',
    description:
      'A local pipeline that turns a script into a finished 9:16 reel: a cloned voice from open-source TTS, scenes written as HTML and rendered with headless Chrome, and per-client brand kits.',
    result: 'A script goes in and a finished, loudness-normalised 9:16 MP4 comes out, voiced in my own cloned voice.',
    short: 'Script in, voiced reel out.',
    role: 'Solo: pipeline, voice clone, reels',
    timeline: 'Oct 2026',
    platformLabel: 'Local · macOS',
    stack: ['HyperFrames', 'Remotion', 'Chatterbox TTS', 'Kokoro · Piper', 'Whisper', 'GSAP', 'ffmpeg', 'Kaggle GPU'],
    link: { href: 'https://reelrig.anadithakur.in/', label: 'Reel Rig' },
    product: { name: 'Reel Rig', url: 'https://reelrig.anadithakur.in/', id: 'https://reelrig.anadithakur.in/#product' },
    problem: [
      'Posting short videos every week means voiceover, motion graphics and editing every week. Paying a studio or an AI video subscription for that costs more than the reels earn.',
      'Text-to-speech voices that come free sound like text-to-speech, and a feed in someone else’s voice is not my feed.',
    ],
    learned: [
      'How to clone a voice with open-source TTS on a laptop: recording a clean training set, normalising it without crushing its dynamics, and tuning exaggeration and guidance until the clone reads at my speaking pace.',
      'How to check a voice by machine before checking it by ear: every line is transcribed back with Whisper, and a take that mishears a word is rendered again.',
      'Two ways of writing video as code: React components in Remotion, and HTML with GSAP timelines in HyperFrames.',
    ],
    built: [
      'One command, `reel.sh`, with four steps: voice, new, check, render. It renders the voiceover sentence by sentence, scaffolds a HyperFrames film from a brief, checks it, and renders a 1080×1920 MP4 at −14 LUFS.',
      'Per-client brand kits, so the same command produces a reel in another client’s voice, palette, fonts and rules, written to that client’s own output folder.',
    ],
    decisions: [
      {
        head: 'A bake-off before picking an engine',
        body: 'The same reel was built in Remotion and in HyperFrames and rendered back to back. The pictures matched almost frame for frame; HyperFrames used about a quarter of the CPU time. New reels moved to HyperFrames, and older ones stayed in Remotion.',
      },
      {
        head: 'Spell words the way the voice needs them',
        body: 'Each TTS engine mispronounces “AI” differently. The fix lives in the pipeline, one spelling per engine and confirmed by transcription, so no script has to remember it.',
      },
      {
        head: 'Safe zones measured, not guessed',
        body: 'Instagram’s header, caption and button column were measured on a phone preview. Every caption and character is kept inside the area they don’t cover.',
      },
      {
        head: 'Client work stays out of the public repo',
        body: 'The pipeline is public; voice takes and client brand kits are local only. Making it shareable did not mean publishing anyone’s voice.',
      },
    ],
    results: [
      'Reels for my own feed and for clients are produced end to end on one laptop, with no paid video or voice service.',
      'The cloned voice passed the only test that counts: I listened and it sounded like me.',
    ],
    lessons: [
      'The first voice clone failed because of the recording, not the model: a quiet, casual clip of me chatting. Re-recording a clean, scripted training set fixed what no amount of tuning could.',
      'I built the Remotion version first and only compared it with HyperFrames later. Running the bake-off before writing a single reel would have saved a rebuild.',
    ],
    cta: { lead: 'Make reels like these on your own Mac.', label: 'Get Reel Rig', href: 'https://reelrig.anadithakur.in/' },
  },

  /* --- client, web ------------------------------------------------------ */

  {
    slug: 'sdr-outreach',
    kind: 'client',
    platform: 'Web',
    status: 'live',
    name: 'SDR Outreach Platform',
    title: 'One screen for a sales team that calls, emails and messages',
    seoTitle: 'SDR Outreach Platform: calls, email and LinkedIn in one tool',
    description:
      'An internal outreach tool for SDRs: a power dialer, email and LinkedIn tasks, campaigns and call scripts in one place, plus a lab that tests live AI call coaching. Next.js and Supabase.',
    result: 'Calls, emails and LinkedIn tasks run from one screen, from imported lead to booked meeting.',
    short: 'Calls, email and LinkedIn in one queue.',
    role: 'Full stack: product and build',
    platformLabel: 'Web',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'Cloud telephony API', 'Streaming speech-to-text', 'LLM APIs', 'Sentry', 'Playwright'],
    problem: [
      'An SDR’s day is spread across a dialer, an inbox, LinkedIn, a spreadsheet of leads and a call script in another tab. Each switch costs time, and the notes from a call rarely make it back to the lead.',
      'The job ends when a meeting is booked, so the tool has to be built around getting there, not around storing contacts.',
    ],
    built: [
      'The application: lead imports, prospects and contacts, campaigns, call scripts, tasks across phone, email and LinkedIn, a power dialer on a cloud telephony provider, and reports.',
      'A coaching lab that streams the same live call to several speech-to-text models at once and asks several AI models for a tip, timing every step, so the team could pick a live-coaching stack on measured latency.',
    ],
    decisions: [
      {
        head: 'Specs first, in order of precedence',
        body: 'An architecture plan, a system design and a requirements document were written before code, and ranked. When two disagree, the higher one wins, and a rule none of them settles is asked about rather than invented.',
      },
      {
        head: 'Every vendor behind one adapter',
        body: 'Telephony, contact data, speech-to-text and the AI coach each live in a provider folder, with a fake for tests. Swapping a vendor is one file, and the rest of the app never imports a vendor SDK.',
      },
      {
        head: 'Measure the coach before building it',
        body: 'Live coaching only helps if the tip arrives before the conversation has moved on. The lab ran real calls through each model and ranked them on speed and reliability, and stored no audio or transcript while doing it.',
      },
      {
        head: 'Vendor keys never reach the browser',
        body: 'The browser streams audio with a short-lived token issued by the server, checked against the user’s permissions, so the speech vendors’ keys stay server-side.',
      },
    ],
    results: [
      'The SDR team works its calls, emails and LinkedIn tasks from one tool.',
      'The live-coaching choice was made from measured runs on real calls, not from vendor claims.',
    ],
    cta: CLIENT_CTA,
  },

  {
    slug: 'nakshatra-vedshala',
    kind: 'client',
    platform: 'Web',
    status: 'live',
    link: { href: 'https://www.nakshatravedshala.org/', label: 'Visit the site' },
    name: 'Nakshatra Vedshala',
    title: 'A 1946 observatory and manuscript library, explained on the web',
    seoTitle: 'Nakshatra Vedshala: a website for a Himalayan observatory',
    description:
      'A bilingual website for a family-run observatory and manuscript library in Devprayag, teaching Jyotisha as the tradition defines it. Astro on Cloudflare Pages.',
    result: 'A static, bilingual site built around the sky, time, the world and the individual, in that order.',
    short: 'A 1946 observatory, online.',
    client: 'Nakshatra Vedshala, Devprayag',
    role: 'Design and development, end to end',
    platformLabel: 'Web',
    stack: ['Astro', 'Cloudflare Pages', 'Playwright', 'Design system'],
    problem: [
      'The Nakshatra Vedshala has kept instruments, thousands of manuscripts and a living tradition of Jyotisha since 1946, on a hill above the Devprayag Sangam. Online, it was a few travel-blog mentions.',
      'Students, astro-tourists, pilgrims and donors each want something different from it, and none of them should be sold a prediction.',
    ],
    built: [
      'The design, from a moodboard and concepts to a chosen direction and a clickable prototype, then a faithful port of that prototype to a static Astro site.',
      'A knowledge base of the Vedshala’s history, people, instruments and manuscripts, with every image credited and every unconfirmed fact marked for the family to check.',
    ],
    decisions: [
      {
        head: 'Teach, never sell predictions',
        body: 'The copy explains the tradition in its own terms, “in Jyotisha, X is considered…”, and the site’s purpose is education. Donations are tied to specific goals, such as digitising a manuscript.',
      },
      {
        head: 'Structure from the tradition itself',
        body: 'Content follows the three branches of Jyotisha, and the learning path runs from the sky, to time, to the world, to the individual, with a site-wide Sanskrit glossary.',
      },
      {
        head: 'The prototype is the test',
        body: 'Every page is compared against its prototype page on desktop and phone by automated tests, and the sky calculations are checked against the prototype’s own values, so the port can’t drift from what was approved.',
      },
    ],
    results: ['A static site that a small family can keep running at almost no cost, faithful to the approved design on desktop and phone.'],
    cta: CLIENT_CTA,
  },

  {
    slug: 'gourmet-address',
    kind: 'client',
    platform: 'Web',
    status: 'live',
    link: { href: 'https://thegourmetaddress.com/', label: 'Visit the site' },
    name: 'The Gourmet Address',
    title: 'A travel and food journal that reads like a magazine',
    seoTitle: 'The Gourmet Address: an editorial WordPress theme',
    description:
      'An editorial homepage design for a travel and food journal, from a moodboard of travel magazines to a custom WordPress theme the client edits without a developer.',
    result: 'A custom WordPress theme whose homepage text and photos are all editable in the Customizer.',
    short: 'An editorial travel and food journal.',
    client: 'The Gourmet Address',
    role: 'Design and development: the theme, end to end',
    platformLabel: 'Web · WordPress',
    stack: ['WordPress theme', 'PHP', 'Vanilla JS', 'CSS'],
    problem: [
      'A travel and food brand wanted a journal that feels like a travel magazine, not a blog template, and that its own team can keep updated.',
    ],
    built: [
      'A moodboard drawn from leading travel magazines, desktop and phone homepage designs, and a custom WordPress theme that ships with its journal categories and homepage settings.',
    ],
    decisions: [
      {
        head: 'Design on both screens before any code',
        body: 'Desktop and phone homepages were designed side by side, so the phone layout is a design of its own rather than the desktop squeezed down.',
      },
      {
        head: 'Everything editable without a developer',
        body: 'Homepage text, photos and the newsletter form live in the WordPress Customizer, and the categories are created when the theme is activated.',
      },
      {
        head: 'Motion that respects the reader',
        body: 'All motion is a small vanilla script on the homepage only, and it turns off when the reader’s device asks for reduced motion.',
      },
    ],
    results: ['The client’s team edits the homepage and publishes journal posts without a developer.'],
    cta: CLIENT_CTA,
  },

  {
    slug: 'zeiss-microscopy',
    kind: 'client',
    platform: 'Web',
    status: 'live',
    name: 'ZEISS Microscopy',
    title: 'One component system for every ZEISS light microscope line',
    seoTitle: 'ZEISS Microscopy: a React product platform',
    description:
      'A React component system for the ZEISS light microscope product pages: reusable across upright, inverted and digital lines, wired to content APIs so copy ships without a deploy.',
    result: 'Reusable components across upright, inverted and digital product lines; content ships without a deploy.',
    short: 'One system for every microscope line.',
    client: 'ZEISS',
    role: 'Front end, API integration and state management',
    platformLabel: 'Web',
    stack: ['React', 'Component library', 'Content APIs', 'ZEISS global design system'],
    link: { href: 'https://www.zeiss.com/microscopy/us/home.html', label: 'ZEISS Microscopy' },
    problem: [
      'ZEISS sells many lines of scientific light microscope, each with its own product pages. Building each page by hand meant the same parts were rebuilt with small differences, and every copy change waited on a developer.',
    ],
    built: [
      'A set of reusable React components that render the product pages dynamically for each microscope line, connected to content APIs so editors change content without a code deployment.',
      'The API integration and the front end’s state management, so every product page reads its content the same way.',
    ],
    decisions: [
      {
        head: 'Components shared across product categories',
        body: 'Upright, inverted and digital microscopes use the same components with different content, so a fix or improvement lands on every line at once.',
      },
      {
        head: 'Content through APIs, not code',
        body: 'Content APIs feed the React frontend, so a copy or spec change is an edit, not a release.',
      },
      {
        head: 'Accessible markup in the global design system',
        body: 'Components follow the ZEISS global design system with accessible markup built in, so each new page inherits it instead of re-earning it.',
      },
    ],
    proof: { src: zeissShot, alt: 'A public ZEISS light microscope product page.', note: 'Public product page on zeiss.com.' },
    results: ['Content and spec changes ship as edits, not releases, and a new microscope line is built from components that already exist.'],
    cta: CLIENT_CTA,
  },

  {
    slug: 'iot-industry',
    kind: 'client',
    platform: 'Web',
    status: 'live',
    name: 'IoT Industry',
    title: 'Live factory sensor data a manager can read at a glance',
    seoTitle: 'IoT Industry: a real-time factory dashboard',
    description:
      'A React dashboard for factory managers, fed by Node and Express APIs streaming real-time machine sensor data into reusable chart and table components.',
    result: 'Real-time machine data streamed into reusable charts and tables for factory managers.',
    short: 'Factory machines, read live.',
    client: 'IoT Industry',
    role: 'Front end, back end and deployment, plus the IoT link for one machine',
    platformLabel: 'Web',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Real-time data'],
    link: { href: 'https://ioti.io/', label: 'ioti.io' },
    problem: [
      'Factory machines produce a constant stream of sensor readings. Raw, that stream is useless to the manager who has to decide what to act on today.',
    ],
    built: [
      'Node and Express APIs, which I also deployed, that stream real-time sensor data to a React frontend, and a set of reusable chart and table components that turn it into interactive views for factory managers.',
      'The IoT connection for one of the factory machines, from the device to the dashboard.',
    ],
    decisions: [
      {
        head: 'Reusable chart and table components',
        body: 'Every machine type reports different data. Building the charts and tables once, driven by configuration, meant a new machine was a new configuration rather than a new screen.',
      },
      {
        head: 'Streaming instead of polling',
        body: 'Sensor data reaches the UI as it arrives, so the dashboard shows the floor as it is, not as it was on the last refresh.',
      },
      {
        head: 'Built for the browser tab it lives in',
        body: 'A dashboard that stays open all shift has to keep a steady memory footprint under a continuous stream of updates.',
      },
    ],
    proof: { src: iotiShot, alt: 'The public IoT Industry site.', note: 'Public site at ioti.io.' },
    results: ['Factory managers see machine data as it arrives, in the same charts and tables across every machine type.'],
    cta: CLIENT_CTA,
  },

  {
    slug: 'appwalker',
    kind: 'client',
    platform: 'Web',
    status: 'live',
    name: 'AppWalker',
    title: 'A recipe platform built to take new features without a rewrite',
    seoTitle: 'AppWalker: a React recipe-sharing platform',
    description:
      'The React frontend for a recipe-sharing and culinary community platform: recipe creation, step-by-step instructions and ingredient management, with an editor-friendly admin.',
    result: 'Recipe creation, step-by-step instructions and ingredient management in React.',
    short: 'Recorded recipes that train new cooks.',
    client: 'AppWalker',
    role: 'Front end and back end',
    platformLabel: 'Web',
    stack: ['React', 'Component architecture'],
    link: { href: 'https://appwalker-technology.com/', label: 'appwalker-technology.com' },
    problem: [
      'A culinary community needs recipes that are easy to write and easy to follow, and a team that can keep adding features without breaking what is there.',
    ],
    built: [
      'The React front end and the back end behind it: creating recipes, writing step-by-step instructions and managing ingredients, with an admin that editors can use without a developer.',
    ],
    decisions: [
      {
        head: 'Component structure planned for what comes next',
        body: 'The recipe, step and ingredient components were separated so features planned later could be added without reworking the ones already shipped.',
      },
      {
        head: 'An admin built for editors',
        body: 'Content is managed by people who don’t write code, so the admin was built around their tasks rather than the data model.',
      },
    ],
    results: ['Editors manage recipes without a developer, and new features slot into the existing component structure.'],
    cta: CLIENT_CTA,
  },

  /* --- client, mobile --------------------------------------------------- */

  {
    slug: 'sonee-sports',
    kind: 'client',
    platform: 'Mobile',
    status: 'live',
    name: 'Sonee Sports',
    title: 'A sports store and loyalty app, built from scratch for iOS and Android',
    seoTitle: 'Sonee Sports: React Native e-commerce app',
    description:
      'An e-commerce and loyalty rewards app for Android and iOS, built from scratch in React Native CLI: product listing, cart, checkout and performance work driven by analytics.',
    result: 'Product listing, cart, checkout and loyalty rewards on Android and iOS, from an empty repo.',
    short: 'Shop, run, earn rewards.',
    client: 'Sonee Sports',
    role: 'Front-end screens',
    platformLabel: 'Android & iOS',
    stack: ['React Native CLI', 'REST APIs', 'Analytics'],
    link: { href: 'https://apps.apple.com/app/sonee-sports/id6443951631', label: 'App Store' },
    problem: [
      'A sports retailer wanted its store and its loyalty rewards in one app, on both platforms, that stays fast on the phones its customers actually own.',
    ],
    built: [
      'The app’s screens in React Native CLI: product listing, cart, checkout and the loyalty rewards around them.',
    ],
    decisions: [
      {
        head: 'Performance work from analytics, not guesses',
        body: 'Profiling and code-level optimisations targeted the screens the analytics showed people actually used.',
      },
      {
        head: 'One layout system across screen sizes',
        body: 'The UI was built to stay consistent from small Android phones to large iPhones, so no screen size gets a broken checkout.',
      },
    ],
    results: ['One React Native codebase ships the store, checkout and loyalty rewards to both Android and iOS.'],
    cta: CLIENT_CTA,
  },

  {
    slug: 'la-pte',
    kind: 'client',
    platform: 'Mobile',
    status: 'live',
    name: 'LA-PTE',
    title: 'PTE exam practice in a phone-sized app',
    seoTitle: 'LA-PTE: a React Native PTE prep app',
    description: 'A React Native app for Android and iOS that helps students prepare for the PTE Academic and PTE Core English exams.',
    result: 'PTE Academic and Core preparation on Android and iOS.',
    short: 'PTE practice, scored word by word.',
    client: 'LA-PTE',
    role: 'Front-end screens',
    platformLabel: 'Android & iOS',
    stack: ['React Native'],
    link: { href: 'https://apps.apple.com/app/pte-practice-ai-mock-tests/id6443614190', label: 'App Store' },
    problem: [
      'Students preparing for the PTE exams want to practise in the gaps of a day, which means on their phone.',
    ],
    built: ['The app’s front-end screens in React Native, for Android and iOS.'],
    decisions: [],
    results: ['One React Native codebase serves PTE practice on both Android and iOS.'],
    cta: CLIENT_CTA,
  },
];

/** What production shows: live studies only. Dev shows everything, badged. */
export const visibleStudies: Study[] = import.meta.env.PROD ? studies.filter((s) => s.status === 'live') : studies;

export const studyPath = (s: Study) => `/work/${s.slug}`;

export const kindLabel: Record<Kind, string> = { client: 'CLIENT PROJECT', personal: 'PERSONAL PROJECT' };
