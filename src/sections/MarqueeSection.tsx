import { useEffect, useRef, useState } from 'react'
import { MockPanel, type MockKind } from '../components/Visuals'
import { t } from '../i18n'

const TILES: { kind: MockKind; label: string; sub: string }[] = [
  { kind: 'flow', label: t("Automatisations", "Automations"), sub: t("Des tâches qui s’enchaînent seules", "Tasks that run on their own") },
  { kind: 'chat', label: t("Agent Devis", "Quote Agent"), sub: t("Industrie graphique", "Printing industry") },
  { kind: 'rag', label: t("IA sur vos documents", "AI on your documents"), sub: t("Réponses sourcées", "Answers with sources") },
  { kind: 'dashboard', label: t("App Proximité", "Field app"), sub: t("Aareon · −60 % de saisie", "Aareon · −60% data entry") },
  { kind: 'calendar', label: t("Lumisca", "Lumisca"), sub: t("SaaS RDV beauté", "Beauty booking SaaS") },
  { kind: 'code', label: t("Sophia", "Sophia"), sub: t("Assistante multi-agents", "Multi-agent assistant") },
  { kind: 'wire', label: t("ERP Next Gen", "ERP Next Gen"), sub: t("Refonte UX · Aareon", "UX redesign · Aareon") },
  { kind: 'mobile', label: t("Borne Locataire", "Tenant kiosk"), sub: t("Accessibilité", "Accessibility") },
  { kind: 'flow', label: t("Agent Email", "Email Agent"), sub: t("Tri et réponses", "Sorting and replies") },
  { kind: 'rag', label: t("Statistiques LinkedIn", "LinkedIn analytics"), sub: t("Diagnostic par l’agent", "Insights from the agent") },
  { kind: 'chat', label: t("Agent LinkedIn", "LinkedIn Agent"), sub: t("Copilote marketing", "Marketing copilot") },
  { kind: 'rag', label: t("Base de connaissances", "Knowledge base"), sub: t("FAQ · process · offres", "FAQ · processes · offers") },
  { kind: 'wire', label: t("Design System", "Design System"), sub: t("Tokens & composants", "Tokens & components") },
  { kind: 'code', label: t("Première version", "First version"), sub: t("En quelques jours", "In a few days") },
  { kind: 'calendar', label: t("Agent Agenda", "Calendar Agent"), sub: t("Google Calendar", "Google Calendar") },
  { kind: 'mobile', label: t("Prototype", "Prototype"), sub: t("Figma → code", "Figma → code") },
  { kind: 'flow', label: t("Relance clients", "Client win-back"), sub: t("Lumisca", "Lumisca") },
  { kind: 'wire', label: t("Audit IA", "AI audit"), sub: t("Où l’IA fait gagner du temps", "Where AI saves time") },
  { kind: 'chat', label: t("Assistant métier", "Business assistant"), sub: t("Un expert par fonction", "One expert per function") },
  { kind: 'wire', label: t("Cahier des charges", "Product spec"), sub: t("Cadrage produit", "Product scoping") },
  { kind: 'rag', label: t("Mémoire partagée", "Shared memory"), sub: t("Les agents se passent le contexte", "Agents pass context along") },
]

function Row({ tiles, transform, offsetIndex }: { tiles: typeof TILES; transform: string; offsetIndex: number }) {
  const tripled = [...tiles, ...tiles, ...tiles]
  return (
    <div className="flex gap-3 w-max" style={{ transform, willChange: 'transform' }}>
      {tripled.map((t, i) => (
        <MockPanel key={i} kind={t.kind} label={t.label} sub={t.sub} variant={i + offsetIndex}
          className="rounded-2xl shrink-0 w-[300px] h-[195px] sm:w-[420px] sm:h-[270px]" />
      ))}
    </div>
  )
}

export default function MarqueeSection() {
  const ref = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const sectionTop = el.getBoundingClientRect().top + window.scrollY
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section ref={ref} className="pt-24 sm:pt-32 md:pt-40 pb-10 flex flex-col gap-3 overflow-hidden" style={{ background: '#0C0C0C' }}>
      <div className="-ml-[600px]"><Row tiles={TILES.slice(0, 11)} offsetIndex={0} transform={`translateX(${offset - 200}px)`} /></div>
      <div><Row tiles={TILES.slice(11)} offsetIndex={1} transform={`translateX(${-(offset - 200)}px)`} /></div>
    </section>
  )
}
