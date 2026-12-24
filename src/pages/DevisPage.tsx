import { useEffect, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Mail, Calculator, Database, TrendingUp, ShieldCheck, Users, FlaskConical, Eye, Sparkles } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import ContactSection from '../sections/ContactSection'
import { LangSwitch } from '../components/Buttons'
import { CONTACT } from '../config'
import { t, isEn, link } from '../i18n'

const GRAD = 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)'

function SectionTitle({ kicker, title, dark = true }: { kicker: string; title: string; dark?: boolean }) {
  return (
    <FadeIn className="flex flex-col gap-3 mb-10 sm:mb-14">
      <span className={`uppercase tracking-widest text-xs sm:text-sm font-light ${dark ? 'text-[#D7E2EA]/60' : 'text-[#0C0C0C]/50'}`}>{kicker}</span>
      <h2 className={`font-black uppercase leading-none tracking-tight ${dark ? 'hero-heading' : 'text-[#0C0C0C]'}`} style={{ fontSize: 'clamp(2.2rem, 7vw, 96px)' }}>{title}</h2>
    </FadeIn>
  )
}

const META = [
  { k: t("Client", "Client"), v: t("Imprimerie du sud de la France (PME)", "A printing company in the south of France (SME)") },
  { k: t("Rôle", "Role"), v: t("Product Builder IA, du cadrage à la mise en service", "AI Product Builder, from scoping to go-live") },
  { k: 'Stack', v: t("n8n · Supabase (PostgreSQL + pgvector) · Mistral · API Print.com · Python", "n8n · Supabase (PostgreSQL + pgvector) · Mistral · Print.com API · Python") },
  { k: t("Statut", "Status"), v: t("En production chez le client", "Live at the client") },
]

const PAINS = isEn ? [
  'Digging out old quotes to find a comparable job.',
  'Checking the cost of paper for every request.',
  'Looking up competitors’ prices online.',
] : [
  'Retrouver d’anciens devis pour un travail comparable.',
  'Vérifier le coût du papier à chaque demande.',
  'Regarder les prix des concurrents en ligne.',
]

const FLOW = [
  { icon: <Mail className="w-5 h-5" />, t: t("La demande arrive", "The request arrives"), d: t("Un mail de devis entre dans la boîte de l’imprimerie.", "A quote request lands in the print shop’s inbox.") },
  { icon: <Sparkles className="w-5 h-5" />, t: t("L’agent comprend", "The agent understands"), d: t("Produit, quantité, papier, recto/verso : la demande est structurée.", "Product, quantity, paper, single or double-sided: the request is structured.") },
  { icon: <Calculator className="w-5 h-5" />, t: t("Il chiffre et rédige", "It prices and drafts"), d: t("Un prix est calculé et un brouillon de réponse est préparé.", "A price is calculated and a draft reply is prepared.") },
  { icon: <ShieldCheck className="w-5 h-5" />, t: t("Le dirigeant valide", "The owner approves"), d: t("Rien ne part sans sa relecture : il ajuste, puis envoie.", "Nothing goes out without his review: he adjusts, then sends.") },
]

const FEATURES: { icon: ReactNode; t: string; d: string }[] = [
  { icon: <Database className="w-5 h-5" />, t: t("Mémoire métier (RAG)", "Business memory (RAG)"), d: t("Tout l’historique de l’imprimerie a été importé et vectorisé : 1 750 devis, 2 900 lignes de chiffrage, 730 factures, 182 clients et 2,6 M€ HT de devis.", "The print shop’s full history was imported and vectorised: 1,750 quotes, 2,900 pricing lines, 730 invoices, 182 clients and €2.6M (excl. VAT) of quotes.") },
  { icon: <Calculator className="w-5 h-5" />, t: t("Moteur de prix explicable", "Explainable pricing engine"), d: t("L’agent applique les règles fixées avec le dirigeant : l’historique passe en premier, un client récurrent retrouve son dernier prix, la dégressivité suit la quantité. Si une info manque, il reprend la valeur habituelle et la signale comme hypothèse.", "The agent applies the rules set with the owner: history comes first, a returning client gets their last price, volume discounts follow quantity. If information is missing, it uses the usual value and flags it as an assumption.") },
  { icon: <TrendingUp className="w-5 h-5" />, t: t("Veille concurrentielle en direct", "Live competitor check"), d: t("L’agent interroge l’API Print.com sur plusieurs paliers de quantité pour comparer chaque prix au marché.", "The agent queries the Print.com API across several quantity tiers to compare each price with the market.") },
  { icon: <ShieldCheck className="w-5 h-5" />, t: t("Garde-fous", "Guardrails"), d: t("Jamais de prix sous le coût de revient. Un écart anormal déclenche une alerte. Un prix trop incertain est retiré du brouillon avec la mention « à chiffrer par le dirigeant ».", "Never a price below cost. An abnormal gap triggers an alert. A price that is too uncertain is removed from the draft and marked “to be priced by the owner”.") },
]

