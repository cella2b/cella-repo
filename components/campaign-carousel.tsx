"use client"

import { Title } from "./studio-type"
import useEmblaCarousel from "embla-carousel-react"
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react"
import { Children, type ReactNode, useEffect, useRef, useState } from "react"

function useMotion() {
  const [stopped, stop] = useState(true)
  const [reduced, reduce] = useState(true)
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)")
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const update = () => {
      reduce(query.matches)
      stop(query.matches || !!connection?.saveData)
    }
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])
  return { stopped, stop, reduced }
}

function MotionButton({ stopped, toggle, label }: { stopped: boolean; toggle: () => void; label: string }) {
  const Icon = stopped ? Play : Pause
  return <button type="button" onClick={toggle} aria-label={`${stopped ? "Play" : "Pause"} ${label}`}>
    <Icon size={16} fill="currentColor" aria-hidden="true" />
  </button>
}

// The rail uses one copy of each brand. Native scrolling works before hydration.
export function BrandRail({ children }: { children: ReactNode }) {
  const [viewport, rail] = useEmblaCarousel({ align: "start", loop: true, duration: 50, dragFree: true })
  const { stopped, stop, reduced } = useMotion()
  const [reading, setReading] = useState(false)

  useEffect(() => {
    if (!rail || stopped || reading) return
    let timer: number | undefined
    const interrupt = () => stop(true)
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer)
      if (entry.isIntersecting) timer = window.setInterval(() => {
        if (!document.hidden) rail.scrollNext()
      }, 2750)
    })
    observer.observe(rail.rootNode())
    rail.on("pointerDown", interrupt)
    return () => { observer.disconnect(); clearInterval(timer); rail.off("pointerDown", interrupt) }
  }, [rail, reading, stopped, stop])

  return (
    <section id="brands" aria-labelledby="brands-heading" className="brand-ribbon">
      <div className="brand-heading">
        <h2 id="brands-heading" className="studio-title"><Title lead="Brands that" script="trust us" /></h2>
        <div className="reel-controls" hidden={!rail}>
          <MotionButton stopped={stopped} label="brand scroll" toggle={() => stop(!stopped)} />
          <button type="button" aria-label="Previous brand" onClick={() => { stop(true); rail?.scrollPrev(reduced) }}><ArrowLeft size={18} /></button>
          <button type="button" aria-label="Next brand" onClick={() => { stop(true); rail?.scrollNext(reduced) }}><ArrowRight size={18} /></button>
        </div>
      </div>
      <div className="brand-viewport" data-ready={!!rail} ref={viewport}
        onPointerEnter={event => { if (event.pointerType === "mouse") setReading(true) }}
        onPointerLeave={() => setReading(false)} onFocus={() => stop(true)}>
        <div className="brand-track">{children}</div>
      </div>
    </section>
  )
}

export function CampaignCarousel({ children }: { children: ReactNode }) {
  const [viewport, slider] = useEmblaCarousel({ align: "start", loop: true, duration: 38 })
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const { stopped, stop, reduced } = useMotion()
  const count = Children.count(children)

  useEffect(() => {
    if (!slider) return
    const change = () => setActive(slider.selectedScrollSnap())
    const interrupt = () => stop(true)
    const node = slider.rootNode()
    const resize = () => { node.scrollLeft = 0; change() }
    // Horizontal trackpad gestures page through the work. Vertical scroll is never trapped.
    let total = 0
    let last = 0
    let locked = false
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      if (event.cancelable) event.preventDefault()
      if (event.timeStamp - last > 140) { total = 0; locked = false }
      last = event.timeStamp
      total += event.deltaX
      if (locked || Math.abs(total) < 25) return
      interrupt()
      if (total > 0) slider?.scrollNext(reduced)
      else slider?.scrollPrev(reduced)
      locked = true
    }
    resize()
    node.addEventListener("wheel", wheel, { passive: false })
    slider.on("select", change).on("pointerDown", interrupt).on("reInit", resize)
    return () => {
      node.removeEventListener("wheel", wheel)
      slider.off("select", change).off("pointerDown", interrupt).off("reInit", resize)
    }
  }, [slider, stop, reduced])

  useEffect(() => {
    const node = root.current
    if (!node) return
    let onScreen = false
    const sync = () => setVisible(onScreen && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting && entry.intersectionRatio >= 0.18
      sync()
    }, { threshold: [0, 0.18] })
    observer.observe(node)
    document.addEventListener("visibilitychange", sync)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", sync)
    }
  }, [])

  useEffect(() => {
    if (!slider || stopped || hovered || !visible) return
    const timer = window.setInterval(() => slider.scrollNext(), 4700)
    return () => window.clearInterval(timer)
  }, [slider, stopped, hovered, visible])

  useEffect(() => {
    if (!slider || !visible || stopped) return
    const films = slider.rootNode().querySelectorAll<HTMLVideoElement>("video[data-clip]")
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const film = entry.target as HTMLVideoElement
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          if (!film.hasAttribute("src")) film.src = film.dataset.clip!
          void film.play().then(() => {
            if (film.videoWidth) film.toggleAttribute("data-playing", true)
          }).catch(() => film.removeAttribute("data-playing"))
        } else film.pause()
      }
    }, { threshold: [0, 0.2] })
    films.forEach(film => observer.observe(film))
    return () => { observer.disconnect(); films.forEach(film => film.pause()) }
  }, [slider, visible, stopped])

  function move(direction: number) {
    stop(true)
    if (direction > 0) slider?.scrollNext(reduced)
    else slider?.scrollPrev(reduced)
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
        if (event.target.matches(":focus-visible") && !event.currentTarget.contains(event.relatedTarget)) stop(true)
      }}
    >
      <div className="campaign-top">
        <h2 id="campaign-heading" className="studio-title"><Title lead="My" script="work" /></h2>
        <div className="reel-controls" hidden={!slider}>
          <span aria-live={stopped ? "polite" : "off"} aria-atomic="true">
            {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          <MotionButton stopped={stopped} label="campaign carousel and films" toggle={() => stop(!stopped)} />
          <button type="button" onClick={() => move(-1)} aria-label="Previous campaign"><ArrowLeft size={21} /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next campaign"><ArrowRight size={21} /></button>
        </div>
      </div>
      <div className="campaign-viewport" data-ready={!!slider} ref={viewport}
        onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true) }}
        onPointerLeave={() => setHovered(false)}
        onFocus={event => { if (event.target.matches(":focus-visible")) stop(true) }}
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
