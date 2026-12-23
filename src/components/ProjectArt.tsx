import type { CSSProperties, ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Mail, FileText, Database, Sparkles, Calendar, Users, Wallet, ListChecks, PenLine, CalendarDays, BarChart3, Check, Bell, Star } from 'lucide-react'
import { t } from '../i18n'

const INK = '#D7E2EA'
const SOFT = 'rgba(215,226,234,0.08)'
const LINE = 'rgba(215,226,234,0.16)'
const GRAD = 'linear-gradient(135deg, #B600A8 0%, #7621B0 55%, #BE4C00 100%)'
const BGS = [
  'radial-gradient(120% 140% at 15% 0%, rgba(182,0,168,0.35) 0%, rgba(118,33,176,0.12) 40%, #121212 75%)',
  'radial-gradient(120% 140% at 100% 100%, rgba(190,76,0,0.28) 0%, rgba(118,33,176,0.12) 40%, #121212 75%)',
  'radial-gradient(90% 120% at 50% 0%, rgba(118,33,176,0.4) 0%, rgba(182,0,168,0.14) 45%, #111 80%)',
]

function Panel({ label, v, className, style, children }: { label: string; v: number; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className={`relative overflow-hidden flex flex-col ${className ?? ''}`} style={{ background: BGS[v], border: '1px solid rgba(215,226,234,0.08)', ...style }}>
      <div className="flex-1 min-h-0 flex items-center justify-center px-5 pt-4 pb-1">{children}</div>
      <span className="px-5 pb-3 sm:pb-4 uppercase tracking-wider font-medium text-xs sm:text-sm" style={{ color: INK }}>{label}</span>
    </div>
  )
}

function Tile({ children, hot = false, size = 'w-10 h-10 sm:w-12 sm:h-12' }: { children: ReactNode; hot?: boolean; size?: string }) {
  return (
    <span className={`${size} shrink-0 rounded-2xl flex items-center justify-center text-white`}
      style={{ background: hot ? GRAD : SOFT, border: hot ? 'none' : `1px solid ${LINE}`, boxShadow: hot ? '0 8px 24px rgba(182,0,168,0.35)' : 'none' }}>
      {children}
    </span>
  )
}

function Flow() {
  return (
    <div className="relative flex-1 h-[2px] mx-2 sm:mx-3 rounded-full overflow-hidden" style={{ background: LINE }}>
      <motion.span className="absolute top-0 h-full w-1/3 rounded-full" style={{ background: GRAD }}
        animate={{ left: ['-35%', '100%'] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
    </div>
  )
}

function Bubble({ children, me = false, className = '' }: { children: ReactNode; me?: boolean; className?: string }) {
  return (
    <div className={`rounded-2xl px-3 py-2 text-[11px] sm:text-xs leading-snug ${me ? 'rounded-br-sm text-white' : 'rounded-bl-sm'} ${className}`}
      style={{ background: me ? '#7621B0' : 'rgba(215,226,234,0.1)', color: me ? '#fff' : INK }}>
      {children}
    </div>
  )
}

function Lines({ n = 3, hot = -1 }: { n?: number; hot?: number }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className="h-1.5 rounded-full" style={{ width: `${[92, 70, 82, 55][i % 4]}%`, background: i === hot ? GRAD : LINE }} />
      ))}
    </div>
  )
}

/* ---------- Agent Devis ---------- */
const devis = [
  () => (
    <div className="flex items-center w-full max-w-[300px]">
      <Tile><Mail className="w-5 h-5" /></Tile><Flow /><Tile hot><Sparkles className="w-5 h-5" /></Tile><Flow /><Tile><FileText className="w-5 h-5" /></Tile>
    </div>
  ),
  () => (
    <div className="flex items-center gap-4 w-full max-w-[320px]">
      <Tile hot><Database className="w-5 h-5" /></Tile>
      <div className="flex flex-wrap gap-1.5">
        {[t('Devis passés', 'Past quotes'), t('Factures', 'Invoices'), t('Tarifs papier', 'Paper prices'), t('Prix du marché', 'Market prices')].map((c) => (
          <span key={c} className="rounded-full px-2.5 py-1 text-[10px] sm:text-[11px]" style={{ background: SOFT, border: `1px solid ${LINE}`, color: INK }}>{c}</span>
        ))}
      </div>
    </div>
  ),
  () => (
    <div className="w-full max-w-[520px] grid grid-cols-1 sm:grid-cols-[1fr_1.15fr] gap-4 items-center">
      <div className="hidden sm:flex flex-col gap-2">
        <Bubble>{t('Bonjour, pourriez-vous me chiffrer 1\u00a0000 flyers A5 recto verso ?', 'Hello, could you price 1,000\u00a0A5 double-sided flyers?')}</Bubble>
        <div className="flex items-center gap-2 text-[10px] sm:text-[11px]" style={{ color: 'rgba(215,226,234,0.6)' }}>
          <motion.span className="w-1.5 h-1.5 rounded-full" style={{ background: '#ff9ae8' }} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.2, repeat: Infinity }} />
          {t('Chiffrage en cours…', 'Pricing in progress…')}
        </div>
      </div>
      <motion.div className="rounded-2xl p-3 sm:p-4 flex flex-col gap-2.5" style={{ background: 'rgba(12,12,12,0.6)', border: `1px solid ${LINE}`, backdropFilter: 'blur(6px)' }}
        animate={{ y: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-xs sm:text-sm font-medium" style={{ color: INK }}><FileText className="w-4 h-4" />{t('Brouillon de devis', 'Draft quote')}</span>
          <span className="rounded-full px-2 py-0.5 text-[10px] text-white whitespace-nowrap" style={{ background: GRAD }}>{t('À valider', 'To approve')}</span>
        </div>
        <Lines n={4} hot={2} />
        <div className="flex items-center justify-between pt-1 text-[10px] sm:text-[11px]" style={{ color: 'rgba(215,226,234,0.6)' }}>
          <span>{t('5 min au lieu de 20', '5 min instead of 20')}</span>
          <span className="flex items-center gap-1" style={{ color: INK }}><Check className="w-3.5 h-3.5" />{t('Validé par le dirigeant', 'Owner approves')}</span>
        </div>
      </motion.div>
    </div>
  ),
]

