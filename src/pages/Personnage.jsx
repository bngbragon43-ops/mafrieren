import { Link, useParams } from 'react-router-dom'
import { CHARACTERS, getCharacter } from '../data/characters.js'
import NotFound from './NotFound.jsx'
import { ui, GRADS } from '../ui.js'

export default function Personnage() {
  const { id } = useParams()
  const p = getCharacter(id)
  if (!p) return <NotFound />
  const i = CHARACTERS.indexOf(p)
  const prev = CHARACTERS[(i + CHARACTERS.length - 1) % CHARACTERS.length]
  const next = CHARACTERS[(i + 1) % CHARACTERS.length]
  const list = 'list-disc space-y-1 pl-5 text-sm text-slate-300'

  return (
    <main className={ui.page}>
      <Link to="/personnages" className="text-sm text-slate-400 hover:text-white">← Tous les personnages</Link>
      <div className="mt-6 grid items-start gap-12 md:grid-cols-[minmax(260px,380px)_1fr]">
        <div className={`aspect-[3/4] overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-br shadow-[0_0_30px_rgba(246,196,83,.15)] ${GRADS[i % 3]}`}>
          <img src={p.img} alt={p.nom} className="h-full w-full object-cover object-top" />
        </div>
        <div>
          <h1 className="text-5xl font-extrabold text-snow">{p.nom}</h1>
          <div className="mt-3 flex flex-wrap gap-2"><span className={ui.tag}>{p.role}</span><span className={ui.tagG}>{p.race}</span><span className={ui.tag}>{p.age}</span></div>
          <p className="my-5 text-slate-200">{p.bio}</p>
          <div className="mb-5 grid gap-6 sm:grid-cols-2">
            <div><h3 className="mb-2 font-bold text-gold">Caractère</h3><ul className={list}>{p.traits.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div><h3 className="mb-2 font-bold text-gold">Capacités</h3><ul className={list}>{p.pouvoirs.map((t) => <li key={t}>{t}</li>)}</ul></div>
          </div>
          <p className="mb-6 rounded-r-xl border-l-4 border-xgreen bg-xgreen/10 px-5 py-3.5 text-sm"><b>Le saviez-vous ?</b> {p.anecdote}</p>
          <h3 className="mb-2 font-bold text-gold">Relations</h3>
          <div className="flex flex-wrap gap-3">
            {p.liens.map((l) => { const c = getCharacter(l); return (
              <Link key={l} to={`/personnages/${l}`} className="flex items-center gap-2 rounded-full border border-gold/40 bg-card py-1.5 pl-1.5 pr-4 text-sm transition hover:border-xred">
                <img src={c.img} alt="" className="h-8 w-8 rounded-full object-cover object-top" />{c.nom}
              </Link>) })}
          </div>
        </div>
      </div>
      <div className="mt-14 flex justify-between text-slate-400">
        <Link className="hover:text-white" to={`/personnages/${prev.id}`}>← {prev.nom}</Link>
        <Link className="hover:text-white" to={`/personnages/${next.id}`}>{next.nom} →</Link>
      </div>
    </main>
  )
}
