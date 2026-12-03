import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Head, Link } from 'vite-react-ssg';
import { c, display, heading, label, px, rule, s, stretch } from '@/components/brand/tokens';
import NotesShell, { Column } from '@/components/notes/NotesShell';
import { Seo, ORIGIN, PORTFOLIO_ORIGIN } from '@/components/Seo';
import { BUSINESS_REF, PERSON_ID } from '@/lib/schema';
import { kindLabel, studyPath, visibleStudies, type Study } from '@/data/caseStudies';
import { cardThemes, THEME_FONTS_HREF, type CardTheme } from '@/data/cardThemes';
import { cardLayout } from '@/components/work/CardLayouts';

type Filter = 'all' | 'client' | 'personal' | 'mobile';

const TITLE = 'Case studies · Anadi Thakur';
const DESCRIPTION =
  'Client projects and personal builds by Anadi Thakur, full-stack engineer: web, mobile and AI, each with the problem, the decisions and what came of it.';

const FILTERS: { key: Filter; label: string; test: (s: Study) => boolean }[] = [
  { key: 'all', label: 'ALL', test: () => true },
  { key: 'client', label: 'CLIENT', test: (s) => s.kind === 'client' },
  { key: 'personal', label: 'PERSONAL', test: (s) => s.kind === 'personal' },
  { key: 'mobile', label: 'MOBILE', test: (s) => s.platform === 'Mobile' },
];

