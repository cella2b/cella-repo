import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/footer"
import { Title } from "@/components/studio-type"

export default function NotFound() {
  return <><SiteHeader />
    <main id="main-content" tabIndex={-1} className="cella-home studio-light services-page">
      <section className="offer-head">
        <h1 className="studio-title"><Title lead="Page not" script="found" /></h1>
        <p>That link no longer works. You can watch my videos on the homepage.</p>
        <Link href="/#work" className="cella-button">See my work</Link>
      </section>
    </main>
    <Footer />
  </>
}
