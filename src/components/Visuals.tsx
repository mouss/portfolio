// Visuels générés en CSS/SVG — remplaçables par de vraies captures d'écran.
import type { CSSProperties } from 'react'
import { t, isEn } from '../i18n'

const C = { ink: '#D7E2EA', mute: 'rgba(215,226,234,0.35)', line: 'rgba(215,226,234,0.18)' }

/* ── Sphère / orbe "3D" (placeholder portrait) ───────────────── */
export function Orb({ size = '100%' }: { size?: string }) {
  return (
    <div className="relative aspect-square" style={{ width: size }}>
      <div className="absolute inset-[6%] rounded-full" style={{
        background: 'radial-gradient(circle at 32% 28%, #ffd9f6 0%, #e04fd0 14%, #8a23b8 42%, #3a0a52 70%, #120318 100%)',
        boxShadow: '0 40px 120px rgba(182,0,168,0.35), inset -30px -40px 80px rgba(0,0,0,0.55), inset 20px 20px 60px rgba(255,140,60,0.25)',
      }} />
      <div className="absolute inset-0 rounded-full" style={{
        border: '2px solid rgba(215,226,234,0.25)', transform: 'rotateX(72deg) rotateZ(-18deg)',
        boxShadow: '0 0 30px rgba(190,76,0,0.35)',
      }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-black text-white/90 tracking-tight" style={{ fontSize: 'clamp(3rem, 9vw, 8rem)', textShadow: '0 8px 30px rgba(0,0,0,0.4)' }}>MD</span>
      </div>
    </div>
  )
}

/* ── Formes 3D décoratives (section À propos) ──────────────── */
export function Sphere({ className }: { className?: string }) {
  return <div className={`aspect-square rounded-full ${className ?? ''}`} style={{
    background: 'radial-gradient(circle at 30% 28%, #ffffff 0%, #BBCCD7 18%, #646973 55%, #1b1d21 100%)',
    boxShadow: 'inset -14px -18px 40px rgba(0,0,0,0.6), 0 30px 60px rgba(0,0,0,0.5)',
  }} />
}
export function Torus({ className }: { className?: string }) {
  return <div className={`aspect-square rounded-full ${className ?? ''}`} style={{
    background: 'radial-gradient(circle, transparent 34%, #3a0a52 35%, #B600A8 48%, #ff9a5c 54%, #7621B0 64%, #18011F 70%, transparent 71%)',
    transform: 'rotateX(55deg) rotateZ(20deg)', filter: 'drop-shadow(0 20px 30px rgba(182,0,168,0.35))',
  }} />
}
export function Cube({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={{ filter: 'drop-shadow(0 24px 30px rgba(182,0,168,0.3))', transform: 'rotate(-8deg)' }}>
      <defs>
        <linearGradient id="cTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb27a" /><stop offset="1" stopColor="#B600A8" /></linearGradient>
        <linearGradient id="cL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#BE4C00" /><stop offset="1" stopColor="#7621B0" /></linearGradient>
        <linearGradient id="cR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7621B0" /><stop offset="1" stopColor="#18011F" /></linearGradient>
      </defs>
      <path d="M50 8 L88 28 L50 48 L12 28 Z" fill="url(#cTop)" />
      <path d="M12 28 L50 48 L50 92 L12 72 Z" fill="url(#cL)" />
      <path d="M88 28 L50 48 L50 92 L88 72 Z" fill="url(#cR)" />
    </svg>
  )
}
export function Capsule({ className }: { className?: string }) {
  return <div className={`${className ?? ''}`} style={{
    aspectRatio: '1 / 2.1', borderRadius: 999, transform: 'rotate(-35deg)',
    background: 'linear-gradient(90deg, #1b1d21 0%, #646973 30%, #e6eef3 48%, #8b929c 70%, #1b1d21 100%)',
    boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
  }} />
}

/* ── Mini-maquettes (marquee + cartes projets) ──────────────── */
export type MockKind = 'flow' | 'chat' | 'post' | 'dashboard' | 'rag' | 'code' | 'wire' | 'mobile' | 'calendar' | 'quote'

function Flow() {
  const nodes = [[30, 60], [130, 30], [130, 95], [235, 60], [335, 30], [335, 95]]
  const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]]
  return (
    <svg viewBox="0 0 390 140" className="w-full">
      {edges.map(([a, b], i) => (
        <path key={i} d={`M${nodes[a][0] + 22} ${nodes[a][1]} C ${nodes[a][0] + 70} ${nodes[a][1]}, ${nodes[b][0] - 48} ${nodes[b][1]}, ${nodes[b][0] - 22} ${nodes[b][1]}`} stroke={C.mute} strokeWidth="2" fill="none" />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 22} y={y - 18} width="44" height="36" rx="10" fill={i === 3 ? '#B600A8' : 'rgba(215,226,234,0.1)'} stroke={i === 3 ? '#ff9a5c' : C.line} />
          <circle cx={x} cy={y} r="5" fill={i === 3 ? '#fff' : C.ink} opacity={i === 3 ? 1 : 0.6} />
        </g>
      ))}
    </svg>
  )
}
const QUOTE_CHAT = [
  t('Prépare le devis pour Martin & Fils', 'Prepare the quote for Martin & Sons'),
  t("C'est fait : 3 lignes, remise client appliquée. Je l'envoie ?", 'Done: 3 line items, client discount applied. Shall I send it?'),
  t('Oui, et planifie une relance J+3', 'Yes, and schedule a follow-up in 3 days'),
]
const POST_CHAT = [
  t('Prépare un post sur ma semaine', 'Draft a post about my week'),
  t('Brouillon prêt. Je le programme jeudi à 9 h ?', 'Draft ready. Shall I schedule it for Thursday at 9 am?'),
  t('Oui, je valide', 'Yes, approved'),
]
function QuoteChat() {
  return <Chat lines={QUOTE_CHAT} />
}
function PostChat() {
  return <Chat lines={POST_CHAT} />
}
function Chat({ lines }: { lines: string[] }) {
  return (
    <div className="flex flex-col gap-2 w-full px-2">
      <div className="self-end rounded-2xl rounded-br-sm px-3 py-2 text-[11px] text-white" style={{ background: '#7621B0' }}>{lines[0]}</div>
      <div className="self-start rounded-2xl rounded-bl-sm px-3 py-2 text-[11px] max-w-[80%]" style={{ background: 'rgba(215,226,234,0.1)', color: C.ink }}>{lines[1]}</div>
      <div className="self-end rounded-2xl rounded-br-sm px-3 py-2 text-[11px] text-white" style={{ background: '#7621B0' }}>{lines[2]}</div>
    </div>
  )
}
function Dashboard() {
  const bars = [40, 62, 48, 80, 66, 92, 74]
  return (
    <div className="w-full flex gap-3 px-2">
      <div className="flex flex-col gap-2 w-1/3">
        {['−60 %', '3×', '+500'].map((k) => (
          <div key={k} className="rounded-xl px-2 py-1.5" style={{ background: 'rgba(215,226,234,0.08)' }}>
            <div className="text-[15px] font-semibold" style={{ color: C.ink }}>{k}</div>
            <div className="h-1 w-2/3 rounded mt-1" style={{ background: C.line }} />
          </div>
        ))}
      </div>
      <div className="flex-1 flex items-end gap-1.5 h-[110px]">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t-md" style={{ height: `${h}%`, background: i === 5 ? 'linear-gradient(#ff9a5c,#B600A8)' : 'rgba(215,226,234,0.18)' }} />
        ))}
      </div>
    </div>
  )
}
function Rag() {
  return (
    <div className="w-full flex items-center justify-center gap-3">
      {[0, 1, 2].map((i) => (
        <div key={i} className="w-[70px] h-[92px] rounded-lg p-2 flex flex-col gap-1.5" style={{ background: 'rgba(215,226,234,0.08)', border: `1px solid ${C.line}`, transform: `rotate(${(i - 1) * 6}deg)` }}>
          {[90, 70, 80, 50, 75].map((w, j) => <div key={j} className="h-1 rounded" style={{ width: `${w}%`, background: j === 2 && i === 1 ? '#ff9a5c' : C.line }} />)}
        </div>
      ))}
      <div className="text-xl" style={{ color: C.mute }}>→</div>
      <div className="w-14 h-14 shrink-0 rounded-full" style={{ background: 'radial-gradient(circle at 30% 30%, #e04fd0, #3a0a52)' }} />
    </div>
  )
}
function Code() {
  const lines = [
    ['const', ' agent = ', 'createAgent', '({'],
    ['  tools', ': [gmail, airtable, ', 'calendar', '],'],
    ['  memory', ': ', 'shared', ','],
    ['  rag', ': companyBrain,'],
    ['})'],
  ]
  const colors = ['#ff9a5c', C.ink, '#e04fd0', C.ink]
  return (
    <pre className="text-[11px] leading-5 font-mono w-full px-3">
      {lines.map((l, i) => <div key={i}>{l.map((t, j) => <span key={j} style={{ color: colors[j % 4] }}>{t}</span>)}</div>)}
    </pre>
  )
}
function Wire() {
  return (
    <div className="w-full grid grid-cols-3 gap-2 px-2 h-[120px]">
      <div className="rounded-lg col-span-1 row-span-2 p-2 flex flex-col gap-1.5" style={{ background: 'rgba(215,226,234,0.08)' }}>
        {[0, 1, 2, 3].map((i) => <div key={i} className="h-1.5 rounded" style={{ background: i === 1 ? '#B600A8' : C.line }} />)}
      </div>
      <div className="rounded-lg col-span-2" style={{ background: 'rgba(215,226,234,0.12)', border: `1px dashed ${C.mute}` }} />
      <div className="rounded-lg" style={{ background: 'rgba(215,226,234,0.08)' }} />
      <div className="rounded-lg" style={{ background: 'linear-gradient(135deg,#7621B0,#BE4C00)' }} />
    </div>
  )
}
function Mobile() {
  return (
    <div className="w-full flex justify-center gap-4">
      {[0, 1].map((i) => (
        <div key={i} className="w-[72px] h-[130px] rounded-[16px] p-1.5 flex flex-col gap-1.5" style={{ border: `2px solid ${C.mute}`, background: 'rgba(12,12,12,0.4)' }}>
          <div className="h-8 rounded-lg" style={{ background: i ? 'linear-gradient(135deg,#7621B0,#BE4C00)' : 'rgba(215,226,234,0.12)' }} />
          {[0, 1, 2].map((j) => <div key={j} className="h-3 rounded" style={{ background: C.line }} />)}
          <div className="mt-auto h-4 rounded-full" style={{ background: '#B600A8' }} />
        </div>
      ))}
    </div>
  )
}
function Calendar() {
  return (
    <div className="w-full grid grid-cols-7 gap-1 px-2">
      {Array.from({ length: 21 }).map((_, i) => (
        <div key={i} className="h-8 rounded-md" style={{ background: [3, 9, 10, 16].includes(i) ? (i === 9 ? 'linear-gradient(135deg,#B600A8,#BE4C00)' : 'rgba(118,33,176,0.55)') : 'rgba(215,226,234,0.07)' }} />
      ))}
    </div>
  )
}

