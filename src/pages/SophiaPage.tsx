import { useEffect, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Mail, CalendarDays, Users, Wallet, ListChecks, MessageSquare, Webhook, Linkedin, ShieldCheck, Sparkles, Database, KeyRound, Lock, ServerCog } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import ContactSection from '../sections/ContactSection'
import { LangSwitch } from '../components/Buttons'
import { CONTACT } from '../config'
import { t, isEn, link } from '../i18n'

const GRAD = 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)'

function Browser({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`rounded-[20px] sm:rounded-[28px] border-2 border-[#D7E2EA]/80 bg-[#0C0C0C] p-2 sm:p-3 ${className ?? ''}`}>
      <div className="rounded-[14px] sm:rounded-[20px] overflow-hidden bg-white">
        <div className="flex items-center gap-1.5 px-3 py-2 bg-[#f2f3f5] border-b border-black/5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-[10px] sm:text-xs text-black/40 truncate">sophia-ia.lumiodigital.fr</span>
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

function Node({ icon, title, sub, accent }: { icon: ReactNode; title: string; sub: string; accent?: boolean }) {
  return (
    <div className={`rounded-2xl border px-4 py-3 flex items-center gap-3 ${accent ? 'border-transparent text-white' : 'border-[#D7E2EA]/25 bg-white/[0.03]'}`}
      style={accent ? { background: GRAD, boxShadow: '4px 4px 12px #7721B1 inset' } : undefined}>
      <span className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center ${accent ? 'bg-white/15' : 'bg-[#B600A8]/15 text-[#ff9ae8]'}`}>{icon}</span>
      <div className="min-w-0">
        <div className="font-medium text-sm sm:text-base leading-tight">{title}</div>
        <div className={`text-xs font-light ${accent ? 'text-white/80' : 'text-[#D7E2EA]/60'}`}>{sub}</div>
      </div>
    </div>
  )
}

const META = [
  { k: t("Rôle", "Role"), v: t("Conception, prompts, orchestration et interface", "Design, prompts, orchestration and interface") },
  { k: t("Type", "Type"), v: t("Projet personnel, socle des agents Lumio Digital", "Personal project, foundation for the Lumio Digital agents") },
  { k: 'Stack', v: 'Lovable (React) · n8n · Airtable · Gmail · Google Calendar' },
  { k: t("Usage", "Usage"), v: t("Interne, démo sur demande", "Internal, demo on request") },
]

const PROMPTS = isEn
  ? ['Send an email to a client', 'Schedule a meeting tomorrow', 'Summarise my spending this month', 'Create an urgent task']
  : ['Envoie un email à un client', 'Planifie une réunion demain', 'Résume mes dépenses du mois', 'Crée une tâche urgente']

const AGENTS = [
  { icon: <Mail className="w-4 h-4" />, title: t("Agent Email", "Email Agent"), sub: t("Gmail · rédaction et envoi", "Gmail · drafting and sending") },
  { icon: <CalendarDays className="w-4 h-4" />, title: t("Agent Agenda", "Calendar Agent"), sub: 'Google Calendar' },
  { icon: <Users className="w-4 h-4" />, title: t("Agent Contacts", "Contacts Agent"), sub: 'Airtable' },
  { icon: <Wallet className="w-4 h-4" />, title: t("Agent Finance", "Finance Agent"), sub: t("Revenus et dépenses", "Income and expenses") },
  { icon: <ListChecks className="w-4 h-4" />, title: t("Agent Tâches", "Tasks Agent"), sub: t("Priorités et relances", "Priorities and follow-ups") },
]

const DECISIONS = [
  { t: t("Un seul point d’entrée", "A single entry point"), d: t("L’utilisateur parle à Sophia, jamais aux outils. L’agent principal comprend l’intention et confie la demande au bon assistant spécialisé.", "The user talks to Sophia, never to the tools. The main agent understands the intent and hands the request to the right specialised assistant.") },
  { t: t("Des retours fiables", "Reliable results"), d: t("Chaque agent renvoie son résultat à l’application par un canal sécurisé. Il peut envoyer des données déjà rangées ou du texte libre, que l’IA transforme en fiches propres.", "Each agent sends its result back to the app through a secure channel. It can send structured data or free text, which the AI turns into clean records.") },
  { t: t("Des garde-fous réglables", "Adjustable guardrails"), d: t("Validation automatique ou confirmation avant chaque action, mode apprentissage à partir des corrections, notifications et résumé quotidien.", "Automatic approval or confirmation before each action, a learning mode based on corrections, notifications and a daily summary.") },
]

const RELIABILITY: { icon: ReactNode; k: string; t: string; d: string }[] = [
  { icon: <Database className="w-5 h-5" />, k: "6 / 6", t: t("Row Level Security", "Row Level Security"), d: t("RLS activée sur les 6 tables des agents. Testé en ligne : sans connexion, la base refuse toute lecture.", "RLS enabled on all 6 agent tables. Tested live: without signing in, the database refuses every read.") },
  { icon: <KeyRound className="w-5 h-5" />, k: "0", t: t("Clé exposée au navigateur", "Keys exposed to the browser"), d: t("Les clés des agents sont dans une table fermée au navigateur, lue uniquement par le serveur. La clé administrateur Supabase ne quitte jamais le serveur.", "Agent keys live in a table closed to the browser and read only by the server. The Supabase admin key never leaves the server.") },
  { icon: <Lock className="w-5 h-5" />, k: t("Clé", "Key"), t: t("Échanges avec les agents protégés", "Protected agent exchanges"), d: t("Chaque appel des agents n8n vers l’application doit présenter la clé d’accès, comparée en temps constant ; sans elle, refus.", "Every call from the n8n agents to the app must present the access key, compared in constant time; without it, the call is refused.") },
  { icon: <ServerCog className="w-5 h-5" />, k: t("Session", "Session"), t: t("Lectures réservées", "Restricted reads"), d: t("Emails, agenda, contacts, tâches et finances ne se lisent qu’avec une session utilisateur valide ou la clé des agents. Vérifié en ligne.", "Emails, calendar, contacts, tasks and finances can only be read with a valid user session or the agent key. Verified live.") },
]

export default function SophiaPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = t('Sophia -- Étude de cas · Moussa Diallo', 'Sophia -- Case study · Moussa Diallo')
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
          {t('Étude de cas · Agents IA', 'Case study · AI agents')}
        </FadeIn>
        <div className="overflow-hidden">
          <FadeIn as="h1" delay={0.15} y={40} className="hero-heading font-black uppercase tracking-tight leading-none text-center whitespace-nowrap text-[22vw]">
            Sophia
          </FadeIn>
        </div>
        <FadeIn delay={0.3} className="max-w-3xl mx-auto text-center mt-6 sm:mt-8">
          <p className="font-light leading-relaxed" style={{ fontSize: 'clamp(1.05rem, 2vw, 1.5rem)' }}>
            {isEn
              ? <>A <span className="font-medium">multi-agent</span> AI assistant that handles email, calendar, contacts, finances and tasks from a single sentence.</>
              : <>Une assistante IA <span className="font-medium">multi-agents</span> qui gère les emails, l’agenda, les contacts, les finances et les tâches, à partir d’une simple phrase.</>}
          </p>
        </FadeIn>
        <FadeIn delay={0.4} className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-8">
          <a href={`mailto:${CONTACT.email}?subject=${t('D%C3%A9mo%20Sophia', 'Sophia%20demo')}`}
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

        <div className="max-w-6xl mx-auto mt-14 sm:mt-20 relative">
          <div className="absolute inset-x-[5%] top-[10%] bottom-[0%] rounded-full blur-3xl opacity-40 pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.5) 0%, rgba(118,33,176,0.3) 45%, transparent 75%)' }} />
          <FadeIn delay={0.2} className="relative">
            <Browser src="/sophia-home.webp" alt={t("Interface de chat de Sophia avec les indicateurs du jour", "Sophia chat interface with today's indicators")} />
          </FadeIn>
          <p className="relative text-center text-xs sm:text-sm font-light text-[#D7E2EA]/50 mt-4">{t("Le chat de Sophia : les indicateurs du jour en haut, la conversation, et des raccourcis vers les demandes fréquentes.", "Sophia's chat: today's indicators at the top, the conversation, and shortcuts to frequent requests.")}</p>
        </div>
      </section>

      {/* Problème */}
      <section className="px-5 sm:px-8 md:px-10 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div>
            <SectionTitle kicker={t("01 · Le problème", "01 · The problem")} title={t("Cinq outils pour cinq petites tâches", "Five tools for five small tasks")} />
            <FadeIn delay={0.1}>
              <p className="font-light leading-relaxed text-[#D7E2EA]/80" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}>
                {t("Un dirigeant de petite structure passe sa journée à basculer entre sa boîte mail, son agenda, son fichier clients, ses dépenses et sa liste de tâches. Chaque action est simple, mais leur accumulation coûte des heures.", "A small-business owner spends the day switching between inbox, calendar, client list, expenses and to-do list. Each action is simple, but together they cost hours.")}
              </p>
            </FadeIn>
          </div>
          <FadeIn delay={0.15} className="md:pt-24">
            <p className="uppercase tracking-widest text-xs text-[#D7E2EA]/50 mb-4">{t("Avec Sophia, on demande simplement :", "With Sophia, you simply ask:")}</p>
            <div className="flex flex-col gap-3">
              {PROMPTS.map((p, i) => (
                <div key={p} className={`flex ${i % 2 ? 'justify-end' : 'justify-start'}`}>
                  <span className="rounded-2xl px-4 py-2.5 text-sm sm:text-base text-white" style={{ background: i % 2 ? '#1f2a6b' : '#7621B0' }}>{t(`« ${p} »`, `“${p}”`)}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Architecture */}
      <section className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-28 pb-32 sm:pb-40">
        <div className="max-w-6xl mx-auto">
          <SectionTitle kicker={t("02 · L’architecture", "02 · The architecture")} title={t("Un agent principal, des agents spécialisés", "One main agent, specialised agents")} dark={false} />
          <FadeIn delay={0.05}>
            <p className="font-light leading-relaxed opacity-70 max-w-3xl mb-12" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}>
              {t("L’interface transmet chaque message à n8n, l’outil d’automatisation qui fait tourner les agents. L’agent principal comprend la demande, appelle le ou les sous-agents concernés, qui agissent dans les outils et renvoient le résultat à l’application.", "The interface passes each message to n8n, the automation tool that runs the agents. The main agent understands the request and calls the relevant sub-agents, which act in the tools and send the result back to the app.")}
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="rounded-[32px] sm:rounded-[40px] p-5 sm:p-8 md:p-10 text-[#D7E2EA]" style={{ background: '#0C0C0C' }}>
            <div className="grid md:grid-cols-[1fr_auto_1.1fr_auto_1.4fr] gap-4 md:gap-5 items-center">
              <Node icon={<MessageSquare className="w-4 h-4" />} title={t("Interface Sophia", "Sophia interface")} sub={t("Lovable · chat et tableaux de bord", "Lovable · chat and dashboards")} />
              <ArrowRight className="hidden md:block w-5 h-5 text-[#D7E2EA]/40 mx-auto" />
              <Node accent icon={<Webhook className="w-4 h-4" />} title={t("Agent Sophia", "Sophia agent")} sub={t("Agent principal · mémoire partagée", "Main agent · shared memory")} />
              <ArrowRight className="hidden md:block w-5 h-5 text-[#D7E2EA]/40 mx-auto" />
              <div className="flex flex-col gap-2.5">
                {AGENTS.map((a) => <Node key={a.title} icon={a.icon} title={a.title} sub={a.sub} />)}
              </div>
            </div>
            <div className="mt-6 flex items-start gap-3 text-xs sm:text-sm font-light text-[#D7E2EA]/60 border-t border-[#D7E2EA]/10 pt-5">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#ff9a5c]" />
              <p>{t("Les résultats reviennent dans l’application par un canal sécurisé, protégé par une clé d’accès.", "Results come back into the app through a secure channel protected by an access key.")}</p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-4 sm:gap-5 mt-12">
            {DECISIONS.map((d, i) => (
              <FadeIn key={d.t} delay={i * 0.1} className="rounded-[28px] border border-black/10 p-6 sm:p-7 flex flex-col gap-3">
                <span className="font-black text-4xl leading-none">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-medium uppercase text-lg">{d.t}</h3>
                <p className="font-light leading-relaxed opacity-70 text-sm sm:text-base">{d.d}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Écrans */}
      <section className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-28" style={{ background: '#0C0C0C' }}>
        <div className="max-w-6xl mx-auto">
          <SectionTitle kicker={t("03 · Le produit", "03 · The product")} title={t("Ce que les agents produisent", "What the agents produce")} />
          <FadeIn delay={0.05}>
            <p className="font-light leading-relaxed text-[#D7E2EA]/80 max-w-3xl mb-12" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}>
              {t("Chaque action des agents alimente des vues métier : emails envoyés, rendez-vous, contacts, transactions et tâches, avec des rapports pour suivre l’activité.", "Every agent action feeds business views: sent emails, appointments, contacts, transactions and tasks, with reports to track activity.")}
            </p>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            <FadeIn>
              <Browser src="/sophia-finance.webp" alt={t("Vue Finance de Sophia", "Sophia finance view")} />
              <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/50 mt-3 px-2">{t("Finance : revenus, dépenses et solde, alimentés par l’agent Finance.", "Finance: income, expenses and balance, fed by the Finance agent.")}</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Browser src="/sophia-reports.webp" alt={t("Rapports d’activité de Sophia", "Sophia activity reports")} />
              <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/50 mt-3 px-2">{t("Rapports : activité de chaque agent et dépenses par catégorie.", "Reports: activity per agent and spending by category.")}</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Fiabilité */}
      <section className="px-5 sm:px-8 md:px-10 py-20 sm:py-28 border-t border-[#D7E2EA]/10">
        <div className="max-w-6xl mx-auto">
          <SectionTitle kicker={t("04 · Sous le capot", "04 · Under the hood")} title={t("Des données personnelles bien gardées", "Personal data, well guarded")} />
          <FadeIn delay={0.05}>
            <p className="font-light leading-relaxed text-[#D7E2EA]/80 max-w-3xl mb-12" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)' }}>
              {t("Sophia manipule des emails, un agenda, des contacts et des dépenses. Voici comment l’accès à ces données est verrouillé, et ce qui a été vérifié en ligne.", "Sophia handles emails, a calendar, contacts and expenses. Here is how access to that data is locked down, and what was verified live.")}
            </p>
          </FadeIn>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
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

      {/* Extension */}
      <section className="px-5 sm:px-8 md:px-10 py-20 sm:py-24 border-t border-[#D7E2EA]/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[auto_1fr] gap-6 md:gap-10 items-center">
          <FadeIn className="w-16 h-16 rounded-2xl flex items-center justify-center text-white" style={{ background: GRAD, boxShadow: '4px 4px 12px #7721B1 inset' }}>
            <Linkedin className="w-7 h-7" />
          </FadeIn>
          <FadeIn delay={0.1}>
            <span className="uppercase tracking-widest text-xs sm:text-sm font-light text-[#D7E2EA]/60">{t("05 · Projet suivant", "05 · Next project")}</span>
            <h3 className="font-medium uppercase mt-2 mb-3" style={{ fontSize: 'clamp(1.3rem, 2.6vw, 2.2rem)' }}>{t("Agent LinkedIn IA", "AI LinkedIn Agent")}</h3>
            <p className="font-light leading-relaxed text-[#D7E2EA]/70 max-w-3xl">
              {t("Une application indépendante, conçue après Sophia : un copilote marketing qui crée et programme les publications LinkedIn, repère des prospects, prépare des campagnes et analyse les résultats, avec une validation humaine avant chaque action importante.", "A standalone app built after Sophia: a marketing copilot that writes and schedules LinkedIn posts, finds prospects, prepares campaigns and analyses results, with human approval before every important action.")}
            </p>
            <a href={link('/projets/linkedin')} className="inline-flex items-center gap-2 mt-4 font-medium uppercase tracking-wider text-sm hover:opacity-70 transition-opacity">
              {t('Voir l’étude de cas', 'View the case study')} <ArrowRight className="w-4 h-4" />
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Retenu */}
      <section className="px-5 sm:px-8 md:px-10 py-20 sm:py-28">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn className="uppercase tracking-widest text-xs sm:text-sm font-light text-[#D7E2EA]/60 mb-6 inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> {t("06 · Ce que le projet m’a appris", "06 · What the project taught me")}
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="font-medium leading-snug" style={{ fontSize: 'clamp(1.3rem, 3vw, 2.3rem)' }}>
              {isEn
                ? <>A useful agent depends less on the model than on <span className="hero-heading">how robust everything around it is.</span></>
                : <>Un agent utile tient moins au modèle qu’à <span className="hero-heading">la robustesse de tout ce qui l’entoure.</span></>}
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="font-light leading-relaxed text-[#D7E2EA]/70 mt-8 max-w-2xl mx-auto" style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)' }}>
              {t("L’essentiel du travail a porté sur la fiabilité : la précision des instructions données à l’IA, le suivi de chaque conversation entre l’interface et les automatisations, et la solidité des échanges entre l’application et les agents. C’est ce qui sépare une démo d’un outil qu’on utilise tous les jours.", "Most of the work went into reliability: precise instructions for the AI, tracking each conversation between the interface and the automations, and solid exchanges between the app and the agents. That is what separates a demo from a tool you use every day.")}
            </p>
          </FadeIn>
        </div>
      </section>

      <ContactSection />
    </main>
  )
}
