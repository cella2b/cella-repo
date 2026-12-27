import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { CampaignCarousel } from "./campaign-carousel"

type ReelProps = {
  brand: string
  url: string
  story: string
  image?: string
  clip?: string
}

function Reel({ brand, url, story, image, clip }: ReelProps) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer"
       className={image ? "campaign-card campaign-film" : "campaign-card campaign-recipe"}>
      {image ? (
        <>
          <Image src={image} alt="" fill unoptimized={!!clip} sizes="(max-width: 700px) 80vw, 350px" />
          {clip && (
            <video muted playsInline loop preload="none" poster={image} data-clip={clip} aria-hidden="true" />
          )}
        </>
      ) : (
        <div className="recipe-art" aria-hidden="true">
          <Image src="/images/brands/kitchenaid-logo.png" width={200} height={48} alt="" />
          <span>MANGO<br />GRANITA</span>
        </div>
      )}
      <div className="campaign-copy">
        <h3 className={image ? undefined : "sr-only"}>{brand}</h3>
        <p>{story}</p>
        <span>Watch on Instagram <ArrowUpRight aria-hidden="true" size={16} /></span>
      </div>
    </a>
  )
}

// Link directly to published posts. No account embeds, tracking scripts or old project pages.
export function Campaigns() {
  return (
    <CampaignCarousel>
      <Reel
        brand="Placemaking NSW"
        image="/campaigns/streets.webp"
        clip="/campaigns/streets.mp4"
        story="Spring in the Streets at Barangaroo. I filmed the festival for Instagram, TikTok and the client’s ads."
        url="https://www.instagram.com/reel/DO5dyI0kwqZ/"
      />
      <div className="campaign-card campaign-results">
        <h3><Image src="/images/brands/merivale-logo.png" width={152} height={68} alt="Merivale" /></h3>
        <p>Good Luck Restaurant Lounge’s 2-for-1 crab offer</p>
        <dl>
          <div><dt>Instagram accounts reached</dt><dd>13,903</dd></div>
          <div><dt>Shares</dt><dd>330</dd></div>
          <div><dt>Saves</dt><dd>181</dd></div>
        </dl>
        <small>Instagram Insights · December 2024</small>
      </div>
      <Reel
        brand="Pure Milford"
        image="/campaigns/milford.webp"
        clip="/campaigns/milford.mp4"
        story="I filmed the trip from Queenstown to Milford Sound for a hosted coach and cruise partnership."
        url="https://www.instagram.com/reel/C_FfYv1qBgr/"
      />
      <Reel
        brand="KitchenAid"
        story="I turned fresh mangoes into granita for a recipe Reel featuring the Pure Power Blender."
        url="https://www.instagram.com/reel/DThnydbk8Eg/"
      />
      <div className="campaign-card campaign-quote">
        <Image src="/images/projects/kings-cross-coca-cola.webp" alt="" fill sizes="(max-width: 700px) 80vw, 350px" />
        <figure>
          <blockquote>“Videos are my favourite so far. Super authentic and warm.”</blockquote>
          <figcaption>Justin, Kings Cross</figcaption>
        </figure>
        <div className="campaign-copy">
          <h3>Kings Cross Quarter</h3>
          <p>I filmed, voiced and edited seven videos, from brunch on Roslyn Street to a night out on Kellett Street.</p>
        </div>
      </div>
      <Reel
        brand="Google Australia"
        image="/images/projects/paddys-markets.jpg"
        story="Google invited me to Paddy’s Markets to try Lens and Gemini for ingredient spotting and recipe ideas."
        url="https://www.instagram.com/reel/DMIJ1koT_Ac/"
      />
      <Reel
        brand="Aperol"
        image="/images/projects/barangaroo-house.jpg"
        story="I took my audience to Barangaroo for Golden Hours with Aperol."
        url="https://www.instagram.com/reel/DQobpZvk9nM/"
      />
    </CampaignCarousel>
  )
}
