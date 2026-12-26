import FadeIn from '../components/FadeIn'
import { t, isEn } from '../i18n'

type Item = { name: string; category: string; desc: string; clients?: string; metrics?: string[]; metricsNote?: string }

const ITEMS: Item[] = [
  {
    name: t('App Proximité', 'Proximité field app'),
    category: t('Mobile · Application métier', 'Mobile · Business app'),
    desc: t(
      "Application mobile pour les équipes de proximité des bailleurs sociaux : tableau de bord du patrimoine, création de réclamations avec photos sur les parties communes ou privatives, et synchronisation avec l'ERP pour éviter toute ressaisie.",
      'Mobile app for social housing field teams: a property dashboard, complaints logged with photos for shared or private areas, and sync with the ERP so nothing is typed twice.',
    ),
    clients: t('Utilisée notamment par Habitat Sud Atlantique', 'Used by Habitat Sud Atlantique, among others'),
    metrics: isEn ? ['−60% data-entry time', '3× faster handling', '500+ users'] : ['−60 % de temps de saisie', 'Traitement 3× plus rapide', '+500 utilisateurs'],
    metricsNote: t('Chiffres communiqués par Aareon sur un site pilote', 'Figures reported by Aareon for a pilot site'),
  },
  {
    name: t('Refonte ERP Next Gen', 'ERP Next Gen redesign'),
    category: t('ERP · Produit métier', 'ERP · Business product'),
    desc: t(
      "Refonte UX/UI d'un ERP utilisé par les gestionnaires des Offices HLM : audit des parcours, simplification de la gestion locative et des interventions, nouvelle architecture de l'information.",
      'UX/UI redesign of an ERP used by social housing managers: journey audit, simpler tenancy and maintenance workflows, a new information architecture.',
    ),
  },
  {
    name: t('Borne Locataire', 'Tenant kiosk'),
    category: t('Borne · Accessibilité', 'Kiosk · Accessibility'),
    desc: t(
      'Borne en libre-service en agence : impression et scan de documents (quittances, attestations), paiement du loyer par carte bancaire, création et suivi de réclamations. Pensée pour les personnes à mobilité réduite et les seniors, chaque démarche se fait en 2 à 3 actions, pour lutter contre l’exclusion numérique et libérer du temps aux équipes.',
      'Self-service kiosk in branch offices: print and scan documents (rent receipts, certificates), pay rent by card, log and track complaints. Designed for people with reduced mobility and seniors, every task takes 2 to 3 steps, to fight digital exclusion and free up staff time.',
    ),
    clients: t('Déployée notamment chez Gennevilliers Habitat et Ophéa', 'Deployed at Gennevilliers Habitat and Ophéa, among others'),
  },
]

export default function AareonSection() {
  return (
    <section id="experience" className="px-5 sm:px-8 md:px-10 pt-24 sm:pt-32 md:pt-40 pb-28 sm:pb-32 md:pb-40 flex flex-col items-center gap-12 sm:gap-16" style={{ background: '#0C0C0C' }}>
      <div className="flex flex-col items-center gap-6 sm:gap-8">
        <FadeIn as="h2" y={40} className="hero-heading font-black uppercase leading-none tracking-tight text-center" style={{ fontSize: 'clamp(2.6rem, 10vw, 140px)' }}>
          {t("Avant l'IA", 'Before AI')}
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="text-[#D7E2EA] font-light text-center leading-relaxed max-w-[720px]" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.3rem)' }}>
            {t(
              "Chez Aareon, je suis passé du développement front-end à l'UX, sur les logiciels des bailleurs sociaux. C'est là que j'ai appris à concevoir pour des utilisateurs non techniques, avec de vraies contraintes métier.",
              'At Aareon I moved from front-end development to UX, building software for social housing providers. That is where I learned to design for non-technical users under real business constraints.',
            )}
          </p>
        </FadeIn>
      </div>

      <div className="w-full max-w-6xl grid gap-4 sm:gap-6 md:grid-cols-3">
        {ITEMS.map((it, i) => (
          <FadeIn key={it.name} delay={i * 0.1} className="rounded-[28px] sm:rounded-[36px] border-2 border-[#D7E2EA]/80 p-6 sm:p-8 flex flex-col gap-4">
            <span className="text-[#D7E2EA]/60 font-light uppercase tracking-widest text-xs sm:text-sm">{it.category}</span>
            <h3 className="text-[#D7E2EA] font-medium uppercase leading-tight" style={{ fontSize: 'clamp(1.1rem, 1.9vw, 1.7rem)' }}>{it.name}</h3>
            <p className="text-[#D7E2EA]/70 font-light leading-relaxed" style={{ fontSize: 'clamp(0.85rem, 1.15vw, 1.05rem)' }}>{it.desc}</p>
            {it.clients && <p className="text-[#D7E2EA]/50 font-light italic text-xs sm:text-sm">{it.clients}</p>}
            {it.metrics && (
              <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                {it.metrics.map((m) => (
                  <li key={m} className="rounded-full text-white text-xs sm:text-sm px-3 py-1 uppercase tracking-wider"
                    style={{ background: 'linear-gradient(123deg, #18011F 7%, #B600A8 45%, #7621B0 100%)' }}>{m}</li>
                ))}
              </ul>
            )}
            {it.metricsNote && <p className="text-[#D7E2EA]/60 font-light text-xs sm:text-sm">{it.metricsNote}</p>}
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.2}>
        <p className="text-[#D7E2EA] font-light text-center leading-relaxed max-w-[760px]" style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.2rem)' }}>
          <span className="font-medium uppercase tracking-wider">{t('Ce que ça change pour mes projets IA : ', 'What it means for my AI projects: ')}</span>
          {t(
            "je pars du terrain et des utilisateurs, pas de la technologie. Un agent IA n'est utile que si l'équipe l'adopte.",
            'I start from the field and the users, not from the technology. An AI agent is only useful if the team actually adopts it.',
          )}
        </p>
      </FadeIn>
    </section>
  )
}
