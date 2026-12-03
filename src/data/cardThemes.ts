import { c, display, pixel, pixelLabel } from '@/components/brand/tokens';

/**
 * Each `/work` card dressed in its own product's design: colours, type and
 * edges taken from that product's source or live site, so the grid reads like
 * a shelf of the actual products rather than twelve copies of one card.
 *
 * Sources: Wrapper Test and Production Kit use this site's own tokens; Signal
 * its `globals.css`; Reel Rig the `anadi` brand kit; Nakshatra Vedshala its `design-system.md` (night
 * palette); The Gourmet Address its theme's `main.css`; ZEISS and ioti their
 * live sites' brand colours; Sonee Sports and LA-PTE their sites' brand
 * colours with their App Store screenshots.
 *
 * The outreach platform is client work, so its card does NOT use the client's
 * design: it has its own invented look ("Ember": graphite, a coral glow, glass
 * panels, Geist) that shares no colour, face or screen with the real product.
 *
 * A study with no entry keeps the house card.
 *
 * Fonts the house page doesn't already load are listed in `THEME_FONTS_HREF`.
 */
export type CardTheme = {
  bg: string;
  /** Optional texture over `bg`, e.g. graph paper. */
  bgImage?: string;
  ink: string;
  body: string;
  dim: string;
  /** Accent: the primary tag and the call to action. */
  mark: string;
  /** Tag borders. */
  edge: string;
  /** Card border. */
  border: string;
  radius: number;
  /** Name heading. */
  head: string;
  headWeight: number;
  headSize: number;
  headUpper?: boolean;
  headItalic?: boolean;
  /** Fill behind the name, like the reels' highlighter bars. */
  headHighlight?: { bg: string; ink: string };
  /** Body copy. */
  text: string;
  /** Tags and the call to action. */
  label: string;
  labelSize: number;
  /** Tags as rounded pills instead of square boxes. */
  pill?: boolean;
  /** A line above the name in the product's own voice. */
  kicker?: { text: string; font: string; size: number; color: string; lang?: string };
};

const inter = "'Inter', system-ui, sans-serif";

