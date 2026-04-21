'use client';

import { motion } from 'framer-motion';

const fadeIn = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] },
};

function SketchCard({
  children,
  className = '',
  dashed = false,
}: {
  children: React.ReactNode;
  className?: string;
  dashed?: boolean;
}) {
  return (
    <div
      className={`relative rounded-3xl p-6 ${className}`}
      style={{
        border: dashed
          ? '2px dashed rgba(255,255,255,0.15)'
          : '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(8px)',
        boxShadow: '0 0 80px rgba(139,92,246,0.06)',
      }}
    >
      {children}
    </div>
  );
}

function SketchLabel({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        fontStyle: 'italic',
        fontSize: '13px',
        color: 'rgba(255,255,255,0.3)',
      }}
    >
      {children}
    </span>
  );
}

function BigNumber({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div className="text-center">
      <div
        className="text-5xl md:text-7xl font-bold tracking-tight text-white"
        style={{
          lineHeight: 1.1,
          textShadow: '0 0 40px rgba(139,92,246,0.3)',
        }}
      >
        {number}
      </div>
      <div className="text-lg text-white/50 mt-3">{label}</div>
    </div>
  );
}

function CTAButton({
  children,
  glow = false,
}: {
  children: React.ReactNode;
  glow?: boolean;
}) {
  return (
    <button
      className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white rounded-xl transition-all duration-300 hover:bg-white/10"
      style={{
        border: '1px solid rgba(255,255,255,0.2)',
        background: 'transparent',
        ...(glow
          ? {
              boxShadow:
                '0 0 40px rgba(139,92,246,0.2), inset 0 0 40px rgba(139,92,246,0.05)',
              borderColor: 'rgba(139,92,246,0.4)',
            }
          : {}),
      }}
    >
      {children}
    </button>
  );
}

function TimeLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-block mb-6">
      <span
        className="text-xs font-medium tracking-widest uppercase text-white/30"
        style={{
          letterSpacing: '0.2em',
        }}
      >
        {children}
      </span>
    </div>
  );
}

