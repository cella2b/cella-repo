"use client"

import { ChevronDown } from "lucide-react"
import { useEffect, useRef, type ReactNode } from "react"

// A short stretch of native scrolling crossfades the two layers of a single film.
// The stage's own height may change when the phone's browser bar slides away.
function trackCover(section: HTMLElement, stage: HTMLElement) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
  let frame = 0
  let previous = -1

  function render() {
    frame = 0
    const distance = section.offsetHeight - stage.offsetHeight
    const position = distance > 0 ? -section.getBoundingClientRect().top / distance : 0
    const progress = Math.max(0, Math.min(1, position))
    if (previous === progress) return
    previous = progress
    const fade = (start: number, end: number) => {
      const t = Math.min(1, Math.max(0, (progress - start) / (end - start)))
      return t * t * (3 - 2 * t)
    }
    stage.style.setProperty("--signature", String(1 - fade(0, 0.35)))
    stage.style.setProperty("--headline", String(fade(0.20, 0.59)))
    stage.style.setProperty("--shade", String(fade(0.06, 0.48)))
    stage.toggleAttribute("data-introduced", progress >= 0.40)
  }

  function update() {
    if (!frame) frame = requestAnimationFrame(render)
  }

  function syncMotion() {
    window.removeEventListener("scroll", update)
    if (!motion.matches) window.addEventListener("scroll", update, { passive: true })
    update()
  }

  const size = new ResizeObserver(update)
  size.observe(section)
  size.observe(stage)
  motion.addEventListener("change", syncMotion)
  window.addEventListener("pageshow", update)
  syncMotion()
  return () => {
    size.disconnect()
    motion.removeEventListener("change", syncMotion)
    window.removeEventListener("pageshow", update)
    window.removeEventListener("scroll", update)
    cancelAnimationFrame(frame)
  }
}

export function CoverIntro({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (section.current && stage.current) return trackCover(section.current, stage.current)
  }, [])

  function showIntro() {
    const root = section.current
    const scene = stage.current
    if (!root || !scene) return
    const start = window.scrollY + root.getBoundingClientRect().top
    window.scrollTo({ top: start + (root.offsetHeight - scene.offsetHeight) * 0.86, behavior: "smooth" })
  }

  return (
    <section className="cella-cover-hero" aria-labelledby="hero-heading" ref={section}>
      <div ref={stage} className="cella-cover-stage">
        <button type="button" className="cella-cover-next" onClick={showIntro} aria-label="Show introduction">
          <ChevronDown size={26} strokeWidth={1.6} aria-hidden="true" />
        </button>
        {children}
      </div>
    </section>
  )
}
