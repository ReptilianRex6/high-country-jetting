// Recent work Instagram grid, rendered from a Behold JSON feed.
// GET https://feeds.behold.so/<id> is public (no token) and CORS-enabled.
// Optimized images come from behold.pictures, not Instagram's expiring CDN.
//
// Hosting does not send a Content-Security-Policy, so this request and those
// images are allowed. Firebase App Check covers Firestore, Storage, and
// AI Logic only; it is not initialized here and does not gate this fetch.
// If a CSP is added later, allow:
//   connect-src https://feeds.behold.so
//   img-src https://behold.pictures https://*.behold.pictures

const SIZE_NAMES = ["small", "medium", "large", "full"];
const FEED_ID = /^[A-Za-z0-9_-]{6,128}$/;

export function isFeedId(value) {
  return typeof value === "string" && FEED_ID.test(value);
}

export function isBeholdImage(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }
  if (parsed.protocol !== "https:" || parsed.username || parsed.password) return false;
  const host = parsed.hostname;
  return host === "behold.pictures" || host.endsWith(".behold.pictures");
}

export function instagramPermalink(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return "";
  }
  if (parsed.protocol !== "https:") return "";
  if (parsed.hostname !== "www.instagram.com" && parsed.hostname !== "instagram.com") return "";
  return parsed.href;
}

export function dominantColor(palette) {
  const parts = String(palette?.dominant || "")
    .split(",")
    .map((part) => Number(part.trim()));
  if (parts.length !== 3 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return "";
  return `rgb(${parts.join(", ")})`;
}

function clip(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1).replace(/\s+\S*$/, "");
  return `${cut || text.slice(0, max - 1)}…`;
}

function cleanText(value) {
  return String(value || "")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[#@][\w.]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function postAlt(post) {
  const alt = cleanText(post?.altText);
  if (alt) return clip(alt, 180);
  const caption = cleanText(post?.prunedCaption || post?.caption);
  if (caption) return clip(caption, 180);
  const video = post?.mediaType === "VIDEO" || post?.isReel;
  return video
    ? "Video from High Country Jetting on Instagram"
    : "Photo from High Country Jetting on Instagram";
}

export function postCaption(post) {
  return clip(cleanText(post?.prunedCaption || post?.caption), 110);
}

export function coverImages(post) {
  const lists = [post?.sizes, ...(Array.isArray(post?.children) ? post.children.map((child) => child?.sizes) : [])];
  for (const sizes of lists) {
    const images = SIZE_NAMES.flatMap((name) => {
      const size = sizes?.[name];
      const width = Number(size?.width);
      const height = Number(size?.height);
      if (!size || !isBeholdImage(size.mediaUrl) || !Number.isFinite(width) || width <= 0) return [];
      return [
        {
          name,
          mediaUrl: size.mediaUrl,
          width: Math.round(width),
          height: Number.isFinite(height) && height > 0 ? Math.round(height) : 0,
        },
      ];
    });
    if (images.length) return images;
  }
  return [];
}

function showFallback(section) {
  section.querySelector(".instagram-grid")?.setAttribute("hidden", "");
  section.querySelector(".instagram-fallback")?.removeAttribute("hidden");
}

function showGrid(section) {
  section.querySelector(".instagram-fallback")?.setAttribute("hidden", "");
  section.querySelector(".instagram-grid")?.removeAttribute("hidden");
}

function renderPost(post, grid, section) {
  const href = instagramPermalink(post?.permalink);
  const images = coverImages(post);
  if (!href || !images.length) return null;
  const preferred = images.find((image) => image.name === "medium") || images[images.length - 1];
  const img = document.createElement("img");
  img.src = preferred.mediaUrl;
  img.alt = postAlt(post);
  img.width = preferred.width;
  if (preferred.height) img.height = preferred.height;
  img.loading = "lazy";
  img.decoding = "async";
  const srcset = images
    .filter((image) => !image.mediaUrl.includes(","))
    .map((image) => `${image.mediaUrl} ${image.width}w`)
    .join(", ");
  if (srcset) img.srcset = srcset;
  img.sizes = "(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw";
  const link = document.createElement("a");
  link.href = href;
  const tone = dominantColor(post?.colorPalette);
  if (tone) link.style.background = tone;
  link.append(img);
  const figure = document.createElement("figure");
  figure.append(link);
  const caption = postCaption(post);
  if (caption) {
    const cap = document.createElement("figcaption");
    cap.textContent = caption;
    figure.append(cap);
  }
  img.addEventListener("error", () => {
    figure.remove();
    if (!grid.children.length) showFallback(section);
  });
  return figure;
}

async function loadFeed(feedId) {
  const response = await fetch(`https://feeds.behold.so/${encodeURIComponent(feedId)}`, {
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw new Error(`Instagram feed responded ${response.status}`);
  const data = await response.json();
  if (!data || !Array.isArray(data.posts) || !data.posts.length) throw new Error("Instagram feed had no posts");
  return data.posts;
}

function mount() {
  const section = document.getElementById("instagram");
  if (!section) return;
  const feedId = (section.dataset.feedId || "").trim();
  // No id yet: the static fallback is already in the page.
  if (!isFeedId(feedId)) return;
  const grid = section.querySelector(".instagram-grid");
  if (!grid) return;
  loadFeed(feedId)
    .then((posts) => {
      const figures = posts.map((post) => renderPost(post, grid, section)).filter(Boolean);
      if (!figures.length) throw new Error("Instagram feed had no usable posts");
      grid.replaceChildren(...figures);
      showGrid(section);
    })
    .catch((err) => {
      console.warn("Instagram feed unavailable:", err);
      showFallback(section);
    });
}

if (typeof document !== "undefined") mount();
