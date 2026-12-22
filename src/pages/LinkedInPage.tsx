import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Sparkles, MessageSquare, FileText, CalendarDays, Rocket, BarChart3, PenLine, ShieldCheck, LayoutGrid, Bot, FlaskConical, Database, KeyRound, Lock, GitBranch } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import ContactSection from '../sections/ContactSection'
import { LangSwitch } from '../components/Buttons'
import { CONTACT } from '../config'
import { t, isEn, link } from '../i18n'

const GRAD = 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)'

function Browser({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="rounded-[20px] sm:rounded-[28px] border-2 border-[#D7E2EA]/80 bg-[#0C0C0C] p-2 sm:p-3">
      <div className="rounded-[14px] sm:rounded-[20px] overflow-hidden bg-white">
        <div className="flex items-center gap-1.5 px-3 py-2 bg-[#f2f3f5] border-b border-black/5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-[10px] sm:text-xs text-black/40 truncate">{t("Assistant IA LinkedIn · Alya", "AI LinkedIn assistant · Alya")}</span>
        </div>
        <img src={src} alt={alt} loading="lazy" className="w-full h-auto block" />
      </div>
    </div>
  )
}

function SectionTitle({ kicker, title, dark = true }: { kicker: string; title: string; dark?: boolean }) {
  return (
    <FadeIn className="flex flex-col gap-3 mb-10 sm:mb-14">
      <span className={`uppercase tracking-widest text-xs sm:text-sm font-light ${dark ? 'text-[#D7E2EA]/60' : 'text-[#0C0C0C]/50'}`}>{kicker}</span>
      <h2 className={`font-black uppercase leading-none tracking-tight ${dark ? 'hero-heading' : 'text-[#0C0C0C]'}`} style={{ fontSize: 'clamp(2.2rem, 7vw, 96px)' }}>{title}</h2>
    </FadeIn>
  )
}

function TypingDots({ right }: { right: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
      transition={{ duration: 0.25 }}
      className={`flex ${right ? 'justify-end' : 'justify-start'}`}
      aria-hidden="true"
    >
      <span className="inline-flex items-center gap-1.5 rounded-2xl px-4 py-3.5 bg-white/10 backdrop-blur-sm">
        {[0, 1, 2].map((d) => (
          <motion.span key={d} className="block w-2 h-2 rounded-full bg-[#D7E2EA]/70"
            animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15, ease: 'easeInOut' }} />
        ))}
      </span>
    </motion.div>
  )
}

function ChatThread({ messages }: { messages: string[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(0)
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    if (!inView) return
    if (reduce) { setShown(messages.length); return }
    if (shown >= messages.length) return
    const start = setTimeout(() => setTyping(true), shown === 0 ? 300 : 700)
    const reveal = setTimeout(() => { setTyping(false); setShown((n) => n + 1) }, (shown === 0 ? 300 : 700) + 1300)
    return () => { clearTimeout(start); clearTimeout(reveal) }
  }, [inView, shown, reduce, messages.length])

  return (
    <div ref={ref} className="flex flex-col gap-3 min-h-[15rem]">
      {messages.slice(0, shown).map((p, i) => (
        <motion.div key={p} className={`flex ${i % 2 ? 'justify-end' : 'justify-start'}`} aria-hidden="true"
          initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ transformOrigin: i % 2 ? 'right bottom' : 'left bottom' }}>
          <span className="rounded-2xl px-4 py-2.5 text-sm sm:text-base text-white" style={{ background: i % 2 ? '#1f2a6b' : '#7621B0' }}>{t(`« ${p} »`, `“${p}”`)}</span>
        </motion.div>
      ))}
      <AnimatePresence>{typing && <TypingDots key={`typing-${shown}`} right={shown % 2 === 1} />}</AnimatePresence>
      <span className="sr-only">{messages.join(' · ')}</span>
    </div>
  )
}

