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
// Every town is a section on /service-area/#<slug>.
// Vernal, Roosevelt, and Duchesne used to be separate pages; firebase.json
// 301s those URLs to /service-area/. Their lead and blurb are that old copy.
// place is local geography for the owner to confirm.
export const towns = [
  {
    slug: "vernal",
    name: "Vernal",
    county: "Uintah",
    place:
      "The county seat, in Ashley Valley, where US-40 meets US-191.",
    lead: "In Vernal, we hydro-jet lines, clear drains, and run sewer camera inspections for homes and businesses.",
    blurb:
      "A sink that won’t drain, a backup in the main line, or a pipe you want on camera before a repair. Tell us what it’s doing.",
  },
  {
    slug: "naples",
    name: "Naples",
    county: "Uintah",
    place:
      "Immediately east of Vernal on US-40, where SR-45 turns off toward Bonanza.",
    lead: "A drain that won’t clear, or a line you want jetted or on camera before a repair. Tell us the address and what it’s doing.",
  },
  {
    slug: "ballard",
    name: "Ballard",
    county: "Uintah",
    place:
      "A rural town on US-40, with Roosevelt to the west and the Uintah and Ouray Reservation to the east.",
    lead: "A drain that needs snaking, a line to jet, or a camera look at the pipe. Call with the address.",
  },
  {
    slug: "fort-duchesne",
    name: "Fort Duchesne",
    county: "Uintah",
    place:
      "On US-40 between Ballard and Vernal. Headquarters of the Ute Indian Tribe, in the Uintah and Ouray Reservation.",
    lead: "Call or text the address and what’s happening. We’ll talk through a cleaning, a jetting, or a camera inspection.",
  },
  {
    slug: "jensen",
    name: "Jensen",
    county: "Uintah",
    place:
      "On US-40 and the Green River, southeast of Vernal, at the Utah entrance to Dinosaur National Monument. The east end of the area we cover.",
    lead: "If a drain has stopped or you need the sewer line found before any digging, call with the address.",
  },
  {
    slug: "roosevelt",
    name: "Roosevelt",
    county: "Duchesne",
    place: "On US-40 west of Ballard, where SR-121 heads north toward Neola.",
    lead: "In Roosevelt, we clear slow drains, jet sewer lines, and run a camera when you need to see the pipe.",
    blurb:
      "Grease, roots, or a clog that came back after a snake. We’ll look at the line and pick a cleaning method that fits.",
  },
  {
    slug: "duchesne",
    name: "Duchesne",
    county: "Duchesne",
    place:
      "The county seat, where US-191 joins US-40 and Center Street (SR-87) turns north toward Altamont.",
    lead: "Duchesne homeowners and businesses can get a clog cleared, a line jetted, or a camera look before any repair.",
    blurb:
      "Older pipes, a slow drain, or a sewer you want located before anyone digs. Share the address and what’s going on.",
  },
  {
    slug: "myton",
    name: "Myton",
    county: "Duchesne",
    place: "On US-40 between Duchesne and Roosevelt, along the Duchesne River.",
    lead: "Tell us whether it’s a clog to clear, a line to jet, or a pipe to put on camera.",
  },
  {
    slug: "altamont",
    name: "Altamont",
    county: "Duchesne",
    place:
      "North of Duchesne on SR-87, in farm country closer to the Uinta Mountains.",
    lead: "If a drain quits or a sewer line needs cleaning, call with the address. Ask for a camera if you want to see the pipe first.",
  },
  {
    slug: "tabiona",
    name: "Tabiona",
    county: "Duchesne",
    place:
      "In the Duchesne River valley on SR-35, northwest of Duchesne, toward the Uinta Mountains.",
    lead: "It’s off the main highway. The call is still the address, what’s backing up, and whether the line needs cleaning or locating.",
  },
  {
    slug: "fruitland",
    name: "Fruitland",
    county: "Duchesne",
    place:
      "On US-40 west of Starvation Reservoir and Duchesne, at the west end of the area we cover.",
    lead: "From a slow household drain to a line you want jetted or found before any digging, start with the address and what you’re seeing.",
  },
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