const METHOD = [
  { icon: <Users className="w-5 h-5" />, k: "13", t: t("Règles co-construites", "Co-designed rules"), d: t("Les règles de prix ont été construites avec le dirigeant pendant des ateliers, puis versionnées en base (13 migrations).", "The pricing rules were built with the owner in workshops, then versioned in the database (13 migrations).") },
  { icon: <FlaskConical className="w-5 h-5" />, k: "50", t: t("Rejoué sur de vrais mails", "Replayed on real emails"), d: t("Avant la mise en service, l’agent a été rejoué sur 50 vrais mails : aucune erreur technique, et des prix proches de ceux du dirigeant.", "Before go-live, the agent was replayed on 50 real emails: no technical errors, and prices close to the owner’s.") },
  { icon: <Eye className="w-5 h-5" />, k: t("Pilote", "Pilot"), t: t("Pilote en lecture seule", "Read-only pilot"), d: t("Sur une copie de la boîte mail. Chaque soir, le dirigeant recevait un récapitulatif et notait chaque brouillon (OK / à corriger / faux). Ses retours alimentaient un tableau de bilan.", "On a copy of the mailbox. Every evening the owner received a summary and rated each draft (OK / to fix / wrong). His feedback fed a review table.") },
]

const RESULTS = [
  { k: '÷4', t: t("Temps de chiffrage", "Quoting time"), d: t("Un devis prend maintenant 5 minutes, contre 20 avant.", "A quote now takes 5 minutes, down from 20.") },
  { k: '7 h+', t: t("Gagnées par mois", "Saved per month"), d: t("Sur plus de 30 devis mensuels.", "Across more than 30 quotes a month.") },
  { k: '~90 h', t: t("Par an", "Per year"), d: t("Rendues au dirigeant.", "Given back to the owner.") },
]

const TIMELINE = [
  { k: t("Avant Jedha", "Before Jedha"), d: t("Première version en production chez le client.", "First version in production at the client.") },
  { k: t("Pendant Jedha · sept. à nov. 2026", "During Jedha · Sept to Nov 2026"), d: t("Ajout du RAG sur ses devis et factures.", "RAG added over its quotes and invoices.") },
  { k: t("Aujourd’hui", "Today"), d: t("Plus de 30 devis par mois, 5 minutes au lieu de 20.", "More than 30 quotes a month, 5 minutes instead of 20.") },
]

