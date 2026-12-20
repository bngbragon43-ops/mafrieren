import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { FACTS, ARCS } from '../data/content.js'
import { ui } from '../ui.js'

const KEY = 'frieren-vus'
const TOTAL = [28, 10] // épisodes des saisons 1 et 2
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }

export default function Episodes() {
  const [vus, setVus] = useState(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(vus)) } catch { /* stockage indisponible */ } }, [vus])
  const toggle = (k) => setVus((v) => (v.includes(k) ? v.filter((x) => x !== k) : [...v, k]))
  const all = TOTAL[0] + TOTAL[1]

  return (
    <main className={ui.page}>
      <PageHeader title="Épisodes" sub="Saisons, arcs et suivi de visionnage" />
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {FACTS.map(([k, v]) => <div key={k} className={`${ui.panel} flex flex-col gap-1 px-5 py-4`}><span className="text-xs text-slate-400">{k}</span><b>{v}</b></div>)}
      </div>

      <h2 className={ui.h2}>Les arcs</h2>
      <div className={ui.cardsWide}>
        {ARCS.map((a, i) => (
          <Reveal key={a.titre} delay={i * 60} className={`${ui.panel} p-6`}>
            <span className={ui.tag}>{a.saison}</span><h3 className="mb-2 mt-3 text-lg font-bold">{a.titre}</h3><p className="text-sm text-slate-300">{a.texte}</p>
          </Reveal>
        ))}
      </div>

      <h2 className={ui.h2}>Mon suivi · {vus.length}/{all} vus</h2>
      <div className="mb-4 h-2 overflow-hidden rounded-full bg-white/10">
        <i className="block h-full bg-gradient-to-r from-xred via-gold to-xgreen transition-[width] duration-500" style={{ width: `${(vus.length / all) * 100}%` }} />
      </div>
      {TOTAL.map((n, s) => (
        <div key={s}>
          <h3 className="mb-2.5 mt-5 text-slate-400">Saison {s + 1}</h3>
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: n }, (_, i) => {
              const k = `${s + 1}-${i + 1}`
              return <button key={k} onClick={() => toggle(k)} className={`h-10 w-10 cursor-pointer rounded-xl border transition ${vus.includes(k) ? 'border-transparent bg-gradient-to-br from-xred to-xgreen font-bold' : 'border-gold/30 bg-card hover:border-gold'}`}>{i + 1}</button>
            })}
          </div>
        </div>
      ))}
      <p className={ui.note}>Ta progression est enregistrée dans ton navigateur. Manga : en pause à durée indéterminée selon les dernières informations.</p>
    </main>
  )
}