function Quote() {
  const rows = isEn
    ? [['Flyers A5 · 135 g', '1,000'], ['Double-sided', ''], ['Market (Print.com)', '']]
    : [['Flyers A5 · 135 g', '1 000 ex.'], ['Recto/verso', ''], ['Marché (Print.com)', '']]
  const bars = [[70, 'Votre prix', 'Your price'], [86, 'Marché', 'Market'], [42, 'Coût', 'Cost']] as const
  return (
    <div className="w-full flex gap-3 px-2">
      <div className="flex flex-col gap-1.5 w-1/2">
        {rows.map(([a, b]) => (
          <div key={a} className="rounded-xl px-2 py-1.5 flex justify-between gap-2" style={{ background: 'rgba(215,226,234,0.08)' }}>
            <span className="text-[11px]" style={{ color: C.ink }}>{a}</span>
            <span className="text-[11px]" style={{ color: C.mute }}>{b}</span>
          </div>
        ))}
        <span className="self-start rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider text-white" style={{ background: 'linear-gradient(90deg,#B600A8,#7621B0)' }}>{isEn ? 'To approve' : 'À valider'}</span>
      </div>
      <div className="flex-1 flex items-end gap-2 h-[110px]">
        {bars.map(([h, fr, en], i) => (
          <div key={fr} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
            <div className="w-full rounded-t-md" style={{ height: `${h}%`, background: i === 0 ? 'linear-gradient(#ff9a5c,#B600A8)' : 'rgba(215,226,234,0.18)' }} />
            <span className="text-[9px] uppercase tracking-wider" style={{ color: C.mute }}>{isEn ? en : fr}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const MAP: Record<MockKind, () => JSX.Element> = { flow: Flow, chat: QuoteChat, post: PostChat, dashboard: Dashboard, rag: Rag, code: Code, wire: Wire, mobile: Mobile, calendar: Calendar, quote: Quote }

const BGS = [
  'linear-gradient(140deg, #18011F 0%, #2a0b3d 55%, #12131a 100%)',
  'linear-gradient(140deg, #14161b 0%, #1e2129 60%, #2b1408 100%)',
  'linear-gradient(140deg, #1a0a22 0%, #121418 50%, #0f1a22 100%)',
]

export function MockPanel({ kind, label, sub, variant = 0, className, style }: { kind: MockKind; label?: string; sub?: string; variant?: number; className?: string; style?: CSSProperties }) {
  const Inner = MAP[kind]
  return (
    <div className={`relative overflow-hidden flex flex-col ${className ?? ''}`} style={{ background: BGS[variant % BGS.length], border: '1px solid rgba(215,226,234,0.08)', ...style }}>
      <div className="flex-1 flex items-center justify-center p-4 min-h-0"><Inner /></div>
      {label && (
        <div className="px-5 pb-4 flex items-baseline justify-between gap-3">
          <span className="uppercase tracking-wider font-medium text-sm" style={{ color: C.ink }}>{label}</span>
          {sub && <span className="text-xs font-light truncate" style={{ color: C.mute }}>{sub}</span>}
        </div>
      )}
    </div>
  )
}
