import { readdir, readFile, access } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { towns } from "../src/content.mjs";
import {
  coverImages,
  dominantColor,
  instagramPermalink,
  isBeholdImage,
  isFeedId,
  postAlt,
  postCaption,
} from "../src/assets/instagram.js";
const retiredTowns = ["vernal", "roosevelt", "duchesne"];
const root = resolve("dist"),
  base = (process.env.BASE_PATH || "").replace(/\/$/, "");
let count = 0;
const seen = [];
async function scan(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) await scan(path);
    else if (entry.name.endsWith(".html")) {
      const html = await readFile(path, "utf8");
      if ((html.match(/<h1\b/g) || []).length !== 1)
        throw Error(`${path}: expected one h1`);
      for (const required of [
        'name="description"',
        'rel="canonical"',
        "application/ld+json",
        'id="main"',
      ])
        if (!html.includes(required))
          throw Error(`${path}: missing ${required}`);
      for (const match of html.matchAll(
        /(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g,
      )) {
        const url = match[1].slice(base.length),
          target = resolve(
            root,
            "." + url + (url.endsWith("/") ? "index.html" : ""),
          );
        await access(target).catch(() => {
          throw Error(`${path}: broken link ${url}`);
        });
      }
      for (const img of html.matchAll(/<img\b[^>]*>/g)) {
        const alt = img[0].match(/\balt="([^"]*)"/);
        if (!alt) throw Error(`${path}: img missing alt`);
        if (!alt[1].trim() && !path.includes(`${sep}admin${sep}`))
          throw Error(`${path}: img has empty alt`);
      }
      const redirect = path.endsWith(`${sep}other-services${sep}index.html`);
      let sawBusiness = false;
      let sawFaq = false;
      for (const block of html.matchAll(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
      )) {
        let data;
        try {
          data = JSON.parse(block[1]);
        } catch (error) {
          throw Error(`${path}: invalid JSON-LD (${error.message})`);
        }
        const types = [].concat(data["@type"] || []);
        if (types.includes("PlumbingService")) {
          sawBusiness = true;
          for (const key of [
            "@id",
            "name",
            "url",
            "telephone",
            "email",
            "logo",
            "image",
            "areaServed",
            "hasOfferCatalog",
          ])
            if (data[key] == null) throw Error(`${path}: JSON-LD missing ${key}`);
          if (data.url !== "https://www.highcountryjetting.com")
            throw Error(`${path}: business url is not the canonical domain`);
          const cities = data.areaServed
            .filter((area) => area["@type"] === "City")
            .map((area) => area.name);
          for (const town of towns)
            if (!cities.includes(town.name))
              throw Error(`${path}: areaServed missing ${town.name}`);
          if (
            !Array.isArray(data.hasOfferCatalog.itemListElement) ||
            data.hasOfferCatalog.itemListElement.length < 8
          )
            throw Error(`${path}: service catalog incomplete`);
          if (data.sameAs) {
            for (const link of [].concat(data.sameAs))
              if (typeof link !== "string" || !/^https:\/\//.test(link))
                throw Error(`${path}: sameAs must be https URLs`);
          }
        }
        if (types.includes("FAQPage")) {
          sawFaq = true;
          if (!Array.isArray(data.mainEntity) || data.mainEntity.length < 3)
            throw Error(`${path}: FAQPage needs questions`);
          for (const question of data.mainEntity)
            if (
              question["@type"] !== "Question" ||
              !question.name ||
              !question.acceptedAnswer?.text
            )
              throw Error(`${path}: malformed FAQ question`);
        }
      }
      if (!redirect && !sawBusiness)
        throw Error(`${path}: missing PlumbingService schema`);
      if (
        path.endsWith(`${sep}service-area${sep}index.html`) &&
        !sawFaq
      )
        throw Error(`${path}: missing FAQPage schema`);
      if (
        path.includes(`${sep}service-area${sep}`) &&
        !path.endsWith(`${sep}service-area${sep}index.html`)
      )
        throw Error(`${path}: unexpected page under service-area`);
      if (
        !redirect &&
        (!html.includes('property="og:image"') ||
          !html.includes('name="twitter:card"'))
      )
        throw Error(`${path}: missing social meta`);
      if (
        !html.includes(
          'rel="canonical" href="https://www.highcountryjetting.com',
        )
      )
        throw Error(`${path}: canonical is not on www.highcountryjetting.com`);
      seen.push({ path, html });
      for (const set of html.matchAll(/srcset="([^"]+)"/g)) {
        for (const candidate of set[1].split(",")) {
          const url = candidate.trim().split(/\s+/)[0];
          if (!url.startsWith(base + "/assets/"))
            throw Error(`${path}: srcset missing base path: ${url}`);
          await access(resolve(root, "." + url.slice(base.length))).catch(
            () => {
              throw Error(`${path}: broken srcset ${url}`);
            },
          );
        }
      }
      count++;
    }
  }
}
await scan(root);
const robotsTxt = await readFile(resolve(root, "robots.txt"), "utf8");
const previewLock = /^Disallow: \/$/m.test(robotsTxt);
for (const { path, html } of seen) {
  const rel = path.slice(root.length);
  const blocked =
    rel.endsWith(`${sep}admin${sep}index.html`) ||
    rel.endsWith(`${sep}404.html`) ||
    rel.endsWith(`${sep}other-services${sep}index.html`);
  const noindex = /<meta name="robots" content="noindex/.test(html);
  if ((previewLock || blocked) && !noindex)
    throw Error(`${path}: expected noindex`);
  if (!previewLock && !blocked && noindex)
    throw Error(`${path}: unexpected noindex on a public page`);
}
const home = seen.find((page) => page.path.endsWith(`${sep}dist${sep}index.html`));
const homeTitle = home.html.match(/<title>([^<]*)<\/title>/)[1];
for (const town of ["Vernal", "Roosevelt", "Duchesne"])
  if (!homeTitle.includes(town)) throw Error(`home title missing ${town}`);
