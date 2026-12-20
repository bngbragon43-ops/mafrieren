import { useEffect, useRef, useState } from 'react'
import heroBg from '../assets/hero-bg.jpg'
import cutout from '../assets/frieren-cutout.webp'

export default function Hero() {
  const [ready, setReady] = useState(false)
  const bgRef = useRef(null)

  // Entrée : le titre monte, puis le personnage apparaît
  useEffect(() => { const t = setTimeout(() => setReady(true), 150); return () => clearTimeout(t) }, [])

  // Parallaxe légère du fond
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (bgRef.current && y < window.innerHeight * 1.2) bgRef.current.style.transform = `translateY(${y * 0.25}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="relative flex h-screen min-h-[620px] justify-center overflow-hidden bg-night">
      <div ref={bgRef} className="absolute inset-x-0 -inset-y-[8%] bg-cover bg-center will-change-transform" style={{ backgroundImage: `url(${heroBg})` }} />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-tr from-xgreen/30 via-transparent to-xred/30 mix-blend-soft-light" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-night/55 via-transparent to-night/90" />
     
      <h1 className={`absolute left-1/2 top-1/2 z-[1] -translate-x-1/2 whitespace-nowrap text-[30vw] font-extrabold leading-none tracking-tighter text-snow transition duration-[1200ms] ease-out [text-shadow:0_10px_60px_rgba(0,0,0,.35)] md:text-[25vw] ${ready ? '-translate-y-1/2 opacity-100' : '-translate-y-[30%] opacity-0'}`}>Frieren</h1>
      <img src={cutout} alt="Frieren" className={`absolute bottom-0 left-1/2 z-[2] w-[96vw] -translate-x-1/2 drop-shadow-[0_20px_40px_rgba(0,0,0,.45)] transition duration-[1200ms] delay-[1200ms] ease-out md:w-[min(62vw,820px)] ${ready ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} />
      <p className={`absolute bottom-6 left-5 z-[3] max-w-[62vw] text-xs font-bold transition-opacity delay-[2000ms] duration-1000 [text-shadow:0_2px_14px_rgba(0,0,0,.7)] md:left-14 md:max-w-xs md:text-[.95rem] ${ready ? 'opacity-100' : 'opacity-0'}`}>
        Frieren, la Faucheuse, est une ancienne membre d’un groupe d’aventuriers mené par le héros Himmel, qui a vaincu le Roi Démon et rétabli l’harmonie dans le monde…
      </p>
    </header>
  )
}
