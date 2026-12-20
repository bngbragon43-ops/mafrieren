import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const MENU = [
  { to: '/', label: 'Accueil' },
  { label: 'Univers', items: [['/histoire', 'Histoire'], ['/magie', 'Magie'], ['/episodes', 'Épisodes'], ['/musique', 'Musique']] },
  { to: '/personnages', label: 'Personnages' },
  { label: 'Galerie', items: [['/galerie', 'Galerie'], ['/fonds-ecran', 'Fonds d’écran']] },
  { label: 'Communauté', items: [['/citations', 'Citations'], ['/quiz', 'Quiz'], ['/livre-dor', 'Livre d’or']] },
  { to: '/a-propos', label: 'À propos' },
]
const link = 'block rounded-full px-3.5 py-2 text-sm transition hover:bg-white/20'
const act = ({ isActive }) => `${link} ${isActive ? 'bg-white/20 text-gold' : ''}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  return (
    <nav className="fixed left-1/2 top-11 z-50 flex w-[calc(100%-24px)] max-w-5xl -translate-x-1/2 flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/25 bg-night/90 px-5 py-2.5 shadow-xl lg:rounded-full lg:bg-white/10 lg:backdrop-blur-md">
      <Link to="/" className="font-extrabold tracking-wide">Frieren<span className="text-gold">.</span>🎄</Link>
      <button aria-label="Menu" onClick={() => setOpen(!open)} className="flex flex-col gap-1 p-2 lg:hidden">
        <i className="h-0.5 w-5 bg-white" /><i className="h-0.5 w-5 bg-white" /><i className="h-0.5 w-5 bg-white" />
      </button>
      <ul className={`${open ? 'flex' : 'hidden'} w-full list-none flex-col lg:flex lg:w-auto lg:flex-row lg:items-center`}>
        {MENU.map((m) => m.items ? (
          <li key={m.label} className="group relative">
            <span className={`${link} cursor-pointer`}>{m.label} <small className="opacity-70 max-lg:hidden">▾</small></span>
            <div className="lg:absolute lg:left-0 lg:top-full lg:hidden lg:pt-3 lg:group-hover:block">
              <div className="flex min-w-44 flex-col pl-4 lg:rounded-2xl lg:border lg:border-white/20 lg:bg-night/90 lg:p-2 lg:backdrop-blur-md">
                {m.items.map(([to, label]) => <NavLink key={to} to={to} className={act}>{label}</NavLink>)}
              </div>
            </div>
          </li>
        ) : (
          <li key={m.label}><NavLink to={m.to} end={m.to === '/'} className={act}>{m.label}</NavLink></li>
        ))}
      </ul>
    </nav>
  )
}
