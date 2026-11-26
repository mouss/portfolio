// Langue du site : français par défaut, anglais sous /en
const PATH = typeof window !== 'undefined' ? window.location.pathname : '/'

export const LANG: 'fr' | 'en' = /^\/en(\/|$)/.test(PATH) ? 'en' : 'fr'
export const isEn = LANG === 'en'

/** Choisit le texte selon la langue : t('Bonjour', 'Hello') */
export const t = <T,>(fr: T, en: T): T => (isEn ? en : fr)

/** Lien interne dans la langue courante : link('/projets/sophia'), link('/#projects') */
export function link(p: string): string {
  if (!isEn) return p
  const en = p.replace(/^\/projets\//, '/projects/')
  return en.startsWith('/#') ? '/en' + en.slice(1) : '/en' + en
}

/** Chemin interne sans préfixe de langue, pour le routage */
export function routePath(): string {
  return PATH.replace(/^\/en(?=\/|$)/, '').replace(/^\/projects\//, '/projets/').replace(/\/+$/, '')
}

/** Même page dans l'autre langue (garde l'ancre) */
export function altLangHref(): string {
  const base = routePath() || '/'
  const hash = typeof window !== 'undefined' ? window.location.hash : ''
  if (isEn) return base + hash
  const en = base.replace(/^\/projets\//, '/projects/')
  return (en === '/' ? '/en' : '/en' + en) + hash
}
