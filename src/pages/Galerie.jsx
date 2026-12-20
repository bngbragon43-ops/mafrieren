import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { PICTURES, CATEGORIES } from '../data/pictures.js'
import { ui } from '../ui.js'

export function Filters({ items, value, onChange }) {
  return (
    <div className="mb-9 flex flex-wrap justify-center gap-2.5">
      {items.map(([id, label]) => (
        <button key={id} onClick={() => onChange(id)} className={`cursor-pointer rounded-full border px-5 py-2 text-sm transition ${id === value ? 'border-transparent bg-gradient-to-br from-xred to-xgreen font-bold' : 'border-gold/30 bg-card hover:border-gold'}`}>{label}</button>
      ))}
    </div>
  )
}

export default function Galerie() {
  const [cat, setCat] = useState('Tous')
  const [sel, setSel] = useState(null)
  const list = PICTURES.filter((p) => cat === 'Tous' || p.cat === cat)

  // Navigation clavier dans la visionneuse
  useEffect(() => {
    if (sel === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setSel(null)
      if (e.key === 'ArrowRight') setSel((s) => (s + 1) % list.length)
      if (e.key === 'ArrowLeft') setSel((s) => (s + list.length - 1) % list.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [sel, list.length])

  const cur = sel !== null ? list[sel] : null
  const nav = 'grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-full bg-white/15 text-3xl hover:bg-white/25'
  return (
    <main className={ui.page}>
      <PageHeader title="Galerie" sub={`${list.length} illustrations`} />
      <Filters items={CATEGORIES.map((c) => [c, c])} value={cat} onChange={setCat} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((p, i) => (
          <button key={p.id} onClick={() => setSel(i)} className="group relative block w-full cursor-pointer overflow-hidden rounded-xl">
            <img src={p.thumb} alt={p.titre} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3.5 pb-3 pt-7 text-left text-sm opacity-0 transition group-hover:opacity-100">{p.titre}</span>
          </button>
        ))}
      </div>
      {cur && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center gap-3 bg-night/95 p-5" onClick={() => setSel(null)}>
          <button className={nav} onClick={(e) => { e.stopPropagation(); setSel((sel + list.length - 1) % list.length) }}>‹</button>
          <figure className="max-w-[min(1100px,86vw)] text-center" onClick={(e) => e.stopPropagation()}>
            <img src={cur.full} alt={cur.titre} className="max-h-[78vh] rounded-xl" />
            <figcaption className="mt-3.5 flex flex-wrap items-center justify-center gap-4">{cur.titre}
              <a className={ui.btnSm} href={cur.full} download={`frieren-${cur.id}.jpg`}>Télécharger</a></figcaption>
          </figure>
          <button className={nav} onClick={(e) => { e.stopPropagation(); setSel((sel + 1) % list.length) }}>›</button>
          <button aria-label="Fermer" className="absolute right-5 top-14 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/15 hover:bg-white/25" onClick={() => setSel(null)}>✕</button>
        </div>
      )}
    </main>
  )
}
