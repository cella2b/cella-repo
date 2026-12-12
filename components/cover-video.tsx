"use client"

import Image from "next/image"
import { Pause, Play } from "lucide-react"
import { useEffect, useRef, useState } from "react"

function playFilm(player: HTMLVideoElement) {
  if (!player.hasAttribute("src") || player.error) {
    player.src = "/video/cella-original-cover.mp4"
  }
  // Browsers can decline autoplay. The play button stays available in that case.
  void player.play().catch(() => {})
}

export function CoverVideo() {
  const video = useRef<HTMLVideoElement>(null)
  const wantsPlayback = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [hasFrame, setHasFrame] = useState(false)

  useEffect(() => {
    const player = video.current
    if (!player) return

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    let onScreen = false

    const syncPlayback = () => {
      if (onScreen && !document.hidden && wantsPlayback.current) playFilm(player)
      else player.pause()
    }

    function applyPreference() {
      wantsPlayback.current = !motion.matches && !connection?.saveData
      syncPlayback()
    }

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      syncPlayback()
    })
    applyPreference()
    observer.observe(player)
    motion.addEventListener("change", applyPreference)
    document.addEventListener("visibilitychange", syncPlayback)
    return () => {
      observer.disconnect()
      motion.removeEventListener("change", applyPreference)
      document.removeEventListener("visibilitychange", syncPlayback)
    }
  }, [])

  function toggle() {
    const player = video.current
    if (!player) return
    wantsPlayback.current = player.paused
    if (player.paused) playFilm(player)
    else player.pause()
  }

  return (
    <>
      <div className="cella-cover-media" aria-hidden="true">
        <Image src="/images/cover-poster.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          onPlaying={(event) => {
            setPlaying(true)
            setHasFrame(event.currentTarget.videoWidth > 0)
          }}
          onPause={() => setPlaying(false)}
          onError={() => {
            setPlaying(false)
            setHasFrame(false)
          }}
          className={`absolute inset-0 h-full w-full object-cover ${hasFrame ? "opacity-100" : "opacity-0"}`}
        />
      </div>
      <button type="button" className="cella-cover-toggle" onClick={toggle} aria-label={playing ? "Pause cover video" : "Play cover video"}>
        {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
        <span>{playing ? "Pause film" : "Play film"}</span>
      </button>
    </>
  )
}
