import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { before, test } from "node:test";

const liveUrl = "https://n-service-bottrop.de";
let markup;
let documents;

before(async () => {
  const { default: worker } = await import("../dist/server/index.js");
  const response = await worker.fetch(
    new Request(`${liveUrl}/`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response(null, { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  documents = Array.from(
    html.matchAll(/<script\b[^>]*\btype="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
    ([, json]) => JSON.parse(json),
  ).flatMap((data) => data["@graph"] ?? data);
  markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
});

// Read attributes independently of the order produced by React's server renderer.
function elements(tag, html = markup) {
  const tags = html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, "gi"));
  return Array.from(tags, ([tagHtml]) => Object.fromEntries(
    Array.from(tagHtml.matchAll(/\s([\w:-]+)="([^"]*)"/g), ([, name, value]) => [name.toLowerCase(), value]),
  ));
}

test("renders the German N-Service homepage and its public sharing metadata", () => {
  assert.match(markup, /<html\b[^>]*lang="de"/i);
  assert.match(markup, /<title>[^<]*N-Service[^<]*Bottrop[^<]*<\/title>/i);
  assert.match(markup, /<h1\b/i);
  assert.doesNotMatch(markup, /codex-preview|Your site is taking shape|Building your site/i);
  const text = markup.replace(/<[^>]+>/g, " ");
  assert.doesNotMatch(text, /\b(?:Vorschauversion|Prototyp|Website-Vorschau)\b/i);

  const canonical = elements("link").find((link) => link.rel === "canonical");
  const meta = elements("meta");
  const openGraph = (property) => meta.find((item) => item.property === property)?.content;
  assert.equal(new URL(canonical.href).href, `${liveUrl}/`);
  assert.equal(new URL(openGraph("og:url")).href, `${liveUrl}/`);
  assert.equal(openGraph("og:image"), `${liveUrl}/og.jpg`);
  assert.equal(meta.find((item) => item.name === "twitter:image")?.content, openGraph("og:image"));
});

test("provides working section anchors and the intended contact destinations", () => {
  const ids = new Set(Array.from(markup.matchAll(/\sid="([^"]+)"/g), ([, id]) => id));
  for (const id of ["leistungen", "ablauf", "gebiet", "faq", "kontakt"]) {
    assert.ok(ids.has(id), `Missing homepage section #${id}`);
  }
  const links = elements("a").map(({ href }) => href).filter(Boolean);
  for (const hash of links.filter((href) => href.startsWith("#"))) {
    assert.ok(ids.has(hash.slice(1)), `Broken homepage link ${hash}`);
  }
  assert.ok(links.includes("#leistungen"), "Missing link to services");
  assert.ok(links.includes("tel:+491792273411"), "Missing phone link");
  assert.ok(links.includes("mailto:info@n-service-bottrop.de"), "Missing email link");
  assert.ok(links.some((href) => /^https:\/\/wa\.me\/491792273411\/?(?:\?|$)/.test(href)), "Missing WhatsApp link");
});

test("publishes structured data for the local business and its frequently asked questions", () => {
  const hasType = (item, type) => [item["@type"]].flat().includes(type);
  const business = documents.find((item) => hasType(item, "LocalBusiness"));
  assert.ok(business, "Missing LocalBusiness structured data");
  assert.match(business.name, /N-Service/i);
  assert.equal(new URL(business.url).href, `${liveUrl}/`);
  assert.equal(business.telephone.replace(/\s/g, ""), "+491792273411");
  const faq = documents.find((item) => hasType(item, "FAQPage"));
  assert.ok(Array.isArray(faq?.mainEntity) && faq.mainEntity.length > 0, "Missing FAQ entries");
  for (const question of faq.mainEntity) {
    assert.equal(question["@type"], "Question");
    assert.ok(question.name.trim());
    assert.equal(question.acceptedAnswer["@type"], "Answer");
    assert.ok(question.acceptedAnswer.text.trim());
  }
});

test("serves accessible local WebP photographs for the services", async () => {
  const photos = elements("img").filter(({ src }) => src?.startsWith("/services/"));
  assert.ok(photos.length > 0, "Missing local service photographs");
  const paths = new Set();
  for (const photo of photos) {
    assert.ok(photo.alt?.trim(), `Missing alternative text for ${photo.src}`);
    paths.add(photo.src);
    for (const candidate of photo.srcset?.split(",") ?? []) {
      paths.add(candidate.trim().split(/\s+/)[0]);
    }
  }
  for (const path of paths) {
    assert.match(path, /^\/services\/[\w-]+\.webp$/);
    const file = await readFile(new URL(`../public${path}`, import.meta.url));
    assert.equal(file.toString("ascii", 0, 4), "RIFF");
    assert.equal(file.toString("ascii", 8, 12), "WEBP");
  }
});

test("shows the three rooms first and keeps comparisons relevant to each service", async () => {
  const { default: worker } = await import("../dist/server/index.js");
  const rooms = ["Dachzimmer", "Esszimmer", "Keller"];
  const choices = (html) => elements("button", html).filter((button) => "aria-pressed" in button);
  const labels = (buttons) => buttons.map((button) => button["aria-label"]);
  const home = choices(markup);
  assert.deepEqual(labels(home.slice(0, 3)), rooms);
  assert.equal(home.length, 9);
  assert.equal(home[0]["aria-pressed"], "true");
  assert.equal(elements("img").filter((img) => img.src === "/einsaetze/dachzimmer.jpg" && img.alt).length, 2);

  for (const [slug, expected] of [["entruempelung", rooms], ["gartenpflege", labels(home.slice(3))]]) {
    const response = await worker.fetch(
      new Request(`${liveUrl}/leistungen/${slug}`),
      { ASSETS: { fetch: async () => new Response(null, { status: 404 }) } },
      { waitUntil() {}, passThroughOnException() {} },
    );
    assert.equal(response.status, 200);
    const buttons = choices((await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ""));
    assert.deepEqual(labels(buttons), expected);
    assert.equal(buttons[0]["aria-pressed"], "true");
  }
});

test("links the five indexed services to the local business on the canonical domain", async () => {
  const { default: worker } = await import("../dist/server/index.js");
  const fetchUrl = (url) => worker.fetch(
    new Request(url),
    { ASSETS: { fetch: async () => new Response(null, { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  const robots = await (await fetchUrl(`${liveUrl}/robots.txt`)).text();
  assert.ok(robots.includes(`Sitemap: ${liveUrl}/sitemap.xml`));
  const sitemap = await (await fetchUrl(`${liveUrl}/sitemap.xml`)).text();
  const sitemapUrls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), ([, loc]) => loc);
  const business = documents.find((item) => [item["@type"]].flat().includes("LocalBusiness"));
  const catalog = business.hasOfferCatalog.itemListElement.map((item) => item.itemOffered);
  assert.equal(catalog.length, 5);
  assert.deepEqual(new Set(sitemapUrls), new Set([`${liveUrl}/`, ...catalog.map((item) => item.url)]));
  const homeLinks = new Set(elements("a").map((link) => link.href));
  for (const offer of catalog) {
    assert.ok(homeLinks.has(new URL(offer.url).pathname));
    const response = await fetchUrl(offer.url);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.includes(`rel="canonical" href="${offer.url}"`));
    const graph = Array.from(
      html.matchAll(/<script\b[^>]*\btype="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
      ([, json]) => JSON.parse(json),
    ).flatMap((data) => data["@graph"] ?? data);
    const service = graph.find((item) => item["@type"] === "Service");
    assert.equal(service["@id"], offer["@id"]);
    assert.equal(service.provider["@id"], business["@id"]);
  }
  assert.equal((await fetchUrl(`${liveUrl}/leistungen/unbekannt`)).status, 404);
  const legacy = await fetchUrl("https://n-service-bottrop-prototyp.kevin1337pro.chatgpt.site/leistungen/gartenpflege?quelle=test");
  assert.equal(legacy.status, 308);
  assert.equal(legacy.headers.get("location"), `${liveUrl}/leistungen/gartenpflege?quelle=test`);
});