const META = [
  { k: t("Rôle", "Role"), v: t("Conception produit, interface et logique de l’agent", "Product design, interface and agent logic") },
  { k: t("Type", "Type"), v: t("Projet personnel", "Personal project") },
  { k: t("Périmètre", "Scope"), v: t("Contenu · Prospection · Programmation · Statistiques", "Content · Prospecting · Scheduling · Analytics") },
  { k: t("Principe", "Principle"), v: t("Validation humaine avant chaque action importante", "Human approval before every important action") },
]

const PROMPTS = isEn ? [
  'Write a post about what I learned this week',
  'Find prospects that match my target profile',
  'Prepare a prospecting campaign',
  'Analyse the results of my latest posts',
] : [
  'Crée une publication sur ce que j’ai appris cette semaine',
  'Trouve des prospects qui correspondent à ma cible',
  'Prépare une campagne de prospection',
  'Analyse les résultats de mes dernières publications',
]

const FEATURES: { icon: ReactNode; t: string; d: string }[] = [
  { icon: <MessageSquare className="w-5 h-5" />, t: t("Assistant & chat", "Assistant & chat"), d: t("Une demande en langage naturel déclenche l’action : rédiger, chercher, préparer, analyser.", "A plain-language request triggers the action: write, search, prepare, analyse.") },
  { icon: <FileText className="w-5 h-5" />, t: t("Publications", "Posts"), d: t("Brouillons texte, image ou vidéo, versions successives et statut « à valider ».", "Text, image or video drafts, successive versions and a “to approve” status.") },
  { icon: <CalendarDays className="w-5 h-5" />, t: t("Calendrier", "Calendar"), d: t("La programmation des publications, visible d’un coup d’œil.", "Scheduled posts, visible at a glance.") },
  { icon: <Rocket className="w-5 h-5" />, t: t("Campagnes", "Campaigns"), d: t("Des prospects correspondant à une cible et des campagnes de prospection préparées.", "Prospects matching a target profile and ready-made prospecting campaigns.") },
  { icon: <BarChart3 className="w-5 h-5" />, t: t("Statistiques", "Analytics"), d: t("Portée, réactions, abonnés, et un diagnostic rédigé par l’agent à partir des données réelles.", "Reach, reactions, followers, and an assessment written by the agent from real data.") },
  { icon: <PenLine className="w-5 h-5" />, t: t("Style éditorial", "Editorial style"), d: t("Règles d’écriture, expressions bannies et consignes appliquées à chaque rédaction.", "Writing rules, banned phrases and guidelines applied to every draft.") },
]

const DECISIONS = [
  { icon: <LayoutGrid className="w-5 h-5" />, t: t("Une interface classique", "A classic interface"), d: t("Chaque fonctionnalité reste accessible à la main, pour garder le contrôle et comprendre ce qui se passe.", "Every feature stays available by hand, so you keep control and understand what is happening.") },
  { icon: <Bot className="w-5 h-5" />, t: t("Un agent qui orchestre", "An orchestrating agent"), d: t("L’agent comprend un objectif, planifie les actions et mobilise les bons outils pour les réaliser.", "The agent understands a goal, plans the actions and uses the right tools to carry them out.") },
  { icon: <ShieldCheck className="w-5 h-5" />, t: t("L’humain valide", "The human approves"), d: t("Chaque action importante est soumise à validation : l’automatisation ne passe jamais devant le contrôle.", "Every important action requires approval: automation never overrides control.") },
]