const sitemap = await readFile(resolve(root, "sitemap.xml"), "utf8");
const serviceAreaLoc = "https://www.highcountryjetting.com/service-area/";
if (!sitemap.includes(`<loc>${serviceAreaLoc}</loc>`))
  throw Error(`sitemap missing ${serviceAreaLoc}`);
for (const slug of towns.map((town) => town.slug))
  if (sitemap.includes(`/service-area/${slug}`))
    throw Error(`sitemap still lists /service-area/${slug}`);
if (sitemap.includes("/admin/") || sitemap.includes("404.html"))
  throw Error("sitemap includes a non-public URL");
const area = seen.find((page) =>
  page.path.endsWith(`${sep}service-area${sep}index.html`),
);
if (!area) throw Error("missing service area page");
if (!area.html.includes('role="img"') || !area.html.includes('id="map-title"'))
  throw Error("service area map is missing an accessible name");
if (area.html.includes("Ashley Valley") || area.html.includes("have their own pages"))
  throw Error("service area still has per-town description copy");
for (const town of towns) {
  if (!area.html.includes(`<li id="${town.slug}">${town.name}</li>`))
    throw Error(`service area missing list anchor for ${town.name}`);
  if (!area.html.includes(`>${town.name}</text>`))
    throw Error(`service area map is missing ${town.name}`);
}
for (const { path, html } of seen)
  for (const slug of retiredTowns)
    if (html.includes(`/service-area/${slug}`))
      throw Error(`${path}: still links to /service-area/${slug}`);
function expandBraces(pattern) {
  const match = /\{([^{}]*)\}/.exec(pattern);
  if (!match) return [pattern];
  const prefix = pattern.slice(0, match.index);
  const suffix = pattern.slice(match.index + match[0].length);
  return match[1]
    .split(",")
    .flatMap((alternative) => expandBraces(prefix + alternative + suffix));
}
const firebase = JSON.parse(
  await readFile(new URL("../firebase.json", import.meta.url), "utf8"),
);
const redirectTargets = new Set(
  (firebase.hosting?.redirects || [])
    .filter(
      (rule) => rule.type === 301 && rule.destination === "/service-area/",
    )
    .flatMap((rule) => (rule.source ? expandBraces(rule.source) : [])),
);
for (const slug of retiredTowns)
  for (const path of [
    `/service-area/${slug}`,
    `/service-area/${slug}/`,
    `/service-area/${slug}.html`,
    `/service-area/${slug}/index.html`,
  ])
    if (!redirectTargets.has(path))
      throw Error(`firebase.json does not 301 ${path} to /service-area/`);
