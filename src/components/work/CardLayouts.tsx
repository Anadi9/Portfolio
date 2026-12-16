import type { CSSProperties, ReactNode } from 'react';
import type { Study } from '@/data/caseStudies';
import { cardThemes, type CardTheme } from '@/data/cardThemes';
import soneeLogo from '@/assets/logos/sonee-sports.svg';
import iotiLogo from '@/assets/logos/ioti.webp';
import laLogo from '@/assets/logos/la-language-academy.webp';

/**
 * Each `/work` card laid out the way its own product lays out a screen: a quiz
 * for the Wrapper Test, a dashboard row for Signal, a phone for Reel Rig, an
 * app window for the outreach queue, a centred wheel for the Vedshala, an
 * arched doorway for The Gourmet Address, and so on. Colours and type come
 * from `cardThemes`; the grid cell is the only thing every card shares.
 *
 * Motion lives in `styles/notes.css` under `.pf-sig-*` and stops for reduced
 * motion. Decorative parts are `aria-hidden`; the link's text is the name,
 * the short line and the meta. Client cards show shapes, never numbers.
 */

type Props = { study: Study; t: CardTheme };

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const delay = (i: number, step: number) => ({ animationDelay: `${i * step}s` }) as CSSProperties;
const col = (gap: number, extra?: CSSProperties): CSSProperties => ({ display: 'flex', flexDirection: 'column', gap, ...extra });

/** Kind · platform, and the dev-only pending flag, in the product's label face. */
const Meta = ({ study, t, center }: Props & { center?: boolean }) => (
  <span
    style={{
      font: `600 ${t.labelSize}px/1.4 ${t.label}`,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--wc-dim)',
      textAlign: center ? 'center' : undefined,
    }}
  >
    {study.kind === 'client' ? 'Client' : 'Personal'} · {study.platform}
    {study.status === 'pending' && <span style={{ color: 'var(--wc-mark)' }}> · Pending, dev only</span>}
  </span>
);

