import { useEffect, useRef } from 'react'
import { reelStrip, titles } from '../content.js'
import { usePlayer } from './Video.jsx'

// Endless strip of muted, auto-playing clips that slides from right to left.
// All categories play back to back, then it loops forever.
// Hover speeds it up (smoothly); clicking a clip opens the full YouTube video with sound.

const clips = reelStrip.categories.flatMap((c) => c.clips)
const HOVER_BOOST = 3.5 // how many times faster it moves while the mouse is on it

export default function ReelStrip() {
  const trackRef = useRef(null)
  const hover = useRef(false)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let offset = 0
    let speed = reelStrip.speed
    let last = performance.now()
    let raf
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const target = reelStrip.speed * (hover.current ? HOVER_BOOST : 1)
      speed += (target - speed) * Math.min(1, dt * 4) // ease into the new speed
      const half = el.scrollWidth / 2
      offset = (offset + speed * dt) % half
      el.style.transform = `translate3d(${-offset}px, 0, 0)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section className="pt-6 md:pt-10" aria-label="Best work">
      <div
        className="strip relative overflow-hidden"
        onMouseEnter={() => (hover.current = true)}
        onMouseLeave={() => (hover.current = false)}
      >
        <div ref={trackRef} className="flex w-max gap-3 pr-3 will-change-transform md:gap-[18px] md:pr-[18px]">
          {[0, 1].map((copy) => clips.map((id) => <ClipCard key={copy + id} id={id} hidden={copy === 1} />))}
        </div>
      </div>
    </section>
  )
}

function ClipCard({ id, hidden }) {
  const open = usePlayer()
  const ref = useRef(null)

  // Only play clips that are on screen, so phones don't decode 40 videos at once.
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { rootMargin: '0px 300px' },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <button
      type="button"
      onClick={() => open({ id, title: titles[id] || '', vertical: true })}
      className="strip-card group relative block shrink-0 overflow-hidden rounded-2xl border border-line bg-panel"
      aria-label={'Play ' + (titles[id] || 'video')}
      tabIndex={hidden ? -1 : undefined}
      aria-hidden={hidden || undefined}
    >
      <video
        ref={ref}
        src={`/strip/${id}.mp4`}
        poster={`/strip/${id}.jpg`}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
      />
      <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-ink/55 opacity-0 backdrop-blur-md transition duration-500 group-hover:opacity-100">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
      </span>
    </button>
  )
}
