const modules = import.meta.glob('../assets/optimized/thumbs/*.jpg', { eager: true, import: 'default' })
const IMAGES = Object.keys(modules).sort().map((k) => modules[k])

function Row({ images, reverse }) {
  const loop = [...images, ...images] // doublé pour une boucle infinie
  return (
    <div className="group overflow-hidden">
      <div className={`flex w-max animate-marquee gap-4 py-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none ${reverse ? '[animation-direction:reverse] [animation-duration:70s]' : ''}`}>
        {loop.map((src, i) => (
          <div key={i} className="aspect-[3/4] w-[clamp(150px,18vw,240px)] shrink-0 overflow-hidden rounded-xl shadow-lg shadow-black/50 transition-transform duration-300 hover:z-10 hover:scale-[1.08]">
            <img src={src} alt="Frieren" loading="lazy" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="mt-12 flex flex-col gap-4">
      <Row images={IMAGES} />
      <Row images={[...IMAGES].reverse()} reverse />
    </div>
  )
}
