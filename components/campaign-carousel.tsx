"use client"

import useEmblaCarousel from "embla-carousel-react"
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react"
import { Children, type ReactNode, useEffect, useRef, useState } from "react"

export function CampaignCarousel({ children }: { children: ReactNode }) {
  const [viewport, slider] = useEmblaCarousel({ align: "start", loop: true, duration: 42 })
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [reduced, setReduced] = useState(true)
  const count = Children.count(children)

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const sync = () => {
      setReduced(preference.matches)
      setPaused(preference.matches || !!connection?.saveData)
    }
    sync()
    preference.addEventListener("change", sync)
    return () => preference.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    if (!slider) return
    const change = () => setActive(slider.selectedScrollSnap())
    const stop = () => setPaused(true)
    const resize = () => { slider.rootNode().scrollLeft = 0; change() }
    resize()
    slider.on("select", change).on("pointerDown", stop).on("reInit", resize)
    return () => {
      slider.off("select", change).off("pointerDown", stop).off("reInit", resize)
    }
  }, [slider])

  // Both the timer and the films stop when the strip leaves the page or tab.
  useEffect(() => {
    const node = root.current
    if (!node) return
    let inView = false
    const sync = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.2
      sync()
    }, { threshold: [0, 0.2] })
    observer.observe(node)
    document.addEventListener("visibilitychange", sync)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", sync)
    }
  }, [])

  useEffect(() => {
    if (!slider || paused || hovered || !visible) return
    const timer = window.setInterval(() => slider.scrollNext(), 4700)
    return () => window.clearInterval(timer)
  }, [slider, paused, hovered, visible])

  useEffect(() => {
    if (!slider || !visible || paused) return
    const films = slider.rootNode().querySelectorAll<HTMLVideoElement>("video[data-clip]")
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const film = entry.target as HTMLVideoElement
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          if (!film.hasAttribute("src")) film.src = film.dataset.clip!
          void film.play().catch(() => {}) // Poster remains visible if autoplay is unavailable.
        } else film.pause()
      }
    }, { threshold: [0, 0.2] })
    films.forEach(film => observer.observe(film))
    return () => { observer.disconnect(); films.forEach(film => film.pause()) }
  }, [slider, visible, paused])

  function move(direction: number) {
    if (!slider) return
    setPaused(true)
    if (direction > 0) slider.scrollNext(reduced)
    else slider.scrollPrev(reduced)
  }

  return (
    <section id="work" ref={root} aria-labelledby="campaign-heading" aria-roledescription="carousel"
      className="campaigns"
      onKeyDown={event => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault()
          move(event.key === "ArrowRight" ? 1 : -1)
        }
      }}
      onFocus={event => {
        if (event.target.matches(":focus-visible") && !event.currentTarget.contains(event.relatedTarget)) setPaused(true)
      }}
    >
      <div className="campaign-top cella-section">
        <h2 id="campaign-heading">MY WORK<span className="cella-accent">.</span></h2>
        <div className="campaign-controls" hidden={!slider}>
          <span aria-live={paused ? "polite" : "off"} aria-atomic="true">
            {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          <button type="button" onClick={() => setPaused(value => !value)}
            aria-label={paused ? "Play campaign carousel and films" : "Pause campaign carousel and films"}>
            {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
          </button>
          <button type="button" onClick={() => move(-1)} aria-label="Previous campaign"><ArrowLeft size={21} /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next campaign"><ArrowRight size={21} /></button>
        </div>
      </div>
      <div className="campaign-viewport" data-ready={!!slider} ref={viewport}
        onPointerMove={event => { if (event.pointerType === "mouse") setHovered(true) }}
        onPointerLeave={() => setHovered(false)}
        onFocus={event => { if (event.target.matches(":focus-visible")) setPaused(true) }}
      >
        <div className="campaign-track">
          {Children.map(children, (child, index) => (
            <div className="campaign-slide" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${count}`}>
              {child}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
