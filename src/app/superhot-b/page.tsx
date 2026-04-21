'use client';

import { motion } from 'framer-motion';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const },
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
        background: alt ? '#f8f8f7' : '#ffffff',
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
        border: '2px dashed #d0d0cc',
        borderRadius: 16,
        padding: '32px 28px',
        background: '#ffffff',
        position: 'relative',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Headline({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
        fontWeight: 600,
        letterSpacing: '-0.02em',
        lineHeight: 1.1,
        color: '#1a1a1a',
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
        color: '#787774',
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
        background: '#e8e8e6',
        transform: 'translateX(-0.5px)',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}

function LeadCard({ emoji, text, count }: { emoji: string; text: string; count: string }) {
  return (
    <SketchCard>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ fontSize: '2rem' }}>{emoji}</span>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontWeight: 600,
              color: '#1a1a1a',
              fontSize: '1.05rem',
            }}
          >
            {text}
          </div>
        </div>
        <div
          style={{
            background: '#f0f7ff',
            color: '#2382e2',
            fontWeight: 600,
            fontSize: '0.95rem',
            padding: '6px 14px',
            borderRadius: 8,
          }}
        >
          {count}
        </div>
      </div>
    </SketchCard>
  );
}

export default function SuperhotBPage() {
  return (
    <div
      style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        color: '#1a1a1a',
        background: '#ffffff',
        position: 'relative',
        overflowX: 'hidden',
      }}
    >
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
        }}
      >
        <motion.div {...fadeUp}>
          <h1
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              fontWeight: 600,
              letterSpacing: '-0.025em',
              lineHeight: 1.1,
              color: '#1a1a1a',
              maxWidth: 800,
              margin: '0 auto 80px',
            }}
          >
            Was, wenn dein Nebenjob mehr bringt als dein Hauptjob?
          </h1>

          <a
            href="#die-zahl"
            style={{
              display: 'inline-block',
              padding: '16px 40px',
              background: '#1a1a1a',
              color: '#ffffff',
              borderRadius: 12,
              fontSize: '1.1rem',
              fontWeight: 500,
              textDecoration: 'none',
              cursor: 'pointer',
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

          <SketchCard
            style={{
              maxWidth: 440,
              margin: '0 auto',
              textAlign: 'center',
              padding: '48px 28px',
            }}
          >
            <span
              style={{
                fontStyle: 'italic',
                color: '#787774',
                fontSize: '0.9rem',
                display: 'block',
                marginBottom: 12,
              }}
            >
              Marktpreis
            </span>
            <div
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: 700,
                color: '#1a1a1a',
                letterSpacing: '-0.02em',
              }}
            >
              &euro;2.000 &ndash; &euro;8.000
            </div>
          </SketchCard>
        </motion.div>
      </Section>

      {/* 3. DER CLOU */}
      <Section>
        <motion.div {...fadeUp}>
          <Headline>
            Superhot baut sie in 3&nbsp;Sekunden.
          </Headline>
          <Body style={{ marginTop: 24, marginBottom: 56 }}>
            Du brauchst 0 Vorkenntnisse.
          </Body>

          <SketchCard style={{ maxWidth: 520 }}>
            <span
              style={{
                fontStyle: 'italic',
                color: '#787774',
                fontSize: '0.85rem',
                display: 'block',
                marginBottom: 16,
              }}
            >
              Eingabe
            </span>
            <div
              style={{
                background: '#f8f8f7',
                border: '1px solid #e8e8e6',
                borderRadius: 10,
                padding: '14px 18px',
                fontSize: '1rem',
                color: '#787774',
                marginBottom: 24,
              }}
            >
              Beschreibe dein Business...
            </div>

            <span
              style={{
                fontStyle: 'italic',
                color: '#787774',
                fontSize: '0.85rem',
                display: 'block',
                marginBottom: 16,
              }}
            >
              Ergebnis
            </span>
            <div
              style={{
                border: '1px solid #e8e8e6',
                borderRadius: 12,
                overflow: 'hidden',
              }}
            >
              {/* Fake browser bar */}
              <div
                style={{
                  background: '#f8f8f7',
                  borderBottom: '1px solid #e8e8e6',
                  padding: '10px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#e8e8e6' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#e8e8e6' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#e8e8e6' }} />
                <div
                  style={{
                    flex: 1,
                    background: '#ffffff',
                    borderRadius: 6,
                    padding: '4px 12px',
                    fontSize: '0.8rem',
                    color: '#787774',
                    marginLeft: 8,
                  }}
                >
                  mein-business.de
                </div>
              </div>
              {/* Fake wireframe */}
              <div style={{ padding: 20 }}>
                <div style={{ height: 14, width: '60%', background: '#e8e8e6', borderRadius: 4, marginBottom: 10 }} />
                <div style={{ height: 10, width: '90%', background: '#f0f0ee', borderRadius: 4, marginBottom: 6 }} />
                <div style={{ height: 10, width: '75%', background: '#f0f0ee', borderRadius: 4, marginBottom: 16 }} />
                <div style={{ display: 'flex', gap: 12 }}>
                  <div
                    style={{
                      flex: 1,
                      height: 64,
                      background: '#f8f8f7',
                      border: '1px dashed #d0d0cc',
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
                      background: '#f8f8f7',
                      border: '1px dashed #d0d0cc',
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
                      background: '#f8f8f7',
                      border: '1px dashed #d0d0cc',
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

          <SketchCard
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
                color: '#787774',
                fontSize: '0.85rem',
                display: 'block',
                marginBottom: 20,
              }}
            >
              Auf der Serviette
            </span>

            <div style={{ fontSize: '1.15rem', color: '#1a1a1a', lineHeight: 2.2 }}>
              <div>1 Website pro Woche</div>
              <div>&times; &euro;3.000</div>
              <div
                style={{
                  borderTop: '2px dashed #d0d0cc',
                  marginTop: 4,
                  paddingTop: 8,
                  fontSize: '1.6rem',
                  fontWeight: 700,
                }}
              >
                = &euro;12.000 / Monat
              </div>
            </div>
          </SketchCard>

          <Body style={{ margin: '40px auto 0', textAlign: 'center' }}>
            Neben deinem Job. Abends und am Wochenende.<br />
            2&ndash;3 Stunden pro Woche.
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

          <Body style={{ marginTop: 40 }}>
            Jede Branche. Jede Stadt. Unendlich viele Kunden.
          </Body>
        </motion.div>
      </Section>

      {/* 6. DER BEWEIS */}
      <Section alt>
        <motion.div {...fadeUp}>
          <Headline>Echte Zahlen. Nicht geraten &mdash; belegt.</Headline>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 28, marginTop: 56 }}>
            {/* Cold Mail Sketch */}
            <SketchCard>
              <span
                style={{
                  fontStyle: 'italic',
                  color: '#787774',
                  fontSize: '0.85rem',
                  display: 'block',
                  marginBottom: 16,
                }}
              >
                Cold Mail &mdash; automatisch generiert
              </span>
              <div
                style={{
                  background: '#f8f8f7',
                  borderRadius: 10,
                  padding: 20,
                  fontSize: '0.95rem',
                  color: '#1a1a1a',
                  lineHeight: 1.8,
                }}
              >
                <div style={{ color: '#787774', marginBottom: 8 }}>
                  Betreff: Ihre Website &mdash; ein kurzer Vorschlag
                </div>
                <div>
                  Hallo Frau M&uuml;ller,<br />
                  Ihre Branche hat{' '}
                  <span
                    style={{
                      background: '#e8f4fd',
                      color: '#2382e2',
                      padding: '2px 8px',
                      borderRadius: 4,
                      fontWeight: 600,
                    }}
                  >
                    4.200 Suchanfragen/Monat
                  </span>{' '}
                  &mdash; aber Ihre Website erscheint nicht...
                </div>
              </div>
            </SketchCard>

            {/* Angebot Sketch */}
            <SketchCard>
              <span
                style={{
                  fontStyle: 'italic',
                  color: '#787774',
                  fontSize: '0.85rem',
                  display: 'block',
                  marginBottom: 16,
                }}
              >
                Angebot &mdash; automatisch erstellt
              </span>
              <div style={{ fontSize: '1rem', color: '#1a1a1a', lineHeight: 2 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e8e8e6', paddingBottom: 4 }}>
                  <span>Website Design &amp; Entwicklung</span>
                  <span style={{ fontWeight: 600 }}>&euro;4.500</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e8e8e6', paddingBottom: 4 }}>
                  <span>SEO-Optimierung</span>
                  <span style={{ fontWeight: 600 }}>&euro;950</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e8e8e6', paddingBottom: 4 }}>
                  <span>Google Business Setup</span>
                  <span style={{ fontWeight: 600 }}>&euro;500</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8, fontSize: '1.15rem', fontWeight: 700 }}>
                  <span>Gesamt</span>
                  <span>&euro;5.950</span>
                </div>
              </div>
              <Body style={{ marginTop: 20, fontSize: '0.95rem' }}>
                Du hast es nicht geschrieben. Die KI hat es geschrieben.
              </Body>
            </SketchCard>
          </div>
        </motion.div>
      </Section>

      {/* 7. 6 MONATE SPAETER */}
      <Section>
        <motion.div {...fadeUp} style={{ textAlign: 'center' }}>
          <Headline>6 Monate sp&auml;ter.</Headline>

          <SketchCard
            style={{
              maxWidth: 400,
              margin: '56px auto 0',
              textAlign: 'left',
              padding: '40px 36px',
            }}
          >
            <div style={{ fontSize: '1.1rem', color: '#787774', lineHeight: 2.4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Investiert</span>
                <span style={{ color: '#1a1a1a', fontWeight: 600 }}>&euro;0</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Zeitaufwand</span>
                <span style={{ color: '#1a1a1a', fontWeight: 600 }}>~10h/Woche</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Kunden</span>
                <span style={{ color: '#1a1a1a', fontWeight: 600 }}>24</span>
              </div>
              <div
                style={{
                  borderTop: '3px double #d0d0cc',
                  marginTop: 8,
                  paddingTop: 12,
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '1.4rem',
                }}
              >
                <span style={{ fontWeight: 600, color: '#1a1a1a' }}>Verdient</span>
                <span style={{ fontWeight: 700, color: '#1a1a1a' }}>&euro;72.000</span>
              </div>
            </div>
          </SketchCard>
        </motion.div>
      </Section>

      {/* 8. CLOSER */}
      <Section alt>
        <motion.div {...fadeUp} style={{ textAlign: 'center' }}>
          <Headline>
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
              color: '#1a1a1a',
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
            <a
              href="#"
              style={{
                display: 'inline-block',
                padding: '18px 48px',
                background: '#2382e2',
                color: '#ffffff',
                borderRadius: 12,
                fontSize: '1.15rem',
                fontWeight: 600,
                textDecoration: 'none',
                cursor: 'pointer',
              }}
            >
              Kostenlos starten &rarr;
            </a>
          </motion.div>
        </motion.div>
      </Section>

      {/* Bottom spacing */}
      <div style={{ height: 80, background: '#f8f8f7' }} />
    </div>
  );
}