export const cardThemes: Record<string, CardTheme> = {
  'wrapper-test': {
    bg: c.ink,
    ink: '#f2f2f2',
    body: '#b5b5b5',
    dim: '#8a8a8a',
    mark: c.mark,
    edge: 'rgba(242, 242, 242, 0.35)',
    border: c.ink,
    radius: 0,
    head: pixel,
    headWeight: 400,
    headSize: 34,
    headUpper: true,
    text: display,
    label: pixelLabel,
    labelSize: 8,
  },

  'production-kit': {
    bg: c.paper,
    bgImage:
      'linear-gradient(rgba(18,18,18,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(18,18,18,.06) 1px, transparent 1px)',
    ink: c.ink,
    body: '#3a3a3a',
    dim: '#6b6b6b',
    mark: c.markOnPaper,
    edge: 'rgba(18, 18, 18, 0.45)',
    border: c.ink,
    radius: 0,
    head: pixel,
    headWeight: 400,
    headSize: 34,
    headUpper: true,
    text: display,
    label: pixelLabel,
    labelSize: 8,
  },

  signal: {
    bg: '#0f1117',
    ink: '#e6eaf2',
    body: '#8b95a8',
    dim: '#5a6275',
    mark: '#32d583',
    edge: '#2e3347',
    border: '#1f232f',
    radius: 8,
    head: inter,
    headWeight: 600,
    headSize: 22,
    text: inter,
    label: inter,
    labelSize: 11,
    pill: true,
    kicker: { text: 'AI-POWERED LEAD INTELLIGENCE', font: inter, size: 10, color: '#32d583' },
  },

  'reel-rig': {
    bg: '#F4F4F2',
    ink: '#0A0A0C',
    body: '#2a2a2e',
    dim: '#6b6b70',
    mark: '#0A0A0C',
    edge: '#0A0A0C',
    border: '#0A0A0C',
    radius: 0,
    head: "'Inter Tight', system-ui, sans-serif",
    headWeight: 900,
    headSize: 32,
    headUpper: true,
    headHighlight: { bg: '#D4FF3A', ink: '#0A0A0C' },
    text: "'Inter Tight', system-ui, sans-serif",
    label: "'JetBrains Mono', ui-monospace, monospace",
    labelSize: 10,
  },

  'sdr-outreach': {
    bg: '#0C0D10',
    bgImage: 'radial-gradient(90% 60% at 100% 0%, rgba(255,122,69,.22), transparent 60%), radial-gradient(70% 50% at 0% 100%, rgba(255,184,107,.08), transparent 60%)',
    ink: '#F4F3EF',
    body: '#A9A8A3',
    dim: '#76756F',
    mark: '#FF7A45',
    edge: 'rgba(255, 255, 255, 0.14)',
    border: '#0C0D10',
    radius: 18,
    head: "'Geist', system-ui, sans-serif",
    headWeight: 600,
    headSize: 24,
    text: "'Geist', system-ui, sans-serif",
    label: "'Geist Mono', ui-monospace, monospace",
    labelSize: 10,
    pill: true,
  },

  'nakshatra-vedshala': {
    bg: '#070b1a',
    bgImage:
      'radial-gradient(1px 1px at 18% 22%, rgba(232,228,216,.7), transparent), radial-gradient(1px 1px at 72% 14%, rgba(232,228,216,.5), transparent), radial-gradient(1px 1px at 86% 48%, rgba(232,228,216,.6), transparent), radial-gradient(1px 1px at 40% 64%, rgba(232,228,216,.35), transparent)',
    ink: '#e8e4d8',
    body: '#b9b4a6',
    dim: '#8f8a7c',
    mark: '#e4c27a',
    edge: 'rgba(228, 194, 122, 0.35)',
    border: '#0b1126',
    radius: 0,
    head: "'Cormorant Garamond', Georgia, serif",
    headWeight: 500,
    headSize: 30,
    text: "'Cormorant Garamond', Georgia, serif",
    label: inter,
    labelSize: 10,
    kicker: {
      text: 'नक्षत्र वेधशाला',
      font: "'Tiro Devanagari Sanskrit', serif",
      size: 22,
      color: '#e4c27a',
      lang: 'hi',
    },
  },

  'gourmet-address': {
    bg: '#0E0C0A',
    ink: '#EDE6DA',
    body: '#c9c0b2',
    dim: '#8f867a',
    mark: '#C8A46A',
    edge: 'rgba(200, 164, 106, 0.4)',
    border: '#16120E',
    radius: 0,
    head: "'Cormorant Garamond', Georgia, serif",
    headWeight: 400,
    headSize: 32,
    headItalic: true,
    text: "'Cormorant Garamond', Georgia, serif",
    label: "'Inter Tight', system-ui, sans-serif",
    labelSize: 10,
    kicker: { text: 'THE ART OF LIVING WELL', font: "'Inter Tight', system-ui, sans-serif", size: 10, color: '#C8A46A' },
  },

  'zeiss-microscopy': {
    bg: '#ffffff',
    ink: '#32373E',
    body: '#4b525b',
    dim: '#6b737d',
    mark: '#0072EF',
    edge: '#0072EF',
    border: '#d5dbe2',
    radius: 4,
    head: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    headWeight: 300,
    headSize: 28,
    text: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    label: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    labelSize: 11,
  },

  'iot-industry': {
    bg: '#0B1220',
    bgImage: 'linear-gradient(135deg, rgba(69,47,244,.55), rgba(11,18,32,0) 70%)',
    ink: '#ffffff',
    body: '#c3cbe0',
    dim: '#8c97b3',
    mark: '#8f80ff',
    edge: 'rgba(143, 128, 255, 0.6)',
    border: '#0B1220',
    radius: 5,
    head: inter,
    headWeight: 700,
    headSize: 26,
    text: inter,
    label: inter,
    labelSize: 11,
    pill: true,
  },

  'sonee-sports': {
    bg: '#0d0d0d',
    ink: '#ffffff',
    body: '#cfcfcf',
    dim: '#9a9a9a',
    mark: '#FDB913',
    edge: 'rgba(253, 185, 19, 0.55)',
    border: '#0d0d0d',
    radius: 4,
    head: "'Oswald', 'Arial Narrow', sans-serif",
    headWeight: 600,
    headSize: 30,
    headUpper: true,
    text: "'Figtree', system-ui, sans-serif",
    label: "'Oswald', 'Arial Narrow', sans-serif",
    labelSize: 11,
  },

  'la-pte': {
    bg: '#192C53',
    bgImage: 'radial-gradient(120% 80% at 100% 0%, rgba(152,203,54,.22), transparent 60%), linear-gradient(180deg, #192C53, #0e1a36)',
    ink: '#ffffff',
    body: '#c9d3e6',
    dim: '#8fa0c0',
    mark: '#98CB36',
    edge: 'rgba(152, 203, 54, 0.6)',
    border: '#192C53',
    radius: 16,
    head: "'Poppins', system-ui, sans-serif",
    headWeight: 700,
    headSize: 26,
    text: "'Poppins', system-ui, sans-serif",
    label: "'Poppins', system-ui, sans-serif",
    labelSize: 10,
    pill: true,
    kicker: { text: '✦ AI WORD-LEVEL SCORING', font: "'Poppins', system-ui, sans-serif", size: 10, color: '#98CB36' },
  },

  // AppWalker: the recipe-training platform's yellow, as Anadi describes it
  // (the live site is down, so the face is a close, friendly stand-in).
  appwalker: {
    bg: '#FFD23F',
    ink: '#1D1A12',
    body: '#3d3622',
    dim: '#6b5f3a',
    mark: '#1D1A12',
    edge: 'rgba(29, 26, 18, 0.35)',
    border: '#1D1A12',
    radius: 16,
    head: "'Nunito', system-ui, sans-serif",
    headWeight: 800,
    headSize: 26,
    text: "'Nunito', system-ui, sans-serif",
    label: "'Nunito', system-ui, sans-serif",
    labelSize: 11,
    pill: true,
  },
};

/** Faces the themes use that the site's own stylesheet doesn't load. */
export const THEME_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Geist:wght@400;600&family=Geist+Mono:wght@400;500&family=Figtree:wght@400;600&family=Inter:wght@400;600;700&family=Nunito:wght@400;700;800&family=Inter+Tight:wght@400;900&family=Oswald:wght@500;600&family=Poppins:wght@400;600;700&family=Tiro+Devanagari+Sanskrit&display=swap';