export default function SuperhotCPage() {
  return (
    <div
      className="relative min-h-screen"
      style={{
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: '#ffffff',
        background: '#000000',
      }}
    >
      {/* SVG noise grain overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-50"
        style={{ opacity: 0.035 }}
      >
        <svg width="100%" height="100%">
          <filter id="grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </div>

      {/* Connecting vertical line */}
      <div
        className="absolute left-1/2 -translate-x-1/2 hidden md:block"
        style={{
          top: '100vh',
          bottom: '200px',
          width: '1px',
          background: 'rgba(255,255,255,0.06)',
        }}
      />

      {/* ===== HERO ===== */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center">
        {/* Subtle purple glow behind hero text */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />

        <motion.div {...fadeIn} className="max-w-[900px] relative z-10">
          <h1
            className="text-6xl md:text-8xl font-bold tracking-tight mb-8"
            style={{ lineHeight: 1.05 }}
          >
            Dein Side Hustle.
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #ffffff, #c4b5fd, #a78bfa)',
              }}
            >
              Das sich wie ein Vollzeit-Business anfühlt.
            </span>
          </h1>
          <p className="text-xl text-white/50 leading-relaxed max-w-[560px] mx-auto mb-12">
            Websites verkaufen war noch nie so einfach. Keine Vorkenntnisse.
            Kein Startkapital. Kein Risiko.
          </p>
          <CTAButton>Kostenlos starten</CTAButton>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-12 text-white/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <svg
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </section>

      {/* ===== SCENE 1 — Sonntagabend ===== */}
      <section className="py-40 px-6" style={{ background: '#111111' }}>
        <div className="max-w-[800px] mx-auto">
          <motion.div {...fadeIn}>
            <TimeLabel>Szene 1 — Sonntagabend</TimeLabel>

            {/* Sofa sketch */}
            <SketchCard dashed className="mb-10 max-w-[400px]">
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-16 h-16 flex items-center justify-center rounded-xl"
                  style={{ border: '2px dashed rgba(255,255,255,0.15)' }}
                >
                  <span className="text-3xl">🛋️</span>
                </div>
                <div>
                  <SketchLabel>Du, Sonntagabend</SketchLabel>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-lg">📱</span>
                    <SketchLabel>Superhot App geöffnet</SketchLabel>
                  </div>
                </div>
              </div>
              <div
                className="rounded-lg px-4 py-3 flex items-center gap-3"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span className="text-sm text-white/30">🔍</span>
                <span className="text-sm text-white/70">
                  Restaurants Dresden
                </span>
                <span className="text-[10px] text-white/20 ml-auto">
                  Enter ↵
                </span>
              </div>
            </SketchCard>
          </motion.div>

          <motion.div {...fadeIn}>
            <p className="text-xl text-white/50 leading-relaxed max-w-[560px] mb-6">
              Sonntagabend. Netflix läuft. Du öffnest Superhot.
              Tippst „Restaurants Dresden".
            </p>
          </motion.div>

          <motion.div {...fadeIn} className="mt-16">
            <BigNumber number="18 Leads" label="in 4 Sekunden" />
          </motion.div>

          <motion.div {...fadeIn} className="mt-12">
            {/* Lead cards */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-[560px] mx-auto">
              {[
                {
                  emoji: '🍝',
                  name: 'Trattoria Bella',
                  status: 'Keine Website',
                },
                {
                  emoji: '🍣',
                  name: 'Sushi Garden',
                  status: 'Website von 2014',
                },
                {
                  emoji: '🥩',
                  name: 'Steakhaus Elbufer',
                  status: 'Keine Website',
                },
              ].map((lead) => (
                <SketchCard dashed key={lead.name} className="flex-1">
                  <div className="text-2xl mb-2">{lead.emoji}</div>
                  <div className="text-sm font-medium text-white">
                    {lead.name}
                  </div>
                  <div className="text-xs text-white/40 mt-1">
                    {lead.status}
                  </div>
                  <div
                    className="mt-3 text-[10px] px-2 py-1 rounded-full inline-block font-medium"
                    style={{
                      background: 'rgba(239,68,68,0.15)',
                      color: '#f87171',
                      border: '1px solid rgba(239,68,68,0.2)',
                    }}
                  >
                    Hot Lead 🔥
                  </div>
                </SketchCard>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== SCENE 2 — Montagmorgen ===== */}
      <section className="py-40 px-6" style={{ background: '#0a0a0a' }}>
        <div className="max-w-[800px] mx-auto">
          <motion.div {...fadeIn}>
            <TimeLabel>Szene 2 — Montagmorgen</TimeLabel>

            <p className="text-xl text-white/50 leading-relaxed max-w-[560px] mb-12">
              Ein Klick. Die KI hat die Mail geschrieben. Du hast nur Kaffee
              getrunken.
            </p>
          </motion.div>

          <motion.div {...fadeIn}>
            {/* Email card */}
            <SketchCard className="max-w-[520px]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-lg">✉️</span>
                  <SketchLabel>Cold Mail Preview</SketchLabel>
                </div>
                <div
                  className="text-[10px] px-2 py-1 rounded-full font-medium"
                  style={{
                    background: 'rgba(139,92,246,0.15)',
                    color: '#a78bfa',
                    border: '1px solid rgba(139,92,246,0.2)',
                  }}
                >
                  KI-generiert ✓
                </div>
              </div>

              <div
                className="rounded-lg p-4"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div className="text-xs text-white/30 mb-1">
                  An: info@trattoria-bella.de
                </div>
                <div className="text-sm font-medium mb-3 text-white/80">
                  Betreff: Ihre Online-Sichtbarkeit in Dresden
                </div>
                <div className="text-sm text-white/40 leading-relaxed">
                  <p>Sehr geehrter Herr Rosiak,</p>
                  <p className="mt-2">
                    mir ist aufgefallen, dass Ihr Restaurant aktuell keinen
                    eigenen Webauftritt hat — dabei suchen monatlich{' '}
                    <span
                      className="font-semibold px-2 py-0.5 rounded"
                      style={{
                        background: 'rgba(139,92,246,0.15)',
                        color: '#c4b5fd',
                        textShadow: '0 0 20px rgba(139,92,246,0.3)',
                      }}
                    >
                      4.200 Menschen
                    </span>{' '}
                    nach „Restaurant Dresden" bei Google...
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-4">
                <button
                  className="text-xs px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:opacity-80"
                  style={{
                    background:
                      'linear-gradient(135deg, #8b5cf6, #ec4899)',
                    color: '#ffffff',
                  }}
                >
                  Senden
                </button>
                <span className="text-xs text-white/30">
                  ← Das war&apos;s. Ein Klick.
                </span>
              </div>
            </SketchCard>
          </motion.div>
        </div>
      </section>

      {/* ===== SCENE 3 — Dienstagmittag ===== */}
      <section className="py-40 px-6" style={{ background: '#111111' }}>
        <div className="max-w-[800px] mx-auto">
          <motion.div {...fadeIn}>
            <TimeLabel>Szene 3 — Dienstagmittag</TimeLabel>

            <p className="text-xl text-white/50 leading-relaxed max-w-[560px] mb-12">
              Dein Handy vibriert.
            </p>
          </motion.div>

          <motion.div {...fadeIn}>
            {/* Phone notification */}
            <SketchCard dashed className="max-w-[340px] mx-auto mb-12">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ border: '2px dashed rgba(255,255,255,0.15)' }}
                >
                  <span className="text-lg">📱</span>
                </div>
                <div>
                  <div className="text-xs font-medium text-white/80">
                    Neue E-Mail
                  </div>
                  <div className="text-[10px] text-white/30">
                    Jetzt · info@trattoria-bella.de
                  </div>
                </div>
              </div>
              <div
                className="rounded-lg px-4 py-3"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div className="text-xs text-white/40">
                  Re: Ihre Online-Sichtbarkeit in Dresden
                </div>
              </div>
            </SketchCard>
          </motion.div>

          <motion.div {...fadeIn}>
            <blockquote className="text-center max-w-[600px] mx-auto mb-8">
              <span
                className="text-3xl md:text-5xl font-bold tracking-tight leading-tight italic"
                style={{
                  lineHeight: 1.2,
                  backgroundImage:
                    'linear-gradient(to right, #ffffff, #c4b5fd, #a78bfa)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                „Ja, ich hätte Interesse an einem Angebot."
              </span>
              <div className="text-base text-white/30 mt-4">
                — Dr. Rosiak, Trattoria Bella
              </div>
            </blockquote>
          </motion.div>

          <motion.div {...fadeIn}>
            <p className="text-xl text-white/50 leading-relaxed max-w-[560px] mx-auto text-center">
              Dein Herz klopft. Du klickst{' '}
              <span
                className="inline-block px-3 py-1 rounded-lg text-sm font-medium text-white/70"
                style={{
                  border: '1px solid rgba(255,255,255,0.15)',
                  background: 'rgba(255,255,255,0.05)',
                }}
              >
                Angebot erstellen
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== SCENE 4 — 60 Sekunden ===== */}
      <section className="py-40 px-6" style={{ background: '#0a0a0a' }}>
        <div className="max-w-[800px] mx-auto">
          <motion.div {...fadeIn}>
            <TimeLabel>Szene 4 — 60 Sekunden später</TimeLabel>

            <p className="text-xl text-white/50 leading-relaxed max-w-[560px] mb-12">
              Du hast es nicht geschrieben. Du hast es nur abgeschickt.
            </p>
          </motion.div>

          <motion.div {...fadeIn}>
            {/* Angebot mockup */}
            <SketchCard className="max-w-[480px] mx-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <SketchLabel>Angebot #001</SketchLabel>
                  <div className="text-sm font-medium text-white/80 mt-1">
                    Trattoria Bella — Webauftritt
                  </div>
                </div>
                <div
                  className="text-[10px] px-2 py-1 rounded-full font-medium"
                  style={{
                    background: 'rgba(139,92,246,0.15)',
                    color: '#a78bfa',
                    border: '1px solid rgba(139,92,246,0.2)',
                  }}
                >
                  KI-generiert
                </div>
              </div>

              <div
                className="rounded-lg overflow-hidden"
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}
              >
                {[
                  { item: 'Responsive Website (5 Seiten)', price: '3.450' },
                  { item: 'SEO-Optimierung', price: '950' },
                  { item: 'Google Business Setup', price: '550' },
                  { item: 'Content & Texte (KI)', price: '500' },
                  { item: 'Hosting & Domain (1 Jahr)', price: '500' },
                ].map((line, i) => (
                  <div
                    key={line.item}
                    className="flex justify-between items-center px-4 py-3 text-sm"
                    style={{
                      borderBottom:
                        i < 4 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                      background:
                        i % 2 === 0
                          ? 'rgba(255,255,255,0.02)'
                          : 'transparent',
                    }}
                  >
                    <span className="text-white/60">{line.item}</span>
                    <span className="text-white/40 font-medium">
                      €{line.price}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="flex justify-between items-center mt-4 pt-4"
                style={{ borderTop: '1px solid rgba(255,255,255,0.15)' }}
              >
                <span className="text-base font-semibold text-white/70">
                  Gesamt
                </span>
                <span
                  className="text-2xl font-bold text-white"
                  style={{
                    textShadow: '0 0 30px rgba(139,92,246,0.3)',
                  }}
                >
                  €5.950
                </span>
              </div>
            </SketchCard>
          </motion.div>
        </div>
      </section>

      {/* ===== SCENE 5 — Freitag ===== */}
      <section className="py-40 px-6" style={{ background: '#000000' }}>
        <div className="max-w-[800px] mx-auto text-center">
          <motion.div {...fadeIn}>
            <TimeLabel>Szene 5 — Freitag</TimeLabel>
          </motion.div>

          {/* Glow behind the number */}
          <div className="relative">
            <div
              className="absolute pointer-events-none"
              style={{
                width: '500px',
                height: '300px',
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div
                className="text-8xl md:text-[160px] font-bold tracking-tight text-white my-12 relative z-10"
                style={{
                  lineHeight: 1,
                  textShadow:
                    '0 0 60px rgba(139,92,246,0.4), 0 0 120px rgba(139,92,246,0.15)',
                }}
              >
                €5.950
              </div>
            </motion.div>
          </div>

          <motion.div {...fadeIn}>
            <p className="text-xl md:text-2xl text-white/50 leading-relaxed max-w-[560px] mx-auto">
              Dein erster Kunde. Dein erster Side-Hustle-Umsatz.
              <br />
              <span className="text-white font-medium">
                In einer Woche. Neben deinem normalen Job.
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== CLOSER ===== */}
      <section className="py-40 px-6" style={{ background: '#0a0a0a' }}>
        <div className="max-w-[800px] mx-auto text-center">
          <motion.div {...fadeIn}>
            <p className="text-xl md:text-2xl text-white/50 leading-relaxed max-w-[600px] mx-auto mb-6">
              Kein Coding. Kein Design-Studium.
              <br />
              Kein Startkapital. Keine Kündigung.
            </p>
          </motion.div>

          <motion.div {...fadeIn}>
            <p className="text-2xl md:text-3xl font-bold tracking-tight leading-tight max-w-[600px] mx-auto mb-16">
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #ffffff, #c4b5fd, #a78bfa)',
                }}
              >
                Nur du, eine App, und 400.000 Unternehmen in Deutschland, die
                eine Website brauchen.
              </span>
            </p>
          </motion.div>

          <motion.div {...fadeIn}>
            <CTAButton glow>Kostenlos starten →</CTAButton>
          </motion.div>

          <motion.div {...fadeIn}>
            <p className="text-sm text-white/30 mt-8">
              Kein Abo. Keine Kreditkarte. Einfach loslegen.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        className="py-12 px-6 text-center"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="text-sm text-white/30">
          Superhot AI — Websites verkaufen, ohne sie zu bauen.
        </div>
      </footer>
    </div>
  );
}
