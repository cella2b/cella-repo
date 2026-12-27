import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync, existsSync } from "node:fs"

const site = path => new URL("../" + path, import.meta.url)
const read = path => readFileSync(site(path), "utf8")

test("the creator and her campaign work come before the service catalogue", () => {
  const home = read("app/page.tsx")
  const positions = ['id="brands"', 'id="about"', '<Campaigns />', 'id="services"'].map(item => home.indexOf(item))
  assert.ok(positions.every((value, index) => value >= 0 && (index === 0 || value > positions[index - 1])))
  assert.match(read("components/site-header.tsx"), /href: "\/#work"/)
  assert.match(read("components/campaign-carousel.tsx"), /id="work"/)
})

test("public examples use local media or published Reels and skip retired pages", () => {
  const work = read("components/campaigns.tsx")
  assert.doesNotMatch(work, /(?:url|href)="\/(?:projects|portfolio)/)
  const links = [...work.matchAll(/url="([^"]+)"/g)].map(match => match[1])
  assert.ok(links.length >= 4)
  for (const link of links) assert.match(link, /^https:\/\/www\.instagram\.com\/reel\/[\w-]+\/$/)
  const files = [...(work + read("app/page.tsx")).matchAll(/(?:image|src|clip)="(\/[^"]+)"/g)]
  assert.ok(files.length > 5)
  for (const [, path] of files) assert.ok(existsSync(site("public" + path)), path)
})
