// Links point to the original posts. Counts are dated snapshots for individual videos.
type Post = {
  id: string
  brand: string
  url: string
  story: string
  logo?: string
}
type Scene = Post & { image: string; clip?: string; quote?: string }
type Poster = Post & { tone: string; headline: string; detail?: string; date?: string }
export const campaigns: readonly (Scene | Poster)[] = [
  {
    id: "streets", brand: "Placemaking NSW", logo: "nsw-placemaking-logo.png",
    image: "/campaigns/streets.webp", clip: "/campaigns/streets.mp4",
    story: "Free gelato on a lunch break in Barangaroo. I filmed the Reel, TikTok and ad creative.",
    url: "https://www.instagram.com/reel/DO5dyI0kwqZ/",
  },
  {
    id: "merivale", brand: "Merivale", logo: "merivale-logo.png", tone: "lilac",
    story: "Good Luck Restaurant Lounge’s 2-for-1 crab offer",
    headline: "13,903", detail: "Instagram accounts reached", date: "December 2024",
    url: "https://www.instagram.com/reel/DCi4bvXRMNK/",
  },
  {
    id: "milford", brand: "Pure Milford", image: "/campaigns/milford.webp", clip: "/campaigns/milford.mp4",
    story: "From Queenstown to the foot of a waterfall on a hosted Milford Sound cruise.",
    url: "https://www.instagram.com/reel/C_FfYv1qBgr/",
  },
  {
    id: "kitchenaid", brand: "KitchenAid", logo: "kitchenaid-logo.png", tone: "mango",
    headline: "Mango granita", story: "I made mango granita with the Pure Power Blender and filmed the recipe for Instagram.",
    url: "https://www.instagram.com/reel/DThnydbk8Eg/",
  },
  {
    id: "cross", brand: "Kings Cross Quarter", image: "/images/projects/kings-cross-coca-cola.webp",
    quote: "Videos are my favourite so far. Super authentic and warm.",
    story: "Seven neighbourhood videos, from the first stop to the voiceover. Here’s the finale.",
    url: "https://www.instagram.com/reel/DRtxtAHExxb/",
  },
  {
    id: "vibe", brand: "Vibe Hotels", tone: "blue", headline: "367.1K", detail: "TikTok views",
    date: "15 November 2026", story: "What a $169 winter stay in Sydney looked like, from check-in to heading out.",
    url: "https://www.tiktok.com/@cella.channel/video/7654885116430404884",
  },
  {
    id: "google", brand: "Google Australia", logo: "google-logo.webp", image: "/images/projects/paddys-markets.jpg",
    story: "I used Google Lens at Paddy’s Markets to identify ingredients, then asked Gemini what to cook.",
    url: "https://www.instagram.com/reel/DMIJ1koT_Ac/",
  },
  {
    id: "doordash", brand: "DoorDash", tone: "tomato", headline: "Dinner booked",
    story: "I booked Epicurean in the app and filmed dinner for a Reel, a TikTok and three Stories.",
    url: "https://www.instagram.com/reel/DRTxoe-E--4/",
  },
  {
    id: "aperol", brand: "Aperol", image: "/images/projects/barangaroo-house.jpg",
    story: "I filmed Golden Hours with Aperol on the Barangaroo waterfront.",
    url: "https://www.instagram.com/reel/DQobpZvk9nM/",
  },
  {
    id: "uber", brand: "Uber × Red Cross", tone: "pink", headline: "207.3K", detail: "TikTok views",
    date: "15 November 2026", story: "I cleared out my wardrobe to show how the Uber × Red Cross Clothing Drive works.",
    url: "https://www.tiktok.com/@cella.channel/video/7694476693469154581",
  },
  {
    id: "paddys", brand: "Paddy’s Markets", logo: "paddys-logo.png", image: "/campaigns/markets.webp", clip: "/campaigns/markets.mp4",
    story: "I asked eight stallholders what keeps them coming back to Haymarket and Flemington.",
    url: "https://www.instagram.com/reel/DgucgWUTyOY/",
  },
  {
    id: "bakery", brand: "Top Impression Bakery", tone: "pistachio", headline: "Freshly baked",
    story: "A first look at the Green Square pastry counter when Top Impression opened its sixth Sydney bakery.",
    url: "https://www.instagram.com/reel/Dbp3sAwTSWB/",
  },
]

type Credit = Pick<Post, "brand" | "id" | "logo"> & { url?: string }
const otherCredits: Credit[] = [
  { id: "mirvac", brand: "Mirvac", logo: "mirvac-logo.svg" },
  { id: "ninja", brand: "Ninja", logo: "ninja-logo.png" },
  { id: "harris", brand: "Harris Farm Markets", url: "https://www.tiktok.com/@cella.channel/video/7595510948777954580" },
  { id: "quest", brand: "Quest", url: "https://www.tiktok.com/@cella.channel/video/7596486250106850581" },
  { id: "parramatta", brand: "City of Parramatta", url: "https://www.tiktok.com/@cella.channel/video/7523905693544434952" },
  { id: "corelle", brand: "Corelle", url: "https://www.tiktok.com/@cella.channel/video/7586622109116402965" },
]

const creditById = new Map([...campaigns, ...otherCredits].map(item => [item.id, item]))
export const credits: Credit[] = [
  "merivale", "kitchenaid", "google", "uber", "vibe", "paddys",
  "doordash", "streets", "aperol", "ninja", "milford", "cross",
  "mirvac", "harris", "bakery", "quest", "corelle", "parramatta",
].map(id => creditById.get(id)!)
