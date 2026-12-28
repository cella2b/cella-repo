import Link from "next/link"
import { CellaMark } from "./cella-signature"
import { ArrowUpRight } from "lucide-react"

export function Footer() {
  return <footer className="cella-footer"><div className="cella-footer-inner">
    <div className="cella-footer-top">
      <div><Link href="/" aria-label="CELLA home" className="footer-ink"><CellaMark /></Link><p className="mt-4">For businesses that take socials seriously.</p></div>
      <nav aria-label="Footer navigation"><Link href="/#about">About me</Link><Link href="/#work">My work</Link><Link href="/#services">What I do</Link><Link href="/contact">Let’s talk</Link></nav>
    </div>
    <div className="cella-footer-bottom"><p>© {new Date().getFullYear()} CELLA · Sydney, Australia</p><div className="flex flex-wrap gap-x-7"><a href="mailto:info@heycella.com">info@heycella.com</a><a href="https://www.instagram.com/cella.channel/" target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={14} className="ml-2" aria-hidden="true" /></a></div></div>
  </div></footer>
}