export default function DevisPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = t('Agent Devis IA -- Étude de cas · Moussa Diallo', 'AI Quoting Agent -- Case study · Moussa Diallo')
  }, [])

  return (
    <main style={{ background: '#0C0C0C', overflowX: 'clip' }} className="text-[#D7E2EA]">
      <FadeIn as="nav" y={-20} className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
        <a href={link('/#projects')} className="inline-flex items-center gap-2 font-medium uppercase tracking-wider text-sm md:text-lg hover:opacity-70 transition-opacity">
          <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" /> Portfolio
        </a>
        <LangSwitch className="text-sm md:text-lg" />
        <a href={link('/projets/sophia')} className="inline-flex items-center gap-2 font-medium uppercase tracking-wider text-sm md:text-lg hover:opacity-70 transition-opacity">
          Sophia <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
        </a>
      </FadeIn>

      {/* Hero */}
      <section className="px-5 sm:px-8 md:px-10 pt-14 sm:pt-20 pb-12">
        <FadeIn delay={0.05} className="uppercase tracking-widest text-xs sm:text-sm font-light text-[#D7E2EA]/60 mb-4 text-center">
          {t('Étude de cas · Mission client', 'Case study · Client project')}
        </FadeIn>
        <div className="overflow-hidden">
          <FadeIn as="h1" delay={0.15} y={40} className="hero-heading font-black uppercase tracking-tight leading-none text-center whitespace-nowrap text-[24vw]">
            {t('Devis', 'Quotes')}
          </FadeIn>
        </div>
        <FadeIn delay={0.3} className="max-w-3xl mx-auto text-center mt-6 sm:mt-8">
          <p className="font-light leading-relaxed" style={{ fontSize: 'clamp(1.05rem, 2vw, 1.5rem)' }}>
            {isEn
              ? <>An <span className="font-medium">AI quoting agent</span> for a print shop: it reads incoming requests, prices them and drafts the reply. The owner always approves before anything is sent.</>
              : <>Un <span className="font-medium">agent IA de devis</span> pour une imprimerie : il lit les demandes entrantes, les chiffre et rédige la réponse. Le dirigeant valide toujours avant l’envoi.</>}
          </p>
        </FadeIn>
        <FadeIn delay={0.4} className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-8">
          <a href={`mailto:${CONTACT.email}?subject=${t('Agent%20Devis%20IA', 'AI%20Quoting%20Agent')}`}
            className="inline-flex items-center gap-2 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-xs sm:text-sm md:text-base hover:scale-[1.03] transition-transform"
            style={{ background: GRAD, boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset', outline: '2px solid white', outlineOffset: '-3px' }}>
            {t('En parler', 'Talk about it')}
          </a>
        </FadeIn>

        <FadeIn delay={0.5} className="max-w-6xl mx-auto mt-14 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 border-t border-[#D7E2EA]/15 pt-8">
          {META.map((m) => (
            <div key={m.k} className="flex flex-col gap-1.5">
              <span className="uppercase tracking-widest text-xs text-[#D7E2EA]/50">{m.k}</span>
              <span className="font-light text-sm sm:text-base leading-snug">{m.v}</span>
            </div>
          ))}
        </FadeIn>

        <div className="max-w-6xl mx-auto mt-14 sm:mt-20 grid sm:grid-cols-3 gap-4 sm:gap-5">
          {RESULTS.map((r, i) => (
            <FadeIn key={r.k} delay={0.2 + i * 0.08} className="rounded-[28px] border-2 border-[#D7E2EA]/80 p-6 sm:p-7 flex flex-col gap-2">
              <span className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(3rem, 6vw, 80px)' }}>{r.k}</span>
              <span className="font-medium uppercase">{r.t}</span>
              <span className="font-light text-sm text-[#D7E2EA]/70">{r.d}</span>
            </FadeIn>
          ))}
        </div>

        <ol aria-label={t("Chronologie du projet", "Project timeline")} className="max-w-6xl mx-auto mt-10 sm:mt-14 grid sm:grid-cols-3 gap-6 sm:gap-5">
          {TIMELINE.map((s, i) => (
            <li key={s.k} className="border-t-2 border-[#B600A8] pt-4">
              <FadeIn delay={0.1 + i * 0.08} className="flex flex-col gap-1.5">
                <span className="font-medium uppercase text-sm sm:text-base">{s.k}</span>
                <span className="font-light text-sm sm:text-base leading-relaxed text-[#D7E2EA]/70">{s.d}</span>
              </FadeIn>
            </li>
          ))}
        </ol>
      </section>

      {/* Problème */}
      <section className="px-5 sm:px-8 md:px-10 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div>
            <SectionTitle kicker={t("01 · Le problème", "01 · The problem")} title={t("Un savoir-faire resté dans une tête", "Know-how stuck in one head")} />
            <FadeIn delay={0.1}>
              <p className="font-light leading-relaxed text-[#D7E2EA]/80" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}>
                {t("Le dirigeant chiffrait lui-même chaque demande de devis reçue par mail. C’était long et répétitif, et toute la logique de prix n’existait que dans sa tête.", "The owner priced every quote request received by email himself. It was slow and repetitive, and the whole pricing logic existed only in his head.")}
              </p>
            </FadeIn>
          </div>
          <div className="flex flex-col gap-4 md:pt-24">
            {PAINS.map((p, i) => (
              <FadeIn key={p} delay={0.1 + i * 0.1} className="flex gap-4 items-start rounded-3xl border border-[#D7E2EA]/15 p-5 sm:p-6 bg-white/[0.02]">
                <span className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-[#B600A8]/20 text-[#ff9ae8] text-sm font-medium">{i + 1}</span>
                <p className="font-light leading-relaxed">{p}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-28 pb-32 sm:pb-40">
        <div className="max-w-6xl mx-auto">
          <SectionTitle kicker={t("02 · La solution", "02 · The solution")} title={t("Un brouillon déjà chiffré", "A draft that is already priced")} dark={false} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-14">
            {FLOW.map((f, i) => (
              <FadeIn key={f.t} delay={i * 0.08} className="rounded-[24px] border border-black/10 p-5 sm:p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: GRAD }}>{f.icon}</span>
                  <span className="font-black text-3xl leading-none opacity-20">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-medium uppercase">{f.t}</h3>
                <p className="font-light text-sm leading-relaxed opacity-70">{f.d}</p>
              </FadeIn>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
            {FEATURES.map((f, i) => (
              <FadeIn key={f.t} delay={i * 0.08} className="rounded-[28px] p-6 sm:p-8 flex flex-col gap-3 text-[#D7E2EA]" style={{ background: '#0C0C0C' }}>
                <span className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[#B600A8]/15 text-[#ff9ae8]">{f.icon}</span>
                <h3 className="font-medium uppercase text-lg">{f.t}</h3>
                <p className="font-light leading-relaxed text-[#D7E2EA]/75 text-sm sm:text-base">{f.d}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Méthode */}
      <section className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-28" style={{ background: '#0C0C0C' }}>
        <div className="max-w-6xl mx-auto">
          <SectionTitle kicker={t("03 · La méthode", "03 · The method")} title={t("Mesurer avant de mettre en service", "Measure before going live")} />
          <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
            {METHOD.map((m, i) => (
              <FadeIn key={m.t} delay={i * 0.08} className="rounded-[24px] border border-[#D7E2EA]/15 bg-white/[0.03] p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#B600A8]/15 text-[#ff9ae8]">{m.icon}</span>
                  <span className="hero-heading font-black text-2xl sm:text-3xl">{m.k}</span>
                </div>
                <h3 className="font-medium uppercase">{m.t}</h3>
                <p className="font-light text-sm leading-relaxed text-[#D7E2EA]/70">{m.d}</p>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.2} className="mt-10 rounded-[24px] border border-[#D7E2EA]/15 p-6 sm:p-8 flex gap-4 items-start">
            <ShieldCheck className="w-6 h-6 shrink-0 text-[#ff9a5c] mt-0.5" />
            <p className="font-light leading-relaxed" style={{ fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)' }}>
              {t("Le dirigeant garde la main : il relit et ajuste un brouillon déjà chiffré au lieu de partir de zéro. Aucun envoi n’est automatique.", "The owner stays in control: he reviews and adjusts a draft that is already priced instead of starting from scratch. Nothing is sent automatically.")}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Ce que ça montre */}
      <section className="px-5 sm:px-8 md:px-10 py-20 sm:py-28 border-t border-[#D7E2EA]/10">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn className="uppercase tracking-widest text-xs sm:text-sm font-light text-[#D7E2EA]/60 mb-6 inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> {t("04 · Ce que ça montre", "04 · What it shows")}
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="font-medium leading-snug" style={{ fontSize: 'clamp(1.3rem, 3vw, 2.3rem)' }}>
              {isEn
                ? <>Turning tacit know-how into <span className="hero-heading">measurable rules.</span></>
                : <>Transformer un savoir-faire tacite en <span className="hero-heading">règles mesurables.</span></>}
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="font-light leading-relaxed text-[#D7E2EA]/70 mt-8 max-w-2xl mx-auto" style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)' }}>
              {t("L’IA est intégrée dans un vrai process métier, avec prudence : aucun envoi automatique, des décisions traçables et une validation humaine à chaque étape.", "AI is built into a real business process, carefully: no automatic sending, traceable decisions and human approval at every step.")}
            </p>
          </FadeIn>
        </div>
      </section>

      <ContactSection />
    </main>
  )
}
