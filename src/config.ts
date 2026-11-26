// ─── À personnaliser ────────────────────────────────────────────
// Mets ta photo détourée (PNG transparent) dans /public/portrait.png
// puis remplace null par '/portrait.png'.
export const PORTRAIT_URL: string | null = '/portrait.webp'

export const CONTACT = {
  email: 'moussa@lumiodigital.fr',
  linkedin: 'https://www.linkedin.com/in/moussa-diallo',
  github: 'https://github.com/mouss',
  cv: '/cv-moussa-diallo.pdf',
  // Lien de prise de rendez-vous. Mettre null pour masquer le bouton.
  booking: 'https://rdv.lumiodigital.fr/moussa/freelance' as string | null,
  malt: 'https://www.malt.fr/profile/moussadiallo12' as string | null,
}

// Disponibilité affichée dans le hero et la section « Travailler avec moi »
export const AVAILABILITY = {
  fr: 'Disponible dès janvier 2027',
  en: 'Available from January 2027',
}
