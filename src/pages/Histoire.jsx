import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { STORY } from '../data/content.js'
import { ui } from '../ui.js'

export default function Histoire() {
  return (
    <main className={ui.page}>
      <PageHeader title="Histoire" sub="Le récit de Frieren, sans spoilers" />
      <ol className="mx-auto max-w-2xl list-none border-l-2 border-gold/50 pl-9">
        {STORY.map((s, i) => (
          <Reveal as="li" key={s.titre} delay={i * 80} className="relative mb-10">
            <span className="absolute -left-[3.25rem] top-0 grid h-9 w-9 place-items-center rounded-full border-2 border-xred bg-night font-bold shadow-[0_0_14px_rgba(224,51,74,.6)]">{i + 1}</span>
            <h3 className="mb-1.5 text-xl font-bold text-gold">{s.titre}</h3>
            <p className="text-slate-300">{s.texte}</p>
          </Reveal>
        ))}
      </ol>
    </main>
  )
}
