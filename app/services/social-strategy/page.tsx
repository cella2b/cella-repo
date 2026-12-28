import { ServiceDetailPage } from "@/components/service-detail-page"

export default function SocialStrategyPage() {
  return (
    <ServiceDetailPage
      number="02"
      title="Social Strategy & Management"
      intro="I plan your posts, write captions and manage your social accounts. We can build the plan together or I can run it for you."
      deliverables={[
        { title: "Brand positioning", description: "We’ll decide what you want customers to remember about you." },
        { title: "Audience", description: "I’ll help you identify who you want to reach and what they want to know before they book or buy." },
        { title: "Channels", description: "We’ll choose where to post based on your audience and what you can keep up with." },
        { title: "Content direction", description: "Post ideas and recurring formats that sound like your brand." },
        { title: "Publishing plan", description: "A practical schedule for campaigns, regular posts and reviewing results." },
        { title: "Ongoing management", description: "Content and posting across two agreed social platforms. We’ll set the schedule and reporting in your quote." },
      ]}
      approach="I’ll look at what your audience responds to and build the next round of posts around it."
      audience="For business owners who want a clear plan for their socials or someone to take care of posting."
    />
  )
}