const RELIABILITY: { icon: ReactNode; k: string; t: string; d: string }[] = [
  { icon: <FlaskConical className="w-5 h-5" />, k: "1 656", t: t("Tests automatisés", "Automated tests"), d: t("Droits d’accès, frontières de sécurité, signature des échanges : 1 656 tests, tous au vert, plus une vérification TypeScript stricte.", "Access rights, security boundaries, signed exchanges: 1,656 tests, all passing, plus a strict TypeScript check.") },
  { icon: <Database className="w-5 h-5" />, k: "31 / 31", t: t("Row Level Security", "Row Level Security"), d: t("RLS activée sur les 31 tables Supabase. Chaque utilisateur ne lit que ses propres données (auth.uid() = user_id) ; les 14 tables internes sont fermées côté client par défaut.", "RLS enabled on all 31 Supabase tables. Each user only reads their own data (auth.uid() = user_id); the 14 internal tables are closed to the client by default.") },
  { icon: <GitBranch className="w-5 h-5" />, k: "33", t: t("Schéma versionné", "Versioned schema"), d: t("33 migrations de base de données versionnées, appliquées dans l’ordre : chaque évolution du schéma est traçable.", "33 versioned database migrations, applied in order: every schema change is traceable.") },
  { icon: <Lock className="w-5 h-5" />, k: "HMAC", t: t("Échanges signés", "Signed exchanges"), d: t("Les appels entre l’application et n8n sont signés (HMAC), valables 5 minutes et protégés contre le rejeu ; les tâches planifiées exigent un secret.", "Calls between the app and n8n are signed (HMAC), valid for 5 minutes and protected against replay; scheduled jobs require a secret.") },
  { icon: <KeyRound className="w-5 h-5" />, k: ".env", t: t("Secrets hors du code", "Secrets out of the code"), d: t("Clés dans un fichier d’environnement non versionné, modèle .env.example fourni ; la clé serveur Supabase ne quitte jamais le serveur.", "Keys live in an unversioned environment file, with a .env.example template; the Supabase server key never leaves the server.") },
  { icon: <ShieldCheck className="w-5 h-5" />, k: "0", t: t("Action sans validation", "Unapproved actions"), d: t("Aucune publication ni prise de contact ne part sans validation explicite de l’utilisateur.", "No post is published and no prospect is contacted without the user’s explicit approval.") },
]

