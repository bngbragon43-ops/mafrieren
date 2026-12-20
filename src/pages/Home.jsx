import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Marquee from '../components/Marquee.jsx'
import CharCard from '../components/CharCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { CHARACTERS } from '../data/characters.js'
import { ui } from '../ui.js'

const TILES = [
  ['/histoire', 'Histoire', 'Le récit, sans spoilers'], ['/magie', 'Magie', 'Les sorts du monde de Frieren'],
  ['/episodes', 'Épisodes', 'Saisons, arcs et suivi'], ['/musique', 'Musique', 'Openings et endings'],
  ['/quiz', 'Quiz', 'Quel personnage es-tu ?'], ['/fonds-ecran', 'Fonds d’écran', 'À télécharger en HD'],
  ['/citations', 'Citations', 'Moments marquants'], ['/livre-dor', 'Livre d’or', 'Laisse ton message'],
]

export default function Home() {
  return (
    <>
      <Hero />
      <section className="bg-[radial-gradient(ellipse_at_top,#14213d_0%,var(--color-night)_60%)] pb-20 pt-28">
        <Reveal><h2 className={ui.title}>Galerie</h2><p className="mt-1 text-center text-sm text-slate-300">@bng701</p></Reveal>
        <Reveal><Marquee /></Reveal>
        <p className="mt-9 text-center"><Link className={ui.btn} to="/galerie">Voir toute la galerie</Link></p>
      </section>
      <section className="px-[6vw] pt-24">
        <Reveal><h2 className={ui.title}>Personnages</h2></Reveal>
        <div className="mx-auto mt-12 grid max-w-6xl gap-7 md:grid-cols-3">{CHARACTERS.slice(0, 3).map((p) => <CharCard key={p.id} p={p} />)}</div>
        <p className="mt-9 text-center"><Link className={ui.btn} to="/personnages">Tous les personnages</Link></p>
      </section>
      <section className="px-[6vw] py-24">
        <Reveal><h2 className={ui.title}>Explorer</h2></Reveal>
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TILES.map(([to, t, d, e], i) => (
            <Reveal key={to} delay={i * 50} className="h-full">
              <Link to={to} className="flex h-full flex-col gap-1.5 rounded-2xl border border-gold/30 bg-card p-6 transition hover:-translate-y-1 hover:shadow-[0_0_26px_rgba(224,51,74,.3)]">
                <span className="text-2xl">{e}</span><b className="text-lg">{t}</b><span className="text-sm text-slate-400">{d}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