/* ---------- Sophia ---------- */
const AGENTS = [
  { i: <Mail className="w-4 h-4 sm:w-5 sm:h-5" />, l: t('Emails', 'Email') },
  { i: <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />, l: t('Agenda', 'Calendar') },
  { i: <Users className="w-4 h-4 sm:w-5 sm:h-5" />, l: 'Contacts' },
  { i: <Wallet className="w-4 h-4 sm:w-5 sm:h-5" />, l: t('Dépenses', 'Expenses') },
  { i: <ListChecks className="w-4 h-4 sm:w-5 sm:h-5" />, l: t('Tâches', 'Tasks') },
]
const sophia = [
  () => (
    <div className="flex flex-col gap-2 w-full max-w-[320px]">
      <Bubble me className="self-end">{t('Cale un rendez-vous avec Paul jeudi à 10 h', 'Book a meeting with Paul on Thursday at 10')}</Bubble>
      <Bubble className="self-start flex items-center gap-1.5"><Check className="w-3.5 h-3.5" />{t('C’est dans l’agenda.', 'It’s in the calendar.')}</Bubble>
    </div>
  ),
  () => (
    <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
      {AGENTS.map((a, k) => (
        <motion.span key={a.l} animate={{ y: [0, -3, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: k * 0.2 }}>
          <Tile hot={k === 1}>{a.i}</Tile>
        </motion.span>
      ))}
    </div>
  ),
  () => (
    <div className="relative w-full max-w-[460px] aspect-[2/1]">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
        {[[20, 22], [20, 78], [100, 12], [180, 22], [180, 78]].map(([x, y], k) => (
          <line key={k} x1="100" y1="55" x2={x} y2={y} stroke="rgba(215,226,234,0.18)" strokeWidth="0.6" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {AGENTS.map((a, k) => {
        const pos = [['10%', '22%'], ['10%', '78%'], ['50%', '12%'], ['90%', '22%'], ['90%', '78%']][k]
        return (
          <div key={a.l} className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1" style={{ left: pos[0], top: pos[1] }}>
            <Tile size="w-9 h-9 sm:w-11 sm:h-11">{a.i}</Tile>
            <span className="text-[10px] sm:text-[11px]" style={{ color: 'rgba(215,226,234,0.7)' }}>{a.l}</span>
          </div>
        )
      })}
      <motion.div className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-white font-semibold text-xs sm:text-sm"
        style={{ background: 'radial-gradient(circle at 32% 28%, #ffd9f6 0%, #e04fd0 18%, #8a23b8 50%, #3a0a52 85%)', boxShadow: '0 0 40px rgba(182,0,168,0.45)' }}
        animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}>
        Sophia
      </motion.div>
    </div>
  ),
]

/* ---------- Agent LinkedIn (Alya) ---------- */
const linkedin = [
  () => (
    <div className="flex items-center w-full max-w-[320px]">
      <Bubble me className="shrink-0">{t('Prépare mon post', 'Draft my post')}</Bubble>
      <Flow />
      <div className="flex gap-1.5">
        <Tile size="w-9 h-9 sm:w-10 sm:h-10" hot><PenLine className="w-4 h-4" /></Tile>
        <Tile size="w-9 h-9 sm:w-10 sm:h-10"><CalendarDays className="w-4 h-4" /></Tile>
        <Tile size="w-9 h-9 sm:w-10 sm:h-10"><BarChart3 className="w-4 h-4" /></Tile>
      </div>
    </div>
  ),
  () => (
    <div className="flex items-center gap-3 w-full max-w-[320px]">
      <div className="flex-1 rounded-xl p-2.5" style={{ background: SOFT, border: `1px solid ${LINE}` }}><Lines n={3} /></div>
      <div className="flex flex-col gap-1.5">
        <span className="rounded-full px-3 py-1 text-[10px] sm:text-[11px] text-white flex items-center gap-1" style={{ background: GRAD }}><Check className="w-3 h-3" />{t('Valider', 'Approve')}</span>
        <span className="rounded-full px-3 py-1 text-[10px] sm:text-[11px] text-center" style={{ background: SOFT, color: INK, border: `1px solid ${LINE}` }}>{t('Modifier', 'Edit')}</span>
      </div>
    </div>
  ),
  () => (
    <div className="w-full max-w-[500px] grid grid-cols-[1.2fr_1fr] gap-4 items-center">
      <motion.div className="rounded-2xl p-3 sm:p-4 flex flex-col gap-3" style={{ background: 'rgba(12,12,12,0.6)', border: `1px solid ${LINE}` }}
        animate={{ y: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-full" style={{ background: GRAD }} />
          <div className="flex-1"><div className="h-1.5 w-1/2 rounded-full" style={{ background: LINE }} /><div className="h-1 w-1/3 rounded-full mt-1" style={{ background: SOFT }} /></div>
        </div>
        <Lines n={3} />
        <div className="hidden sm:block h-16 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(182,0,168,0.5), rgba(118,33,176,0.4) 50%, rgba(190,76,0,0.45))' }} />
        <span className="self-start rounded-full px-2 py-0.5 text-[10px] text-white" style={{ background: GRAD }}>{t('Programmé · jeudi 9 h', 'Scheduled · Thu 9am')}</span>
      </motion.div>
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 14 }).map((_, k) => (
            <span key={k} className="aspect-square rounded-md" style={{ background: [2, 4, 9, 11].includes(k) ? GRAD : SOFT }} />
          ))}
        </div>
        <div className="flex items-end gap-1 h-12 sm:h-16">
          {[30, 45, 38, 60, 52, 75, 90].map((h, k) => (
            <motion.span key={k} className="flex-1 rounded-t-md" style={{ background: k === 6 ? GRAD : 'rgba(215,226,234,0.18)' }}
              initial={{ height: '10%' }} whileInView={{ height: `${h}%` }} viewport={{ once: true }} transition={{ duration: 0.8, delay: k * 0.06 }} />
          ))}
        </div>
      </div>
    </div>
  ),
]

/* ---------- Lumisca (gauche ; les téléphones restent à droite) ---------- */
const lumisca = [
  () => (
    <div className="grid grid-cols-5 gap-1.5 w-full max-w-[260px]">
      {Array.from({ length: 10 }).map((_, k) => (
        <span key={k} className="h-5 sm:h-6 rounded-md" style={{ background: [1, 3, 6, 7].includes(k) ? GRAD : SOFT, border: `1px solid ${LINE}` }} />
      ))}
    </div>
  ),
  () => (
    <div className="flex items-center gap-3 w-full max-w-[320px]">
      <Tile hot><Bell className="w-5 h-5" /></Tile>
      <div className="flex flex-col gap-1.5">
        <Bubble>{t('Ça fait un moment ! Un créneau la semaine prochaine ?', 'It’s been a while! A slot next week?')}</Bubble>
        <span className="flex gap-0.5 text-[#ffb36b]">{[0, 1, 2, 3, 4].map((k) => <Star key={k} className="w-3 h-3 fill-current" />)}</span>
      </div>
    </div>
  ),
]

const ART: Record<string, { labels: string[]; parts: (() => ReactNode)[] }> = {
  '/projets/agent-devis': { labels: [t('Mail → devis', 'Email → quote'), t('Mémoire métier', 'Business memory'), t('Brouillon à valider', 'Draft to approve')], parts: devis },
  '/projets/sophia': { labels: ['Sophia', t('Agents spécialisés', 'Specialised agents'), t('Un agent qui répartit', 'One agent dispatches')], parts: sophia },
  '/projets/linkedin': { labels: [t('Demande → actions', 'Request → actions'), t('Validation humaine', 'Human approval'), t('Publier, programmer, mesurer', 'Write, schedule, measure')], parts: linkedin },
  '/projets/lumisca': { labels: [t('Réservation en ligne', 'Online booking'), t('Relance & avis Google', 'Win-back & Google reviews')], parts: lumisca },
}

export function hasArt(link: string | undefined, i: number) {
  return !!link && !!ART[link] && i < ART[link].parts.length
}

const IMAGES: Record<string, (string | undefined)[]> = {
  '/projets/sophia': ['/sophia-banner.webp'],
}

export function ProjectArt({ link, i, className, style }: { link: string; i: number; className?: string; style?: CSSProperties }) {
  const a = ART[link]
  const img = IMAGES[link]?.[i]
  if (img)
    return (
      <div className={`relative overflow-hidden ${className ?? ''}`} style={{ background: '#c3c8d0', ...style }}>
        <img src={img} alt={t('Sophia, l’assistante IA', 'Sophia, the AI assistant')} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <span className="absolute left-4 bottom-3 sm:left-5 sm:bottom-4 rounded-full px-3 py-1 uppercase tracking-wider font-medium text-[10px] sm:text-xs text-white" style={{ background: 'rgba(12,12,12,0.55)', backdropFilter: 'blur(4px)' }}>{a.labels[i]}</span>
      </div>
    )
  const Part = a.parts[i]
  return <Panel label={a.labels[i]} v={i} className={className} style={style}><Part /></Panel>
}
