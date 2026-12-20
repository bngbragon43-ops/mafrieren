import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Filters } from './Galerie.jsx'
import { PERSO_QUIZ, KNOW_QUIZ } from '../data/content.js'
import { getCharacter } from '../data/characters.js'
import { ui } from '../ui.js'

const TEXTES = {
  frieren: 'Tu prends la vie avec calme et tu aimes les petits plaisirs. Tu es plus attentive aux autres que tu ne le laisses paraître.',
  fern: 'Sérieuse, organisée et fiable : on peut compter sur toi. Tu as du caractère et tu le montres quand il le faut.',
  stark: 'Tu doutes de toi, mais tu es là quand on a besoin de toi. Ton courage est bien plus grand que tu ne le crois.',
  himmel: 'Chaleureux et inspirant, tu entraînes les autres dans ton sillage. Les souvenirs que tu laisses comptent beaucoup pour toi.',
}
const box = 'mx-auto flex max-w-xl flex-col gap-3 rounded-3xl border border-gold/40 bg-card p-8 shadow-[0_0_30px_rgba(246,196,83,.1)]'
const opt = 'cursor-pointer rounded-xl border border-gold/30 bg-white/5 px-5 py-3.5 text-left transition enabled:hover:border-xgreen enabled:hover:bg-xgreen/15'

function Perso() {
  const [step, setStep] = useState(0)
  const [score, setScore] = useState({})
  const pick = (id) => { setScore((s) => ({ ...s, [id]: (s[id] || 0) + 1 })); setStep(step + 1) }

  if (step < PERSO_QUIZ.length) {
    const q = PERSO_QUIZ[step]
    return (
      <div className={box}>
        <small className="text-slate-400">Question {step + 1}/{PERSO_QUIZ.length}</small>
        <h2 className="mb-1.5 text-2xl font-bold">{q.q}</h2>
        {q.r.map(([t, id]) => <button key={t} className={opt} onClick={() => pick(id)}>{t}</button>)}
      </div>
    )
  }
  const id = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0]
  const c = getCharacter(id)
  return (
    <div className={`${box} items-center text-center`}>
      <small className="text-slate-400">Tu es…</small>
      <img src={c.img} alt={c.nom} className="h-36 w-36 rounded-full border-[3px] border-gold object-cover object-top" />
      <h2 className="text-3xl font-bold">{c.nom}</h2><p className="text-slate-300">{TEXTES[id]}</p>
      <div className="flex gap-3"><Link className={ui.btnSm} to={`/personnages/${id}`}>Voir sa fiche</Link>
        <button className={ui.btnSm} onClick={() => { setStep(0); setScore({}) }}>Recommencer</button></div>
    </div>
  )
}

function Know() {
  const [step, setStep] = useState(0)
  const [pts, setPts] = useState(0)
  const [chosen, setChosen] = useState(null)
  const answer = (i) => { if (chosen !== null) return; setChosen(i); if (i === KNOW_QUIZ[step].a) setPts(pts + 1) }

  if (step >= KNOW_QUIZ.length) return (
    <div className={`${box} items-center text-center`}>
      <small className="text-slate-400">Score final</small><h2 className="text-4xl font-bold text-gold">{pts} / {KNOW_QUIZ.length}</h2>
      <p className="text-slate-300">{pts >= 7 ? 'Digne d’un vrai voyageur !' : pts >= 4 ? 'Pas mal, le voyage continue.' : 'Il est temps de revoir quelques épisodes.'}</p>
      <button className={ui.btnSm} onClick={() => { setStep(0); setPts(0); setChosen(null) }}>Rejouer</button>
    </div>
  )
  const q = KNOW_QUIZ[step]
  return (
    <div className={box}>
      <small className="text-slate-400">Question {step + 1}/{KNOW_QUIZ.length}</small>
      <h2 className="mb-1.5 text-2xl font-bold">{q.q}</h2>
      {q.r.map((t, i) => (
        <button key={t} disabled={chosen !== null} onClick={() => answer(i)}
          className={`${opt} ${chosen === null ? '' : i === q.a ? '!border-xgreen !bg-xgreen/30' : i === chosen ? '!border-xred !bg-xred/30' : ''}`}>{t}</button>
      ))}
      {chosen !== null && <button className={`${ui.btnSm} self-start`} onClick={() => { setChosen(null); setStep(step + 1) }}>{step + 1 === KNOW_QUIZ.length ? 'Voir le score' : 'Suivante →'}</button>}
    </div>
  )
}

export default function Quiz() {
  const [mode, setMode] = useState('perso')
  return (
    <main className={ui.page}>
      <PageHeader title="Quiz" sub="Teste-toi !" />
      <Filters items={[['perso', 'Quel personnage es-tu ?'], ['know', 'Culture Frieren']]} value={mode} onChange={setMode} />
      {mode === 'perso' ? <Perso /> : <Know />}
    </main>
  )
}
