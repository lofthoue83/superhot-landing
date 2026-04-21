'use client';

import { motion } from 'framer-motion';

const fadeUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] as const },
};

function Section({
  children,
  alt = false,
  className = '',
  id,
}: {
  children: React.ReactNode;
  alt?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={className}
      style={{
        background: alt ? '#111111' : '#000000',
        padding: '160px 24px',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: 720, margin: '0 auto', position: 'relative' }}>
        {children}
      </div>
    </section>
  );
}

function GhostCard({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 24,
        padding: '32px 28px',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        position: 'relative',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function SketchCard({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        border: '2px dashed rgba(255,255,255,0.15)',
        borderRadius: 16,
        padding: '32px 28px',
        background: 'transparent',
        position: 'relative',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Headline({ children, gradient = false }: { children: React.ReactNode; gradient?: boolean }) {
  if (gradient) {
    return (
      <h2
        style={{
          fontSize: 'clamp(2.5rem, 5vw, 5rem)',
          fontWeight: 700,
          letterSpacing: '-0.02em',
          lineHeight: 1.05,
          margin: 0,
          backgroundImage: 'linear-gradient(to right, #ffffff, #e9d5ff, #a78bfa)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {children}
      </h2>
    );
  }
  return (
    <h2
      style={{
        fontSize: 'clamp(2.5rem, 5vw, 5rem)',
        fontWeight: 700,
        letterSpacing: '-0.02em',
        lineHeight: 1.05,
        color: '#ffffff',
        margin: 0,
      }}
    >
      {children}
    </h2>
  );
}

function Body({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <p
      style={{
        fontSize: '1.25rem',
        color: 'rgba(255,255,255,0.5)',
        lineHeight: 1.7,
        maxWidth: 560,
        margin: 0,
        ...style,
      }}
    >
      {children}
    </p>
  );
}

function CenterLine() {
  return (
    <div
      style={{
        position: 'fixed',
        left: '50%',
        top: 0,
        bottom: 0,
        width: 1,
        background: 'rgba(255,255,255,0.06)',
        transform: 'translateX(-0.5px)',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}

function GrainOverlay() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999,
        opacity: 0.035,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '128px 128px',
      }}
    />
  );
}

function LeadCard({ emoji, text, count }: { emoji: string; text: string; count: string }) {
  return (
    <GhostCard>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ fontSize: '2rem' }}>{emoji}</span>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontWeight: 600,
              color: '#ffffff',
              fontSize: '1.05rem',
            }}
          >
            {text}
          </div>
        </div>
        <div
          style={{
            background: 'rgba(139,92,246,0.15)',
            color: '#a78bfa',
            fontWeight: 600,
            fontSize: '0.95rem',
            padding: '6px 14px',
            borderRadius: 8,
            textShadow: '0 0 20px rgba(139,92,246,0.4)',
          }}
        >
          {count}
        </div>
      </div>
    </GhostCard>
  );
}

export default function SuperhotDPage() {
  return (
    <div
      style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        color: '#ffffff',
        background: '#000000',
        position: 'relative',
        overflowX: 'hidden',
      }}
    >
      {/* Grain overlay */}
      <GrainOverlay />

      {/* Connecting center line */}
      <CenterLine />

      {/* 1. HERO */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '80px 24px',
          position: 'relative',
          background: '#000000',
        }}
      >
        {/* Subtle purple radial glow behind hero */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '80vw',
            height: '80vh',
            background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.08) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <motion.div {...fadeUp} style={{ position: 'relative', zIndex: 1 }}>
          <h1
            style={{
              fontSize: 'clamp(2.8rem, 7vw, 6rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              maxWidth: 900,
              margin: '0 auto 80px',
              backgroundImage: 'linear-gradient(to right, #ffffff, #e9d5ff, #a78bfa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Was, wenn dein Nebenjob mehr bringt als dein Hauptjob?
          </h1>

          <a
            href="#die-zahl"
            style={{
              display: 'inline-block',
              padding: '16px 40px',
              background: 'transparent',
              color: '#ffffff',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 12,
              fontSize: '1.1rem',
              fontWeight: 500,
              textDecoration: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              backdropFilter: 'blur(4px)',
            }}
          >
            Lass uns rechnen
          </a>
        </motion.div>
      </section>

      {/* 2. DIE ZAHL */}
      <Section alt id="die-zahl">
        <motion.div {...fadeUp} style={{ textAlign: 'center' }}>
          <Body style={{ margin: '0 auto 48px', textAlign: 'center' }}>
            Eine Website kostet im Schnitt:
          </Body>

          <div
            style={{
              fontSize: 'clamp(3rem, 6vw, 5.5rem)',
              fontWeight: 700,
              color: '#ffffff',
              letterSpacing: '-0.02em',
              textShadow: '0 0 60px rgba(139,92,246,0.4), 0 0 120px rgba(139,92,246,0.15)',
              padding: '40px 0',
            }}
          >
            &euro;2.000 &ndash; &euro;8.000
          </div>
        </motion.div>
      </Section>

      {/* 3. DER CLOU */}
      <Section>
        <motion.div {...fadeUp}>
          <Headline gradient>
            Superhot baut sie in 3&nbsp;Sekunden.
          </Headline>
          <Body style={{ marginTop: 24, marginBottom: 56 }}>
            Du brauchst 0 Vorkenntnisse.
          </Body>

          <SketchCard style={{ maxWidth: 520 }}>
            <span
              style={{
                fontStyle: 'italic',
                color: 'rgba(255,255,255,0.3)',
                fontSize: '0.85rem',
                display: 'block',
                marginBottom: 16,
              }}
            >
              Eingabe
            </span>
            <div
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 10,
                padding: '14px 18px',
                fontSize: '1rem',
                color: 'rgba(255,255,255,0.3)',
                marginBottom: 24,
              }}
            >
              Beschreibe dein Business...
            </div>

            <span
              style={{
                fontStyle: 'italic',
                color: 'rgba(255,255,255,0.3)',
                fontSize: '0.85rem',
                display: 'block',
                marginBottom: 16,
              }}
            >
              Ergebnis
            </span>
            <div
              style={{
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 12,
                overflow: 'hidden',
              }}
            >
              {/* Dark browser bar */}
              <div
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                  padding: '10px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
                <div
                  style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: 6,
                    padding: '4px 12px',
                    fontSize: '0.8rem',
                    color: 'rgba(255,255,255,0.3)',
                    marginLeft: 8,
                  }}
                >
                  mein-business.de
                </div>
              </div>
              {/* Dark wireframe */}
              <div style={{ padding: 20 }}>
                <div style={{ height: 14, width: '60%', background: 'rgba(255,255,255,0.08)', borderRadius: 4, marginBottom: 10 }} />
                <div style={{ height: 10, width: '90%', background: 'rgba(255,255,255,0.05)', borderRadius: 4, marginBottom: 6 }} />
                <div style={{ height: 10, width: '75%', background: 'rgba(255,255,255,0.05)', borderRadius: 4, marginBottom: 16 }} />
                <div style={{ display: 'flex', gap: 12 }}>
                  <div
                    style={{
                      flex: 1,
                      height: 64,
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px dashed rgba(255,255,255,0.12)',
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                    }}
                  >
                    &#x1f5bc;&#xfe0f;
                  </div>
                  <div
                    style={{
                      flex: 1,
                      height: 64,
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px dashed rgba(255,255,255,0.12)',
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                    }}
                  >
                    &#x1f4ca;
                  </div>
                  <div
                    style={{
                      flex: 1,
                      height: 64,
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px dashed rgba(255,255,255,0.12)',
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                    }}
                  >
                    &#x1f4de;
                  </div>
                </div>
              </div>
            </div>
          </SketchCard>
        </motion.div>
      </Section>

      {/* 4. DIE RECHNUNG */}
      <Section alt>
        <motion.div {...fadeUp} style={{ textAlign: 'center' }}>
          <Headline>Die Rechnung.</Headline>

          <GhostCard
            style={{
              maxWidth: 460,
              margin: '56px auto 0',
              textAlign: 'left',
              padding: '40px 36px',
            }}
          >
            <span
              style={{
                fontStyle: 'italic',
                color: 'rgba(255,255,255,0.3)',
                fontSize: '0.85rem',
                display: 'block',
                marginBottom: 20,
              }}
            >
              Auf der Serviette
            </span>

            <div style={{ fontSize: '1.15rem', color: 'rgba(255,255,255,0.7)', lineHeight: 2.2 }}>
              <div>1 Website pro Woche</div>
              <div>&times; &euro;3.000</div>
              <div
                style={{
                  borderTop: '2px dashed rgba(255,255,255,0.15)',
                  marginTop: 4,
                  paddingTop: 8,
                  fontSize: '1.6rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  textShadow: '0 0 40px rgba(139,92,246,0.3)',
                }}
              >
                = &euro;12.000 / Monat
              </div>
            </div>
          </GhostCard>

          <Body style={{ margin: '40px auto 0', textAlign: 'center' }}>
            Neben deinem Job. 2&ndash;3 Stunden pro Woche.
          </Body>
        </motion.div>
      </Section>

      {/* 5. ABER WIE? */}
      <Section>
        <motion.div {...fadeUp}>
          <Headline>Aber wie findest du Kunden?</Headline>
          <Body style={{ marginTop: 24, marginBottom: 56 }}>
            Das macht die KI.
          </Body>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }}>
              <LeadCard emoji="&#x2702;&#xfe0f;" text="Friseure Berlin" count="22 Leads" />
            </motion.div>
            <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.2 }}>
              <LeadCard emoji="&#x2615;" text="Caf&eacute;s M&uuml;nchen" count="15 Leads" />
            </motion.div>
            <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.3 }}>
              <LeadCard emoji="&#x1f9b7;" text="Zahn&auml;rzte Dresden" count="18 Leads" />
            </motion.div>
          </div>
        </motion.div>
      </Section>

      {/* 6. DER BEWEIS */}
      <Section alt>
        <motion.div {...fadeUp}>
          <Headline gradient>Echte Zahlen. Nicht geraten &mdash; belegt.</Headline>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 28, marginTop: 56 }}>
            {/* Cold Mail Sketch */}
            <GhostCard>
              <span
                style={{
                  fontStyle: 'italic',
                  color: 'rgba(255,255,255,0.3)',
                  fontSize: '0.85rem',
                  display: 'block',
                  marginBottom: 16,
                }}
              >
                Cold Mail &mdash; automatisch generiert
              </span>
              <div
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: 10,
                  padding: 20,
                  fontSize: '0.95rem',
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.8,
                }}
              >
                <div style={{ color: 'rgba(255,255,255,0.35)', marginBottom: 8 }}>
                  Betreff: Ihre Website &mdash; ein kurzer Vorschlag
                </div>
                <div>
                  Hallo Frau M&uuml;ller,<br />
                  Ihre Branche hat{' '}
                  <span
                    style={{
                      background: 'rgba(139,92,246,0.2)',
                      color: '#a78bfa',
                      padding: '2px 8px',
                      borderRadius: 4,
                      fontWeight: 600,
                      textShadow: '0 0 20px rgba(139,92,246,0.4)',
                    }}
                  >
                    4.200 Suchanfragen/Monat
                  </span>{' '}
                  &mdash; aber Ihre Website erscheint nicht...
                </div>
              </div>
            </GhostCard>

            {/* Angebot Sketch */}
            <GhostCard>
              <span
                style={{
                  fontStyle: 'italic',
                  color: 'rgba(255,255,255,0.3)',
                  fontSize: '0.85rem',
                  display: 'block',
                  marginBottom: 16,
                }}
              >
                Angebot &mdash; automatisch erstellt
              </span>
              <div style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.6)', lineHeight: 2 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 4 }}>
                  <span>Website Design &amp; Entwicklung</span>
                  <span style={{ fontWeight: 600, color: '#ffffff' }}>&euro;4.500</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 4 }}>
                  <span>SEO-Optimierung</span>
                  <span style={{ fontWeight: 600, color: '#ffffff' }}>&euro;950</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 4 }}>
                  <span>Google Business Setup</span>
                  <span style={{ fontWeight: 600, color: '#ffffff' }}>&euro;500</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    paddingTop: 8,
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    textShadow: '0 0 30px rgba(139,92,246,0.25)',
                  }}
                >
                  <span>Gesamt</span>
                  <span>&euro;5.950</span>
                </div>
              </div>
              <Body style={{ marginTop: 20, fontSize: '0.95rem' }}>
                Du hast es nicht geschrieben. Die KI hat es geschrieben.
              </Body>
            </GhostCard>
          </div>
        </motion.div>
      </Section>

      {/* 7. 6 MONATE SPAETER */}
      <Section>
        <motion.div {...fadeUp} style={{ textAlign: 'center' }}>
          <Headline>6 Monate sp&auml;ter.</Headline>

          <GhostCard
            style={{
              maxWidth: 420,
              margin: '56px auto 0',
              textAlign: 'left',
              padding: '40px 36px',
            }}
          >
            <div style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.45)', lineHeight: 2.4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Investiert</span>
                <span style={{ color: '#ffffff', fontWeight: 600 }}>&euro;0</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Zeitaufwand</span>
                <span style={{ color: '#ffffff', fontWeight: 600 }}>~10h/Woche</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Kunden</span>
                <span style={{ color: '#ffffff', fontWeight: 600 }}>24</span>
              </div>
              <div
                style={{
                  borderTop: '2px solid rgba(255,255,255,0.12)',
                  marginTop: 8,
                  paddingTop: 12,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <span style={{ fontWeight: 600, color: '#ffffff', fontSize: '1.1rem' }}>Verdient</span>
                <span
                  style={{
                    fontWeight: 700,
                    color: '#ffffff',
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    textShadow: '0 0 60px rgba(139,92,246,0.5), 0 0 120px rgba(139,92,246,0.25)',
                    backgroundImage: 'linear-gradient(to right, #ffffff, #c4b5fd)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  &euro;72.000
                </span>
              </div>
            </div>
          </GhostCard>
        </motion.div>
      </Section>

      {/* 8. CLOSER */}
      <Section alt>
        <motion.div {...fadeUp} style={{ textAlign: 'center' }}>
          <Headline gradient>
            Das ist kein Traum.<br />
            Das ist Mathematik.
          </Headline>

          <Body style={{ margin: '40px auto 0', textAlign: 'center' }}>
            400.000 Unternehmen in Deutschland brauchen eine neue Website.
          </Body>

          <Body
            style={{
              margin: '24px auto 0',
              textAlign: 'center',
              color: 'rgba(255,255,255,0.8)',
              fontWeight: 500,
              fontSize: '1.35rem',
            }}
          >
            Die Frage ist nicht ob.<br />
            Die Frage ist: Wer findet sie zuerst?
          </Body>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
            style={{ marginTop: 64 }}
          >
            {/* Purple glow behind button */}
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '200%',
                  height: '200%',
                  background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.2) 0%, transparent 70%)',
                  pointerEvents: 'none',
                }}
              />
              <a
                href="#"
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  padding: '18px 48px',
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                  color: '#ffffff',
                  borderRadius: 12,
                  fontSize: '1.15rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 0 40px rgba(139,92,246,0.3), 0 0 80px rgba(139,92,246,0.1)',
                }}
              >
                Kostenlos starten &rarr;
              </a>
            </div>
          </motion.div>
        </motion.div>
      </Section>

      {/* Bottom spacing */}
      <div style={{ height: 80, background: '#111111' }} />
    </div>
  );
}
