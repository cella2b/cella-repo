import { ServiceDetailPage } from "@/components/service-detail-page"

export default function CoachingPage() {
  return (
    <ServiceDetailPage
      number="03"
      title="Coaching & Mentoring"
      intro="I work one-on-one with creators and business owners on what to post, how to price their work and how to pitch it."
      deliverables={[
        { title: "Positioning", description: "We’ll make it clear what you do and why someone would hire you." },
        { title: "Offers and pricing", description: "We’ll work through your services, rates and how to talk about them with a client." },
        { title: "Portfolio and pitches", description: "We’ll choose which examples to lead with and work on a pitch for the brands you’d like to reach." },
        { title: "Planning and editing", description: "A way to plan, shoot and edit content that fits around the rest of your week." },
        { title: "Next steps", description: "You’ll leave with a short list of things to work on first." },
      ]}
      approach="Bring your current portfolio, a pitch you’re stuck on or a question about pricing. We’ll work through it together."
      audience="For creators and founders putting together their first offer or rethinking how they sell their work."
    />
  )
}
