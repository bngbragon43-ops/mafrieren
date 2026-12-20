import { useMemo } from 'react'

/** Chute de neige décorative (CSS uniquement, sans interaction) */
export default function Snow({ count = 70 }) {
  const flakes = useMemo(() => Array.from({ length: count }, () => ({
    left: Math.random() * 100, size: 3 + Math.random() * 6, dur: 9 + Math.random() * 14,
    delay: -Math.random() * 22, drift: (Math.random() - 0.5) * 160, o: 0.4 + Math.random() * 0.6,
  })), [count])
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden motion-reduce:hidden">
      {flakes.map((f, i) => (
        <i key={i} className="mobile-snowflake absolute -top-4 animate-fall rounded-full bg-white blur-[.5px]"
          style={{ left: `${f.left}%`, width: f.size, height: f.size, opacity: f.o, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, '--drift': `${f.drift}px` }} />
      ))}
    </div>
  )
}
