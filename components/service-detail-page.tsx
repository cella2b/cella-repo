import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"
import { services } from "@/lib/services"
import { ServiceData } from "@/components/page-structured-data"
import { ServiceQuestions } from "@/components/working-together"
import { ClosingShot, ProjectLink, Title } from "@/components/studio-type"

type ServiceDetailPageProps = {
  number: string
  title: string
  intro: string
  deliverables: Array<{ title: string; description: string }>
  approach: string
  audience: string
}

export function ServiceDetailPage({ number, title, intro, deliverables, approach, audience }: ServiceDetailPageProps) {
  const service = services.find(item => item.number === number)!
  const end = service.title.lastIndexOf(" ")
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="cella-home studio-light services-page">
        <ServiceData title={title} description={intro} path={service.href} />
        <section className="offer-head">
          <Link href="/services" className="cella-text-link"><ArrowLeft size={17} aria-hidden="true" />All services</Link>
          <h1 className="studio-title"><Title lead={service.title.slice(0, end)} script={service.title.slice(end+1)} /></h1>
          <p>{intro}</p>
          <ProjectLink service={service.enquiry} />
        </section>
        <section className="offer-details">
          <div>
            <h2 className="studio-title"><Title lead="What you" script="get" /></h2>
            <p>{audience}</p>
            <p>{approach}</p>
          </div>
          <div>
            {deliverables.map(item => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
        {number === "01" && (
          <section id="partnerships" className="offer-partnership">
            <h2 className="studio-title"><Title lead="Brand" script="partnerships" /></h2>
            <div>
              <p>Want me to share your restaurant, product or destination on @cella.channel? We can plan a Reel, TikTok or Stories for my audience. I quote these separately from content for your own channels.</p>
              <ProjectLink service="Brand Partnership" />
            </div>
          </section>
        )}
        <ServiceQuestions />
        <ClosingShot service={service.enquiry} />
      </main>
      <Footer />
    </>
  )
}