const Tag = ({ children, strong, t }: { children: React.ReactNode; strong?: boolean; t?: CardTheme }) => (
  <span
    style={{
      padding: px(s[1], s[3]),
      border: `${t?.pill ? 1 : rule.hair}px solid var(--wc-edge)`,
      borderRadius: t?.pill ? 999 : 0,
      ...(t ? { font: `600 ${t.labelSize}px/1.4 ${t.label}`, letterSpacing: '0.08em', textTransform: 'uppercase' } : label(10, 700, 0.12)),
      color: strong ? 'var(--wc-mark)' : 'var(--wc-ink)',
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

/** The card's palette as the CSS variables `.pf-work-card` already reads. */
const themeVars = (t: CardTheme) =>
  ({
    '--wc-ink': t.ink,
    '--wc-body': t.body,
    '--wc-dim': t.dim,
    '--wc-mark': t.mark,
    '--wc-edge': t.edge,
    background: t.bg,
    backgroundImage: t.bgImage,
    backgroundSize: t.bgImage?.includes('90deg') ? '24px 24px' : undefined,
    borderColor: t.border,
    borderRadius: t.radius,
  }) as CSSProperties;

const Name = ({ study, t }: { study: Study; t?: CardTheme }) => {
  if (!t) return <h2 style={{ margin: 0, ...heading('d6', { vw: true }), color: 'var(--wc-ink)' }}>{study.name}</h2>;
  const hl = t.headHighlight;
  return (
    <h2
      style={{
        margin: 0,
        font: `${t.headItalic ? 'italic ' : ''}${t.headWeight} ${t.headSize}px/1.05 ${t.head}`,
        letterSpacing: t.headUpper ? '-0.01em' : '-0.015em',
        textTransform: t.headUpper ? 'uppercase' : 'none',
        color: 'var(--wc-ink)',
      }}
    >
      {hl ? (
        <span style={{ background: hl.bg, color: hl.ink, padding: '0 6px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>
          {study.name}
        </span>
      ) : (
        study.name
      )}
    </h2>
  );
};

/**
 * One card. A study with an entry in `cardThemes` wears its product's design;
 * the rest keep the house card.
 */
const Card = ({ study }: { study: Study }) => {
  const t = cardThemes[study.slug];
  const layout = cardLayout(study);
  if (t && layout)
    return (
      <li style={{ display: 'flex' }}>
        <Link
          to={studyPath(study)}
          className="pf-work-card"
          data-themed=""
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            minHeight: 440,
            border: `${rule.base}px solid ${c.ink}`,
            textDecoration: 'none',
            overflow: 'hidden',
            ...themeVars(t),
          }}
        >
          {layout}
        </Link>
      </li>
    );
  const k = t?.kicker;
  return (
    <li style={{ display: 'flex' }}>
      <Link
        to={studyPath(study)}
        className="pf-work-card"
        data-themed={t ? '' : undefined}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: s[4],
          width: '100%',
          padding: px(s[6], s[6]),
          border: `${rule.base}px solid ${c.ink}`,
          textDecoration: 'none',
          ...(t ? themeVars(t) : {}),
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: s[2] }}>
          <Tag strong t={t}>
            {kindLabel[study.kind]}
          </Tag>
          <Tag t={t}>{study.platform.toUpperCase()}</Tag>
          {study.status === 'pending' && <Tag t={t}>PENDING · DEV ONLY</Tag>}
        </div>
        {k && (
          <span
            lang={k.lang}
            style={{ font: `400 ${k.size}px/1.2 ${k.font}`, letterSpacing: k.lang ? 0 : '0.16em', color: k.color, marginBottom: -s[2] }}
          >
            {k.text}
          </span>
        )}
        <Name study={study} t={t} />
        {study.client && (
          <p
            style={{
              margin: 0,
              ...(t ? { font: `500 ${t.labelSize}px/1.4 ${t.label}`, letterSpacing: '0.1em', textTransform: 'uppercase' } : label(10, 500, 0.12)),
              color: 'var(--wc-dim)',
            }}
          >
            CLIENT · {study.client.toUpperCase()}
          </p>
        )}
        <p
          style={{
            margin: 0,
            font: t ? `400 ${t.text.includes('Cormorant') ? 19 : 16}px/1.5 ${t.text}` : `400 16px/1.5 ${display}`,
            color: 'var(--wc-body)',
            flex: 1,
          }}
        >
          {study.short}
        </p>
        <span
          style={{
            ...(t ? { font: `700 ${t.labelSize}px/1.4 ${t.label}`, letterSpacing: '0.12em', textTransform: 'uppercase' } : label(10, 700, 0.14)),
            color: 'var(--wc-mark)',
          }}
        >
          READ THE CASE STUDY →
        </span>
      </Link>
    </li>
  );
};

/**
 * `/work`: every case study, filterable.
 *
 * Same pattern as the notes feed: the filter is client state over a list that
 * is fully prerendered, so every card is in the static HTML whichever chip is
 * pressed. Pending studies only exist here under `npm run dev`; see
 * `data/caseStudies.ts`.
 */
const WorkIndex = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const test = FILTERS.find((f) => f.key === filter)!.test;
  const shown = visibleStudies.filter(test);

  return (
    <NotesShell>
      <Seo
        title={TITLE}
        description={DESCRIPTION}
        path="/work"
        type="website"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: TITLE,
          description: DESCRIPTION,
          url: `${ORIGIN}/work`,
          author: { '@type': 'Person', '@id': PERSON_ID, name: 'Anadi Thakur', url: PORTFOLIO_ORIGIN },
          publisher: BUSINESS_REF,
        }}
      />
      <Head>
        <link rel="stylesheet" href={THEME_FONTS_HREF} />
      </Head>
      <Column wide>
        <h1
          style={{
            margin: 0,
            ...heading('d2', { stretch: stretch.bleed, vw: true }),
            color: c.ink,
            textTransform: 'uppercase',
          }}
        >
          Case studies
        </h1>
        <p style={{ margin: px(s[6], 0, s[8]), maxWidth: 640, font: `400 19px/1.55 ${display}`, color: '#3a3a3a' }}>
          Client projects I delivered, and things I built to solve a problem I kept seeing. Each one says what was wrong, what I decided and why,
          and what came of it. Numbers only where they were measured.
        </p>

        <div role="group" aria-label="Filter case studies" style={{ display: 'flex', flexWrap: 'wrap', gap: s[2], marginBottom: s[7] }}>
          {FILTERS.map((f) => {
            const on = f.key === filter;
            const count = visibleStudies.filter(f.test).length;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                aria-pressed={on}
                style={{
                  display: 'flex',
                  gap: s[3],
                  padding: px(s[2], s[4]),
                  background: on ? c.ink : 'transparent',
                  color: on ? c.accent : c.ink,
                  border: `${rule.hair}px solid ${c.ink}`,
                  ...label(10, 700, 0.12),
                  cursor: 'pointer',
                }}
              >
                {f.label} <span style={{ color: on ? c.mark : c.dim }}>{count}</span>
              </button>
            );
          })}
        </div>

        {shown.length === 0 ? (
          <p style={{ margin: px(s[8], 0), font: `400 17px/1.6 ${display}`, color: c.dim }}>
            Nothing here yet. The other filters have the rest.
          </p>
        ) : (
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
              gap: s[5],
            }}
          >
            {shown.map((study) => (
              <Card key={study.slug} study={study} />
            ))}
          </ul>
        )}
      </Column>
    </NotesShell>
  );
};

export default WorkIndex;
