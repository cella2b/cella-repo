import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"
import { ServiceCards } from "@/components/service-cards"
import { ClosingShot, Title } from "@/components/studio-type"
import { ServiceQuestions, WorkingTogether } from "@/components/working-together"
import { BreadcrumbData } from "@/components/page-structured-data"

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="cella-home studio-light services-page">
        <BreadcrumbData items={[{ name: "Services", path: "/services" }]} />
        <section className="services-stage" aria-labelledby="service-list">
          <div className="services-intro">
            <h1 id="service-list" className="studio-title"><Title lead="What I" script="do" /></h1>
            <Link href="/#work" className="cella-text-link">See my work <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <ServiceCards />
          <Link href="/services/content-creation#partnerships" className="cella-text-link creator-partner">
            Partner with @cella.channel <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </section>
        <WorkingTogether />
        <ServiceQuestions />
        <ClosingShot />
      </main>
      <Footer />
    </>
  )
}
