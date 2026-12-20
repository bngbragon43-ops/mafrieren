import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { QUOTES } from '../data/content.js'
import { ui } from '../ui.js'

export default function Citations() {
  const [i, setI] = useState(0)
  const random = () => setI((cur) => { let n; do { n = Math.floor(Math.random() * QUOTES.length) } while (n === cur); return n })
  const q = QUOTES[i]
  return (
    <main className={ui.page}>
      <PageHeader title="Citations" sub="Des moments marquants, reformulés" />
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <blockquote key={i} className="animate-fade rounded-3xl border border-xred bg-card px-8 py-10 shadow-[0_0_30px_rgba(224,51,74,.25)]">
          <p className="mb-3.5 text-[clamp(1.1rem,2.4vw,1.5rem)] font-bold">{q.texte}</p>
          <cite className="text-gold">— {q.perso}</cite>
        </blockquote>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button className={ui.btnSm} onClick={() => setI((i + QUOTES.length - 1) % QUOTES.length)}>‹ Précédente</button>
          <button className={ui.btn} onClick={random}>Au hasard</button>
          <button className={ui.btnSm} onClick={() => setI((i + 1) % QUOTES.length)}>Suivante ›</button>
        </div>
      </div>
      <div className={ui.cardsWide}>
        {QUOTES.map((x, k) => (
          <Reveal key={k} delay={(k % 3) * 60} onClick={() => { setI(k); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className={`${ui.panel} cursor-pointer p-6 hover:border-xred`}>
            <span className={ui.tag}>{x.perso}</span><p className="mt-3 text-sm text-slate-300">{x.texte}</p>
          </Reveal>
        ))}
      </div>
      <p className={ui.note}>Ces phrases sont des résumés de scènes, pas des répliques exactes.</p>
    </main>
  )
}
