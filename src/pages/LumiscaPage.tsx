import { useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowUpRight, Check, X, Star, RotateCcw, BarChart3, FlaskConical, Database, GitBranch, KeyRound, Clock, ShieldCheck } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import { MockPanel, type MockKind } from '../components/Visuals'
import ContactSection from '../sections/ContactSection'
import { LangSwitch } from '../components/Buttons'
import { t, isEn, link } from '../i18n'

const SITE = 'https://www.lumisca.eu'
const IMG = {
  hero: `${SITE}/assets/hero-app-capture-BjaLdXDv.png`,
  config: `${SITE}/assets/config-relance-C6Fup-EI.png`,
  email: `${SITE}/assets/relance-email-CCGtxdk7.png`,
  stats: `${SITE}/assets/stats-relance-BX9vEcVZ.png`,
}


// Image distante avec repli sur une maquette générée si elle ne charge pas
function Shot({ src, alt, fallback, className }: { src: string; alt: string; fallback: MockKind; className?: string }) {
  const [ok, setOk] = useState(true)
  return ok
    ? <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)} className={`w-full h-full object-cover object-top ${className ?? ''}`} />
    : <MockPanel kind={fallback} label={alt} className={`w-full h-full ${className ?? ''}`} />
}

function Frame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[24px] sm:rounded-[32px] md:rounded-[40px] border-2 border-[#D7E2EA]/80 bg-[#0C0C0C] p-2 sm:p-3 ${className ?? ''}`}>
      <div className="rounded-[18px] sm:rounded-[24px] md:rounded-[30px] overflow-hidden bg-white h-full">{children}</div>
    </div>
  )
}

