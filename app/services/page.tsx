import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"
import { ServiceCards } from "@/components/service-cards"
import { ServiceQuestions, WorkingTogether } from "@/components/working-together"
import { BreadcrumbData } from "@/components/page-structured-data"

export default function ServicesPage() {
  return (
    <main id="main-content" tabIndex={-1} className="cella-home studio-light min-h-screen">
      <BreadcrumbData items={[{ name: "Services", path: "/services" }]} />
      <SiteHeader />

      <section className="cella-page-hero border-b border-border px-6 pb-20 pt-36 md:pb-28 md:pt-44">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-purple-300">How we can work together</p>
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <h1 className="text-6xl font-bold uppercase leading-[0.86] tracking-[-0.05em] sm:text-8xl lg:text-9xl">
              What I do
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              I shoot videos, run social accounts and work one-on-one with creators and business owners.
            </p>
          </div>
        </div>
      </section>

      <section className="services-stage" aria-label="Services">
        <ServiceCards />
      </section>

      <section className="cella-section cella-partnership-note" aria-label="Creator partnerships">
        <div><p className="cella-eyebrow">Your brand, through the CELLA lens</p><h2>CREATOR PARTNERSHIPS.</h2><p className="cella-section-description mt-6">For campaigns published through @cella.channel, explore food, travel and experience-led collaborations.</p></div>
        <Link href="/services/content-creation#partnerships" className="cella-button">Explore partnerships <ArrowRight size={18} aria-hidden="true" /></Link>
      </section>

      <WorkingTogether />
      <ServiceQuestions />

      <section className="border-y border-border bg-card px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-purple-300">Not sure where to start?</p>
            <h2 className="text-4xl font-bold uppercase leading-[0.95] tracking-tight md:text-6xl">
              Tell me what you are building.
            </h2>
          </div>
          <div className="md:justify-self-end">
            <p className="mb-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Share your goals, audience and what is currently getting in the way. I will recommend the clearest next
              step for your brand.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-foreground bg-foreground px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-background transition-colors hover:bg-card hover:text-foreground"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
