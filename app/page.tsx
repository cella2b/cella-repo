import Link from "next/link"
import Image from "next/image"
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"
import { CellaMark, CellaSignature } from "@/components/cella-signature"
import { BrandShowcase, Campaigns } from "@/components/campaigns"
import { CoverIntro } from "@/components/cover-intro"
import { CoverVideo } from "@/components/cover-video"
import { createPageMetadata, SITE_DESCRIPTION } from "@/lib/seo"
import { ServiceCards } from "@/components/service-cards"

export const metadata = createPageMetadata({
  title: "Marcella Bava | CELLA · Sydney Content Creator",
  description: SITE_DESCRIPTION,
  path: "/",
})

export default function Home() {
  return (
    <>
      <SiteHeader overFilm />
      <main id="main-content" tabIndex={-1} className="cella-home">
        <CoverIntro>
          <CoverVideo />
          <div className="cella-cover-shade" aria-hidden="true" />
          <CellaSignature />
          <div className="cella-cover-copy">
            <h1 id="hero-heading">CONTENT THAT BOOKS</h1>
            <p>For businesses that take socials seriously.</p>
            <Link href="/contact" className="cella-button">
              Start a project <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </CoverIntro>

        <BrandShowcase />

        <section id="about" className="creator-intro" aria-labelledby="about-heading">
          <div className="cella-section creator-inner">
            <div className="creator-photo">
              <Image
                src="/campaigns/marcella.webp" alt="Marcella Bava filming in Barangaroo, Sydney"
                width={840} height={1008} sizes="(max-width: 700px) 90vw, (max-width: 1200px) 40vw, 450px"
              />
              <CellaMark />
            </div>
            <div className="creator-bio">
              <h2 id="about-heading">Hey, I’m <em>Marcella.</em></h2>
              <p>I’m the Sydney creator behind CELLA. I make the kind of videos you send to the group chat with “when are we going?”</p>
              <p>I’ve filmed a seven-part guide to Kings Cross, taken a cruise through Milford Sound and made mango granita for KitchenAid. I plan, shoot and edit each story myself.</p>
              <div className="creator-links">
                <a href="#work" className="cella-text-link">See my work <ArrowDown size={17} aria-hidden="true" /></a>
                <a href="https://www.instagram.com/cella.channel/" target="_blank" rel="noopener noreferrer" className="cella-text-link">
                  @cella.channel <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <Campaigns />

        <section id="services" className="services-stage" aria-labelledby="services-heading">
          <div className="services-intro">
            <h2 id="services-heading" className="brush-heading">What I do</h2>
            <Link href="/services" className="cella-text-link">All services <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <ServiceCards />
          <Link href="/services/content-creation#partnerships" className="cella-text-link creator-partner">
            Partner with @cella.channel <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </section>

        <section id="contact" className="say-hello" aria-labelledby="contact-heading">
          <h2 id="contact-heading" className="brush-heading">Let’s talk.</h2>
          <Link href="/contact" className="cella-button">Start a project <ArrowRight size={19} aria-hidden="true" /></Link>
        </section>
      </main>
      <Footer />
    </>
  )
}
