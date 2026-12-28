import { ServiceDetailPage } from "@/components/service-detail-page"

export default function ContentCreationPage() {
  return (
    <ServiceDetailPage
      number="01"
      title="Content Creation"
      intro="I shoot Reels, TikToks and photos for food, travel and lifestyle brands in Sydney and on location. You get the edits ready to post on your own channels."
      deliverables={[
        { title: "Short-form video", description: "I plan, film and edit vertical videos for Reels and TikTok." },
        { title: "Brand stories", description: "I can interview the people behind your business or take viewers through a visit from start to finish." },
        { title: "Photography", description: "Still images for your social posts, website and campaigns." },
        { title: "Campaign content", description: "For a series, we’ll work out the angle for each video and how the posts fit together." },
        { title: "Content planning", description: "We’ll agree on the opening shot, story and format for each channel before I film." },
      ]}
      approach="We’ll start with the moment you want people to remember, then plan the shots around it."
      audience="For venues, destinations and brands that want original content for their own accounts."
    />
  )
}
