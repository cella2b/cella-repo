import Link from "next/link"
import Image from "next/image"
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"
import { CellaMark, CellaSignature } from "@/components/cella-signature"
import { Campaigns } from "@/components/campaigns"
import { CoverIntro } from "@/components/cover-intro"
import { CoverVideo } from "@/components/cover-video"
import { createPageMetadata, SITE_DESCRIPTION } from "@/lib/seo"
import { services } from "@/lib/services"

export const metadata = createPageMetadata({
  title: "Marcella Bava | CELLA · Sydney Content Creator",
  description: SITE_DESCRIPTION,
  path: "/",
})

const brands = [
  { src: "/images/brands/merivale-logo.png", alt: "Merivale" },
  { src: "/images/brands/kitchenaid-logo.png", alt: "KitchenAid" },
  { src: "/images/brands/mirvac-logo.svg", alt: "Mirvac" },
  { src: "/images/brands/google-logo.webp", alt: "Google" },
  { src: "/images/brands/nsw-placemaking-logo.png", alt: "Placemaking NSW" },
  { src: "/images/brands/ninja-logo.png", alt: "Ninja" },
]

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

        <section id="brands" className="cella-brand-strip" aria-labelledby="brands-heading">
          <p id="brands-heading" className="cella-eyebrow">Brands that trust us</p>
          <div>
            {brands.map(brand => (
              <Image key={brand.alt} src={brand.src} alt={brand.alt} width={150} height={52} sizes="(max-width: 600px) 25vw, 150px" className="cella-brand-logo" />
            ))}
          </div>
        </section>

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
              <h2 id="about-heading">HEY, I’M MARCELLA.</h2>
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

        <section id="services" className="cella-section cella-services" aria-labelledby="services-heading">
          <div className="cella-section-heading">
            <h2 id="services-heading">WHAT I DO<span className="cella-accent">.</span></h2>
            <Link href="/services" className="cella-text-link">All services <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className="cella-service-list">
            {services.map(service => (
              <Link key={service.href} href={service.href} className="cella-service">
                <span>{service.number}</span>
                <div><h3>{service.title}</h3><p>{service.description}</p></div>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </div>
          <Link href="/services/content-creation#partnerships" className="cella-text-link cella-services-link">
            Partner with @cella.channel <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </section>

        <section id="contact" className="cella-contact-banner" aria-labelledby="contact-heading">
          <div className="cella-section">
            <h2 id="contact-heading">LET’S TALK.</h2>
            <Link href="/contact" className="cella-button cella-button-light">
              Start a project <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
