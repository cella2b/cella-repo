import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync, existsSync } from "node:fs"

const site = path => new URL("../" + path, import.meta.url)
const read = path => readFileSync(site(path), "utf8")

test("brand credits, Marcella and the work precede services", () => {
  const home = read("app/page.tsx")
  const positions = ['<BrandShowcase />', 'id="about"', '<Campaigns />', 'id="services"'].map(item => home.indexOf(item))
  assert.ok(positions.every((value, index) => value >= 0 && (index === 0 || value > positions[index - 1])))
  assert.match(read("components/site-header.tsx"), /href: "\/#work"/)
  for (const name of ["brands","work"]) assert.ok(read("components/campaign-carousel.tsx").includes('id="' + name + '"'))
})

test("every card goes straight to a unique published video, including on the wrap to the start", () => {
  const data = read("lib/campaigns.ts")
  const posts = data.split('export const campaigns:')[1].split('type Credit')[0].split(/\n  \{\n/).slice(1)
  assert.equal(posts.length,12)
  const links = new Set()
  for (const [index, post] of posts.entries()) {
    const link = post.match(/url: "([^"]+)"/)?.[1]
    assert.ok(link)
    assert.match(link, /^https:\/\/www\.(?:instagram\.com\/reel\/[\w-]{11}\/|tiktok\.com\/@cella\.channel\/video\/\d{19})$/)
    links.add(link)
    assert.equal(post.includes("image:"), index % 2 === 0)
    assert.equal(post.includes("tone:"), index % 2 === 1)
    if (post.includes("detail:")) assert.ok(post.includes("date:"))
  }
  assert.equal(links.size, posts.length)
  assert.ok(read("components/campaigns.tsx").includes("href={item.url}"))
  assert.doesNotMatch(data, /(?:url|href): "\/(?:projects|portfolio)/)
})

test("each of the 18 brand marks resolves and all local assets are present", () => {
  const data = read("lib/campaigns.ts")
  const ids = [...data.matchAll(/id: "([^"]+)"/g)].map(x => x[1])
  const ordered = [...data.split("export const credits:")[1].matchAll(/"([a-z]+)"/g)].map(x=>x[1])
  assert.equal(new Set(ordered).size,18)
  assert.deepEqual(ordered.sort(), ids.sort())
  for (const [, path] of data.matchAll(/(?:image|clip): "(\/[^"]+)"/g)) assert.ok(existsSync(site("public"+path)), path)
  for (const [, path] of data.matchAll(/logo: "([^"]+)"/g)) assert.ok(existsSync(site("public/images/brands/"+path)), path)
})

test("the public pages include the branded stylesheet with reduced-motion support", () => {
  assert.ok(read("app/layout.tsx").includes('href="/studio-campaigns.css"'))
  const css = read("public/studio-campaigns.css")
  for (const selector of [".campaign-slide", ".service-note", ".brand-mark", ".studio-light", "prefers-reduced-motion: reduce"]) assert.ok(css.includes(selector))
})

test("the film, work, services and enquiry share a heading treatment and project action", () => {
  for (const route of ["app/page.tsx","app/services/page.tsx","components/service-detail-page.tsx",
    "components/campaign-carousel.tsx","components/studio-type.tsx","app/contact/page.tsx"]) {
    const file = read(route)
    assert.match(file, /className="studio-title"/)
    assert.match(file, /<Title lead=/)
    assert.doesNotMatch(file, /text-purple|brush-heading|#0a0a0f/)
  }
  const end = read("components/studio-type.tsx")
  assert.match(end, /encodeURIComponent\(service\)/)
  assert.match(end, /Start a project/)
  assert.match(read("app/page.tsx"), /<Title lead="Content that" script="books"/)
  assert.ok(existsSync(site("public/images/cover-poster.jpg")))
  for (const route of ["app/page.tsx","app/services/page.tsx","components/service-detail-page.tsx"]) {
    assert.ok(read(route).includes("<ClosingShot"))
  }
})

test("the brand and video rails respect manual input and the reduced motion setting", () => {
  const rail = read("components/campaign-carousel.tsx")
  for (const term of ["prefers-reduced-motion: reduce","saveData","pointerDown","ArrowRight","ArrowLeft",
    "Next campaign","Previous campaign","Next brand","Previous brand","visibilitychange"]) assert.ok(rail.includes(term))
  assert.equal((rail.match(/<MotionButton /g) || []).length,2)
  const css = read("public/studio-campaigns.css")
  assert.match(css, /scroll-snap-type: x mandatory/)
  assert.match(css, /prefers-reduced-motion: no-preference/)
  assert.equal((css.match(/{/g) || []).length,(css.match(/}/g) || []).length)
  for (const tone of ["lilac","mango","blue","tomato","pink","pistachio"]) {
    assert.ok(css.includes(".poster-"+tone+" {"))
  }
})
