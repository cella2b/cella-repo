import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { services } from "@/lib/services"

// Small pen drawings share the colour and line weight of the handwritten titles.
const sketches = [
  "M12 29Q13 24 21 24L34 23L40 14L59 14L65 22L80 23Q88 23 88 31L87 60Q87 67 80 66L17 67Q10 66 11 57ZM63 46C64 25 33 25 32 45C31 65 62 67 63 46ZM40 45Q40 38 48 37M73 31L78 31M77 16L81 5M84 18L94 11M69 14L68 6",
  "M15 25Q14 17 23 17L76 16Q86 15 85 25L84 58Q84 68 76 67L23 68Q13 68 14 58ZM15 30L84 29M31 8L31 23M66 7L66 23M48 44C36 31 25 48 48 60C74 43 54 32 48 44Z",
  "M42 54Q36 55 30 54L16 63L19 49C-3 34 11 9 41 10C61 9 75 20 73 33M46 51C44 26 91 24 91 48Q91 57 82 62L86 71L73 65Q50 68 46 51ZM24 31L26 31M37 31L39 31M50 31L52 31M60 50Q67 58 76 48",
]

export function ServiceCards() {
  return (
    <div className="service-cards">
      {services.map((service, i) => (
        <Link key={service.href} href={service.href} className="service-note">
          <svg className="note-icon" viewBox="0 0 100 80" fill="none" aria-hidden="true">
            <path d={sketches[i]} stroke="currentColor" strokeWidth={3.4} strokeLinejoin="round" strokeLinecap="round" />
          </svg>
          <div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
          <ArrowUpRight className="note-arrow" aria-hidden="true" />
        </Link>
      ))}
    </div>
  )
}