const Cta = ({ t, children = 'Case study →', style }: { t: CardTheme; children?: ReactNode; style?: CSSProperties }) => (
  <span style={{ font: `700 ${t.labelSize}px/1.4 ${t.label}`, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--wc-mark)', ...style }}>
    {children}
  </span>
);

const Short = ({ study, t, size = 16, style }: Props & { size?: number; style?: CSSProperties }) => (
  <p style={{ margin: 0, font: `400 ${size}px/1.45 ${t.text}`, color: 'var(--wc-body)', ...style }}>{study.short}</p>
);

const Fill = () => <span style={{ flex: 1 }} />;

/* --- The Wrapper Test: a quiz screen ------------------------------------- */

const WrapperTest = ({ study, t }: Props) => (
  <div style={col(14, { padding: 24, flex: 1 })}>
    <Meta study={study} t={t} />
    <div aria-hidden="true" className="pf-sig" style={col(8)}>
      <span style={{ font: "400 9px/1 'Press Start 2P', monospace", color: '#a3a3a3', letterSpacing: '0.1em' }}>01 / 13</span>
      <div style={{ display: 'flex', gap: 4 }}>
        {range(13).map((i) => (
          <span key={i} className="pf-sig-seg" style={{ ...delay(i, 0.08), flex: 1, height: 8, background: i === 0 ? '#ffd60a' : '#2a2a2a' }} />
        ))}
      </div>
    </div>
    <h2 style={{ margin: 0, font: `400 40px/0.95 ${t.head}`, textTransform: 'uppercase', color: 'var(--wc-ink)' }}>
      The <span style={{ color: '#ffd60a' }}>Wrapper</span> Test
    </h2>
    <Short study={study} t={t} />
    <div aria-hidden="true" className="pf-sig" style={col(10)}>
      {['✅  A real product', '⚠️  A thin wrapper'].map((a) => (
        <span
          key={a}
          style={{ padding: '10px 12px', border: '2px solid #3a3a3a', boxShadow: '4px 4px 0 #d42e24', font: "400 13px/1.2 'Space Grotesk', sans-serif", color: '#f2f2f2', whiteSpace: 'pre' }}
        >
          {a}
        </span>
      ))}
    </div>
    <Fill />
    <Cta t={t} />
  </div>
);

/* --- The Production Kit: headline, the kit panel, a download button ------- */

const ProductionKit = ({ study, t }: Props) => (
  <div style={col(16, { padding: 24, flex: 1 })}>
    <Meta study={study} t={t} />
    <h2 style={{ margin: 0, font: `400 40px/0.95 ${t.head}`, textTransform: 'uppercase', color: 'var(--wc-ink)' }}>
      The production <span style={{ color: '#d42e24' }}>kit.</span>
    </h2>
    <Short study={study} t={t} />
    <div aria-hidden="true" className="pf-sig" style={{ background: '#121212', padding: '12px 14px', ...col(7) }}>
      <span style={{ font: "400 8px/1 'Press Start 2P', monospace", color: '#a3a3a3', letterSpacing: '0.12em' }}>IN THE KIT</span>
      {['7 Claude Code skills', 'Rules for 4 AI tools', 'A sample RLS audit'].map((x, i) => (
        <span key={x} style={{ display: 'flex', gap: 8, font: "400 13px/1.2 'Space Grotesk', sans-serif", color: '#f5f5f5' }}>
          <span className="pf-sig-tick" style={{ ...delay(i, 0.15), color: '#ffd60a' }}>
            ✓
          </span>
          {x}
        </span>
      ))}
    </div>
    <Fill />
    <span
      style={{
        alignSelf: 'flex-start',
        padding: '10px 14px',
        background: '#d42e24',
        boxShadow: '3px 3px 0 #121212',
        font: `400 9px/1 ${t.label}`,
        letterSpacing: '0.1em',
        color: '#fff',
      }}
    >
      CASE STUDY ↓
    </span>
  </div>
);

/* --- Signal: a sidebar and a lead row, like its dashboard ---------------- */

const Signal = ({ study, t }: Props) => (
  <div style={{ display: 'flex', flex: 1 }}>
    <div aria-hidden="true" style={{ width: 44, background: '#0a0c11', borderRight: '1px solid rgba(255,255,255,.06)', ...col(14, { alignItems: 'center', paddingTop: 22 }) }}>
      <span style={{ width: 18, height: 18, borderRadius: 5, background: '#32d583' }} />
      {range(4).map((i) => (
        <span key={i} style={{ width: 14, height: 14, borderRadius: 4, background: i === 0 ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.07)' }} />
      ))}
    </div>
    <div style={col(14, { padding: 22, flex: 1 })}>
      <span style={{ font: `600 10px/1 ${t.label}`, letterSpacing: '0.14em', color: '#32d583' }}>AI-POWERED LEAD INTELLIGENCE</span>
      <h2 style={{ margin: 0, font: `600 24px/1.1 ${t.head}`, letterSpacing: '-0.02em', color: 'var(--wc-ink)' }}>{study.name}</h2>
      <span aria-hidden="true" style={{ font: `600 17px/1.2 ${t.head}`, letterSpacing: '-0.01em', color: '#e6eaf2', marginTop: -6 }}>
        Find the leads, <span style={{ color: '#32d583' }}>before your competitors.</span>
      </span>
      <Short study={study} t={t} size={14} />
      <div aria-hidden="true" className="pf-sig" style={{ background: '#191c26', border: '1px solid #2e3347', borderRadius: 8, padding: 12, ...col(10) }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8, font: `500 11px/1 ${t.text}`, color: '#8b95a8' }}>
          <span className="pf-sig-ping" style={{ width: 7, height: 7, borderRadius: 99, background: '#32d583', color: '#32d583' }} />
          Hiring signal · 3 sources agree
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ flex: 1, height: 6, borderRadius: 99, background: '#0f1117', overflow: 'hidden' }}>
            <div className="pf-sig-bar" style={{ '--w': '87%', height: '100%', borderRadius: 99, background: '#32d583' } as CSSProperties} />
          </div>
          <span style={{ font: `600 15px/1 ${t.text}`, color: '#e6eaf2' }}>87</span>
        </div>
      </div>
      <Fill />
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
        <Meta study={study} t={t} />
        <Cta t={t}>Signal →</Cta>
      </div>
    </div>
  </div>
);

/* --- Reel Rig: the card is a reel on a phone ----------------------------- */

