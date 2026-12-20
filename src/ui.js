// Classes Tailwind partagées par plusieurs pages
export const ui = {
  page: 'mx-auto min-h-[80vh] max-w-6xl px-[6vw] pb-24 pt-40',
  narrow: 'mx-auto max-w-3xl px-[6vw] pb-24 pt-40',
  title: 'text-center text-[clamp(2.2rem,6vw,4.2rem)] font-extrabold tracking-tight text-snow',
  panel: 'rounded-2xl border border-gold/30 bg-card',
  btn: 'inline-block cursor-pointer rounded-full border border-gold bg-gold/15 px-6 py-2.5 text-sm font-bold text-snow transition hover:-translate-y-0.5 hover:bg-gold/30',
  btnSm: 'inline-block cursor-pointer rounded-full border border-gold bg-gold/15 px-4 py-1.5 text-xs font-bold text-snow transition hover:-translate-y-0.5 hover:bg-gold/30',
  tag: 'rounded-full border border-xred bg-xred/15 px-3 py-1 text-xs text-red-200',
  tagG: 'rounded-full border border-xgreen bg-xgreen/15 px-3 py-1 text-xs text-emerald-200',
  cardsWide: 'mt-5 grid grid-cols-[repeat(auto-fill,minmax(270px,1fr))] gap-6',
  note: 'mt-6 text-xs text-slate-400',
  h2: 'mb-4 mt-14 text-3xl font-bold text-snow',
}
// Dégradés des cartes personnages : vert, rouge, or (alternés)
export const GRADS = ['from-emerald-600 to-emerald-950', 'from-red-600 to-red-950', 'from-amber-500 to-amber-900']
