import FadeIn from '../components/FadeIn'
import Magnet from '../components/Magnet'
import { ContactButton, LangSwitch } from '../components/Buttons'
import { Orb } from '../components/Visuals'
import { t } from '../i18n'
import { FileDown } from 'lucide-react'
import { PORTRAIT_URL, CONTACT, AVAILABILITY } from '../config'

const LINKS = [
  { label: t('À propos', 'About'), href: '#about' },
  { label: t('Expertises', 'Expertise'), href: '#services' },
  { label: t('Projets', 'Projects'), href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function HeroSection() {
  return (
    <section className="relative h-screen flex flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn as="nav" delay={0} y={-20} className="flex justify-between items-center gap-x-3 px-5 sm:px-6 md:px-10 pt-6 md:pt-8 relative z-20">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="text-[#D7E2EA] font-medium uppercase whitespace-nowrap tracking-wide sm:tracking-wider text-[11px] sm:text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70">
            {l.label}
          </a>
        ))}
        <LangSwitch className="text-[#D7E2EA] text-[11px] sm:text-sm md:text-lg lg:text-[1.4rem] shrink-0" />
      </FadeIn>

      <div className="overflow-hidden">
        <FadeIn as="h1" delay={0.15} y={40}
          className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center mt-6 sm:mt-4 md:-mt-2 text-[12.4vw]">
          Moussa Diallo
        </FadeIn>
      </div>

      <div className="mt-auto flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20">
        <FadeIn delay={0.35} y={20} className="flex flex-col items-start gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/30 bg-[#0C0C0C]/60 backdrop-blur px-3 py-1 text-[#D7E2EA] uppercase tracking-wider text-[10px] sm:text-xs md:text-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">{t('Île-de-France · Janv. 2027', 'Paris area · Jan 2027')}</span>
            <span className="hidden sm:inline">{t(`Île-de-France · ${AVAILABILITY.fr}`, `Paris area · ${AVAILABILITY.en}`)}</span>
          </span>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[190px] sm:max-w-[260px] md:max-w-[340px]" style={{ fontSize: 'clamp(0.7rem, 1.25vw, 1.3rem)' }}>
            {t("Product builder IA. Plus de 10 ans d'applications métier. Je conçois et mets en production des agents IA et des SaaS, du cadrage au déploiement. Dernier exemple : un agent qui fait passer un devis de 20 à 5 minutes chez un imprimeur.", "AI product builder. 10+ years of business software. I design and ship AI agents and SaaS products, from scoping to deployment. Latest example: an agent that cuts a print shop's quoting time from 20 to 5 minutes.")}
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20} className="flex flex-col sm:flex-row items-end sm:items-center gap-3">
          {CONTACT.cv && (
            <a href={CONTACT.cv} target="_blank" rel="noreferrer" aria-label={t("Télécharger mon CV (PDF)", "Download my resume (PDF)")} title={t("Télécharger mon CV (PDF)", "Download my resume (PDF)")}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-5 py-2.5 sm:px-6 sm:py-3 md:py-3.5 text-xs sm:text-sm md:text-base hover:bg-[#D7E2EA]/10 transition-colors whitespace-nowrap">
              <FileDown className="w-4 h-4 md:w-5 md:h-5" /> CV
            </a>
          )}
          <ContactButton />
        </FadeIn>
      </div>

      <div className={`absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 ${PORTRAIT_URL ? 'w-[210px] sm:w-[260px] md:w-[300px] lg:w-[340px] sm:bottom-0' : 'w-[260px] sm:w-[340px] md:w-[420px] lg:w-[480px] sm:bottom-6'}`}>
        {PORTRAIT_URL && (
          <div className="absolute inset-x-[-40%] top-[10%] bottom-[5%] -z-10 rounded-full blur-3xl opacity-60"
            style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.55) 0%, rgba(118,33,176,0.35) 40%, rgba(190,76,0,0.15) 65%, transparent 75%)' }} />
        )}
        <FadeIn delay={0.6} y={30}>
          <Magnet padding={150} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
            {PORTRAIT_URL
              ? <img src={PORTRAIT_URL} alt={t("Portrait de Moussa Diallo", "Portrait of Moussa Diallo")} className="w-full h-auto select-none drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]" draggable={false} />
              : <Orb />}
          </Magnet>
        </FadeIn>
      </div>
    </section>
  )
}
