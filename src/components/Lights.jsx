const COLORS = ['bg-xred shadow-xred', 'bg-gold shadow-gold', 'bg-xgreen shadow-xgreen', 'bg-sky-400 shadow-sky-400']

/** Guirlande lumineuse clignotante en haut de page */
export default function Lights() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex h-8 items-start justify-around overflow-hidden border-t-2 border-black/50">
      {Array.from({ length: 36 }, (_, i) => (
        <span key={i} className="mobile-light flex flex-col items-center">
          <i className="h-1.5 w-1.5 bg-black/60" />
          <i className={`h-3.5 w-2.5 animate-twinkle rounded-full shadow-[0_0_12px_2px] ${COLORS[i % 4]}`}
            style={{ animationDelay: `${(i % 6) * 0.27}s` }} />
        </span>
      ))}
    </div>
  )
}
