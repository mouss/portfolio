import type { MockKind } from './components/Visuals'
import { t, isEn } from './i18n'

export type Project = {
  name: string
  category: string
  description: string
  tags: string[]
  link?: string
  // Ce qui rend le projet fiable en usage réel (garde-fous, tests, sécurité)
  reliability?: string
  // Remplace par de vraies captures : [colonne gauche haut, colonne gauche bas, colonne droite]
  images?: [string, string, string]
  // Captures mobiles affichées en cadres de téléphone dans le grand visuel
  phones?: string[]
  // Zoome les deux petites captures de gauche sur la zone utile (sans la barre latérale)
  zoomLeft?: boolean
  mocks: [MockKind, MockKind, MockKind]
  mockLabels: [string, string, string]
}

export const PROJECTS: Project[] = [
  {
    name: t("Agent Devis IA", "AI Quoting Agent"),
    category: t("En production · Mission client · Imprimerie (PME)", "In production · Client project · Print shop (SME)"),
    reliability: t("En production chez le client, après un test sur 50 vrais mails et un pilote en lecture seule. Jamais de prix sous le coût de revient, et aucun envoi sans validation du dirigeant.", "In production at the client, after a replay on 50 real emails and a read-only pilot. Never a price below cost, and nothing is sent without the owner’s approval."),
    description:
      t("Un agent IA qui lit les demandes de devis reçues par mail, les chiffre à partir de l'historique de l'imprimerie et du marché, puis rédige un brouillon que le dirigeant valide. 5 minutes par devis au lieu de 20, sur plus de 30 devis par mois : plus de 7 h rendues au dirigeant chaque mois.", "An AI agent that reads quote requests received by email, prices them from the print shop's history and the market, then drafts a reply for the owner to approve. 5 minutes per quote instead of 20, across more than 30 quotes a month: over 7 hours given back to the owner every month."),
    tags: ['n8n', 'RAG · pgvector', 'Mistral', t("Validation humaine", "Human approval")],
    link: '/projets/agent-devis',
    mocks: ['flow', 'rag', 'quote'],
    mockLabels: isEn ? ['Email → quote', 'Business memory', 'Draft to approve'] : ['Mail → devis', 'Mémoire métier', 'Brouillon à valider'],
  },
  {
    name: t("Sophia — assistante multi-agents", "Sophia — multi-agent assistant"),
    category: t("Produit interne Lumio Digital · Agents IA", "Lumio Digital internal product · AI agents"),
    reliability: t("Garde-fous réglables : validation automatique ou confirmation avant chaque action. Retours des agents par un canal sécurisé protégé par une clé d'accès, résumé quotidien.", "Adjustable guardrails: automatic approval or confirmation before each action. Agent results return through a secure, key-protected channel, with a daily summary."),
    description:
      t("Une assistante qui gère emails, agenda, contacts, dépenses et tâches à partir d'une simple phrase. Un agent principal comprend la demande et la confie au bon assistant spécialisé, qui agit directement dans les outils.", "An assistant that handles email, calendar, contacts, expenses and tasks from a single sentence. A main agent understands the request and hands it to the right specialised assistant, which acts directly in the tools."),
    tags: ['Multi-agents', t("n8n (automatisation)", "n8n (automation)"), 'Lovable', t("Gmail · Agenda · Airtable", "Gmail · Calendar · Airtable")],
    link: '/projets/sophia',
    images: ['/sophia-finance.webp', '/sophia-reports.webp', '/sophia-home.webp'],
    zoomLeft: true,
    mocks: ['flow', 'rag', 'chat'],
    mockLabels: ['Finance', t("Rapports", "Reports"), 'Chat Sophia'],
  },
  {
    name: t("Agent LinkedIn IA", "AI LinkedIn Agent"),
    category: t("Lumio Digital · Copilote marketing", "Lumio Digital · Marketing copilot"),
    reliability: t("1 656 tests automatisés, Row Level Security sur les 31 tables, échanges signés HMAC, secrets hors du code. Aucune publication ni prise de contact sans validation explicite.", "1,656 automated tests, Row Level Security on all 31 tables, HMAC-signed exchanges, secrets kept out of the code. Nothing is published and no prospect is contacted without explicit approval."),
    description:
      t("Un copilote marketing qui gère toute une présence LinkedIn depuis une seule interface : créer et programmer des publications, trouver des prospects correspondant à une cible, préparer une campagne et analyser les résultats. On lui parle en langage naturel, et chaque action importante attend une validation humaine.", "A marketing copilot that runs an entire LinkedIn presence from a single interface: write and schedule posts, find prospects that match a target profile, prepare a campaign and analyse the results. You talk to it in plain language, and every important action waits for human approval."),
    tags: isEn ? ['AI agent', 'Content & prospecting', 'Human approval', 'Results analysis'] : ['Agent IA', 'Contenu & prospection', 'Validation humaine', 'Analyse des résultats'],
    link: '/projets/linkedin',
    images: ['/li-posts.webp', '/li-style.webp', '/li-stats.webp'],
    zoomLeft: true,
    mocks: ['flow', 'wire', 'calendar'],
    mockLabels: isEn ? ['Request → actions', 'Control interface', 'Post schedule'] : ['Demande → actions', 'Interface de contrôle', 'Planning des publications'],
  },
  {
    name: 'Lumisca',
    category: t("SaaS en production", "Live SaaS"),
    reliability: t("178 tests automatisés dont 52 d'isolation entre salons, 214 règles RLS, secrets côté serveur, mots de passe divulgués refusés à l'inscription.", "178 automated tests including 52 for isolation between salons, 214 RLS policies, server-side secrets, leaked passwords rejected at sign-up."),
    description:
      t("SaaS de réservation sans commission pour salons de beauté, conçu et lancé seul, toujours en ligne. Relance automatique des clients inactifs et avis Google automatisés. Ce que j'en ai retenu : l'acquisition est plus dure que la technique.", "Commission-free booking SaaS for beauty salons, designed and launched on my own, still live. Automatic win-back of inactive clients and automated Google review requests. My main takeaway: acquisition is harder than the tech."),
    tags: ['SaaS', t("Produit", "Product"), 'React · Supabase', t("0 % de commission", "0% commission")],
    link: '/projets/lumisca',
    images: [
      'https://www.lumisca.eu/assets/hero-app-capture-BjaLdXDv.png',
      'https://www.lumisca.eu/assets/config-relance-C6Fup-EI.png',
      '/demo-salon.webp',
    ],
    phones: ['/demo-salon.webp', '/demo-services.webp', '/demo-booking.webp'],
    mocks: ['calendar', 'mobile', 'wire'],
    mockLabels: [t("Agenda", "Calendar"), 'Mobile', 'Interface'],
  },
]