const ReelRig = ({ study, t }: Props) => (
  <div style={col(18, { padding: '28px 24px 22px', flex: 1, alignItems: 'center' })}>
    <div
      style={{
        width: '100%',
        maxWidth: 236,
        aspectRatio: '9 / 15.5',
        background: '#0A0A0C',
        borderRadius: 30,
        padding: '34px 20px 18px',
        position: 'relative',
        boxShadow: '0 0 0 6px #1b1b1f, 12px 14px 0 #D4FF3A',
        ...col(14),
      }}
    >
      <span aria-hidden="true" style={{ position: 'absolute', top: 12, left: '50%', width: 54, height: 6, marginLeft: -27, borderRadius: 99, background: '#1b1b1f' }} />
      <span aria-hidden="true" className="pf-sig-rec pf-sig" style={{ position: 'absolute', top: 14, right: 18, width: 9, height: 9, borderRadius: 99, background: '#ff3b30' }} />
      <span aria-hidden="true" style={{ font: "500 10px/1 'JetBrains Mono', monospace", color: '#9a9a9a', letterSpacing: '0.08em' }}>
        SCRIPT → VOICE → FILM
      </span>
      <h2 style={{ margin: 0, font: `900 46px/0.9 ${t.head}`, textTransform: 'uppercase', color: '#F4F4F2' }}>
        Reel{' '}
        <br />
        <span style={{ background: '#D4FF3A', color: '#0A0A0C', padding: '0 6px' }}>Rig.</span>
      </h2>
      <Short study={study} t={t} size={15} style={{ color: '#cfcfcf' }} />
      <Fill />
      <div aria-hidden="true" className="pf-sig" style={{ height: 48, display: 'flex', alignItems: 'center', gap: 3 }}>
        {range(22).map((i) => (
          <span key={i} className="pf-sig-wave" style={{ ...delay(i % 7, 0.11), flex: 1, borderRadius: 2, height: `${30 + ((i * 37) % 70)}%`, background: '#D4FF3A' }} />
        ))}
      </div>
      <div aria-hidden="true" style={{ display: 'flex', justifyContent: 'space-between', font: "500 10px/1 'JetBrains Mono', monospace", color: '#9a9a9a' }}>
        <span>@the.anadi</span>
        <span>9:16 · −14 LUFS</span>
      </div>
    </div>
    <Fill />
    <div style={{ display: 'flex', justifyContent: 'space-between', alignSelf: 'stretch', gap: 8, flexWrap: 'wrap' }}>
      <Meta study={study} t={t} />
      <Cta t={t} />
    </div>
  </div>
);

/* --- The outreach platform: an invented look, not the client's ----------
   A live call with an AI coach, and the channels it moves a prospect through. */

const glass: CSSProperties = {
  background: 'rgba(255,255,255,.04)',
  border: '1px solid rgba(255,255,255,.09)',
  borderRadius: 14,
  backdropFilter: 'blur(8px)',
};

