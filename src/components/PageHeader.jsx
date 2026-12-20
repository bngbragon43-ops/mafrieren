import { ui } from '../ui.js'

export default function PageHeader({ title, sub }) {
  return (
    <header className="mb-12">
      <h1 className={ui.title}>{title}</h1>
      <p className="mt-1 text-center text-sm text-slate-300"><span className="text-gold">❄</span> {sub} <span className="text-gold">❄</span></p>
    </header>
  )
}
