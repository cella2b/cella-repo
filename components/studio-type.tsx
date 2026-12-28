import Link from "next/link"
import { ArrowRight } from "lucide-react"

// Solid type for the opening words. A single, hand-lettered ending, like the film.
export function Title({ lead, script }: { lead: string; script: string }) {
  return <>{lead} <em>{script}
    <svg viewBox="0 0 180 20" className="signature-line" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="1" d="M3 14 Q76 1 176 8 Q135 8 98 16" />
    </svg>
  </em></>
}

export function ProjectLink({ service }: { service?: string }) {
  const href = service ? "/contact?service=" + encodeURIComponent(service) : "/contact"
  return <Link href={href} className="cella-button">
    Start a project <ArrowRight size={18} aria-hidden="true" />
  </Link>
}

export function ClosingShot({ service }: { service?: string }) {
  return <section id="contact" className="closing-shot" aria-labelledby="contact-heading">
    <h2 id="contact-heading" className="studio-title"><Title lead="Let’s" script="talk" /></h2>
    <ProjectLink service={service} />
  </section>
}