const SdrOutreach = ({ study, t }: Props) => (
  <div style={col(14, { padding: 20, flex: 1 })}>
    <div aria-hidden="true" className="pf-sig" style={{ ...glass, padding: 14, ...col(12) }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8, font: `500 10px/1 ${t.label}`, letterSpacing: '0.12em', color: '#F4F3EF' }}>
          <span className="pf-sig-ping" style={{ width: 7, height: 7, borderRadius: 99, background: '#FF7A45', color: '#FF7A45' }} />
          LIVE CALL
        </span>
        <span style={{ font: `500 10px/1 ${t.label}`, color: '#76756F' }}>✦ coach on</span>
      </div>
      <div style={{ height: 30, display: 'flex', alignItems: 'center', gap: 2 }}>
        {range(32).map((i) => (
          <span
            key={i}
            className="pf-sig-wave"
            style={{ ...delay(i % 9, 0.09), flex: 1, borderRadius: 2, height: `${22 + ((i * 53) % 78)}%`, background: i < 14 ? '#FF7A45' : 'rgba(255,255,255,.22)' }}
          />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', padding: '9px 11px', borderRadius: 10, background: 'linear-gradient(135deg, rgba(255,122,69,.16), rgba(255,184,107,.06))', border: '1px solid rgba(255,122,69,.3)' }}>
        <span style={{ color: '#FFB86B', font: `600 12px/1.35 ${t.text}` }}>✦</span>
        <span className="pf-sig-type" style={{ font: `400 12px/1.35 ${t.text}`, color: '#F4F3EF', whiteSpace: 'nowrap' }}>
          Ask what changed since Q1.
        </span>
      </div>
    </div>
    <div aria-hidden="true" className="pf-sig" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 2px' }}>
      <span style={{ position: 'absolute', left: 14, right: 60, top: '50%', height: 1, background: 'rgba(255,255,255,.14)' }} />
      <span className="pf-sig-travel" style={{ position: 'absolute', top: 'calc(50% - 3px)', width: 6, height: 6, borderRadius: 99, background: '#FF7A45', boxShadow: '0 0 10px #FF7A45' }} />
      {['☎', '✉', 'in'].map((c) => (
        <span key={c} style={{ position: 'relative', width: 28, height: 28, borderRadius: 99, ...glass, display: 'grid', placeItems: 'center', font: `600 11px/1 ${t.text}`, color: '#F4F3EF' }}>
          {c}
        </span>
      ))}
      <span style={{ position: 'relative', padding: '7px 10px', borderRadius: 99, background: '#F4F3EF', color: '#0C0D10', font: `600 10px/1 ${t.label}` }}>✓ Meeting</span>
    </div>
    <h2 style={{ margin: '4px 0 0', font: `600 24px/1.1 ${t.head}`, letterSpacing: '-0.03em', color: 'var(--wc-ink)' }}>{study.name}</h2>
    <Short study={study} t={t} size={15} />
    <Fill />
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
      <Meta study={study} t={t} />
      <Cta t={t} />
    </div>
  </div>
);

/* --- Nakshatra Vedshala: the site's own hero, in a card ----------------- */

/** The moon's winding path from the homepage hero, in the card's pixel space. */
const MOON_PATH = 'M4 52 C 40 10, 70 10, 96 40 S 150 86, 186 46 S 236 8, 262 30';

const Nakshatra = ({ study, t }: Props) => (
  <div style={{ display: 'flex', flex: 1, position: 'relative' }}>
    <div style={col(10, { padding: '26px 0 22px 24px', flex: 1, minWidth: 0 })}>
      <span style={{ font: `500 10px/1 ${t.label}`, letterSpacing: '0.14em', color: '#8f8a7c' }}>
        DEVPRAYAG, NOW · <span style={{ color: '#e4c27a' }}>Hasta</span>
      </span>
      <span lang="hi" aria-hidden="true" style={{ font: "400 58px/0.98 'Tiro Devanagari Sanskrit', serif", color: '#efe6cf', marginTop: 6 }}>
        नक्षत्र
        <br />
        वेधशाला
      </span>
      <div aria-hidden="true" className="pf-sig" style={{ position: 'relative', width: 266, height: 70, margin: '2px 0 0 -6px' }}>
        <svg width="266" height="70" viewBox="0 0 266 70" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          <path d={MOON_PATH} fill="none" stroke="rgba(228,194,122,.18)" strokeWidth="1" />
          <path className="pf-sig-draw" d={MOON_PATH} fill="none" stroke="#d9772f" strokeWidth="1.2" strokeDasharray="3 3" />
          {[18, 64, 118, 160, 214, 250].map((x, i) => (
            <circle key={i} cx={x} cy={i % 2 ? 22 : 50} r="1.6" fill="#e4c27a" />
          ))}
        </svg>
        <span className="pf-sig-moon" style={{ offsetPath: `path('${MOON_PATH}')` } as CSSProperties} />
      </div>
      <h2 style={{ margin: 0, font: `500 22px/1.15 ${t.head}`, color: 'var(--wc-ink)' }}>{study.name}</h2>
      <Short study={study} t={t} size={17} style={{ fontStyle: 'italic' }} />
      <Fill />
      <Meta study={study} t={t} />
      <span style={{ alignSelf: 'flex-start', padding: '9px 16px', borderRadius: 99, background: '#e4c27a', color: '#070b1a', font: `600 12px/1 ${t.label}` }}>
        Begin with the case study →
      </span>
    </div>
    <div aria-hidden="true" style={{ width: 40, position: 'relative', ...col(0, { alignItems: 'center', paddingTop: 70 }) }}>
      <span lang="hi" style={{ font: "400 11px/1 'Tiro Devanagari Sanskrit', serif", color: '#e8e4d8', marginBottom: 8 }}>आरम्भ</span>
      <span style={{ position: 'absolute', top: 92, bottom: 70, width: 1, background: 'rgba(228,194,122,.35)' }} />
      {range(7).map((i) => (
        <span key={i} style={{ position: 'relative', width: i === 0 ? 9 : 7, height: i === 0 ? 9 : 7, borderRadius: 99, margin: '11px 0', background: i === 0 ? '#e4c27a' : '#070b1a', border: '1px solid rgba(228,194,122,.6)' }} />
      ))}
    </div>
  </div>
);

/* --- The Gourmet Address: an editorial spread around its arch ------------ */

const Gourmet = ({ study, t }: Props) => (
  <div style={col(14, { padding: '28px 24px 24px', flex: 1, alignItems: 'center', textAlign: 'center' })}>
    <span style={{ font: `500 10px/1 ${t.label}`, letterSpacing: '0.22em', color: '#C8A46A' }}>THE ART OF LIVING WELL</span>
    <div aria-hidden="true" className="pf-sig" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ font: "400 16px/1 'Cormorant Garamond', serif", color: '#EDE6DA' }}>Good taste</span>
      <div
        style={{
          position: 'relative',
          width: 76,
          height: 118,
          borderRadius: '38px 38px 0 0',
          overflow: 'hidden',
          background: 'linear-gradient(180deg,#a9c3d6 0%,#e7c98a 45%,#b98d4e 70%,#4b5f66 100%)',
        }}
      >
        <span className="pf-sig-door pf-sig-door-l" style={{ position: 'absolute', inset: 0, right: '50%', background: '#16120E', borderRight: '1px solid #C8A46A' }} />
        <span className="pf-sig-door pf-sig-door-r" style={{ position: 'absolute', inset: 0, left: '50%', background: '#16120E', borderLeft: '1px solid #C8A46A' }} />
      </div>
      <span style={{ font: "italic 400 16px/1 'Cormorant Garamond', serif", color: '#EDE6DA' }}>of seeing</span>
    </div>
    <h2 style={{ margin: 0, font: `italic 400 32px/1.05 ${t.head}`, color: 'var(--wc-ink)' }}>{study.name}</h2>
    <Short study={study} t={t} size={18} />
    <Fill />
    <span aria-hidden="true" style={{ width: 40, height: 1, background: '#C8A46A' }} />
    <Meta study={study} t={t} center />
    <Cta t={t}>Read the story</Cta>
  </div>
);

