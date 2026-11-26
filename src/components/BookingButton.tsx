import { useEffect } from 'react'
import { CalendarDays } from 'lucide-react'
import { CONTACT } from '../config'
import { t, isEn } from '../i18n'

// Calendrier Cal.com auto-hébergé (rdv.lumiodigital.fr) ouvert en fenêtre par son script officiel.
const NAMESPACE = 'booking'

type CalFn = ((...args: unknown[]) => void) & { loaded?: boolean; ns: Record<string, (...args: unknown[]) => void>; q: unknown[] }
declare global { interface Window { Cal?: CalFn } }

function parse(url: string) {
  const u = new URL(url)
  return { origin: u.origin, calLink: u.pathname.replace(/^\/+|\/+$/g, '') }
}

// Snippet d'intégration officiel de Cal.com, réécrit en TypeScript : charge embed.js une seule fois
function loadCal(origin: string) {
  if (window.Cal?.ns?.[NAMESPACE]) return
  const w = window as unknown as { Cal?: CalFn }
  const push = (api: { q: unknown[] }, args: unknown) => { api.q.push(args) }
  if (!w.Cal) {
    const cal = function (...args: unknown[]) {
      const self = w.Cal as CalFn
      if (!self.loaded) {
        self.ns = {}
        self.q = self.q || []
        const s = document.createElement('script')
        s.src = `${origin}/embed/embed.js`
        s.async = true
        document.head.appendChild(s)
        self.loaded = true
      }
      if (args[0] === 'init') {
        const api = function (...a: unknown[]) { push(api as unknown as { q: unknown[] }, a) } as unknown as { q: unknown[] }
        api.q = []
        const namespace = args[1]
        if (typeof namespace === 'string') {
          self.ns[namespace] = self.ns[namespace] || (api as unknown as (...a: unknown[]) => void)
          push(self.ns[namespace] as unknown as { q: unknown[] }, args)
          push(self, ['initNamespace', namespace])
        } else push(self, args)
        return
      }
      push(self, args)
    } as CalFn
    cal.q = []
    cal.ns = {}
    w.Cal = cal
  }
  w.Cal!('init', NAMESPACE, { origin })
  w.Cal!.ns[NAMESPACE]('ui', { theme: 'dark', layout: 'month_view', hideEventTypeDetails: false })
}

/** Bouton « Réserver un appel » : ouvre le calendrier en fenêtre ; sans JavaScript, le lien mène à la page de réservation. */
export default function BookingButton({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const booking = CONTACT.booking

  // Précharge le script quand la page est inactive, pour que la fenêtre s'ouvre vite
  useEffect(() => {
    if (!booking) return
    const { origin } = parse(booking)
    const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback
    if (idle) idle(() => loadCal(origin))
    else setTimeout(() => loadCal(origin), 1500)
  }, [booking])

  if (!booking) return null
  const { origin, calLink } = parse(booking)
  const color = tone === 'light'
    ? 'border-[#0C0C0C] text-[#0C0C0C] hover:bg-[#0C0C0C]/5'
    : 'border-[#D7E2EA] text-[#D7E2EA] hover:bg-[#D7E2EA]/10'

  const open = (e: React.MouseEvent) => {
    e.preventDefault()
    loadCal(origin)
    window.Cal!.ns[NAMESPACE]('modal', {
      calLink,
      config: { layout: 'month_view', theme: 'dark', ...(isEn ? { locale: 'en' } : {}) },
    })
  }

  return (
    <a href={booking} target="_blank" rel="noreferrer" aria-haspopup="dialog" onClick={open}
      className={`inline-flex items-center gap-2 rounded-full border-2 font-medium uppercase tracking-widest px-6 py-3 text-xs sm:text-sm md:text-base transition-colors ${color}`}>
      <CalendarDays className="w-4 h-4" /> {t('Réserver un appel', 'Book a call')}
    </a>
  )
}
