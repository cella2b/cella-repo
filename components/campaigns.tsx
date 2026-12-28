import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { campaigns, credits } from "@/lib/campaigns"
import { BrandRail, CampaignCarousel } from "./campaign-carousel"

export function BrandShowcase() {
  return (
    <BrandRail>
      {credits.map(({ id, brand, logo, url }) => {
        const mark = logo
          ? <Image src={"/images/brands/" + logo} alt={brand} width={155} height={60} sizes="155px" draggable={false} />
          : <span>{brand}</span>
        return url ? (
          <a key={id} className={"brand-mark mark-" + id} href={url} target="_blank" rel="noopener noreferrer"
            aria-label={"Watch my video for " + brand} draggable={false}>{mark}</a>
        ) : <span key={id} className={"brand-mark mark-" + id}>{mark}</span>
      })}
    </BrandRail>
  )
}

export function Campaigns() {
  return (
    <CampaignCarousel>
      {campaigns.map(item => {
        const platform = item.url.startsWith("https://www.tiktok.com/") ? "TikTok" : "Instagram"
        return (
          <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" draggable={false}
            aria-label={`Watch ${item.brand} on ${platform}`} aria-describedby={`story-${item.id}`}
            className={"campaign-card post-" + item.id + ("image" in item
              ? " campaign-film" : " campaign-poster poster-" + item.tone)}>
            {"image" in item ? (
              <>
                <Image src={item.image} alt="" fill unoptimized={!!item.clip} sizes="(max-width: 700px) 80vw, 380px" />
                {item.clip && <video muted playsInline loop preload="none" width="540" height="960" data-clip={item.clip} aria-hidden="true" />}
                {item.quote && (
                  <figure>
                    <blockquote>“{item.quote}”</blockquote>
                    <figcaption>Justin, Kings Cross</figcaption>
                  </figure>
                )}
                <div className="campaign-copy" id={`story-${item.id}`}>
                  <h3>{item.brand}</h3>
                  <p>{item.story}</p>
                </div>
              </>
            ) : (
              <>
                <h3>{item.logo ? <Image src={"/images/brands/" + item.logo} alt={item.brand} width={210} height={70} /> : item.brand}</h3>
                <div id={`story-${item.id}`} className="poster-body">
                  {item.id === "merivale" && <p>{item.story}</p>}
                  {item.detail ? (
                    <>
                      <strong className="poster-figure">{item.headline}</strong>
                      <span>{item.detail}</span>
                      {item.id === "merivale" && (
                        <div className="share-counts"><span><b>330</b> shares</span><span><b>181</b> saves</span></div>
                      )}
                    </>
                  ) : (
                    <strong className="poster-title">{item.headline.split(" ")[0]} <em>{item.headline.split(" ")[1]}</em></strong>
                  )}
                  {item.id !== "merivale" && <p>{item.story}</p>}
                  {item.date && <small>{item.date}</small>}
                </div>
              </>
            )}
            <span className="post-open">Watch on {platform} <ArrowUpRight size={18} aria-hidden="true" /></span>
          </a>
        )
      })}
    </CampaignCarousel>
  )
}
