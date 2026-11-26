import { Linkedin, Mail, FileText, Github, CalendarDays, ExternalLink } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import { ContactButton } from '../components/Buttons'
import { CONTACT } from '../config'
import { t, isEn } from '../i18n'

export default function ContactSection() {
  return (
    <section id="contact" className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 pb-10 flex flex-col items-center gap-10 sm:gap-14" style={{ background: '#0C0C0C' }}>
      <FadeIn as="h2" y={40} className="hero-heading font-black uppercase leading-none tracking-tight text-center" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
        Contact
      </FadeIn>
      <FadeIn delay={0.1}>
        <p className="text-[#D7E2EA] font-light text-center leading-relaxed max-w-[620px]" style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}>
          {isEn ? (
            <>I'm available as a <span className="font-medium">freelance AI Product Builder</span> in the Paris area (Île-de-France). Got a product to build, or processes to make smarter? Let's talk. I reply within two working days.</>
          ) : (
            <>Je suis disponible en <span className="font-medium">freelance comme Product Builder IA</span> en Île-de-France. Vous avez un produit à construire, ou des process à rendre plus intelligents ? Parlons-en. Je réponds sous deux jours ouvrés.</>
          )}
        </p>
      </FadeIn>
      <FadeIn delay={0.2} className="flex flex-wrap items-center justify-center gap-4">
        <ContactButton label={t("Écrivez-moi", "Email me")} />
        {CONTACT.booking && (
          <a href={CONTACT.booking} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-3 text-xs sm:text-sm md:text-base hover:bg-[#D7E2EA]/10 transition-colors">
            <CalendarDays className="w-4 h-4" /> {t('Réserver un appel', 'Book a call')}
          </a>
        )}
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-3 text-xs sm:text-sm md:text-base hover:bg-[#D7E2EA]/10 transition-colors">
          <Linkedin className="w-4 h-4" /> LinkedIn
        </a>
        {CONTACT.cv && (
          <a href={CONTACT.cv} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-3 text-xs sm:text-sm md:text-base hover:bg-[#D7E2EA]/10 transition-colors">
            <FileText className="w-4 h-4" /> {t('Mon CV', 'Resume')}
          </a>
        )}
      </FadeIn>
      <footer className="w-full mt-16 pt-6 border-t border-[#D7E2EA]/15 flex flex-wrap justify-between gap-3 text-[#D7E2EA]/50 text-xs sm:text-sm uppercase tracking-wider">
        <span>© {new Date().getFullYear()} Moussa Diallo · {t('Product Builder IA', 'AI Product Builder')}</span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {CONTACT.malt && <a href={CONTACT.malt} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-[#D7E2EA]"><ExternalLink className="w-4 h-4" /> Malt</a>}
          <a href={CONTACT.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-[#D7E2EA]"><Github className="w-4 h-4" /> GitHub</a>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-[#D7E2EA]"><Mail className="w-4 h-4" /> {CONTACT.email}</a>
        </div>
      </footer>
    </section>
  )
}