/* --- ZEISS: a product page led by a live fluorescence field of view ------ */

const CELLS: [number, number, number, string][] = [
  [22, 30, 26, '#3f6bff'], [58, 22, 20, '#3f6bff'], [42, 58, 30, '#3f6bff'], [76, 60, 18, '#3f6bff'], [16, 72, 16, '#3f6bff'], [66, 84, 14, '#3f6bff'],
];

const Zeiss = ({ study, t }: Props) => (
  <div style={col(0, { flex: 1 })}>
    <span aria-hidden="true" style={{ height: 4, background: '#0072EF' }} />
    <div aria-hidden="true" className="pf-sig" style={{ position: 'relative', height: 190, background: '#03050b', overflow: 'hidden' }}>
      <div className="pf-sig-drift" style={{ position: 'absolute', inset: -20 }}>
        <div className="pf-sig-focus-pull" style={{ position: 'absolute', inset: 0 }}>
          {CELLS.map(([x, y, r, c], i) => (
            <span key={i} style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, width: r * 2.2, height: r * 1.8, marginLeft: -r, marginTop: -r, borderRadius: '46% 54% 50% 50%', background: 'radial-gradient(circle at 50% 50%, rgba(80,255,170,.35), rgba(80,255,170,.05) 70%, transparent 72%)' }}>
              <span style={{ position: 'absolute', left: '30%', top: '28%', width: r * 0.9, height: r * 0.8, borderRadius: 99, background: c, boxShadow: `0 0 14px ${c}` }} />
            </span>
          ))}
          {range(14).map((i) => (
            <span key={`p${i}`} className="pf-sig-blink" style={{ ...delay(i % 5, 0.5), position: 'absolute', left: `${(i * 29) % 100}%`, top: `${(i * 47) % 100}%`, width: 4, height: 4, borderRadius: 99, background: '#ff4d6d', boxShadow: '0 0 8px #ff4d6d' }} />
          ))}
        </div>
      </div>
      <span style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, transparent 52%, #03050b 78%)' }} />
      <span className="pf-sig-reticle" style={{ position: 'absolute', left: '50%', top: '50%', width: 74, height: 74, margin: '-37px 0 0 -37px', borderRadius: 99, border: '1px solid rgba(255,255,255,.5)' }} />
      <span style={{ position: 'absolute', left: 14, bottom: 12, display: 'flex', alignItems: 'center', gap: 6, font: "400 10px/1 'Helvetica Neue', Arial, sans-serif", color: 'rgba(255,255,255,.75)' }}>
        <span style={{ width: 36, height: 2, background: '#fff' }} /> 20 µm
      </span>
      <span style={{ position: 'absolute', right: 14, top: 12, font: "400 10px/1 'Helvetica Neue', Arial, sans-serif", letterSpacing: '0.08em', color: 'rgba(255,255,255,.7)' }}>DAPI · GFP · RFP</span>
    </div>
    <div style={col(14, { padding: '20px 24px 22px', flex: 1 })}>
      <Meta study={study} t={t} />
      <h2 style={{ margin: 0, font: `300 30px/1.05 ${t.head}`, color: 'var(--wc-ink)' }}>
        <span style={{ fontWeight: 700, letterSpacing: '0.04em' }}>ZEISS</span> Microscopy
      </h2>
      <Short study={study} t={t} size={15} />
      <div aria-hidden="true" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {['Upright', 'Inverted', 'Digital'].map((x) => (
          <span key={x} style={{ padding: '6px 10px', border: '1px solid #0072EF', borderRadius: 3, font: `400 12px/1 ${t.text}`, color: '#0072EF' }}>
            {x}
          </span>
        ))}
      </div>
      <Fill />
      <Cta t={t} style={{ letterSpacing: '0.02em', textTransform: 'none', fontSize: 14 }}>
        Learn more ›
      </Cta>
    </div>
  </div>
);

/* --- ioti: an Industry 4.0 floor — machines, a conveyor, three rings ----- */

const MACHINES = ['run', 'run', 'idle', 'run', 'stop', 'run'] as const;
const LIGHT = { run: '#3ee08f', idle: '#ffb547', stop: '#ff5470' };

