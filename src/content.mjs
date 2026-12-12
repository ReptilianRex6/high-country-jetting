export const business = {
  name: "High Country Jetting",
  phone: "(435) 823-5388",
  tel: "+14358235388",
  email: "highcountryjetting@gmail.com",
  domain: "https://www.highcountryjetting.com",
};
export const services = [
  [
    "hydro-jetting",
    "Hydro-jetting",
    "A thorough clean for stubborn buildup.",
    "High-pressure water clears grease, sludge, roots, and debris from drain and sewer lines. We assess the line and choose an appropriate cleaning method for the job.",
  ],
  [
    "drain-cleaning",
    "Drain cleaning",
    "Get things moving again.",
    "Professional snaking helps clear blockages in smaller residential lines. Depending on the condition of the pipe, jetting may follow to remove remaining buildup.",
  ],
  [
    "descaling",
    "Pipe descaling",
    "Help older pipes flow freely.",
    "Mechanical descaling removes accumulated scale and corrosion from cast iron and older metal drain lines. An inspection helps determine whether descaling is right for your pipes.",
  ],
  [
    "inspection",
    "Camera inspections",
    "See what’s happening underground.",
    "Sewer cameras help identify blockages, buildup, and visible pipe damage. Ask about troubleshooting, property inspections, or planning maintenance.",
  ],
  [
    "locating",
    "Line locating",
    "Know where your line runs.",
    "Electronic equipment helps trace underground sewer lines and their depth before repair or excavation. Contact us to discuss the line you need located.",
  ],
];
export const other = [
  [
    "Gutter cleaning",
    "Clearing leaves and debris, flushing channels, and cleaning downspouts to help water drain away from your property.",
  ],
  [
    "Chimney sweeping",
    "Cleaning for fireplaces and wood-burning stoves to remove soot and creosote. Available work depends on safe access and the condition of the chimney.",
  ],
  [
    "Power washing",
    "Hot-water pressure washing for residential surfaces, commercial sites, and equipment. Tell us about the surface and buildup so we can discuss the right approach.",
  ],
];
// Approved real client photos only: {src, alt, caption, width, height}.
export const work = [
  { slug: 'jetting-equipment', alt: 'High Country Jetting trailer and hoses at an outdoor job site', caption: 'Jetting equipment on site', width: 1280, height: 1707 },
  { slug: 'indoor-drain-work', alt: 'Technician feeding a green hose into an indoor drain access', caption: 'Indoor drain service', width: 1280, height: 1707 },
  { slug: 'drain-inspection', alt: 'Technician working beside drain inspection equipment indoors', caption: 'A closer look at the line', width: 1280, height: 1707 },
  { slug: 'gutter-cleaning', alt: 'Open roof gutter with debris and cleaning equipment', caption: 'Gutter cleaning in progress', width: 1280, height: 1707 },
  { slug: 'gutter-detail', alt: 'Close view beneath a gutter guard during maintenance', caption: 'Gutter maintenance up close', width: 1280, height: 1707 },
  { slug: 'jetting-trailer', alt: 'High Country Jetting equipment trailer parked inside a workshop', caption: 'Equipment ready for the next job', width: 1125, height: 2000 },
];

// Confirmed communities in Uintah and Duchesne counties.
// The service area runs from Fruitland to Jensen.
// lat/lon are published town coordinates, used only to place the schematic map.
// Each town is a list item at /service-area/#<slug>.
// Vernal, Roosevelt, and Duchesne used to be separate pages; firebase.json
// 301s those URLs to /service-area/.
export const towns = [
  { slug: "vernal", name: "Vernal", county: "Uintah", lat: 40.45083, lon: -109.52278 },
  { slug: "naples", name: "Naples", county: "Uintah", lat: 40.42917, lon: -109.49694 },
  { slug: "ballard", name: "Ballard", county: "Uintah", lat: 40.295, lon: -109.95833 },
  { slug: "fort-duchesne", name: "Fort Duchesne", county: "Uintah", lat: 40.29333, lon: -109.86333 },
  { slug: "jensen", name: "Jensen", county: "Uintah", lat: 40.36722, lon: -109.35722 },
  { slug: "roosevelt", name: "Roosevelt", county: "Duchesne", lat: 40.29083, lon: -109.99694 },
  { slug: "duchesne", name: "Duchesne", county: "Duchesne", lat: 40.16329, lon: -110.40293 },
  { slug: "myton", name: "Myton", county: "Duchesne", lat: 40.19639, lon: -110.06417 },
  { slug: "altamont", name: "Altamont", county: "Duchesne", lat: 40.35889, lon: -110.28806 },
  { slug: "tabiona", name: "Tabiona", county: "Duchesne", lat: 40.35417, lon: -110.70944 },
  { slug: "fruitland", name: "Fruitland", county: "Duchesne", lat: 40.21278, lon: -110.83972 },
];

export const faqs = [
  {
    q: "Where do you work?",
    a: "Across the Uintah Basin, from Fruitland to Jensen, including Vernal, Roosevelt, and Duchesne.",
  },
  {
    q: "What if I’m outside the service area?",
    a: `Call anyway at ${business.phone}. We can often make arrangements for jobs outside the Basin.`,
  },
  {
    q: "What’s the difference between hydro-jetting and snaking?",
    a: "Snaking helps clear a blockage in a smaller residential line. Hydro-jetting uses high-pressure water to clear grease, sludge, roots, and debris from the pipe. Depending on the condition of the line, jetting may follow a snake to wash out what’s left. We assess the line and choose an appropriate method.",
  },
  {
    q: "How do I request service?",
    a: `Call or text ${business.phone}, or email ${business.email}. Share your name, the town, what’s happening, and a good time to talk. Please call for urgent issues. Email response times can vary.`,
  },
];

// Behold JSON feed id, the id in https://feeds.behold.so/<id>.
// Leave this empty until the owner creates the feed. The id is public.
// Paste it between the quotes. Do not put a Behold API token here.
export const instagramFeedId = "";

// Public profiles. The build copies these URLs into JSON-LD sameAs.
export const profiles = [
  {
    label: "Google Business Profile",
    url: "https://maps.app.goo.gl/GthDx15HMS8DQn7VA",
  },
  {
    label: "Facebook",
    url: "https://www.facebook.com/people/High-Country-Jetting/61577259598908/",
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/highcountryjetting/",
  },
];

// TODO(owner): postal address to publish, or leave null.
// Shape: { "@type": "PostalAddress", streetAddress, addressLocality, addressRegion, postalCode, addressCountry }
export const address = null;

// TODO(owner): hours to publish, or leave null. The site does not state hours today.
// Shape: ["Mo-Fr 08:00-17:00"]  (schema.org openingHours text)
export const openingHours = null;

// TODO(owner): map coordinates to publish, or leave null.
// Shape: { "@type": "GeoCoordinates", latitude, longitude }
export const geo = null;
