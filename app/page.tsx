import { createPageMetadata } from "@/lib/seo"
import { portfolioMarkup } from "./cella-markup"
import { PortfolioControls } from "./portfolio-controls"
import "./cella-portfolio.css"

export const metadata = createPageMetadata({
  title: "Cella | Marcella Bava, Sydney food and travel creator",
  description: "I’m Marcella. Watch my work, browse my Sydney guides and get my Klook and Holafly discount codes.",
  path: "/",
})

export default function Home() {
  // Render the whole page at build time, then attach the film and browsing controls.
  return (
    <>
      <link rel="preload" href="/cella/v5/strong.woff" as="font" type="font/woff" crossOrigin="anonymous" />
      <main id="main-content" tabIndex={-1} dangerouslySetInnerHTML={{ __html: portfolioMarkup }} />
      <PortfolioControls />
    </>
  )
}
