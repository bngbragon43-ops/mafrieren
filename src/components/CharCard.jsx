import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'
import { ui, GRADS } from '../ui.js'
import { CHARACTERS } from '../data/characters.js'

/** Carte personnage : tilt 3D au survol, lien vers la fiche */
export default function CharCard({ p }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current, r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) scale(1.02)`
  }
  const grad = GRADS[CHARACTERS.indexOf(p) % 3]
  return (
    <Reveal className="h-full">
      <Link ref={ref} to={`/personnages/${p.id}`} onMouseMove={onMove} onMouseLeave={() => (ref.current.style.transform = '')}
        className="block h-full overflow-hidden rounded-2xl border border-gold/40 bg-card shadow-[0_0_22px_rgba(246,196,83,.12)] transition-[transform,box-shadow] duration-150 will-change-transform hover:shadow-[0_0_34px_rgba(224,51,74,.35)]">
        <div className={`aspect-[4/4.3] overflow-hidden bg-gradient-to-br ${grad}`}>
          <img src={p.img} alt={p.nom} className="h-full w-full object-cover object-top" />
        </div>
        <div className="p-6">
          <h3 className="mb-1.5 text-2xl font-bold">{p.nom}</h3>
          <p className="mb-4 text-sm text-slate-300">{p.desc}</p>
          <div className="flex flex-wrap gap-2"><span className={ui.tag}>{p.role}</span><span className={ui.tagG}>{p.race}</span></div>
        </div>
      </Link>
    </Reveal>
  )
}
