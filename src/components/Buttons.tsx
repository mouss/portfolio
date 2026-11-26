import { ArrowUpRight } from 'lucide-react'
import { CONTACT } from '../config'
import { t, isEn, altLangHref } from '../i18n'

export function ContactButton({ label = t('Me contacter', 'Get in touch'), href = `mailto:${CONTACT.email}` }: { label?: string; href?: string }) {
  return (
    <a
      href={href}
      className="inline-block rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base transition-transform duration-200 hover:scale-[1.03] whitespace-nowrap"
      style={{
        background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
        outline: '2px solid white',
        outlineOffset: '-3px',
      }}
    >
      {label}
    </a>
  )
}

export function LiveProjectButton({ label = t('Voir le projet', 'View project'), href }: { label?: string; href?: string }) {
  const disabled = !href
  return (
    <a
      href={href || undefined}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      aria-disabled={disabled}
      className={`inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-2.5 sm:px-10 sm:py-3.5 text-xs sm:text-base transition-colors duration-200 hover:bg-[#D7E2EA]/10 whitespace-nowrap ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
    >
      {label} <ArrowUpRight className="w-4 h-4" />
    </a>
  )
}

// Bascule FR / EN : la langue active est soulignée, l'autre est un lien vers la même page
export function LangSwitch({ className = '' }: { className?: string }) {
  const cur = 'opacity-100 underline underline-offset-4'
  const other = 'opacity-50 hover:opacity-100 transition-opacity'
  return (
    <span className={`inline-flex items-center gap-1.5 font-medium uppercase tracking-wider ${className}`}>
      {isEn ? <a href={altLangHref()} hrefLang="fr" lang="fr" className={other} aria-label="Version française">FR</a> : <span className={cur} aria-current="true">FR</span>}
      <span className="opacity-40">/</span>
      {isEn ? <span className={cur} aria-current="true">EN</span> : <a href={altLangHref()} hrefLang="en" lang="en" className={other} aria-label="English version">EN</a>}
    </span>
  )
}