function Phone({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative rounded-[36px] sm:rounded-[44px] border-2 border-[#D7E2EA]/80 bg-[#0C0C0C] p-2 sm:p-2.5 shadow-[0_30px_80px_rgba(118,33,176,0.25)] ${className ?? ''}`}>
      <div className="absolute top-3.5 sm:top-4 left-1/2 -translate-x-1/2 w-16 h-4 rounded-full bg-[#0C0C0C] z-10" />
      <div className="rounded-[28px] sm:rounded-[36px] overflow-hidden aspect-[375/812] bg-[#111]">
        <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover object-top" />
      </div>
    </div>
  )
}

const DEMO = [
  { src: '/demo-salon.webp', alt: t("Page d’accueil du salon", "Salon home page"), cap: t("La vitrine du salon, à son nom", "The salon’s own storefront, under its name") },
  { src: '/demo-services.webp', alt: t("Liste des prestations", "List of services"), cap: t("Les prestations, avec durée et prix", "Services, with duration and price") },
  { src: '/demo-booking.webp', alt: t("Parcours de réservation", "Booking flow"), cap: t("Une réservation en 4 étapes", "Booking in 4 steps") },
]

function SectionTitle({ kicker, title, dark = true }: { kicker: string; title: string; dark?: boolean }) {
  return (
    <FadeIn className="flex flex-col gap-3 mb-10 sm:mb-14">
      <span className={`uppercase tracking-widest text-xs sm:text-sm font-light ${dark ? 'text-[#D7E2EA]/60' : 'text-[#0C0C0C]/50'}`}>{kicker}</span>
      <h2 className={`font-black uppercase leading-none tracking-tight ${dark ? 'hero-heading' : 'text-[#0C0C0C]'}`} style={{ fontSize: 'clamp(2.2rem, 7vw, 96px)' }}>{title}</h2>
    </FadeIn>
  )
}

const META = [
  { k: t("Rôle", "Role"), v: t("Fondateur : produit, design, développement, acquisition", "Founder: product, design, development, acquisition") },
  { k: t("Cible", "Target"), v: t("Coiffeurs, barbers, instituts et ongleries indépendants", "Independent hair salons, barbers, beauty and nail salons") },
  { k: t("Modèle", "Model"), v: t("Abonnement 29 € / 59 € par mois, 0 % de commission", "Subscription at €29 / €59 per month, 0% commission") },
  { k: 'Stack', v: t("React · Supabase · emails automatisés", "React · Supabase · automated emails") },
  { k: t("Statut", "Status"), v: t("En ligne", "Live") },
]

const PAINS = isEn ? [
  'A commission taken on every booking, even for a loyal client.',
  'The salon pitted against its neighbours by the marketplace algorithm.',
  'The client base belongs to the platform, not the salon.',
] : [
  'Une commission prélevée à chaque réservation, même pour un client fidèle.',
  "Le salon mis en concurrence avec ses voisins par l'algorithme de la marketplace.",
  "La base clients appartient à la plateforme, pas au salon.",
]

const FEATURES = [
  { n: t("Réservation directe", "Direct booking"), d: t("Un lien de réservation au nom du salon, partageable sur Instagram. Les clients réservent chez le salon, pas sur une marketplace.", "A booking link under the salon’s name, shareable on Instagram. Clients book with the salon, not on a marketplace.") },
  { n: t("Fini les rendez-vous non honorés", "No more missed appointments"), d: t("Acompte ou paiement complet à la réservation, pour réduire les no-shows.", "Deposit or full payment at booking, to cut no-shows.") },
  { n: t("Rappels automatiques", "Automatic reminders"), d: t("Confirmations et rappels par email, sans frais de SMS cachés.", "Email confirmations and reminders, with no hidden SMS fees.") },
  { n: t("Migration en 24 h", "Migration in 24 hours"), d: t("Import des clients, des rendez-vous et de l’historique depuis l’outil précédent, offert.", "Clients, appointments and history imported from the previous tool, free of charge.") },
  { n: t("Base clients propriétaire", "Salon-owned client base"), d: t("Les données appartiennent au salon et restent exportables à tout moment.", "The data belongs to the salon and can be exported at any time.") },
]

const ENGINE = [
  { t: t("Avis Google automatiques", "Automatic Google reviews"), d: t("Après chaque rendez-vous, une demande d’avis Google part toute seule. Suivi des clics et des conversions.", "After each appointment, a Google review request goes out automatically. Clicks and conversions are tracked."), Icon: Star },
  { t: t("Relance des clients inactifs", "Inactive client win-back"), d: t("Détection automatique de l’inactivité, puis séquence d’emails personnalisés en 3 étapes (J0, J7, J21) avec codes promo.", "Inactivity is detected automatically, then a 3-step personalised email sequence (day 0, 7, 21) goes out with promo codes."), Icon: RotateCcw },
  { t: t("Tableau de bord Impact", "Impact dashboard"), d: t("Score d’impact sur 100, estimation des rendez-vous générés et historique sur 6 mois : le salon voit ce que l’outil lui rapporte.", "An impact score out of 100, estimated appointments generated and 6-month history: the salon sees what the tool brings in."), Icon: BarChart3 },
]

const PLANS = [
  { name: 'Solo', price: t('29 €', '€29'), who: t("Pour un salon tenu par une seule personne", "For a one-person salon"), items: isEn ? ['Unlimited bookings', 'Client management', 'Automatic loyalty', 'Email support'] : ['Réservations illimitées', 'Gestion clients', 'Fidélité automatique', 'Support email'] },
  { name: 'Pro', price: t('59 €', '€59'), who: t("Pour un salon avec une équipe", "For a salon with a team"), items: isEn ? ['Everything in Solo', 'Google reputation engine', 'Inactive client win-back', 'Impact dashboard', 'Up to 5 staff', 'Free migration'] : ['Tout le plan Solo', 'Moteur de réputation Google', 'Relance des clients inactifs', 'Tableau de bord Impact', "Jusqu'à 5 employés", 'Migration offerte'] },
]

const ACQ = [
  { t: t("SEO par métier", "SEO by trade"), d: t("Des pages dédiées aux coiffeurs, barbers, instituts, ongleries et à la réduction des no-shows, pour capter les recherches de chaque métier.", "Dedicated pages for hair salons, barbers, beauty and nail salons, and for reducing no-shows, to capture each trade’s searches.") },
  { t: t("Comparatif et calculateur", "Comparison and calculator"), d: t("Une page qui compare Lumisca aux autres solutions et un calculateur qui chiffre en 10 secondes ce que le salon économise.", "A page comparing Lumisca with other solutions, and a calculator that shows in 10 seconds how much the salon saves.") },
  { t: t("Essai sans friction", "Frictionless trial"), d: t("Un salon de démonstration à tester, 14 jours d’essai sans carte bancaire et la migration des données offerte.", "A demo salon to try, a 14-day trial with no credit card, and free data migration.") },
]

const RELIABILITY: { icon: ReactNode; k: string; t: string; d: string }[] = [
  { icon: <FlaskConical className="w-5 h-5" />, k: "178", t: t("Tests automatisés", "Automated tests"), d: t("178 tests, tous au vert, dont 52 qui vérifient qu’un salon ne voit jamais les données d’un autre salon.", "178 tests, all passing, including 52 that check a salon never sees another salon’s data.") },
  { icon: <Database className="w-5 h-5" />, k: "214", t: t("Règles RLS", "RLS policies"), d: t("214 règles de Row Level Security sur la base Supabase. Testé en ligne sans connexion : aucune donnée de salon ou de client n’est lisible, seuls les tarifs publics le sont.", "214 Row Level Security policies on the Supabase database. Tested live without signing in: no salon or client data is readable, only the public pricing.") },
  { icon: <GitBranch className="w-5 h-5" />, k: "197", t: t("Migrations versionnées", "Versioned migrations"), d: t("197 migrations de base de données versionnées : chaque évolution du schéma est traçable.", "197 versioned database migrations: every schema change is traceable.") },
  { icon: <KeyRound className="w-5 h-5" />, k: t("Serveur", "Server"), t: t("Secrets côté serveur", "Server-side secrets"), d: t("Clés Mollie, Resend et Google stockées comme secrets des fonctions serveur. Le navigateur n’a que la clé publique ; la table des secrets des salons lui est fermée.", "Mollie, Resend and Google keys are stored as server function secrets. The browser only gets the public key; the salons’ secrets table is closed to it.") },
  { icon: <Clock className="w-5 h-5" />, k: "10", t: t("Tâches planifiées protégées", "Protected scheduled jobs"), d: t("Rappels, relances et résumés automatiques : les 10 fonctions planifiées exigent un secret pour s’exécuter.", "Reminders, win-back emails and summaries: the 10 scheduled functions require a secret to run.") },
  { icon: <ShieldCheck className="w-5 h-5" />, k: "HIBP", t: t("Mots de passe divulgués refusés", "Leaked passwords rejected"), d: t("À l’inscription, le mot de passe est comparé à la base Have I Been Pwned sans jamais être envoyé (seuls 5 caractères de son empreinte partent).", "At sign-up, the password is checked against Have I Been Pwned without ever being sent (only 5 characters of its hash leave the device).") },
]

export default function LumiscaPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = t('Lumisca -- Étude de cas · Moussa Diallo', 'Lumisca -- Case study · Moussa Diallo')
  }, [])

  return (
    <main style={{ background: '#0C0C0C', overflowX: 'clip' }} className="text-[#D7E2EA]">
      {/* Nav */}
      <FadeIn as="nav" y={-20} className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
        <a href={link('/#projects')} className="inline-flex items-center gap-2 font-medium uppercase tracking-wider text-sm md:text-lg hover:opacity-70 transition-opacity">
          <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" /> Portfolio
        </a>
        <LangSwitch className="text-sm md:text-lg" />
        <a href={SITE} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-medium uppercase tracking-wider text-sm md:text-lg hover:opacity-70 transition-opacity">
          lumisca.eu <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5" />
        </a>
      </FadeIn>

      {/* Hero */}
      <section className="px-5 sm:px-8 md:px-10 pt-14 sm:pt-20 pb-12">
        <FadeIn delay={0.05} className="uppercase tracking-widest text-xs sm:text-sm font-light text-[#D7E2EA]/60 mb-4 text-center">
          {t('Étude de cas · SaaS B2B', 'Case study · B2B SaaS')}
        </FadeIn>
        <div className="overflow-hidden">
          <FadeIn as="h1" delay={0.15} y={40} className="hero-heading font-black uppercase tracking-tight leading-none text-center whitespace-nowrap text-[19vw]">
            Lumisca
          </FadeIn>
        </div>
        <FadeIn delay={0.3} className="max-w-3xl mx-auto text-center mt-6 sm:mt-8">
          <p className="font-light leading-relaxed" style={{ fontSize: 'clamp(1.05rem, 2vw, 1.5rem)' }}>
            {isEn
              ? <>A <span className="font-medium">commission-free</span> booking software for independent beauty salons, with an engine that brings clients back and lifts the Google rating.</>
              : <>Un logiciel de réservation <span className="font-medium">sans commission</span> pour les salons de beauté indépendants, avec un moteur qui ramène les clients et fait monter la note Google.</>}
          </p>
        </FadeIn>
        <FadeIn delay={0.4} className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-8">
          <a href={SITE} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-xs sm:text-sm md:text-base hover:scale-[1.03] transition-transform"
            style={{ background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)', boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset', outline: '2px solid white', outlineOffset: '-3px' }}>
            {t('Voir le site', 'Visit the site')} <ArrowUpRight className="w-4 h-4" />
          </a>
          <a href={`${SITE}/demo`} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-xs sm:text-sm md:text-base hover:bg-[#D7E2EA]/10 transition-colors">
            {t('Tester le salon démo', 'Try the demo salon')} <ArrowUpRight className="w-4 h-4" />
          </a>
        </FadeIn>

        <FadeIn delay={0.5} className="max-w-6xl mx-auto mt-14 sm:mt-20 grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-6 border-t border-[#D7E2EA]/15 pt-8">
          {META.map((m) => (
            <div key={m.k} className="flex flex-col gap-1.5">
              <span className="uppercase tracking-widest text-xs text-[#D7E2EA]/50">{m.k}</span>
              <span className="font-light text-sm sm:text-base leading-snug">{m.v}</span>
            </div>
          ))}
        </FadeIn>

        <div className="max-w-5xl mx-auto mt-14 sm:mt-20 relative">
          <div className="absolute inset-x-[10%] top-[15%] bottom-[10%] -z-0 rounded-full blur-3xl opacity-50 pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.5) 0%, rgba(118,33,176,0.3) 45%, transparent 75%)' }} />
          <div className="relative flex gap-4 sm:gap-8 justify-start sm:justify-center items-start overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-2 -mx-5 px-5 sm:mx-0 sm:px-0">
            {DEMO.map((d, i) => (
              <FadeIn key={d.src} delay={0.2 + i * 0.12} y={40 + i * 10}
                className={`snap-center shrink-0 w-[62vw] max-w-[260px] sm:w-[30%] sm:max-w-[290px] ${i === 1 ? 'sm:mt-12' : ''}`}>
                <Phone src={d.src} alt={d.alt} />
                <p className="text-center text-xs sm:text-sm font-light text-[#D7E2EA]/60 mt-4">{d.cap}</p>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.5} className="text-center mt-8">
            <a href={`${SITE}/salon/ohlala-nails`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest font-light text-[#D7E2EA]/70 hover:text-[#D7E2EA] transition-colors">
              {t('Salon de démonstration « Ohlala Nails »', 'Demo salon “Ohlala Nails”')} <ArrowUpRight className="w-4 h-4" />
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Problème */}
      <section className="px-5 sm:px-8 md:px-10 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16">
          <div>
            <SectionTitle kicker={t("01 · Le problème", "01 · The problem")} title={t("Payer pour revoir ses propres clients", "Paying to see your own clients again")} />
            <FadeIn delay={0.1}>
              <p className="font-light leading-relaxed text-[#D7E2EA]/80" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}>
                {t("Les salons indépendants dépendent des marketplaces de réservation pour remplir leur agenda. Le modèle se retourne contre eux : ils paient à chaque passage, y compris pour des clients qu’ils avaient déjà.", "Independent salons depend on booking marketplaces to fill their calendars. The model turns against them: they pay for every visit, including clients they already had.")}
              </p>
            </FadeIn>
          </div>
          <div className="flex flex-col gap-4 md:pt-24">
            {PAINS.map((p, i) => (
              <FadeIn key={i} delay={0.1 + i * 0.1} className="flex gap-4 items-start rounded-3xl border border-[#D7E2EA]/15 p-5 sm:p-6 bg-white/[0.02]">
                <span className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-[#B600A8]/20 text-[#ff9ae8]"><X className="w-4 h-4" /></span>
                <p className="font-light leading-relaxed">{p}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Produit */}
      <section className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-28 pb-32 sm:pb-40">
        <div className="max-w-5xl mx-auto">
          <SectionTitle kicker={t("02 · La solution", "02 · The solution")} title={t("Un outil au service du salon", "A tool that works for the salon")} dark={false} />
          <FadeIn delay={0.05}>
            <p className="font-light leading-relaxed opacity-70 max-w-2xl mb-10 sm:mb-14" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}>
              {t("Pas de marketplace, pas de mise en concurrence, pas d’algorithme : un abonnement fixe, et chaque réservation reste au salon.", "No marketplace, no competing with neighbours, no algorithm: a flat subscription, and every booking stays with the salon.")}
            </p>
          </FadeIn>
          {FEATURES.map((f, i) => (
            <FadeIn key={f.n} delay={i * 0.08} className="flex items-center gap-6 sm:gap-10 py-7 sm:py-9" style={{ borderTop: '1px solid rgba(12,12,12,0.15)' }}>
              <span className="font-black leading-none shrink-0" style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}>{String(i + 1).padStart(2, '0')}</span>
              <div className="flex flex-col gap-2">
                <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2vw, 1.8rem)' }}>{f.n}</h3>
                <p className="font-light leading-relaxed opacity-60 max-w-2xl" style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.15rem)' }}>{f.d}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Moteur de croissance */}
      <section className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-28" style={{ background: '#0C0C0C' }}>
        <div className="max-w-6xl mx-auto">
          <SectionTitle kicker={t("03 · Le différenciant", "03 · The differentiator")} title={t("Un moteur de croissance automatique", "An automatic growth engine")} />
          <FadeIn delay={0.05}>
            <p className="font-light leading-relaxed text-[#D7E2EA]/80 max-w-3xl mb-12" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}>
              {t("Lumisca ne se contente pas de gérer les réservations : il en génère. Plutôt que d’aller chercher de nouveaux clients, le produit aide le salon à garder et faire revenir ceux qu’il a déjà.", "Lumisca doesn’t just manage bookings, it generates them. Rather than chasing new clients, the product helps the salon keep and bring back the ones it already has.")}
            </p>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
            {ENGINE.map((e, i) => (
              <FadeIn key={e.t} delay={i * 0.1} className="rounded-[28px] sm:rounded-[36px] border-2 border-[#D7E2EA]/80 p-6 sm:p-7 flex flex-col gap-5">
                <span className="w-14 h-14 rounded-2xl flex items-center justify-center text-white"
                  style={{ background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)', boxShadow: '4px 4px 12px #7721B1 inset' }}>
                  <e.Icon className="w-6 h-6" />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-medium uppercase text-lg sm:text-xl">{e.t}</h3>
                  <p className="font-light leading-relaxed text-[#D7E2EA]/70 text-sm sm:text-base">{e.d}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="mt-12 sm:mt-16">
            <Frame className="aspect-[1494/704]">
              <Shot src={IMG.hero} alt={t("Tableau de bord : relance des clients inactifs", "Dashboard: inactive client win-back")} fallback="dashboard" />
            </Frame>
            <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/50 mt-3 px-2">{t("Côté salon : le suivi de la relance automatique des clients inactifs.", "Salon side: tracking the automatic win-back of inactive clients.")}</p>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-4 sm:gap-5 mt-6 sm:mt-8">
            {[
              { src: IMG.config, alt: t("Configuration de la relance automatique", "Automatic win-back settings"), fb: 'wire' as MockKind },
              { src: IMG.email, alt: t("Email de relance personnalisé", "Personalised win-back email"), fb: 'wire' as MockKind },
              { src: IMG.stats, alt: t("Statistiques de relance clients", "Client win-back statistics"), fb: 'dashboard' as MockKind },
            ].map((s, i) => (
              <FadeIn key={s.alt} delay={i * 0.1}>
                <Frame className="aspect-[3/2]"><Shot src={s.src} alt={s.alt} fallback={s.fb} /></Frame>
                <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/50 mt-3 px-2">{s.alt}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Business model */}
      <section className="px-5 sm:px-8 md:px-10 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto">
          <SectionTitle kicker="04 · Business model" title={t("Un prix fixe, zéro commission", "A flat price, zero commission")} />
          <div className="grid md:grid-cols-2 gap-5">
            {PLANS.map((p, i) => (
              <FadeIn key={p.name} delay={i * 0.1}
                className={`rounded-[32px] sm:rounded-[40px] p-6 sm:p-9 flex flex-col gap-5 ${i ? 'border-2 border-transparent' : 'border-2 border-[#D7E2EA]/40'}`}
                style={i ? { background: 'linear-gradient(140deg, #18011F 0%, #3a0a52 45%, #2b1408 100%)', boxShadow: 'inset 0 0 0 2px rgba(215,226,234,0.8)' } : undefined}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-black uppercase text-3xl sm:text-4xl">{p.name}</h3>
                  <span className="font-light"><span className="font-semibold text-3xl sm:text-4xl text-white">{p.price}</span> {t('/ mois', '/ month')}</span>
                </div>
                <p className="font-light text-[#D7E2EA]/70">{p.who}</p>
                <ul className="flex flex-col gap-2.5">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-3 items-start font-light"><Check className="w-5 h-5 shrink-0 text-[#ff9a5c]" /> {it}</li>
                  ))}
                </ul>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.2} className="flex flex-wrap gap-2 mt-8">
            {(isEn ? ['14-day free trial', 'No credit card', 'No commitment', 'Set up in 15 minutes', 'GDPR compliant'] : ['Essai gratuit de 14 jours', 'Sans carte bancaire', 'Sans engagement', 'Mise en place en 15 minutes', 'Conforme RGPD']).map((t) => (
              <span key={t} className="rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA]/80 text-xs sm:text-sm px-3 py-1 uppercase tracking-wider">{t}</span>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* Acquisition */}
      <section className="px-5 sm:px-8 md:px-10 py-20 sm:py-28 border-t border-[#D7E2EA]/10">
        <div className="max-w-6xl mx-auto">
          <SectionTitle kicker="05 · Go-to-market" title={t("Aller chercher les salons", "Going out to win salons")} />
          <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
            {ACQ.map((a, i) => (
              <FadeIn key={a.t} delay={i * 0.1} className="rounded-[28px] border border-[#D7E2EA]/15 bg-white/[0.02] p-6 sm:p-7 flex flex-col gap-3">
                <span className="hero-heading font-black text-5xl leading-none">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-medium uppercase text-lg sm:text-xl">{a.t}</h3>
                <p className="font-light leading-relaxed text-[#D7E2EA]/70 text-sm sm:text-base">{a.d}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Fiabilité */}
      <section className="px-5 sm:px-8 md:px-10 py-20 sm:py-28 border-t border-[#D7E2EA]/10">
        <div className="max-w-6xl mx-auto">
          <SectionTitle kicker={t("06 · Sous le capot", "06 · Under the hood")} title={t("Construit pour tenir en production", "Built to hold up in production")} />
          <FadeIn delay={0.05}>
            <p className="font-light leading-relaxed text-[#D7E2EA]/80 max-w-3xl mb-12" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}>
              {t("Un SaaS qui gère les rendez-vous et les paiements de plusieurs salons doit cloisonner leurs données sans faille. Voici ce qui est vérifiable dans le code et en ligne.", "A SaaS handling bookings and payments for several salons has to keep their data strictly apart. Here is what can be verified in the code and live.")}
            </p>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {RELIABILITY.map((r, i) => (
              <FadeIn key={r.t} delay={i * 0.06} className="rounded-[24px] border border-[#D7E2EA]/15 bg-white/[0.03] p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#B600A8]/15 text-[#ff9ae8]">{r.icon}</span>
                  <span className="hero-heading font-black text-2xl sm:text-3xl">{r.k}</span>
                </div>
                <h3 className="font-medium uppercase">{r.t}</h3>
                <p className="font-light text-sm leading-relaxed text-[#D7E2EA]/70">{r.d}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Leçon */}
      <section className="px-5 sm:px-8 md:px-10 py-20 sm:py-28">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn className="uppercase tracking-widest text-xs sm:text-sm font-light text-[#D7E2EA]/60 mb-6">{t("07 · Ce que j’en retiens", "07 · My takeaway")}</FadeIn>
          <FadeIn delay={0.1}>
            <p className="font-medium leading-snug" style={{ fontSize: 'clamp(1.4rem, 3.4vw, 2.6rem)' }}>
              {isEn
                ? <>“I underestimated client acquisition: <span className="hero-heading">the business challenge is not the technical challenge.</span>”</>
                : <>« J’ai sous-estimé l’acquisition client : <span className="hero-heading">la difficulté business n’est pas la difficulté technique.</span> »</>}
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="font-light leading-relaxed text-[#D7E2EA]/70 mt-8 max-w-2xl mx-auto" style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)' }}>
              {t("Lumisca tourne toujours. Cette expérience a changé ma façon de construire : valider la distribution aussi tôt que le produit, et partir d’un problème métier que quelqu’un est prêt à payer pour résoudre.", "Lumisca is still running. The experience changed how I build: validate distribution as early as the product, and start from a business problem someone is willing to pay to solve.")}
            </p>
          </FadeIn>
        </div>
      </section>

      <ContactSection />
    </main>
  )
}
