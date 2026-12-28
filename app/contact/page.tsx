import { ArrowUpRight, Instagram, Mail } from "lucide-react"
import { Title } from "@/components/studio-type"
import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"
import { EnquiryForm } from "@/components/enquiry-form"
import { BreadcrumbData } from "@/components/page-structured-data"

export default function Contact() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="cella-page-hero studio-light contact-page min-h-screen px-[5%] pb-24 pt-36 md:pt-44">
        <BreadcrumbData items={[{ name: "Contact", path: "/contact" }]} />
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
          <section>
            <h1 className="studio-title"><Title lead="Let’s" script="talk" /></h1>
            <p className="mt-7 max-w-sm text-base leading-8">What are you planning? Tell me about your brand, when you need the content and where you’d like to share it.</p>
            <a href="mailto:info@heycella.com" className="mt-9 flex min-h-11 items-center gap-3 text-base"><Mail size={19} />info@heycella.com</a>
            <a href="https://www.instagram.com/cella.channel/" target="_blank" rel="noopener noreferrer" className="mt-3 flex min-h-11 items-center gap-3 text-sm"><Instagram size={19} />@cella.channel <ArrowUpRight size={16} /></a>
          </section>
          <EnquiryForm />
        </div>
      </main>
      <Footer />
    </>
  )
}
