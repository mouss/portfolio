import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef, useState } from 'react'
import FadeIn from '../components/FadeIn'
import { LiveProjectButton } from '../components/Buttons'
import { MockPanel } from '../components/Visuals'
import { ProjectArt, hasArt } from '../components/ProjectArt'
import { PROJECTS, type Project } from '../data'
import { t, link } from '../i18n'

const R = 'rounded-[28px] sm:rounded-[40px] md:rounded-[50px]'

function Visual({ p, i, className, style }: { p: Project; i: 0 | 1 | 2; className: string; style?: React.CSSProperties }) {
  const [failed, setFailed] = useState(false)
  if (hasArt(p.link, i)) return <ProjectArt link={p.link!} i={i} className={`${className} w-full`} style={style} />
  if (p.images && !failed && p.zoomLeft && i < 2)
    return (
      <div className={`${className} relative overflow-hidden w-full bg-white`} style={style}>
        <img src={p.images[i]} alt={p.mockLabels[i]} loading="lazy" onError={() => setFailed(true)}
          className="absolute top-0 max-w-none" style={{ width: '175%', left: '-25%' }} />
      </div>
    )
  if (p.images && !failed) return <img src={p.images[i]} alt={p.mockLabels[i]} loading="lazy" onError={() => setFailed(true)} className={`${className} object-cover object-left-top w-full bg-white`} style={style} />
  return <MockPanel kind={p.mocks[i]} label={p.mockLabels[i]} variant={i} className={`${className} w-full`} style={style} />
}

function Phones({ srcs, className, name }: { srcs: string[]; className: string; name: string }) {
  return (
    <div className={`${className} w-full h-full overflow-hidden flex items-center justify-center gap-3 sm:gap-5 px-4`}
      style={{ background: 'radial-gradient(circle at 50% 30%, rgba(182,0,168,0.35) 0%, rgba(118,33,176,0.18) 45%, #141414 80%)' }}>
      {srcs.map((src, k) => (
        <div key={src} className={`h-[86%] aspect-[9/19] rounded-[16px] sm:rounded-[22px] border-2 border-[#D7E2EA]/70 bg-[#0C0C0C] p-1 shrink-0 ${k === 1 ? 'translate-y-[-4%]' : 'translate-y-[4%]'}`}>
          <img src={src} alt={t(`${name} — écran mobile ${k + 1}`, `${name} — mobile screen ${k + 1}`)} loading="lazy" className="w-full h-full object-cover object-top rounded-[12px] sm:rounded-[17px]" />
        </div>
      ))}
    </div>
  )
}

function Card({ p, index, total, progress }: { p: Project; index: number; total: number; progress: MotionValue<number> }) {
  const targetScale = 1 - (total - 1 - index) * 0.03
  const range: [number, number] = [index / total, 1]
  const scale = useTransform(progress, range, [1, targetScale])
  return (
    <div className="h-[85vh] sticky top-16 sm:top-24 md:top-28 flex justify-center">
      <motion.article
        style={{ scale, top: `${index * 28}px`, background: '#0C0C0C', transformOrigin: 'top' }}
        className="relative w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] p-4 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-6 h-fit"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 px-2 sm:px-4">
          <div className="flex items-end gap-4 sm:gap-6 min-w-0">
            <span className="hero-heading font-black leading-none shrink-0" style={{ fontSize: 'clamp(3rem, 8vw, 110px)' }}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-1 pb-1 sm:pb-2 min-w-0">
              <span className="text-[#D7E2EA]/60 font-light uppercase tracking-widest text-xs sm:text-sm">{p.category}</span>
              <h3 className="text-[#D7E2EA] font-medium uppercase leading-tight" style={{ fontSize: 'clamp(1.1rem, 2.4vw, 2.2rem)' }}>{p.name}</h3>
            </div>
          </div>
          <LiveProjectButton href={p.link && link(p.link)} label={p.link ? t('Voir le projet', 'View project') : t('Étude de cas bientôt', 'Case study coming soon')} />
        </div>

        <p className="text-[#D7E2EA]/70 font-light leading-relaxed px-2 sm:px-4 max-w-3xl" style={{ fontSize: 'clamp(0.85rem, 1.3vw, 1.1rem)' }}>{p.description}</p>
        {p.reliability && (
          <p className="text-[#D7E2EA]/70 font-light leading-relaxed px-2 sm:px-4 max-w-3xl" style={{ fontSize: 'clamp(0.8rem, 1.15vw, 1rem)' }}>
            <span className="text-[#D7E2EA] font-medium uppercase tracking-wider mr-2">{t('Fiabilité', 'Reliability')}</span>{p.reliability}
          </p>
        )}
        <div className="flex flex-wrap gap-2 px-2 sm:px-4">
          {p.tags.map((t) => (
            <span key={t} className="rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA]/80 text-xs sm:text-sm px-3 py-1 uppercase tracking-wider">{t}</span>
          ))}
        </div>

        <div className="flex gap-3 sm:gap-4">
          <div className="hidden sm:flex w-[40%] flex-col gap-3 sm:gap-4">
            <Visual p={p} i={0} className={R} style={{ height: 'clamp(120px, 11vw, 160px)' }} />
            <Visual p={p} i={1} className={R} style={{ height: 'clamp(120px, 13vw, 200px)' }} />
          </div>
          <div className="w-full sm:w-[60%] relative h-[190px] sm:h-auto">
            <div className="absolute inset-0">
              {p.phones ? <Phones srcs={p.phones} className={R} name={p.name} /> : <Visual p={p} i={2} className={`${R} h-full`} />}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  )
}

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section id="projects" className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20" style={{ background: '#0C0C0C' }}>
      <FadeIn as="h2" y={40} className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-12 sm:mb-16 md:mb-20" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
        {t('Projets', 'Projects')}
      </FadeIn>
      <div ref={ref}>
        {PROJECTS.map((p, i) => (
          <Card key={p.name} p={p} index={i} total={PROJECTS.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}
