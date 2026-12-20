import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { SPELLS } from '../data/content.js'
import { ui } from '../ui.js'

// Cercle magique décoratif animé
function Circle() {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto mb-2 block w-[min(260px,60vw)] animate-spin-slow text-gold/70">
      <circle cx="100" cy="100" r="92" /><circle cx="100" cy="100" r="76" strokeDasharray="4 6" />
      <polygon points="100,22 167,139 33,139" /><polygon points="100,178 33,61 167,61" /><circle cx="100" cy="100" r="22" />
    </svg>
  )
}

export default function Magie() {
  return (
    <main className={ui.page}>
      <PageHeader title="Magie" sub="Les sorts du monde de Frieren" />
      <Circle />
      <div className={ui.cardsWide}>
        {SPELLS.map((s, i) => (
          <Reveal key={s.nom} delay={i * 60} className={`${ui.panel} p-6`}>
            <span className={ui.tagG}>{s.type}</span><h3 className="mb-2 mt-3 text-lg font-bold">{s.nom}</h3><p className="text-sm text-slate-300">{s.texte}</p>
          </Reveal>
        ))}
      </div>
    </main>
  )
}
