'use client';

import { motion } from 'framer-motion';
import {
  Search,
  Star,
  FileText,
  Mail,
  BarChart3,
  Target,
  Sliders,
  Users,
  Calendar,
  Trophy,
  ArrowRight,
  Check,
  Lock,
  Flame,
  Zap,
  TrendingUp,
  Clock,
} from 'lucide-react';

// ─── ANIMATION DEFAULTS ─────────────────────────────────────────────────────────

const fadeUp = {
  initial: { opacity: 0, y: 80 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

const stagger = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

// ─── S1: STACK-KILLER ────────────────────────────────────────────────────────────

const replacedTools = [
  { name: 'HubSpot', cost: '€50/mo', emoji: '🔶' },
  { name: 'Hunter.io', cost: '€80/mo', emoji: '🎯' },
  { name: 'Webflow', cost: '€30/mo', emoji: '🌐' },
  { name: 'Mailchimp', cost: '€40/mo', emoji: '📧' },
  { name: 'Lexoffice', cost: '€30/mo', emoji: '📊' },
  { name: 'Canva', cost: '€30/mo', emoji: '🎨' },
  { name: 'Notion', cost: '€15/mo', emoji: '📝' },
  { name: 'Analytics', cost: '5h Setup', emoji: '📈' },
];

function StackKiller() {
  return (
    <section className="py-32 px-6 lg:px-10 bg-[#181818]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...fadeUp} className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-white to-[#186AFF] bg-clip-text text-transparent mb-6">
            Ersetze 8 Tools. Mit einem.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Schluss mit Tool-Chaos. Superhot AI vereint alles, was du als Freelancer brauchst.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {replacedTools.map((tool, i) => (
            <motion.div
              key={tool.name}
              {...stagger}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white/[0.03] border border-white/[0.06] rounded-3xl p-6 text-center relative group hover:border-red-500/30 transition-colors"
            >
              <div className="text-3xl mb-3">{tool.emoji}</div>
              <p className="text-white font-semibold text-sm">{tool.name}</p>
              <p className="text-white/40 text-xs mt-1">{tool.cost}</p>
              <div className="absolute inset-0 rounded-3xl bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.5 }} className="flex justify-center mb-8">
          <div className="flex flex-col items-center gap-3">
            <div className="w-px h-12 bg-gradient-to-b from-white/20 to-[#186AFF]/60" />
            <ArrowRight className="w-5 h-5 text-[#186AFF] rotate-90" />
          </div>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="bg-gradient-to-r from-[#186AFF]/10 to-[#186AFF]/5 border-2 border-[#186AFF]/30 rounded-3xl p-10 text-center max-w-lg mx-auto"
        >
          <div className="text-4xl mb-4">⚡</div>
          <h3 className="text-2xl font-bold text-white mb-2">SUPERHOT AI</h3>
          <p className="text-[#186AFF] font-semibold text-lg">Ab €0/mo</p>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.9 }} className="text-center mt-10">
          <div className="inline-flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-6 py-3">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <span className="text-emerald-400 font-semibold text-lg">Du sparst €410/mo</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── S2: AGENT RESEARCHER ────────────────────────────────────────────────────────

const leadCards = [
  { name: 'Dr. Rosiak', type: 'Zahnarztpraxis', rating: 4.8, prio: 'HOHE PRIO', prioColor: 'text-orange-400 bg-orange-400/10 border-orange-400/20' },
  { name: 'ZahnZentrum', type: 'Zahnklinik', rating: 4.2, prio: 'SOFORT', prioColor: 'text-red-400 bg-red-400/10 border-red-400/20' },
  { name: 'Smile & More', type: 'Zahnästhetik', rating: 3.9, prio: 'MITTEL', prioColor: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20' },
];

function AgentResearcher() {
  return (
    <section className="py-32 px-6 lg:px-10 bg-[#111]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...fadeUp} className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-white to-[#186AFF] bg-clip-text text-transparent mb-6">
            Dein Agent Researcher arbeitet 24/7. Du nicht.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            KI-gestützte Lead-Recherche, die nie schläft. Finde die besten Kunden automatisch.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.2 }} className="bg-white/[0.03] border border-white/[0.06] rounded-3xl p-8">
            <div className="flex items-center gap-3 bg-white/[0.05] rounded-2xl px-5 py-4 mb-8">
              <Search className="w-5 h-5 text-[#186AFF]" />
              <span className="text-white font-medium">Zahnärzte in Dresden</span>
              <div className="ml-auto w-2 h-2 rounded-full bg-[#186AFF] animate-pulse" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between bg-white/[0.03] rounded-2xl px-5 py-4">
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-[#186AFF]" />
                  <span className="text-white/70 text-sm">Gefundene Leads</span>
                </div>
                <span className="text-white font-bold text-xl">18</span>
              </div>
              <div className="flex items-center justify-between bg-white/[0.03] rounded-2xl px-5 py-4">
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-emerald-400" />
                  <span className="text-white/70 text-sm">Brauchen Website</span>
                </div>
                <span className="text-emerald-400 font-bold text-xl">12</span>
              </div>
              <div className="flex items-center justify-between bg-white/[0.03] rounded-2xl px-5 py-4">
                <div className="flex items-center gap-3">
                  <Flame className="w-5 h-5 text-orange-400" />
                  <span className="text-white/70 text-sm">Hohe Priorität</span>
                </div>
                <span className="text-orange-400 font-bold text-xl">6</span>
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.4 }} className="space-y-4">
            {leadCards.map((lead, i) => (
              <motion.div
                key={lead.name}
                {...stagger}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
                className="bg-white/[0.03] border border-white/[0.06] rounded-3xl p-6 flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-white font-semibold">{lead.name}</h4>
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      <span className="text-white/60 text-xs">{lead.rating}</span>
                    </div>
                  </div>
                  <p className="text-white/40 text-sm">{lead.type}</p>
                </div>
                <span className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${lead.prioColor}`}>
                  {lead.prio}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── S3: 60-SEKUNDEN-ANGEBOT ─────────────────────────────────────────────────────

const angebotItems = [
  { pos: '01', item: 'Responsive Webdesign (5 Seiten)', price: '€3.200' },
  { pos: '02', item: 'Google My Business Optimierung', price: '€480' },
  { pos: '03', item: 'SEO Grundpaket (On-Page)', price: '€1.800' },
  { pos: '04', item: 'Fotografie (10 Gerichte)', price: '€1.200' },
  { pos: '05', item: 'Social Media Setup + 3 Posts', price: '€1.828' },
];

function SechzigSekundenAngebot() {
  return (
    <section className="py-32 px-6 lg:px-10 bg-[#181818]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...fadeUp} className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-white to-[#186AFF] bg-clip-text text-transparent mb-6">
            Von &quot;Hallo&quot; zu &quot;Hier ist Ihr Angebot&quot; in 60 Sekunden.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            KI erstellt maßgeschneiderte Angebote basierend auf dem Kundenprofil. Automatisch.
          </p>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.2 }} className="max-w-2xl mx-auto">
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-3xl p-8 md:p-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Angebot für</p>
                <h3 className="text-white text-xl font-bold">Ristorante Mamma Mia</h3>
              </div>
              <div className="flex items-center gap-2 bg-[#186AFF]/10 border border-[#186AFF]/20 rounded-full px-4 py-2">
                <FileText className="w-4 h-4 text-[#186AFF]" />
                <span className="text-[#186AFF] text-xs font-medium">Live-Vorschau</span>
              </div>
            </div>

            <div className="bg-[#186AFF]/5 border border-[#186AFF]/15 rounded-2xl p-5 mb-8">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-[#186AFF]" />
                <span className="text-[#186AFF] text-sm font-semibold">KI-Empfehlung</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                Restaurant mit starker lokaler Konkurrenz. Google-Präsenz unterentwickelt, keine Website.
                Empfehlung: Full-Service Paket mit Fokus auf lokale Sichtbarkeit und Food-Fotografie.
              </p>
            </div>

            <div className="space-y-0">
              <div className="grid grid-cols-[40px_1fr_auto] gap-4 pb-3 mb-3 border-b border-white/[0.06]">
                <span className="text-white/30 text-xs">Pos.</span>
                <span className="text-white/30 text-xs">Leistung</span>
                <span className="text-white/30 text-xs text-right">Preis</span>
              </div>
              {angebotItems.map((item) => (
                <div key={item.pos} className="grid grid-cols-[40px_1fr_auto] gap-4 py-3 border-b border-white/[0.04]">
                  <span className="text-white/30 text-sm">{item.pos}</span>
                  <span className="text-white/80 text-sm">{item.item}</span>
                  <span className="text-white font-medium text-sm text-right">{item.price}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/[0.08]">
              <span className="text-white/50 text-sm">Gesamtbetrag (netto)</span>
              <span className="text-3xl font-bold text-white">€8.508</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── S4: PIPELINE ────────────────────────────────────────────────────────────────

const pipelineColumns = [
  {
    title: 'Recherche',
    count: 3,
    cards: [
      { name: 'Bäckerei Schmidt', tag: 'Gastronomie' },
      { name: 'Yoga Studio Lena', tag: 'Fitness' },
      { name: 'Kfz Meier', tag: 'Automotive' },
    ],
  },
  {
    title: 'First Draft',
    count: 2,
    cards: [
      { name: 'Blumen König', tag: 'Retail' },
      { name: 'Physio Plus', tag: 'Gesundheit' },
    ],
  },
  {
    title: 'Im Gespräch',
    count: 2,
    cards: [
      { name: 'Anwalt Weber', tag: 'Recht' },
      { name: 'Friseur Chic', tag: 'Beauty' },
    ],
  },
  {
    title: 'Angebot',
    count: 1,
    cards: [{ name: 'Dr. Rosiak', tag: 'Zahnarzt', amount: '€4.200' }],
  },
  {
    title: 'Gewonnen',
    count: 1,
    cards: [{ name: 'Café Morgenrot', tag: 'Gastronomie', amount: '€3.800', won: true }],
  },
];

function Pipeline() {
  return (
    <section className="py-32 px-6 lg:px-10 bg-[#111]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...fadeUp} className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-white to-[#186AFF] bg-clip-text text-transparent mb-6">
            Deine Pipeline. Immer im Blick.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Vom ersten Lead bis zum gewonnenen Kunden — alles auf einem Board.
          </p>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.2 }} className="overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-[900px]">
            {pipelineColumns.map((col, ci) => (
              <div key={col.title} className="flex-1 min-w-[170px]">
                <div className="flex items-center justify-between mb-4 px-1">
                  <span className="text-white/60 text-sm font-medium">{col.title}</span>
                  <span className="text-white/30 text-xs bg-white/[0.05] rounded-full px-2 py-0.5">{col.count}</span>
                </div>
                <div className="space-y-3">
                  {col.cards.map((card, i) => (
                    <motion.div
                      key={card.name}
                      {...stagger}
                      transition={{ duration: 0.4, delay: ci * 0.1 + i * 0.05 }}
                      className={`bg-white/[0.03] border rounded-2xl p-4 ${
                        (card as any).won ? 'border-emerald-500/30' : 'border-white/[0.06]'
                      }`}
                    >
                      <p className="text-white text-sm font-medium mb-1">{card.name}</p>
                      <p className="text-white/40 text-xs">{card.tag}</p>
                      {(card as any).amount && (
                        <div className="mt-3 flex items-center gap-2">
                          <span className={`text-sm font-bold ${(card as any).won ? 'text-emerald-400' : 'text-[#186AFF]'}`}>
                            {(card as any).amount}
                          </span>
                          {(card as any).won && <Check className="w-4 h-4 text-emerald-400" />}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.6 }} className="mt-12 text-center">
          <p className="text-white/40 text-sm tracking-wide">
            <span className="text-white/70 font-semibold">94 Leads</span> · <span className="text-white/70 font-semibold">8 Drafts</span> · <span className="text-white/70 font-semibold">3 Gespräche</span> · <span className="text-white/70 font-semibold">2 Angebote</span> · <span className="text-emerald-400 font-semibold">1 gewonnen</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ─── S5: COLD-MAIL (COMING SOON) ────────────────────────────────────────────────

function ColdMail() {
  return (
    <section className="py-32 px-6 lg:px-10 bg-[#181818]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...fadeUp} className="text-center mb-20">
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full px-4 py-1.5 text-sm font-medium inline-block mb-6">
            🔜 Coming Soon — Google Ads API
          </span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-white to-[#186AFF] bg-clip-text text-transparent mb-6">
            Cold Mails, die nicht kalt wirken.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            KI-personalisierte E-Mails mit echten Marktdaten. Angetrieben durch die Google Ads API.
          </p>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.2 }} className="max-w-2xl mx-auto">
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-3xl p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <Mail className="w-5 h-5 text-[#186AFF]" />
              <div className="flex-1">
                <p className="text-white/30 text-xs">An</p>
                <p className="text-white text-sm">praxis@dr-rosiak.de</p>
              </div>
            </div>

            <div className="border-t border-white/[0.06] pt-6">
              <p className="text-white/80 text-sm leading-relaxed mb-4">
                Sehr geehrter Herr Dr. Rosiak,
              </p>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                ich habe mir Ihre Online-Präsenz angeschaut und sehe enormes Potenzial.
                In Ihrem Einzugsgebiet suchen monatlich:
              </p>

              <div className="bg-[#186AFF]/5 border border-[#186AFF]/15 rounded-2xl p-5 my-6">
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-5 h-5 text-[#186AFF]" />
                  <span className="text-[#186AFF] font-bold text-lg">4.200 Suchanfragen/Monat</span>
                </div>
                <p className="text-white/40 text-xs mt-2 ml-8">für &quot;Zahnarzt Dresden&quot; und verwandte Keywords</p>
              </div>

              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Aktuell sind Sie für diese Suchbegriffe nicht sichtbar. Mit einer modernen Website
                und gezielter SEO können wir das ändern.
              </p>
              <p className="text-white/60 text-sm leading-relaxed">
                Haben Sie nächste Woche 15 Minuten für ein kurzes Gespräch?
              </p>
            </div>

            <div className="flex items-center gap-2 mt-8 pt-6 border-t border-white/[0.06]">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-white/30 text-xs">Powered by Google Ads API</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── S6: MARKTPOTENZIAL-SCORE (COMING SOON) ─────────────────────────────────────

const scoreCards = [
  { niche: 'Zahnarzt Dresden', score: 92, searches: '4.200', cpc: '€3.50', competition: 'Hoch', compColor: 'text-red-400', barWidth: '92%' },
  { niche: 'Pizzeria München', score: 74, searches: '2.100', cpc: '€1.80', competition: 'Mittel', compColor: 'text-yellow-400', barWidth: '74%' },
  { niche: 'Friseur Berlin', score: 45, searches: '890', cpc: '€0.90', competition: 'Niedrig', compColor: 'text-emerald-400', barWidth: '45%' },
];

function MarktpotenzialScore() {
  return (
    <section className="py-32 px-6 lg:px-10 bg-[#111]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...fadeUp} className="text-center mb-20">
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full px-4 py-1.5 text-sm font-medium inline-block mb-6">
            🔜 Coming Soon — Google Ads API
          </span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-white to-[#186AFF] bg-clip-text text-transparent mb-6">
            Marktpotenzial-Score
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Erkenne auf einen Blick, welche Nischen sich wirklich lohnen.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {scoreCards.map((card, i) => (
            <motion.div
              key={card.niche}
              {...stagger}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white/[0.03] border border-white/[0.06] rounded-3xl p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-white font-semibold">{card.niche}</h4>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#186AFF] to-[#186AFF]/40 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{card.score}</span>
                </div>
              </div>

              <div className="h-2 bg-white/[0.06] rounded-full mb-6 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#186AFF] to-[#186AFF]/60"
                  initial={{ width: 0 }}
                  whileInView={{ width: card.barWidth }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.15, ease: 'easeOut' }}
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-white/40 text-sm">Suchanfragen/mo</span>
                  <span className="text-white font-medium text-sm">{card.searches}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40 text-sm">CPC</span>
                  <span className="text-white font-medium text-sm">{card.cpc}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40 text-sm">Wettbewerb</span>
                  <span className={`font-medium text-sm ${card.compColor}`}>{card.competition}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── S7: BUDGET-RECHNER (COMING SOON) ────────────────────────────────────────────

function BudgetRechner() {
  return (
    <section className="py-32 px-6 lg:px-10 bg-[#181818]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...fadeUp} className="text-center mb-20">
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full px-4 py-1.5 text-sm font-medium inline-block mb-6">
            🔜 Coming Soon — Google Ads API
          </span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-white to-[#186AFF] bg-clip-text text-transparent mb-6">
            Budget-Rechner
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Zeig deinen Kunden, was mit ihrem Budget möglich ist — mit echten Google-Daten.
          </p>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.2 }} className="max-w-3xl mx-auto">
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-3xl p-8 md:p-10">
            <div className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-white/60 text-sm">Monatsbudget</span>
                <span className="text-white font-bold text-xl">€500/mo</span>
              </div>
              <div className="h-3 bg-white/[0.06] rounded-full overflow-hidden relative">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#186AFF] to-[#186AFF]/60"
                  initial={{ width: 0 }}
                  whileInView={{ width: '65%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                />
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border-2 border-[#186AFF] shadow-lg"
                  style={{ left: '65%', transform: 'translate(-50%, -50%)' }}
                />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-white/30 text-xs">€100</span>
                <span className="text-white/30 text-xs">€1.000</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-white mb-2">2.300</div>
                <p className="text-white/40 text-sm">Klicks</p>
              </div>
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-white mb-2">45</div>
                <p className="text-white/40 text-sm">Anrufe</p>
              </div>
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-[#186AFF] mb-2">€0.22</div>
                <p className="text-white/40 text-sm">pro Klick</p>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-8 pt-6 border-t border-white/[0.06]">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-white/30 text-xs">Google Keyword Planner Daten</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── S8: PERSONA CARDS ───────────────────────────────────────────────────────────

const personas = [
  {
    emoji: '🎨',
    title: 'Webdesign Freelancer',
    desc: 'Du designst Websites, aber hasst Kaltakquise. Superhot findet die Leads — du machst das, was du liebst.',
  },
  {
    emoji: '🏢',
    title: 'Solo-Agentur',
    desc: 'Du bist Geschäftsführer, Sales, Support und Developer in einer Person. Superhot gibt dir dein Team zurück.',
  },
  {
    emoji: '🚀',
    title: 'Agentur-Gründer',
    desc: 'Du startest gerade durch und brauchst die ersten 10 Kunden. Superhot beschleunigt deinen Start um Wochen.',
  },
];

function PersonaCards() {
  return (
    <section className="py-32 px-6 lg:px-10 bg-[#111]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...fadeUp} className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-white to-[#186AFF] bg-clip-text text-transparent mb-6">
            Gebaut für Menschen, die alleine Großes schaffen wollen.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Ob Freelancer, Solo-Agentur oder Gründer — Superhot passt sich dir an.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {personas.map((p, i) => (
            <motion.div
              key={p.title}
              {...stagger}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white/[0.03] border border-white/[0.06] rounded-3xl p-8 md:p-10 text-center group hover:border-[#186AFF]/30 transition-colors"
            >
              <div className="text-5xl mb-6">{p.emoji}</div>
              <h3 className="text-white text-xl font-bold mb-4">{p.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── S9: ERSTE WOCHE TIMELINE ────────────────────────────────────────────────────

const timelineSteps = [
  { day: 'MO', label: '68 Leads gefunden', icon: Search, color: 'from-[#186AFF] to-[#186AFF]/50' },
  { day: 'DI', label: '12 priorisiert', icon: Target, color: 'from-orange-500 to-orange-500/50' },
  { day: 'MI', label: '1 Angebot erstellt', icon: FileText, color: 'from-purple-500 to-purple-500/50' },
  { day: 'DO', label: '3 Gespräche', icon: Users, color: 'from-cyan-500 to-cyan-500/50' },
  { day: 'FR', label: '1 Kunde gewonnen 🎉', icon: Trophy, color: 'from-emerald-500 to-emerald-500/50' },
];

function ErsteWocheTimeline() {
  return (
    <section className="py-32 px-6 lg:px-10 bg-[#181818]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...fadeUp} className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-white to-[#186AFF] bg-clip-text text-transparent mb-6">
            Deine erste Woche mit Superhot.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Von null auf Kunde in fünf Tagen. So sieht das aus.
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/[0.08] md:-translate-x-px" />

          {timelineSteps.map((step, i) => {
            const Icon = step.icon;
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={step.day}
                {...stagger}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`relative flex items-center gap-6 mb-12 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`hidden md:block flex-1 ${isLeft ? 'text-right' : 'text-left'}`}>
                  <div className={`inline-block bg-white/[0.03] border border-white/[0.06] rounded-3xl p-6 ${isLeft ? '' : ''}`}>
                    <p className="text-white font-semibold">{step.label}</p>
                  </div>
                </div>

                <div className="relative z-10 flex-shrink-0">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-white/40 text-xs font-bold tracking-wider">
                    {step.day}
                  </span>
                </div>

                <div className="flex-1 md:hidden">
                  <div className="bg-white/[0.03] border border-white/[0.06] rounded-3xl p-6">
                    <p className="text-white font-semibold">{step.label}</p>
                  </div>
                </div>

                <div className="hidden md:block flex-1" />
              </motion.div>
            );
          })}
        </div>

        <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.8 }} className="text-center mt-20">
          <button className="bg-[#186AFF] hover:bg-[#186AFF]/90 text-white font-semibold px-8 py-4 rounded-2xl transition-colors inline-flex items-center gap-3">
            Jetzt starten — kostenlos
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

// ─── S10: GAMIFICATION ───────────────────────────────────────────────────────────

const achievements = [
  { label: 'Erster Kunde', done: true, emoji: '🏆' },
  { label: '10 Cold Mails', done: true, emoji: '📧' },
  { label: 'Erste Website', done: true, emoji: '🌐' },
  { label: '100 Leads', done: false, emoji: '🎯', progress: '78/100' },
];

function Gamification() {
  return (
    <section className="py-32 px-6 lg:px-10 bg-[#111]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div {...fadeUp} className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-white to-[#186AFF] bg-clip-text text-transparent mb-6">
            Solo-Entrepreneurship ist einsam. Superhot klatscht.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Streaks, Achievements und Motivation — damit du dranbleibst.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.2 }} className="bg-white/[0.03] border border-white/[0.06] rounded-3xl p-8 md:p-10">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🔥</div>
              <div className="text-4xl font-bold text-white mb-1">12 Tage</div>
              <p className="text-white/40 text-sm">Aktuelle Streak</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-white/50 text-xs">Nächstes Ziel: 14 Tage</span>
                <span className="text-white/50 text-xs">86%</span>
              </div>
              <div className="h-3 bg-white/[0.06] rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-orange-500 to-yellow-500"
                  initial={{ width: 0 }}
                  whileInView={{ width: '86%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                />
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.4 }} className="bg-white/[0.03] border border-white/[0.06] rounded-3xl p-8 md:p-10">
            <h3 className="text-white font-semibold text-lg mb-6">Achievements</h3>
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((a, i) => (
                <motion.div
                  key={a.label}
                  {...stagger}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                  className={`rounded-2xl p-4 text-center border ${
                    a.done
                      ? 'bg-white/[0.05] border-white/[0.08]'
                      : 'bg-white/[0.02] border-white/[0.04] opacity-70'
                  }`}
                >
                  <div className="text-2xl mb-2">{a.emoji}</div>
                  <p className="text-white text-xs font-medium mb-1">{a.label}</p>
                  {a.done ? (
                    <span className="text-emerald-400 text-xs font-medium flex items-center justify-center gap-1">
                      <Check className="w-3 h-3" /> Done
                    </span>
                  ) : (
                    <span className="text-white/30 text-xs flex items-center justify-center gap-1">
                      <Lock className="w-3 h-3" /> {a.progress}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────────

export default function SuperhotSections() {
  return (
    <main className="min-h-screen bg-[#181818]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      <StackKiller />
      <AgentResearcher />
      <SechzigSekundenAngebot />
      <Pipeline />
      <ColdMail />
      <MarktpotenzialScore />
      <BudgetRechner />
      <PersonaCards />
      <ErsteWocheTimeline />
      <Gamification />
    </main>
  );
}