const Iot = ({ study, t }: Props) => (
  <div style={col(14, { padding: '22px 22px 20px', flex: 1 })}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <img src={iotiLogo} alt="ioti" width={58} height={55} style={{ height: 40, width: 'auto', margin: '-6px 0 -6px -6px' }} />
      <span
        aria-hidden="true"
        style={{ display: 'flex', alignItems: 'center', gap: 6, font: `600 10px/1 ${t.label}`, color: '#fff', letterSpacing: '0.1em', padding: '5px 9px', borderRadius: 99, background: 'rgba(69,47,244,.6)' }}
      >
        <span className="pf-sig-ping" style={{ width: 6, height: 6, borderRadius: 99, background: '#7CF3C1', color: '#7CF3C1' }} />
        LIVE · FLOOR 1
      </span>
    </div>
    <div aria-hidden="true" className="pf-sig" style={{ borderRadius: 10, padding: 12, background: 'rgba(255,255,255,.04)', border: '1px solid rgba(143,128,255,.25)', ...col(12) }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {MACHINES.map((m, i) => (
          <div key={i} style={{ position: 'relative', height: 40, borderRadius: 6, background: '#121a33', border: '1px solid rgba(255,255,255,.07)', display: 'flex', alignItems: 'flex-end', gap: 3, padding: '0 8px 7px' }}>
            {[10, 16, 8].map((h, j) => (
              <span key={j} style={{ width: 6, height: h, borderRadius: 1, background: 'rgba(195,203,224,.35)' }} />
            ))}
            <span className={m === 'run' ? undefined : 'pf-sig-blink'} style={{ ...delay(i, 0.3), position: 'absolute', right: 7, top: 7, width: 7, height: 7, borderRadius: 99, background: LIGHT[m], boxShadow: `0 0 8px ${LIGHT[m]}` }} />
          </div>
        ))}
      </div>
      <div className="pf-sig-belt" style={{ position: 'relative', height: 16, borderRadius: 4, overflow: 'hidden' }}>
        {range(3).map((i) => (
          <span key={i} className="pf-sig-box" style={{ ...delay(i, 1.3), position: 'absolute', top: 2, width: 14, height: 12, borderRadius: 2, background: '#8f80ff' }} />
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-around' }}>
        {[['A', 0.82], ['P', 0.68], ['Q', 0.94]].map(([l, v]) => (
          <div key={l as string} style={{ position: 'relative', width: 40, height: 40 }}>
            <svg width="40" height="40" viewBox="0 0 40 40" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="20" cy="20" r="16" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="4" />
              <circle className="pf-sig-ringfill" cx="20" cy="20" r="16" fill="none" stroke="#8f80ff" strokeWidth="4" strokeLinecap="round" pathLength={100} style={{ '--v': (v as number) * 100 } as CSSProperties} />
            </svg>
            <span style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', font: `700 11px/1 ${t.text}`, color: '#c3cbe0' }}>{l}</span>
          </div>
        ))}
      </div>
    </div>
    <h2 style={{ margin: '2px 0 0', font: `700 26px/1.05 ${t.head}`, letterSpacing: '-0.02em', color: 'var(--wc-ink)' }}>{study.name}</h2>
    <Short study={study} t={t} size={15} />
    <Fill />
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
      <Meta study={study} t={t} />
      <Cta t={t} />
    </div>
  </div>
);

/* --- Sonee Sports: the app's header, then its Run & Earn promo ----------- */

const Sonee = ({ study, t }: Props) => (
  <div style={col(0, { flex: 1 })}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', borderBottom: '1px solid #262626' }}>
      <span aria-hidden="true" style={col(3)}>
        {range(3).map((i) => (
          <span key={i} style={{ width: 16, height: 2, background: '#fff' }} />
        ))}
      </span>
      <h2 style={{ margin: '0 auto', lineHeight: 0 }}>
        <img src={soneeLogo} alt={study.name} width={2533} height={981} style={{ height: 30, width: 'auto' }} />
      </h2>
      <span style={{ width: 16 }} />
    </div>
    <div style={col(14, { padding: 18, flex: 1 })}>
      <div
        aria-hidden="true"
        className="pf-sig"
        style={{ borderRadius: 10, padding: 16, background: 'linear-gradient(135deg, #F15A24 0%, #8a2a0b 60%, #1b1b1b 100%)', ...col(10) }}
      >
        <span style={{ font: `600 24px/1 ${t.head}`, letterSpacing: '0.02em', color: '#fff' }}>RUN &amp; EARN</span>
        <div style={{ position: 'relative', height: 14 }}>
          <span style={{ position: 'absolute', left: 0, right: 0, top: 6, borderTop: '2px dashed rgba(255,255,255,.45)' }} />
          <span className="pf-sig-run" style={{ position: 'absolute', top: 2, width: 10, height: 10, borderRadius: 99, background: '#FDB913' }} />
          <span className="pf-sig-earn" style={{ position: 'absolute', right: 0, top: -14, font: `600 11px/1 ${t.head}`, color: '#FDB913' }}>
            +1 PT
          </span>
        </div>
        <span style={{ alignSelf: 'flex-start', padding: '6px 12px', borderRadius: 99, border: '1px solid rgba(255,255,255,.8)', font: `500 11px/1 ${t.head}`, letterSpacing: '0.08em', color: '#fff' }}>
          ENTER ›
        </span>
      </div>
      <Short study={study} t={t} size={15} />
      <Fill />
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
        <Meta study={study} t={t} />
        <Cta t={t} />
      </div>
    </div>
  </div>
);

/* --- LA-PTE: a store screenshot — pill, headline, graded words ----------- */

const LaPte = ({ study, t }: Props) => {
  const G = '#98CB36';
  const A = '#EF8157';
  const M = '#e5484d';
  const words: [string, string][] = [
    ['the', G], ['olympics', G], ['began', A], ['in', G], ['ancient', M], ['greece', G], ['nearly', A], ['three', G],
  ];
  return (
    <div style={col(14, { padding: 24, flex: 1, alignItems: 'center', textAlign: 'center' })}>
      <img src={laLogo} alt="LA Language Academy" width={118} height={130} style={{ width: 46, height: 'auto', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,.35))' }} />
      <span style={{ padding: '6px 12px', borderRadius: 99, border: '1px solid rgba(152,203,54,.6)', font: `600 10px/1 ${t.label}`, letterSpacing: '0.08em', color: '#98CB36' }}>
        ✦ AI WORD-LEVEL SCORING
      </span>
      <h2 style={{ margin: 0, font: `700 26px/1.1 ${t.head}`, color: 'var(--wc-ink)' }}>
        {study.name}
        <br />
        <span style={{ color: '#98CB36' }}>Know what went wrong.</span>
      </h2>
      <Short study={study} t={t} size={14} />
      <div aria-hidden="true" className="pf-sig" style={{ background: '#fff', borderRadius: 14, padding: 12, alignSelf: 'stretch', ...col(8) }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, justifyContent: 'center' }}>
          {words.map(([w, k], i) => (
            <span
              key={w}
              className="pf-sig-word"
              style={{ ...delay(i, 0.18), '--k': k, font: `500 11px/1 ${t.text}`, padding: '4px 8px', borderRadius: 99, color: '#192C53', background: '#eef2f7' } as CSSProperties}
            >
              {w}
            </span>
          ))}
        </div>
        <span style={{ display: 'flex', gap: 12, justifyContent: 'center', font: `400 10px/1 ${t.text}`, color: '#5b6b8c' }}>
          {[['Good', G], ['Average', A], ['Missed', M]].map(([l, k]) => (
            <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 6, height: 6, borderRadius: 99, background: k }} />
              {l}
            </span>
          ))}
        </span>
      </div>
      <Fill />
      <Meta study={study} t={t} center />
      <span style={{ padding: '9px 18px', borderRadius: 99, background: '#98CB36', color: '#fff', font: `600 12px/1 ${t.label}` }}>Case study →</span>
    </div>
  );
};

/* --- AppWalker: a cooking station — recipes, a recording camera, a coach -- */

const AppWalker = ({ study, t }: Props) => (
  <div style={col(14, { padding: 20, flex: 1 })}>
    <div aria-hidden="true" className="pf-sig" style={{ position: 'relative', height: 150, borderRadius: 14, overflow: 'hidden', background: 'radial-gradient(circle at 60% 55%, #6b4a2a, #2a1c10 70%)' }}>
      <span className="pf-sig-steam" style={{ position: 'absolute', left: '44%', bottom: 46, width: 46, height: 46, borderRadius: 99, background: 'radial-gradient(circle, rgba(255,255,255,.35), transparent 65%)' }} />
      <span style={{ position: 'absolute', left: '50%', top: '58%', width: 120, height: 70, marginLeft: -60, marginTop: -35, borderRadius: '50%', background: 'radial-gradient(circle at 45% 40%, #f4b860, #c9772b 55%, #3b2a1a 72%)', boxShadow: '0 0 0 6px #1f1a16' }} />
      {[
        { top: 10, left: 10, b: 'borderTop borderLeft' },
        { top: 10, right: 10, b: 'borderTop borderRight' },
        { bottom: 10, left: 10, b: 'borderBottom borderLeft' },
        { bottom: 10, right: 10, b: 'borderBottom borderRight' },
      ].map(({ b, ...pos }, i) => (
        <span
          key={i}
          style={{ position: 'absolute', width: 16, height: 16, ...pos, ...Object.fromEntries(b.split(' ').map((k) => [k, '2px solid rgba(255,255,255,.85)'])) }}
        />
      ))}
      <span style={{ position: 'absolute', top: 14, left: 32, display: 'flex', alignItems: 'center', gap: 6, font: `800 10px/1 ${t.label}`, letterSpacing: '0.1em', color: '#fff' }}>
        <span className="pf-sig-rec" style={{ width: 8, height: 8, borderRadius: 99, background: '#ff3b30' }} />
        REC · STEP 3
      </span>
      <span style={{ position: 'absolute', left: 12, right: 12, bottom: 12, display: 'flex', alignItems: 'center', gap: 8, padding: '7px 10px', borderRadius: 10, background: 'rgba(0,0,0,.55)', font: `700 12px/1.2 ${t.text}`, color: '#fff' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 2, height: 14 }}>
          {range(4).map((i) => (
            <span key={i} className="pf-sig-wave" style={{ ...delay(i, 0.15), width: 3, height: `${50 + i * 15}%`, borderRadius: 2, background: '#FFD23F' }} />
          ))}
        </span>
        “Stir the rempah until fragrant.”
      </span>
    </div>
    <div aria-hidden="true" className="pf-sig" style={{ background: '#fff', borderRadius: 12, padding: '4px 12px', border: '2px solid #1D1A12', boxShadow: '4px 4px 0 #1D1A12' }}>
      {[
        ['Laksa', 'Recording', 3],
        ['Hainanese chicken rice', 'Training', 6],
        ['Kaya toast', 'Training', 4],
      ].map(([n, st, steps], i) => (
        <div key={n as string} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 0', borderTop: i ? '1px dashed rgba(29,26,18,.2)' : 'none' }}>
          <span style={{ width: 22, height: 22, borderRadius: 6, background: i === 0 ? '#FFD23F' : '#fff3c4', display: 'grid', placeItems: 'center', font: `800 11px/1 ${t.text}`, color: '#1D1A12' }}>{i + 1}</span>
          <span style={{ font: `700 12px/1.2 ${t.text}`, color: '#1D1A12', flex: 1 }}>{n}</span>
          <span style={{ display: 'flex', gap: 2 }}>
            {range(steps as number).map((k) => (
              <span key={k} className={i === 0 && k === 2 ? 'pf-sig-blink' : undefined} style={{ width: 5, height: 5, borderRadius: 99, background: k < (i === 0 ? 3 : (steps as number)) ? '#1D1A12' : 'rgba(29,26,18,.2)' }} />
            ))}
          </span>
          <span style={{ font: `800 9px/1 ${t.label}`, letterSpacing: '0.06em', padding: '3px 6px', borderRadius: 99, color: i === 0 ? '#fff' : '#1D1A12', background: i === 0 ? '#ff3b30' : 'rgba(29,26,18,.08)' }}>
            {(st as string).toUpperCase()}
          </span>
        </div>
      ))}
    </div>
    <span aria-hidden="true" style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 6, padding: '5px 10px', borderRadius: 99, background: '#1D1A12', color: '#FFD23F', font: `800 10px/1 ${t.label}`, letterSpacing: '0.08em' }}>
      <span className="pf-sig-ping" style={{ width: 6, height: 6, borderRadius: 99, background: '#7CF3C1', color: '#7CF3C1' }} />
      IOT · FOOD WASTE LOGGED
    </span>
    <h2 style={{ margin: 0, font: `800 26px/1.05 ${t.head}`, letterSpacing: '-0.01em', color: 'var(--wc-ink)' }}>{study.name}</h2>
    <Short study={study} t={t} size={15} />
    <Fill />
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
      <Meta study={study} t={t} />
      <Cta t={t} />
    </div>
  </div>
);

const LAYOUTS: Record<string, (p: Props) => JSX.Element> = {
  'wrapper-test': WrapperTest,
  'production-kit': ProductionKit,
  signal: Signal,
  'reel-rig': ReelRig,
  'sdr-outreach': SdrOutreach,
  'nakshatra-vedshala': Nakshatra,
  'gourmet-address': Gourmet,
  'zeiss-microscopy': Zeiss,
  'iot-industry': Iot,
  'sonee-sports': Sonee,
  'la-pte': LaPte,
  appwalker: AppWalker,
};

/** The layout for a study, or null when it keeps the house card. */
export const cardLayout = (study: Study) => {
  const L = LAYOUTS[study.slug];
  const t = cardThemes[study.slug];
  return L && t ? <L study={study} t={t} /> : null;
};
