import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { ui } from '../ui.js'

const KEY = 'frieren-livre-dor'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }
const field = 'rounded-xl border border-gold/30 bg-card px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-gold'

export default function LivreDor() {
  const [msgs, setMsgs] = useState(load)
  const [nom, setNom] = useState('')
  const [texte, setTexte] = useState('')
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(msgs)) } catch { /* stockage indisponible */ } }, [msgs])

  const submit = (e) => {
    e.preventDefault()
    if (!nom.trim() || !texte.trim()) return
    setMsgs([{ id: Date.now(), nom: nom.trim(), texte: texte.trim(), date: new Date().toLocaleDateString('fr-FR') }, ...msgs])
    setNom(''); setTexte('')
  }

  return (
    <main className={ui.narrow}>
      <PageHeader title="Livre d’or" sub="Laisse un petit mot de Noël" />
      <form onSubmit={submit} className="mb-9 flex flex-col gap-3">
        <input className={field} value={nom} onChange={(e) => setNom(e.target.value)} maxLength={30} placeholder="Ton nom" required />
        <textarea className={`${field} resize-y`} value={texte} onChange={(e) => setTexte(e.target.value)} maxLength={300} rows={4} placeholder="Ton message (300 caractères max)" required />
        <div className="flex items-center justify-between text-sm text-slate-400"><small>{texte.length}/300</small><button className={ui.btn} type="submit">🎁 Publier</button></div>
      </form>
      <div className="flex flex-col gap-3.5">
        {msgs.length === 0 && <p className={ui.note}>Aucun message pour l’instant. Sois le premier !</p>}
        {msgs.map((m) => (
          <article key={m.id} className={`${ui.panel} px-5 py-4`}>
            <header className="mb-1.5 flex items-center gap-3"><b className="text-gold">{m.nom}</b><span className="flex-1 text-xs text-slate-400">{m.date}</span>
              <button aria-label="Supprimer" className="cursor-pointer text-slate-400 hover:text-xred" onClick={() => setMsgs(msgs.filter((x) => x.id !== m.id))}>✕</button></header>
            <p className="break-words text-slate-200">{m.texte}</p>
          </article>
        ))}
      </div>
      <p className={ui.note}>Les messages sont enregistrés uniquement dans ce navigateur (pas de serveur).</p>
    </main>
  )
}
