import { Title } from "./studio-type"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export function WorkingTogether() {
  return <section className="cella-section cella-process" aria-labelledby="process-heading">
    <div className="cella-section-heading">
      <h2 className="studio-title" id="process-heading"><Title lead="Working" script="together" /></h2>
      <Link href="/contact" className="cella-text-link">Tell me your idea <ArrowUpRight size={18} aria-hidden="true" /></Link>
    </div>
    <ol className="cella-process-grid">
      {[
        ["Your idea", "Tell me who you want to reach, what you’re planning and when it’s happening."],
        ["The brief", "We’ll agree on what I’ll make, where it’ll run, how you can use it, timing and cost."],
        ["The shoot", "I’ll shoot and edit your content, then send it to you for review before it goes out."],
      ].map(([title, copy], i) => <li key={title}><span className="cella-eyebrow">0{i + 1}</span><h3>{title}</h3><p>{copy}</p></li>)}
    </ol>
  </section>
}

export function ServiceQuestions() {
  return <section className="cella-section cella-faq" aria-labelledby="questions-heading">
    <h2 className="studio-title" id="questions-heading"><Title lead="A few" script="answers" /></h2>
    <div>
      {[
        ["Content creation or a creator partnership?", "Content creation gives your business videos and photos to publish on its own channels. A creator partnership includes agreed posts through @cella.channel. These are quoted separately, so your brief determines the right fit."],
        ["Do you work outside Sydney?", "I’m based in Sydney and also create travel and destination content. Send through the location and dates so we can discuss availability, travel and the scope of the shoot."],
        ["Can the content be used in ads?", "Tell me where and how you want to use it. We’ll agree on usage rights, the length of the campaign and paid promotion in your quote."],
        ["How do I get a quote?", "Share your business, goals, location and timing through the enquiry page. If you have a budget or deliverables in mind, include those too. I’ll help you find the right approach."],
      ].map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}
    </div>
  </section>
}
