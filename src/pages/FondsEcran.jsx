import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { PICTURES } from '../data/pictures.js'
import { ui } from '../ui.js'

// Seules les images assez grandes sont proposées comme fonds d'écran
const WALLS = PICTURES.filter((p) => p.w >= 1900)

export default function FondsEcran() {
  return (
    <main className={ui.page}>
      <PageHeader title="Fonds d’écran" sub="Télécharge-les en haute définition" />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-6">
        {WALLS.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 70} className={`${ui.panel} overflow-hidden pb-4`}>
            <img src={p.thumb} alt={p.titre} loading="lazy" className="mb-3 aspect-[16/10] w-full object-cover" />
            <div className="flex flex-col px-4 pb-3"><b>{p.titre}</b><span className="text-xs text-slate-400">{p.w} × {p.h}</span></div>
            <a className={`${ui.btnSm} ml-4`} href={p.full} download={`frieren-wallpaper-${p.id}.jpg`}>Télécharger</a>
          </Reveal>
        ))}
      </div>
    </main>
  )
}
