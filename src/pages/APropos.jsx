import PageHeader from '../components/PageHeader.jsx'
import { DEV } from '../data/config.js'
import { ui } from '../ui.js'

const STACK = ['React 18', 'React Router', 'Vite', 'Tailwind CSS']
const h = 'mb-2.5 mt-8 text-xl font-bold text-gold'

export default function APropos() {
  const liens = [['GitHub', DEV.github], ['LinkedIn', DEV.linkedin], ['Email', DEV.email && `mailto:${DEV.email}`]].filter(([, u]) => u)
  return (
    <main className={ui.narrow}>
      <PageHeader title="À propos" sub="Un site de fan pour Frieren" />
      <h2 className={h}>Le projet</h2>
      <p className="text-slate-200">Ce site rend hommage à l’anime <i>Frieren : Au-delà de la fin du voyage</i>. Il a été conçu et développé par <b>{DEV.nom}</b> comme projet front-end : animations, navigation multi-pages, quiz et contenus interactifs, habillé aux couleurs de Noël.</p>
      <h2 className={h}>Technologies</h2>
      <div className="flex flex-wrap gap-2.5">{STACK.map((s) => <span className={ui.tagG} key={s}>{s}</span>)}</div>
      {liens.length > 0 && <><h2 className={h}>Contact</h2><div className="flex flex-wrap gap-2.5">{liens.map(([n, u]) => <a key={n} className={ui.btnSm} href={u} target="_blank" rel="noreferrer">{n}</a>)}</div></>}
      <h2 className={h}>Mentions</h2>
      <p className={ui.note}>Site non officiel. Frieren : Au-delà de la fin du voyage est une œuvre de Kanehito Yamada et Tsukasa Abe, adaptée par Madhouse. Les illustrations appartiennent à leurs auteurs respectifs.</p>
    </main>
  )
}
