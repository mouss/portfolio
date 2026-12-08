import HeroSection from './sections/HeroSection'
import MarqueeSection from './sections/MarqueeSection'
import AboutSection from './sections/AboutSection'
import ServicesSection from './sections/ServicesSection'
import ProjectsSection from './sections/ProjectsSection'
import ContactSection from './sections/ContactSection'
import AareonSection from './sections/AareonSection'
import WorkSection from './sections/WorkSection'
import LumiscaPage from './pages/LumiscaPage'
import SophiaPage from './pages/SophiaPage'
import LinkedInPage from './pages/LinkedInPage'
import DevisPage from './pages/DevisPage'
import { routePath } from './i18n'

export default function App() {
  const path = routePath()
  if (path === '/projets/agent-devis') return <DevisPage />
  if (path === '/projets/lumisca') return <LumiscaPage />
  if (path === '/projets/sophia') return <SophiaPage />
  if (path === '/projets/linkedin') return <LinkedInPage />

  return (
    <main style={{ background: '#0C0C0C', overflowX: 'clip' }}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <AareonSection />
      <WorkSection />
      <ContactSection />
    </main>
  )
}
