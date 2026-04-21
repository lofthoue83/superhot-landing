'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const fadeIn = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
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
      className={`relative rounded-2xl p-6 ${className}`}
      style={{
        border: dashed ? '2px dashed #d0d0cc' : '1px solid #e8e8e6',
        borderRadius: '18px',
        background: '#ffffff',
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
        fontFamily: "'Comic Sans MS', cursive",
        fontSize: '13px',
        color: '#787774',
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
        className="text-5xl md:text-7xl font-semibold tracking-tight text-[#1a1a1a]"
        style={{ lineHeight: 1.1 }}
      >
        {number}
      </div>
      <div className="text-lg text-[#787774] mt-3">{label}</div>
    </div>
  );
}

function CTAButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white rounded-xl transition-all duration-200 hover:opacity-90"
      style={{ background: '#2382e2' }}
    >
      {children}
    </button>
  );
}

function TimeLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-block mb-6">
      <span
        className="text-xs font-medium tracking-widest uppercase text-[#787774]"
        style={{
          letterSpacing: '0.15em',
        }}
      >
        {children}
      </span>
    </div>
  );
}

export default function SuperhotAPage() {
  const [curtainOpen, setCurtainOpen] = useState(false);

  return (
    <div
      className="relative min-h-screen"
      style={{
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: '#1a1a1a',
        background: '#ffffff',
      }}
    >
      {/* Connecting vertical line */}
      <div
        className="absolute left-1/2 -translate-x-1/2 hidden md:block"
        style={{
          top: '100vh',
          bottom: '200px',
          width: '1px',
          background: '#e8e8e6',
        }}
      />

      {/* ===== HERO ===== */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <motion.div {...fadeIn} className="max-w-[800px]">
          <h1
            className="text-5xl md:text-7xl font-semibold tracking-tight text-[#1a1a1a] mb-8"
            style={{ lineHeight: 1.1 }}
          >
            Dein Side Hustle.
            <br />
            <span className="text-[#787774]">
              Das sich wie ein Vollzeit-Business anfühlt.
            </span>
          </h1>
          <p className="text-xl text-[#787774] leading-relaxed max-w-[560px] mx-auto mb-12">
            Websites verkaufen war noch nie so einfach. Keine Vorkenntnisse.
            Kein Startkapital. Kein Risiko.
          </p>
          <CTAButton onClick={() => setCurtainOpen(true)}>Kostenlos starten</CTAButton>

          {/* Hero illustration */}
          <motion.img
            {...fadeIn}
            src="https://d2p7pge43lyniu.cloudfront.net/output/174b1c1c-1510-46ea-88fd-e3a5ac33e2d2.jpeg"
            alt=""
            loading="lazy"
            className="rounded-2xl w-full max-w-[600px] mx-auto mt-12"
            style={{ border: '1px solid #e8e8e6' }}
          />
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-12 text-[#787774]"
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
      <section className="py-40 px-6" style={{ background: '#f8f8f7' }}>
        <div className="max-w-[800px] mx-auto">
          <motion.div {...fadeIn}>
            <TimeLabel>Szene 1 — Sonntagabend</TimeLabel>

            {/* Lupe leads illustration */}
            <motion.img
              {...fadeIn}
              src="https://d1q70pf5vjeyhc.cloudfront.net/predictions/f1c7f65d4d284a8a94050a5ce0025274/1.jpg"
              alt=""
              loading="lazy"
              className="rounded-2xl w-full max-w-[400px] mb-8"
              style={{ border: '1px solid #e8e8e6' }}
            />

            {/* Sofa sketch */}
            <SketchCard dashed className="mb-10 max-w-[400px]">
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-16 h-16 flex items-center justify-center rounded-xl"
                  style={{ border: '2px dashed #d0d0cc' }}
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
                style={{ background: '#f8f8f7', border: '1px solid #e8e8e6' }}
              >
                <span className="text-sm text-[#787774]">🔍</span>
                <span
                  className="text-sm"
                  style={{ fontFamily: "system-ui, sans-serif" }}
                >
                  Restaurants Dresden
                </span>
                <span className="text-[10px] text-[#787774] ml-auto">
                  Enter ↵
                </span>
              </div>
            </SketchCard>
          </motion.div>

          <motion.div {...fadeIn}>
            <p className="text-xl text-[#787774] leading-relaxed max-w-[560px] mb-6">
              Sonntagabend. Netflix läuft. Du öffnest Superhot.
              Tippst „Restaurants Dresden".
            </p>
          </motion.div>

          <motion.div {...fadeIn} className="mt-16">
            <BigNumber number="18 Leads" label="in 4 Sekunden" />
          </motion.div>

          <motion.div {...fadeIn} className="mt-12">
            {/* Lead cards sketch */}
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
                  <div className="text-sm font-medium text-[#1a1a1a]">
                    {lead.name}
                  </div>
                  <div className="text-xs text-[#787774] mt-1">
                    {lead.status}
                  </div>
                  <div
                    className="mt-3 text-[10px] px-2 py-1 rounded-full inline-block font-medium"
                    style={{ background: '#fff3e0', color: '#e65100' }}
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
      <section className="py-40 px-6">
        <div className="max-w-[800px] mx-auto">
          <motion.div {...fadeIn}>
            <TimeLabel>Szene 2 — Montagmorgen</TimeLabel>

            <p className="text-xl text-[#787774] leading-relaxed max-w-[560px] mb-12">
              Ein Klick. Die KI hat die Mail geschrieben. Du hast nur Kaffee
              getrunken.
            </p>
          </motion.div>

          <motion.div {...fadeIn}>
            {/* Email illustration */}
            <motion.img
              {...fadeIn}
              src="https://d1q70pf5vjeyhc.cloudfront.net/predictions/354a69610d684d41a63aaf0eb1e4f339/1.jpg"
              alt=""
              loading="lazy"
              className="rounded-2xl w-full max-w-[520px] mb-8"
              style={{ border: '1px solid #e8e8e6' }}
            />

            {/* Email sketch */}
            <SketchCard className="max-w-[520px]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-lg">✉️</span>
                  <SketchLabel>Cold Mail Preview</SketchLabel>
                </div>
                <div
                  className="text-[10px] px-2 py-1 rounded-full"
                  style={{ background: '#e8f5e9', color: '#2e7d32' }}
                >
                  KI-generiert ✓
                </div>
              </div>

              <div
                className="rounded-lg p-4"
                style={{ background: '#f8f8f7', border: '1px solid #e8e8e6' }}
              >
                <div className="text-xs text-[#787774] mb-1">
                  An: info@trattoria-bella.de
                </div>
                <div className="text-sm font-medium mb-3 text-[#1a1a1a]">
                  Betreff: Ihre Online-Sichtbarkeit in Dresden
                </div>
                <div className="text-sm text-[#787774] leading-relaxed">
                  <p>Sehr geehrter Herr Rosiak,</p>
                  <p className="mt-2">
                    mir ist aufgefallen, dass Ihr Restaurant aktuell keinen
                    eigenen Webauftritt hat — dabei suchen monatlich{' '}
                    <span
                      className="font-semibold px-1 rounded"
                      style={{ background: '#e3f2fd', color: '#2382e2' }}
                    >
                      4.200 Menschen
                    </span>{' '}
                    nach „Restaurant Dresden" bei Google...
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-4">
                <button
                  className="text-xs px-4 py-2 rounded-lg text-white font-medium"
                  style={{ background: '#2382e2' }}
                >
                  Senden
                </button>
                <span className="text-xs text-[#787774]">
                  ← Das war&apos;s. Ein Klick.
                </span>
              </div>
            </SketchCard>
          </motion.div>
        </div>
      </section>

      {/* ===== SCENE 3 — Dienstagmittag ===== */}
      <section className="py-40 px-6" style={{ background: '#f8f8f7' }}>
        <div className="max-w-[800px] mx-auto">
          <motion.div {...fadeIn}>
            <TimeLabel>Szene 3 — Dienstagmittag</TimeLabel>

            <div className="flex flex-col sm:flex-row items-start gap-8 mb-12">
              <p className="text-xl text-[#787774] leading-relaxed max-w-[560px] flex-1">
                Dein Handy vibriert.
              </p>
              {/* Handy vibriert illustration */}
              <motion.img
                {...fadeIn}
                src="https://d1q70pf5vjeyhc.cloudfront.net/predictions/04288344090b4796846616bc775f2567/1.jpg"
                alt=""
                loading="lazy"
                className="rounded-2xl w-full max-w-[280px]"
                style={{ border: '1px solid #e8e8e6' }}
              />
            </div>
          </motion.div>

          <motion.div {...fadeIn}>
            {/* Phone notification sketch */}
            <SketchCard dashed className="max-w-[340px] mx-auto mb-12">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ border: '2px dashed #d0d0cc' }}
                >
                  <span className="text-lg">📱</span>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#1a1a1a]">
                    Neue E-Mail
                  </div>
                  <div className="text-[10px] text-[#787774]">
                    Jetzt · info@trattoria-bella.de
                  </div>
                </div>
              </div>
              <div
                className="rounded-lg px-4 py-3"
                style={{ background: '#f8f8f7', border: '1px solid #e8e8e6' }}
              >
                <div className="text-xs text-[#787774]">
                  Re: Ihre Online-Sichtbarkeit in Dresden
                </div>
              </div>
            </SketchCard>
          </motion.div>

          <motion.div {...fadeIn}>
            <blockquote className="text-center max-w-[600px] mx-auto mb-8">
              <span
                className="text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1a1a] leading-tight"
                style={{ lineHeight: 1.2 }}
              >
                „Ja, ich hätte Interesse an einem Angebot."
              </span>
              <div className="text-base text-[#787774] mt-4">
                — Dr. Rosiak, Trattoria Bella
              </div>
            </blockquote>
          </motion.div>

          <motion.div {...fadeIn}>
            <p className="text-xl text-[#787774] leading-relaxed max-w-[560px] mx-auto text-center">
              Dein Herz klopft. Du klickst{' '}
              <span
                className="inline-block px-3 py-1 rounded-lg text-sm font-medium"
                style={{ border: '1px solid #e8e8e6', background: '#ffffff' }}
              >
                Angebot erstellen
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== SCENE 4 — 60 Sekunden ===== */}
      <section className="py-40 px-6">
        <div className="max-w-[800px] mx-auto">
          <motion.div {...fadeIn}>
            <TimeLabel>Szene 4 — 60 Sekunden später</TimeLabel>

            <p className="text-xl text-[#787774] leading-relaxed max-w-[560px] mb-12">
              Du hast es nicht geschrieben. Du hast es nur abgeschickt.
            </p>
          </motion.div>

          <motion.div {...fadeIn}>
            {/* KI Angebot illustration */}
            <motion.img
              {...fadeIn}
              src="https://d2p7pge43lyniu.cloudfront.net/output/c74d1ff3-558b-488f-a320-5e7ab0db17d4.jpeg"
              alt=""
              loading="lazy"
              className="rounded-2xl w-full max-w-[480px] mx-auto mb-8"
              style={{ border: '1px solid #e8e8e6' }}
            />

            {/* Angebot mockup */}
            <SketchCard className="max-w-[480px] mx-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <SketchLabel>Angebot #001</SketchLabel>
                  <div className="text-sm font-medium text-[#1a1a1a] mt-1">
                    Trattoria Bella — Webauftritt
                  </div>
                </div>
                <div
                  className="text-[10px] px-2 py-1 rounded-full"
                  style={{ background: '#e3f2fd', color: '#2382e2' }}
                >
                  KI-generiert
                </div>
              </div>

              <div
                className="rounded-lg overflow-hidden"
                style={{ border: '1px solid #e8e8e6' }}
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
                        i < 4 ? '1px solid #e8e8e6' : 'none',
                      background: i % 2 === 0 ? '#ffffff' : '#f8f8f7',
                    }}
                  >
                    <span className="text-[#1a1a1a]">{line.item}</span>
                    <span className="text-[#787774] font-medium">
                      €{line.price}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center mt-4 pt-4" style={{ borderTop: '2px solid #1a1a1a' }}>
                <span className="text-base font-semibold text-[#1a1a1a]">
                  Gesamt
                </span>
                <span className="text-2xl font-semibold text-[#1a1a1a]">
                  €5.950
                </span>
              </div>
            </SketchCard>
          </motion.div>
        </div>
      </section>

      {/* ===== SCENE 5 — Freitag ===== */}
      <section className="py-40 px-6" style={{ background: '#f8f8f7' }}>
        <div className="max-w-[800px] mx-auto text-center">
          <motion.div {...fadeIn}>
            <TimeLabel>Szene 5 — Freitag</TimeLabel>
          </motion.div>

          <motion.img
            {...fadeIn}
            src="https://d2p7pge43lyniu.cloudfront.net/output/c7f7dbf4-f573-4656-b5a4-091cd1df4c52.jpeg"
            alt=""
            loading="lazy"
            className="rounded-2xl w-full max-w-[320px] mx-auto mb-8"
            style={{ border: '1px solid #e8e8e6' }}
          />

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div
              className="text-7xl md:text-[120px] font-semibold tracking-tight text-[#1a1a1a] my-12"
              style={{ lineHeight: 1 }}
            >
              €5.950
            </div>
          </motion.div>

          <motion.div {...fadeIn}>
            <p className="text-xl md:text-2xl text-[#787774] leading-relaxed max-w-[560px] mx-auto">
              Dein erster Kunde. Dein erster Side-Hustle-Umsatz.
              <br />
              <span className="text-[#1a1a1a] font-medium">
                In einer Woche. Neben deinem normalen Job.
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== CLOSER ===== */}
      <section className="py-40 px-6">
        <div className="max-w-[800px] mx-auto text-center">
          <motion.img
            {...fadeIn}
            src="https://d1q70pf5vjeyhc.cloudfront.net/predictions/cd737d5dc55848499930da544eace763/1.jpg"
            alt=""
            loading="lazy"
            className="rounded-2xl w-full max-w-[300px] mx-auto mb-16"
            style={{ border: '1px solid #e8e8e6' }}
          />

          <motion.div {...fadeIn}>
            <p className="text-xl md:text-2xl text-[#787774] leading-relaxed max-w-[600px] mx-auto mb-16">
              Kein Coding. Kein Design-Studium.
              <br />
              Kein Startkapital. Keine Kündigung.
              <br />
              <br />
              <span className="text-[#1a1a1a] font-medium">
                Nur du, eine App, und 400.000 Unternehmen in Deutschland, die
                eine Website brauchen.
              </span>
            </p>
          </motion.div>

          {/* Kalender timeline illustration */}
          <motion.div {...fadeIn} className="mb-16">
            <motion.img
              {...fadeIn}
              src="https://d2p7pge43lyniu.cloudfront.net/output/b187096c-d787-4588-90b3-9569b73fd5b3.jpeg"
              alt=""
              loading="lazy"
              className="rounded-2xl w-full max-w-[600px] mx-auto"
              style={{ border: '1px solid #e8e8e6' }}
            />
          </motion.div>

          <motion.div {...fadeIn}>
            <CTAButton>Kostenlos starten →</CTAButton>
          </motion.div>

          <motion.div {...fadeIn}>
            <p className="text-sm text-[#787774] mt-8">
              Kein Abo. Keine Kreditkarte. Einfach loslegen.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        className="py-12 px-6 text-center"
        style={{ borderTop: '1px solid #e8e8e6' }}
      >
        <div className="text-sm text-[#787774]">
          Superhot AI — Websites verkaufen, ohne sie zu bauen.
        </div>
      </footer>

      {/* ===== CINEMA CURTAIN EFFECT ===== */}
      <AnimatePresence>
        {curtainOpen && (
          <>
            {/* Black reveal behind */}
            <motion.div
              className="fixed inset-0 z-[998] bg-black flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="text-center"
              >
                <h2 className="text-4xl md:text-6xl font-semibold text-white tracking-tight mb-6">
                  Hello, welcome to Superhot.
                </h2>
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                  className="text-white/50 hover:text-white border border-white/20 px-8 py-3 rounded-xl transition-colors"
                >
                  Weiter →
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Left curtain */}
            <motion.div
              className="fixed inset-0 z-[999] bg-white"
              style={{ clipPath: 'inset(0 50% 0 0)' }}
              initial={{ x: 0 }}
              animate={{ x: '-100%' }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
            />

            {/* Right curtain */}
            <motion.div
              className="fixed inset-0 z-[999] bg-white"
              style={{ clipPath: 'inset(0 0 0 50%)' }}
              initial={{ x: 0 }}
              animate={{ x: '100%' }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