export default function LinkedInPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = t('Agent LinkedIn IA -- Étude de cas · Moussa Diallo', 'AI LinkedIn Agent -- Case study · Moussa Diallo')
  }, [])

  return (
    <main style={{ background: '#0C0C0C', overflowX: 'clip' }} className="text-[#D7E2EA]">
      <FadeIn as="nav" y={-20} className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
        <a href={link('/#projects')} className="inline-flex items-center gap-2 font-medium uppercase tracking-wider text-sm md:text-lg hover:opacity-70 transition-opacity">
          <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" /> Portfolio
        </a>
        <LangSwitch className="text-sm md:text-lg" />
        <a href={link('/projets/lumisca')} className="inline-flex items-center gap-2 font-medium uppercase tracking-wider text-sm md:text-lg hover:opacity-70 transition-opacity">
          Lumisca <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
        </a>
      </FadeIn>

      {/* Hero */}
      <section className="px-5 sm:px-8 md:px-10 pt-14 sm:pt-20 pb-12">
        <FadeIn delay={0.05} className="uppercase tracking-widest text-xs sm:text-sm font-light text-[#D7E2EA]/60 mb-4 text-center">
          {t('Étude de cas · Agent LinkedIn IA', 'Case study · AI LinkedIn Agent')}
        </FadeIn>
        <div className="overflow-hidden">
          <FadeIn as="h1" delay={0.15} y={40} className="hero-heading font-black uppercase tracking-tight leading-none text-center whitespace-nowrap text-[26vw]">
            Alya
          </FadeIn>
        </div>
        <FadeIn delay={0.3} className="max-w-3xl mx-auto text-center mt-6 sm:mt-8">
          <p className="font-light leading-relaxed" style={{ fontSize: 'clamp(1.05rem, 2vw, 1.5rem)' }}>
            {isEn
              ? <>A <span className="font-medium">marketing copilot</span> that brings an entire LinkedIn presence into one interface: content, prospecting, engagement, scheduling and performance analysis.</>
              : <>Un <span className="font-medium">copilote marketing</span> qui centralise toute une présence LinkedIn dans une seule interface : contenu, prospection, engagement, programmation et analyse des performances.</>}
          </p>
        </FadeIn>
        <FadeIn delay={0.4} className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-8">
          <a href={`mailto:${CONTACT.email}?subject=${t('D%C3%A9mo%20Agent%20LinkedIn', 'LinkedIn%20Agent%20demo')}`}
            className="inline-flex items-center gap-2 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-xs sm:text-sm md:text-base hover:scale-[1.03] transition-transform"
            style={{ background: GRAD, boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset', outline: '2px solid white', outlineOffset: '-3px' }}>
            {t('Demander une démo', 'Request a demo')}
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

        <FadeIn delay={0.2} className="max-w-5xl mx-auto mt-14 sm:mt-20">
          <div className="relative w-full overflow-hidden rounded-[20px] sm:rounded-[28px] border border-[#D7E2EA]/15 bg-black shadow-[0_30px_60px_rgba(0,0,0,0.6)]" style={{ aspectRatio: '16 / 9' }}>
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube-nocookie.com/embed/Bvp_cfC4b0Q?rel=0"
              title={t("Vidéo de présentation d’Alya, l’agent LinkedIn IA", "Alya, the AI LinkedIn agent: presentation video")}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <p className="text-center text-xs sm:text-sm font-light text-[#D7E2EA]/50 mt-4">{t("Vidéo de présentation d’Alya.", "Alya presentation video.")}</p>
        </FadeIn>

        <div className="max-w-6xl mx-auto mt-14 sm:mt-20 relative">
          <div className="absolute inset-x-[5%] top-[10%] bottom-[0%] rounded-full blur-3xl opacity-40 pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.5) 0%, rgba(118,33,176,0.3) 45%, transparent 75%)' }} />
          <FadeIn delay={0.2} className="relative">
            <Browser src="/li-stats.webp" alt={t("Statistiques et diagnostic de performance LinkedIn par l’agent", "LinkedIn analytics and performance assessment by the agent")} />
          </FadeIn>
          <p className="relative text-center text-xs sm:text-sm font-light text-[#D7E2EA]/50 mt-4">{t("Statistiques & diagnostic : l’agent lit les performances réelles et en tire une synthèse, sans prédiction inventée.", "Analytics & assessment: the agent reads real performance data and summarises it, with no made-up predictions.")}</p>
        </div>
      </section>

      {/* Problème */}
      <section className="px-5 sm:px-8 md:px-10 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div>
            <SectionTitle kicker={t("01 · Le problème", "01 · The problem")} title={t("LinkedIn, une suite d’outils à gérer à la main", "LinkedIn, a string of tools to manage by hand")} />
            <FadeIn delay={0.1}>
              <p className="font-light leading-relaxed text-[#D7E2EA]/80" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}>
                {t("Écrire, programmer, trouver des prospects, relancer, mesurer : chaque tâche se fait dans un coin différent, et la stratégie se perd dans l’exécution. Bien plus qu’un générateur de publications, l’agent comprend un objectif et s’occupe des étapes.", "Writing, scheduling, finding prospects, following up, measuring: each task lives in a different place, and strategy gets lost in execution. Far more than a post generator, the agent understands a goal and takes care of the steps.")}
              </p>
            </FadeIn>
          </div>
          <FadeIn delay={0.15} className="md:pt-24">
            <p className="uppercase tracking-widest text-xs text-[#D7E2EA]/50 mb-4">{t("Il suffit de formuler une demande :", "Just make a request:")}</p>
            <ChatThread messages={PROMPTS} />
          </FadeIn>
        </div>
      </section>

      {/* Approche */}
      <section className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-28 pb-32 sm:pb-40">
        <div className="max-w-6xl mx-auto">
          <SectionTitle kicker={t("02 · L’approche", "02 · The approach")} title={t("Deux façons de travailler, un seul outil", "Two ways of working, one tool")} dark={false} />
          <FadeIn delay={0.05}>
            <p className="font-light leading-relaxed opacity-70 max-w-3xl mb-12" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}>
              {t("L’application combine une interface classique et un agent IA capable d’orchestrer les opérations selon les besoins. On garde le contrôle sur chaque fonctionnalité, et on délègue ce qui peut l’être.", "The app combines a classic interface with an AI agent that can orchestrate operations as needed. You keep control over every feature and delegate whatever can be delegated.")}
            </p>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
            {DECISIONS.map((d, i) => (
              <FadeIn key={d.t} delay={i * 0.1} className="rounded-[28px] border border-black/10 p-6 sm:p-7 flex flex-col gap-3">
                <span className="w-11 h-11 rounded-2xl flex items-center justify-center text-white" style={{ background: GRAD }}>{d.icon}</span>
                <h3 className="font-medium uppercase text-lg">{d.t}</h3>
                <p className="font-light leading-relaxed opacity-70 text-sm sm:text-base">{d.d}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Produit */}
      <section className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-28" style={{ background: '#0C0C0C' }}>
        <div className="max-w-6xl mx-auto">
          <SectionTitle kicker={t("03 · Le produit", "03 · The product")} title={t("De l’idée à la publication", "From idea to published post")} />
          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            <FadeIn>
              <Browser src="/li-posts.webp" alt={t("Liste des publications avec leurs versions et statuts", "List of posts with their versions and statuses")} />
              <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/50 mt-3 px-2">{t("Publications : brouillons texte, image ou vidéo, versions successives et statut « à valider ».", "Posts: text, image or video drafts, successive versions and a “to approve” status.")}</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Browser src="/li-style.webp" alt={t("Réglages du style éditorial", "Editorial style settings")} />
              <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/50 mt-3 px-2">{t("Style éditorial : structure, appel à l’action, expressions bannies et consignes, appliqués à chaque rédaction.", "Editorial style: structure, call to action, banned phrases and guidelines, applied to every draft.")}</p>
            </FadeIn>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-14">
            {FEATURES.map((f, i) => (
              <FadeIn key={f.t} delay={i * 0.06} className="rounded-[24px] border border-[#D7E2EA]/15 bg-white/[0.03] p-6 flex flex-col gap-3">
                <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#B600A8]/15 text-[#ff9ae8]">{f.icon}</span>
                <h3 className="font-medium uppercase">{f.t}</h3>
                <p className="font-light text-sm leading-relaxed text-[#D7E2EA]/70">{f.d}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Fiabilité */}
      <section className="px-5 sm:px-8 md:px-10 py-20 sm:py-28 border-t border-[#D7E2EA]/10">
        <div className="max-w-6xl mx-auto">
          <SectionTitle kicker={t("04 · Sous le capot", "04 · Under the hood")} title={t("Construit pour tenir en production", "Built to hold up in production")} />
          <FadeIn delay={0.05}>
            <p className="font-light leading-relaxed text-[#D7E2EA]/80 max-w-3xl mb-12" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}>
              {t("Un agent qui agit sur un compte LinkedIn doit être fiable avant d’être impressionnant. Voici ce qui est vérifiable dans le code et la base de données.", "An agent acting on a LinkedIn account has to be reliable before it is impressive. Here is what can be verified in the code and the database.")}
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

      {/* Ambition */}
      <section className="px-5 sm:px-8 md:px-10 py-20 sm:py-28 border-t border-[#D7E2EA]/10">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn className="uppercase tracking-widest text-xs sm:text-sm font-light text-[#D7E2EA]/60 mb-6 inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> {t("05 · L’ambition", "05 · The ambition")}
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="font-medium leading-snug" style={{ fontSize: 'clamp(1.3rem, 3vw, 2.3rem)' }}>
              {isEn
                ? <>Turn LinkedIn into an <span className="hero-heading">intelligent workspace</span>, where you set your goals and AI helps you reach them.</>
                : <>Faire de LinkedIn un <span className="hero-heading">environnement de travail intelligent</span>, où l’on définit ses objectifs et où l’IA aide à les atteindre.</>}
            </p>
          </FadeIn>
        </div>
      </section>

      <ContactSection />
    </main>
  )
}
