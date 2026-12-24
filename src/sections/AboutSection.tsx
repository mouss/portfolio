import FadeIn from '../components/FadeIn'
import AnimatedText from '../components/AnimatedText'
import { ContactButton } from '../components/Buttons'
import { Sphere, Torus, Cube, Capsule } from '../components/Visuals'
import { t } from '../i18n'

const TEXT_FR =
  "8 ans chez Aareon, du front-end à l'UX, sur des logiciels métier. En 2026, j'ai créé Lumio Digital et mis en production un agent IA de devis chez un imprimeur, avant même ma formation Product Builder IA chez Jedha. Je l'ai ensuite enrichi d'un RAG sur l'historique de ses devis et factures. Il s'en sert toujours. J'ai aussi lancé seul Lumisca, un SaaS en ligne."

const TEXT_EN =
  "Eight years at Aareon, from front-end to UX, building business software. In 2026 I founded Lumio Digital and put an AI quoting agent into production at a print shop, before I even started Jedha's AI Product Builder programme. I then added RAG over its past quotes and invoices. The owner still uses it. I also launched Lumisca, a live SaaS, on my own."

const TEXT = t(TEXT_FR, TEXT_EN)

const SOFT_SKILLS = [
  t('Écoute et co-conception', 'Listening & co-design'),
  t('Autonomie et sens du résultat', 'Autonomy & results-driven'),
  t('Intégration rapide', 'Quick to onboard'),
]

export default function AboutSection() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden">
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[90px] sm:w-[130px] md:w-[180px]">
        <Sphere className="w-full" />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} y={0} duration={0.9} className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[90px] sm:w-[130px] md:w-[170px]">
        <Cube className="w-full" />
      </FadeIn>
      <FadeIn delay={0.15} x={80} y={0} duration={0.9} className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[110px] sm:w-[150px] md:w-[200px]">
        <Torus className="w-full" />
      </FadeIn>
      <FadeIn delay={0.3} x={80} y={0} duration={0.9} className="absolute bottom-[8%] right-[6%] sm:right-[8%] md:right-[12%] w-[45px] sm:w-[60px] md:w-[80px]">
        <Capsule className="w-full" />
      </FadeIn>

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn as="h2" delay={0} y={40} className="hero-heading font-black uppercase leading-none tracking-tight text-center" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
            {t('À propos', 'About')}
          </FadeIn>
          <AnimatedText text={TEXT} className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[600px]" style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }} />
          <FadeIn delay={0.2} y={20}>
            <ul aria-label={t('Savoir-être', 'Soft skills')} className="flex flex-wrap justify-center gap-3 max-w-[680px]">
              {SOFT_SKILLS.map((skill) => (
                <li key={skill} className="rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-sm sm:text-base font-medium text-[#D7E2EA]">
                  {skill}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
        <ContactButton />
      </div>
    </section>
  )
}
