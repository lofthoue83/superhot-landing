import Link from 'next/link';

const variants = [
  {
    href: '/superhot',
    title: 'Superhot (Original)',
    description: 'Dark theme, feature sections with Stack Killer, Agent Researcher, Pipeline, etc.',
  },
  {
    href: '/superhot-a',
    title: 'Superhot A',
    description: 'Light theme, story-driven with cinema curtain effect. Notion-style sketches.',
  },
  {
    href: '/superhot-b',
    title: 'Superhot B',
    description: 'Light theme, minimal Notion-style with center line and sketch cards.',
  },
  {
    href: '/superhot-c',
    title: 'Superhot C',
    description: 'Dark theme with purple accents, grain overlay, story-driven scenes.',
  },
  {
    href: '/superhot-d',
    title: 'Superhot D',
    description: 'Dark theme, purple gradients, ghost cards, grain overlay, long-form.',
  },
];

export default function HomePage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0a0a0a',
        color: '#ffffff',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '80px 24px',
      }}
    >
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <h1
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            marginBottom: 16,
          }}
        >
          Superhot Landing Pages
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.1rem', marginBottom: 64 }}>
          All landing page variants in one place.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {variants.map((v) => (
            <Link
              key={v.href}
              href={v.href}
              style={{
                display: 'block',
                padding: '24px 28px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 16,
                textDecoration: 'none',
                color: 'inherit',
                transition: 'border-color 0.2s',
              }}
            >
              <div style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: 6 }}>
                {v.title}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
                {v.description}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