for (const path of ["/", "/service-area", "/service-area/", "/services/"])
  if (redirectTargets.has(path))
    throw Error(`firebase.json should not redirect ${path}`);
await access(resolve(root, "assets/og.png"));
const recent = seen.find((page) =>
  page.path.endsWith(`${sep}recent-work${sep}index.html`),
);
if (!recent) throw Error("missing recent work page");
const instagram = recent.html.match(
  /<section\b[^>]*\bid="instagram"[^>]*>[\s\S]*?<\/section>/,
);
if (!instagram) throw Error("recent work is missing the Instagram section");
if (/coming soon/i.test(instagram[0]))
  throw Error("Instagram section still says coming soon");
if (!instagram[0].includes("Follow us on Instagram"))
  throw Error("Instagram fallback is missing the follow button");
if (!instagram[0].includes('href="https://www.instagram.com/highcountryjetting/"'))
  throw Error("Instagram follow button does not link to the profile");
if (!instagram[0].includes('data-feed-id="'))
  throw Error("Instagram section is missing data-feed-id");
if (!recent.html.includes(`${base}/assets/instagram.js`))
  throw Error("recent work is missing instagram.js");
if (/w\.behold\.so|<behold-widget/i.test(recent.html))
  throw Error("recent work should render the Behold JSON feed, not the widget script");
const sample = {
  permalink: "https://www.instagram.com/p/CEuzg1FhqDF/",
  altText: "A jetting hose in a cleanout",
  prunedCaption: "Ignore this caption",
  mediaType: "IMAGE",
  sizes: {
    medium: {
      mediaUrl: "https://behold.pictures/post/medium.webp",
      width: 700,
      height: 700,
    },
  },
};
if (!isBeholdImage(sample.sizes.medium.mediaUrl))
  throw Error("Behold image host was rejected");
if (!isBeholdImage("https://cdn.behold.pictures/post/medium.webp"))
  throw Error("Behold image CDN host was rejected");
for (const blocked of [
  "https://scontent-lax3-2.cdninstagram.com/photo.jpg",
  "https://behold.pictures.evil.example/photo.jpg",
  "http://behold.pictures/photo.jpg",
  "https://user:pass@behold.pictures/photo.jpg",
])
  if (isBeholdImage(blocked)) throw Error(`image host should be blocked: ${blocked}`);
if (instagramPermalink(sample.permalink) !== sample.permalink)
  throw Error("Instagram post link was rejected");
if (instagramPermalink("https://evil.example/p/1"))
  throw Error("non-Instagram permalink was accepted");
if (postAlt(sample) !== "A jetting hose in a cleanout")
  throw Error("alt text should prefer Instagram alt text");
if (
  postAlt({ caption: "Clearing a main line https://example.com #work" }) !==
  "Clearing a main line"
)
  throw Error("alt text should fall back to the caption");
if (!postAlt({}).startsWith("Photo from High Country Jetting"))
  throw Error("missing caption needs a fallback alt");
if (postCaption({ prunedCaption: "Short note" }) !== "Short note")
  throw Error("caption was not kept");
if (coverImages(sample)[0]?.mediaUrl !== sample.sizes.medium.mediaUrl)
  throw Error("cover image was not taken from Behold sizes");
if (
  coverImages({
    sizes: { medium: { mediaUrl: "https://cdninstagram.com/x.jpg", width: 10, height: 10 } },
  }).length
)
  throw Error("Instagram CDN images should not be used");
if (dominantColor({ dominant: "18, 56, 79" }) !== "rgb(18, 56, 79)")
  throw Error("dominant color was not parsed");
if (dominantColor({ dominant: "999, 0, 0" }))
  throw Error("out-of-range color was accepted");
if (!isFeedId("zFgp2Jbbk23Ovf1ZUOhq") || isFeedId("") || isFeedId("bad id"))
  throw Error("feed id check failed");
console.log(
  `Checked ${count} pages: local links, headings, JSON-LD, and required metadata pass.`,
);
