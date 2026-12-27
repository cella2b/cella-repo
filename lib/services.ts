// One public catalogue keeps the home page, service index and enquiry options aligned.
// Commercial rates belong in the encrypted partner-kit records, never here.
export const services = [
  {
    number: "01", title: "Content creation", enquiry: "Content Creation",
    description: "I shoot and edit Reels, TikToks and photos for your socials.",
    href: "/services/content-creation", cta: "Explore content",
  },
  {
    number: "02", title: "Social strategy & management", enquiry: "Social Strategy & Management",
    description: "I plan what to post, write the captions and manage your accounts.",
    href: "/services/social-strategy", cta: "Explore social",
  },
  {
    number: "03", title: "Coaching & mentoring", enquiry: "Coaching & Mentoring",
    description: "I work one-on-one with creators and business owners on content, pricing and pitching.",
    href: "/services/coaching", cta: "Explore coaching",
  },
] as const

export const enquiryServices = [services[0].enquiry, "Brand Partnership", services[1].enquiry, services[2].enquiry]
