import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { MUSIC } from '../data/content.js'
import { ui } from '../ui.js'

const yt = (m) => `https://www.youtube.com/results?search_query=${encodeURIComponent(`Frieren ${m.titre} ${m.artiste}`)}`

export default function Musique() {
  return (
    <main className={ui.page}>
      <PageHeader title="Musique" sub="Bande-son composée par Evan Call" />
      <div aria-hidden className="mb-9 flex h-[70px] items-end justify-center gap-1.5">
        {Array.from({ length: 24 }, (_, i) => (
          <i key={i} className={`h-full w-1.5 origin-bottom animate-eq rounded bg-gradient-to-t ${i % 2 ? 'from-xred to-gold' : 'from-xgreen to-gold'}`} style={{ animationDelay: `${(i % 8) * 0.12}s` }} />
        ))}
      </div>
      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        {MUSIC.map((m, i) => (
          <Reveal key={m.titre} delay={i * 70} className={`${ui.panel} flex flex-wrap items-center gap-4 px-5 py-4`}>
            <div className="flex flex-1 flex-col"><b>{m.titre}</b><span className="text-sm text-slate-400">{m.artiste}</span></div>
            <span className={ui.tagG}>{m.type}</span>
            <a className={ui.btnSm} href={yt(m)} target="_blank" rel="noreferrer">Écouter ↗</a>
          </Reveal>
        ))}
      </div>
    </main>
  )
}
