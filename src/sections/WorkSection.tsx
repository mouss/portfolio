import { CalendarDays } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import { ContactButton } from '../components/Buttons'
import { CONTACT, AVAILABILITY } from '../config'
import { t, isEn } from '../i18n'

const FORMATS_FR = [
  { name: 'Audit IA', kind: 'Court · ciblé', desc: "Cartographie de vos process, repérage des tâches où l'IA fait vraiment gagner du temps, et plan d'action priorisé." },
  { name: 'Quick win', kind: 'Quelques jours', desc: 'Une première automatisation ou un premier agent en production sur un irritant précis, pour prouver la valeur vite.' },
  { name: 'Projet cadré', kind: 'Forfait par jalons', desc: "Un agent IA, une automatisation ou un MVP complet, du cahier des charges à la mise en production." },
  { name: 'Mission longue', kind: 'Régie', desc: 'Intégré à votre équipe produit ou tech, en méthode Agile, pour construire et fiabiliser dans la durée.' },
]
const FORMATS_EN = [
  { name: 'AI audit', kind: 'Short · focused', desc: 'Map your processes, find the tasks where AI genuinely saves time, and get a prioritised action plan.' },
  { name: 'Quick win', kind: 'A few days', desc: 'A first automation or agent in production on one specific pain point, to prove the value fast.' },
  { name: 'Scoped project', kind: 'Fixed price, milestones', desc: 'A complete AI agent, automation or MVP, from specification to production.' },
  { name: 'Long-term mission', kind: 'Time & materials', desc: 'Embedded in your product or tech team, Agile, to build and harden over time.' },
]
const STEPS_FR = [
  { name: 'Découverte', desc: 'Vos objectifs, vos utilisateurs, vos outils et vos contraintes. On repère les tâches répétitives qui coûtent le plus.' },
  { name: 'Cadrage', desc: "Périmètre, indicateurs de succès, architecture et coûts de fonctionnement : un plan clair avant d'écrire une ligne." },
  { name: 'Construction', desc: 'Agents, workflows et MVP en itérations courtes, avec des démos régulières sur vos vraies données.' },
  { name: 'Livraison & suivi', desc: "Tests, gestion des erreurs, documentation et formation de l'équipe, jusqu'à l'usage réel." },
]
const STEPS_EN = [
  { name: 'Discovery', desc: 'Your goals, users, tools and constraints. We find the repetitive tasks that cost you the most.' },
  { name: 'Scoping', desc: 'Scope, success metrics, architecture and running costs: a clear plan before a single line is written.' },
  { name: 'Build', desc: 'Agents, workflows and MVPs in short iterations, with regular demos on your real data.' },
  { name: 'Delivery & follow-up', desc: 'Testing, error handling, documentation and team training, all the way to real use.' },
]

export default function WorkSection() {
  const formats = isEn ? FORMATS_EN : FORMATS_FR
  const steps = isEn ? STEPS_EN : STEPS_FR
  return (
    <section id="work" className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 pb-32 sm:pb-36 md:pb-44">
      <FadeIn as="h2" y={40} className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-6 sm:mb-8" style={{ fontSize: 'clamp(2.6rem, 10vw, 140px)' }}>
        {t('Travailler avec moi', 'Work with me')}
      </FadeIn>
      <FadeIn delay={0.1} className="flex justify-center mb-16 sm:mb-20">
        <p className="text-[#0C0C0C]/70 font-light text-center uppercase tracking-wider" style={{ fontSize: 'clamp(0.8rem, 1.4vw, 1.1rem)' }}>
          {t(`Freelance · Sur site en Île-de-France ou à distance · ${AVAILABILITY.fr}`, `Freelance · On site in the Paris area or remote · ${AVAILABILITY.en}`)}
        </p>
      </FadeIn>

      <div className="max-w-6xl mx-auto grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-20 sm:mb-28">
        {formats.map((f, i) => (
          <FadeIn key={f.name} delay={i * 0.08} className="rounded-[28px] border-2 border-[#0C0C0C] p-6 sm:p-7 flex flex-col gap-3 text-[#0C0C0C]">
            <span className="uppercase tracking-widest text-xs opacity-60">{f.kind}</span>
            <h3 className="font-medium uppercase leading-tight" style={{ fontSize: 'clamp(1.1rem, 1.7vw, 1.5rem)' }}>{f.name}</h3>
            <p className="font-light leading-relaxed opacity-70" style={{ fontSize: 'clamp(0.85rem, 1.1vw, 1rem)' }}>{f.desc}</p>
          </FadeIn>
        ))}
      </div>

      <FadeIn as="h3" y={30} className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-10 sm:mb-14" style={{ fontSize: 'clamp(1.8rem, 5vw, 64px)' }}>
        {t('Ma méthode', 'How I work')}
      </FadeIn>
      <div className="max-w-5xl mx-auto mb-16 sm:mb-20">
        {steps.map((s, i) => (
          <FadeIn key={s.name} delay={i * 0.08}
            className="flex items-center gap-6 sm:gap-10 py-6 sm:py-8"
            style={{ borderTop: i === 0 ? 'none' : '1px solid rgba(12, 12, 12, 0.15)' }}>
            <span className="font-black text-[#0C0C0C] leading-none shrink-0" style={{ fontSize: 'clamp(2.2rem, 6vw, 88px)' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-1 text-[#0C0C0C]">
              <h4 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.6rem)' }}>{s.name}</h4>
              <p className="font-light leading-relaxed max-w-2xl opacity-60" style={{ fontSize: 'clamp(0.85rem, 1.3vw, 1.1rem)' }}>{s.desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.1} className="flex flex-wrap items-center justify-center gap-4">
        <ContactButton label={t('Parlons de votre projet', "Let's talk about your project")} />
        {CONTACT.booking && (
          <a href={CONTACT.booking} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-[#0C0C0C] text-[#0C0C0C] font-medium uppercase tracking-widest px-6 py-3 text-xs sm:text-sm md:text-base hover:bg-[#0C0C0C]/5 transition-colors">
            <CalendarDays className="w-4 h-4" /> {t('Réserver un appel', 'Book a call')}
          </a>
        )}
      </FadeIn>
    </section>
  )
}
