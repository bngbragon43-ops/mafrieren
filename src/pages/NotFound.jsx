import { Link } from 'react-router-dom'
import { ui } from '../ui.js'

export default function NotFound() {
  return (
    <main className={`${ui.page} text-center`}>
      <h1 className={ui.title}>404</h1>
      <p className="my-3 text-slate-300">Cette page s’est perdue dans la neige…</p>
      <Link className={ui.btn} to="/">Retour à l’accueil</Link>
    </main>
  )
}