const SERVICES_FR = [
  { name: 'Cadrage produit', desc: "Comprendre le métier, repérer les tâches où l'IA fait vraiment gagner du temps, et rédiger le cahier des charges du produit." },
  { name: 'Agents IA & RAG', desc: "Des assistants IA branchés sur les outils de l'entreprise, capables de répondre à partir de ses propres documents (RAG), avec validation humaine sur les actions sensibles, et testés jusqu'à l'usage réel." },
  { name: 'Automatisation & intégration n8n', desc: "Des tâches répétitives qui s'enchaînent toutes seules entre Gmail, l'agenda, les tableurs et les outils métier (n8n, API, webhooks), avec gestion des erreurs et une alerte en cas de problème." },
  { name: 'Prototypes & premières versions', desc: "Du prototype cliquable à une première version qui fonctionne (MVP), en quelques jours, pour tester une idée auprès de vrais utilisateurs." },
  { name: 'UX/UI & Design System', desc: "Plus de 10 ans de conception d'applications métier : des parcours clairs, des interfaces accessibles, des design systems qui tiennent." },
]

const SERVICES_EN = [
  { name: 'Product scoping', desc: "Understand the business, spot the tasks where AI genuinely saves time, and write the product specification." },
  { name: 'AI agents & RAG', desc: "AI assistants connected to the company's tools, able to answer from its own documents (RAG), with human approval on sensitive actions, and tested until they hold up in real use." },
  { name: 'Automation & n8n integration', desc: "Repetitive tasks that run on their own across Gmail, calendars, spreadsheets and business tools (n8n, APIs, webhooks), with error handling and an alert when something goes wrong." },
  { name: 'Prototypes & first versions', desc: "From a clickable prototype to a first working version (MVP) in a few days, to test an idea with real users." },
  { name: 'UX/UI & Design Systems', desc: "10+ years designing business applications: clear user journeys, accessible interfaces, design systems that last." },
]

export const SERVICES = isEn ? SERVICES_EN : SERVICES_FR
