import FadeIn from '../components/FadeIn'
import AnimatedText from '../components/AnimatedText'
import { ContactButton } from '../components/Buttons'
import { Sphere, Torus, Cube, Capsule } from '../components/Visuals'
import { t } from '../i18n'

const TEXT_FR =
  "Pendant plus de dix ans, j'ai conçu des applications métier complexes, dont huit chez Aareon pour les bailleurs sociaux. Après la formation Product Builder IA de Jedha, je vais jusqu'au bout : je cadre le besoin, je conçois l'expérience et je livre des agents IA, des automatisations et des premières versions d'applications qui servent vraiment. Construisons quelque chose d'utile ensemble !"

const TEXT_EN =
  "For more than ten years I designed complex business applications, eight of them at Aareon for social housing providers. Since completing Jedha's AI Product Builder programme, I take projects all the way: I scope the need, design the experience, and ship AI agents, automations and first versions of applications that people actually use. Let's build something useful together!"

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
