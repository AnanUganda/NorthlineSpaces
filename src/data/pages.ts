/**
 * Page-by-page content registry — the single source of truth for every piece of
 * editable text on the site.
 *
 * Each page maps to one Wix CMS collection ("Page: Home", "Page: About", …) that
 * holds ONE entry. Its fields appear in the CMS in the order listed here, with
 * these labels, so the editor reads top-to-bottom like the page itself.
 *
 * - `default` is what the site shows when the CMS field is empty.
 * - Text may contain {deliveryFee}, {deliveryRadius}, {town} or {callbackMinutes};
 *   they're filled in from "Site-wide: Business details & footer", so a price
 *   change there updates every sentence that mentions it.
 * - `scripts/cms-sync.mjs` creates/updates the CMS collections from this file
 *   (it only ever fills EMPTY fields — it never overwrites the client's edits).
 *
 * To make new text editable: add a field here, use `t("key")` in the page, run
 * `node scripts/cms-sync.mjs`.
 */
import { seo } from "./seo.ts";
import { privacy, terms, accessibility, type LegalDoc } from "./legal.ts";

export type FieldType = "TEXT" | "IMAGE";
export type Field = { key: string; label: string; default: string; type?: FieldType };
export type PageDef = { collection: string; title: string; slug: string; fields: Field[] };

const f = (key: string, label: string, def: string, type: FieldType = "TEXT"): Field => ({
  key,
  label,
  default: def,
  type,
});

/** Section label + two-part heading (the second part is set in bronze). */
const head = (n: number, name: string, p: string, label: string, heading: string, accent: string): Field[] => [
  f(`${p}Label`, `${n} · ${name} — Small label`, label),
  f(`${p}Heading`, `${n} · ${name} — Heading`, heading),
  f(`${p}Accent`, `${n} · ${name} — Heading, bronze part`, accent),
];

/** Inner-page hero: keyword line (Google), headline, bronze part, intro, optional photo. */
const hero = (keyword: string, headline: string, accent: string, sub: string, image = true): Field[] => [
  f("heroKeyword", "1 · Top of page — Keyword line (small text, helps Google)", keyword),
  f("heroHeadline", "1 · Top of page — Headline", headline),
  f("heroAccent", "1 · Top of page — Headline, bronze part", accent),
  f("heroSub", "1 · Top of page — Intro text", sub),
  ...(image ? [f("heroImage", "1 · Top of page — Photo (optional; leave empty to keep the current one)", "", "IMAGE")] : []),
];

/** "Bold start. The rest of the sentence." bullet pairs. */
const pairs = (n: number, name: string, p: string, items: [string, string][]): Field[] =>
  items.flatMap(([lead, rest], i) => [
    f(`${p}${i + 1}Lead`, `${n} · ${name} — Point ${i + 1}, bold start`, lead),
    f(`${p}${i + 1}Text`, `${n} · ${name} — Point ${i + 1}, rest of the sentence`, rest),
  ]);

const list = (n: number, name: string, p: string, items: string[], noun = "Point"): Field[] =>
  items.map((t, i) => f(`${p}${i + 1}`, `${n} · ${name} — ${noun} ${i + 1}`, t));

const titled = (n: number, name: string, p: string, items: [string, string][], noun = "Card"): Field[] =>
  items.flatMap(([title, text], i) => [
    f(`${p}${i + 1}Title`, `${n} · ${name} — ${noun} ${i + 1} title`, title),
    f(`${p}${i + 1}Text`, `${n} · ${name} — ${noun} ${i + 1} text`, text),
  ]);

/** A policy page: hero, "last updated", short summary, then numbered sections (+2 spare slots). */
const legalFields = (slug: string, doc: LegalDoc): Field[] => [
  ...hero(doc.keyword, doc.headline, doc.accent, doc.intro, false),
  f("updated", "2 · Last updated line", doc.updated),
  f("summary", "2 · The short version (box at the top)", doc.summary),
  ...[...doc.sections, ["", ""], ["", ""]].flatMap(([h, t], i) => [
    f(`s${i + 1}Heading`, `3 · Section ${i + 1} — Heading${h ? "" : " (optional extra section)"}`, h),
    f(`s${i + 1}Text`, `3 · Section ${i + 1} — Text (blank line = new paragraph, "- " = bullet)`, t),
  ]),
  ...seoFields(slug),
];

const seoFields = (slug: string): Field[] => [
  f("seoTitle", "SEO — Google title (about 50–60 characters)", seo[slug]?.title ?? ""),
  f("seoDescription", "SEO — Google description (about 150–160 characters)", seo[slug]?.description ?? ""),
];

/* ------------------------------------------------------------------ */

export const pages = {
  home: {
    collection: "PageHome",
    title: "Page: Home",
    slug: "",
    // Dec 2026 copy pass: shorter, plainer wording under new field keys (old ones are
    // retired as "Not used on the site" on the next CMS sync, nothing is deleted).
    fields: [
      f("heroKeyword", "1 · Top of page — Keyword line (small text, helps Google)", "Premium portable storage serving Southern California"),
      f("heroHeadline", "1 · Top of page — Headline", "Storage you'll be proud to see in your driveway."),
      f("heroAccent", "1 · Top of page — Headline, bronze part (optional)", ""),
      f("heroLine", "1 · Top of page — Intro text", "Insulated storage units, delivered to your driveway or jobsite. Rent by the month or buy one outright."),
      f("heroCardLabel", "1 · Top of page — Photo card, small label", "Most popular"),
      f("heroCardTitle", "1 · Top of page — Photo card, title", "8×16 insulated unit"),
      f("heroImage", "1 · Top of page — Background photo (optional; leave empty to keep the current one)", "", "IMAGE"),

      f("introHeading", "2 · Intro — Heading", "Storage we'd put in"),
      f("introAccent", "2 · Intro — Heading, bronze part", "our own driveway."),
      f("introText", "2 · Intro — Text", "We're a {town} family, and we build our own storage units. They're insulated and lockable, and they look at home in front of a house."),
      f("stat1Value", "2 · Intro — Number box 1, number", "{callbackMinutes}"),
      f("stat1Unit", "2 · Intro — Number box 1, small unit", "min"),
      f("stat1Label", "2 · Intro — Number box 1, label", "Response time"),
      f("stat1Sub", "2 · Intro — Number box 1, small text", "During business hours"),
      f("stat2Value", "2 · Intro — Number box 2, number", "{deliveryFee}"),
      f("stat2Label", "2 · Intro — Number box 2, label", "Delivery & pickup"),
      f("stat2Sub", "2 · Intro — Number box 2, small text", "Within {deliveryRadius} of {town}"),
      f("stat3Value", "2 · Intro — Number box 3, number", "3"),
      f("stat3Label", "2 · Intro — Number box 3, label", "Sizes"),
      f("stat3Sub", "2 · Intro — Number box 3, small text", "8×12, 8×16 and 8×20"),
      f("stat4Value", "2 · Intro — Number box 4, number", "0"),
      f("stat4Label", "2 · Intro — Number box 4, label", "Hidden fees"),
      f("stat4Note", "2 · Intro — Number box 4, small text", "Prices are listed on the site"),

      f("usesHeading", "3 · Uses — Heading", "What people use it for"),
      f("service1Title", "3 · Uses — Card 1 (Renovation) title", "Renovation storage"),
      f("service1Short", "3 · Uses — Card 1 short name (shortcut under the top photo)", "Renovation"),
      f("use1Text", "3 · Uses — Card 1 text", "Clear out the rooms you're working on and keep everything a few steps away."),
      f("service3Title", "3 · Uses — Card 2 (Jobsite) title", "Jobsite storage"),
      f("service3Short", "3 · Uses — Card 2 short name", "Jobsite"),
      f("use3Text", "3 · Uses — Card 2 text", "Lock up tools and materials overnight, right where you're working."),
      f("service4Title", "3 · Uses — Card 3 (Buy) title", "Buy a unit"),
      f("service4Short", "3 · Uses — Card 3 short name", "Buy a unit"),
      f("use4Text", "3 · Uses — Card 3 text", "Keep one for good as extra storage, a workshop or a backyard office."),

      f("reasonsHeading", "4 · Why Northline — Heading", "Why a Northline unit"),
      ...titled(4, "Why Northline", "reason", [
        ["Insulated", "Double wall construction keeps the heat off furniture, electronics and paperwork."],
        ["Looks good out front", "Charcoal siding with cedar-tone trim. It looks like it belongs next to the house."],
        ["Ground-level loading", "A wide roll-up door at ground level, so there's no ramp to push things up."],
      ], "Point"),

      f("howHeading", "5 · How it works — Heading", "How it works"),
      ...titled(5, "How it works", "how", [
        ["Ask for a quote", "Fill in the form or give us a call, and we'll get back to you with a price."],
        ["We deliver it", "{deliveryFee} within {deliveryRadius} of {town}. We set it down where you want it."],
        ["Use it as long as you need", "Rent month to month. Call us when you're done and we'll pick it up."],
      ], "Step"),


      ...seoFields(""),
    ],
  },

  about: {
    collection: "PageAbout",
    title: "Page: About",
    slug: "about",
    // Dec 2026 copy pass: shorter, plainer wording under new field keys. The three
    // beliefs now live here (they used to be edited on Page: Home).
    fields: [
      f("heroKeyword", "1 · Top of page — Keyword line (small text, helps Google)", "About Northline Spaces"),
      f("topHeadline", "1 · Top of page — Headline", "A family business"),
      f("topAccent", "1 · Top of page — Headline, bronze part", "in {town}."),
      f("topText", "1 · Top of page — Intro text", "We build our own storage units and run the business ourselves. No franchise."),
      f("heroImage", "1 · Top of page — Photo (optional; leave empty to keep the current one)", "", "IMAGE"),
      f("startHeading", "2 · Our story — Heading", "How it started"),
      f("ownerPhoto", "2 · Our story — Family photo (upload to replace the placeholder)", "", "IMAGE"),
      f("ownerName", "2 · Our story — Photo caption, name", "The Northline family"),
      f("ownerCaption", "2 · Our story — Photo caption, small line", "Founders, {town}, CA"),
      f("start1", "2 · Our story — Opening line (large)", "We kept seeing beautiful homes with a beat-up metal storage box parked out front."),
      f("start2", "2 · Our story — Paragraph 1", "Most people need storage at some point, for a move, a remodel or a busy year. It shouldn't look like an afterthought."),
      f("start3", "2 · Our story — Paragraph 2", "So we started building our own. They're insulated inside and made to look good from the street."),
      f("valuesHeading", "3 · What we believe — Heading", "What we believe"),
      ...titled(3, "What we believe", "value", [
        ["Storage should look good.", "It sits in front of your home, so we build it to fit in."],
        ["Prices should be clear.", "Our prices are on the site, and we quote anything extra before you book."],
        ["You should reach a person.", "When you call, you talk to us, not a call center."],
      ], "Belief"),
      f("starHeading", "4 · The name — Heading", "The compass star"),
      f("starText", "4 · The name — Text", "There's a compass star in our logo. It's a reminder to do the job right, the same way every time."),
      ...seoFields("about"),
    ],
  },

  unit: {
    collection: "PageUnit",
    title: "Page: The Unit",
    slug: "unit",
    // Dec 2026 copy pass: shorter, plainer wording under new field keys.
    fields: [
      f("heroKeyword", "1 · Top of page — Keyword line (small text, helps Google)", "Insulated portable storage units"),
      f("topHeadline", "1 · Top of page — Headline", "The Northline"),
      f("topAccent", "1 · Top of page — Headline, bronze part", "unit."),
      f("topText", "1 · Top of page — Intro text", "Most portable storage is a plain metal box. Ours is insulated and built to look good parked next to a house."),
      f("heroImage", "1 · Top of page — Photo (optional; leave empty to keep the current one)", "", "IMAGE"),
      f("looksHeading", "2 · Looks — Heading", "How it looks"),
      f("looksIntro", "2 · Looks — Opening line (large)", "Charcoal ribbed siding with cedar-tone trim."),
      f("looksText", "2 · Looks — Text", "It's designed to sit in front of a house without looking out of place."),
      f("warmHeading", "3 · Insulation — Heading", "Why insulation matters"),
      f("warmText", "3 · Insulation — Text", "Double wall construction keeps the inside cooler and steadier than a bare metal box. That helps protect:"),
      ...list(3, "Insulation", "warm", [
        "Wood furniture from warping",
        "Electronics and appliances from heat damage",
        "Photos and paperwork from curling",
        "Clothing from that stale, stuffy smell",
      ]),
      f("featuresTitle", "4 · Features — Heading (table rows are in “List: Unit features”)", "Features"),
      f("sizesTitle", "5 · Sizes — Heading (prices are in “List: Sizes & prices”)", "Sizes and prices"),
      f("sizesNote", "5 · Sizes — Text", "Not sure which size? Tell us what you're storing and we'll help you pick."),
      f("deliveryTitle", "6 · Delivery — Heading", "Delivery"),
      f("deliveryText", "6 · Delivery — Text", "{deliveryFee} within {deliveryRadius} of {town}, and we set the unit where you want it. Further out, we'll quote the distance fee before you book."),
      ...seoFields("unit"),
    ],
  },

  pricing: {
    collection: "PagePricing",
    title: "Page: Pricing",
    slug: "pricing",
    // Dec 2026 copy pass: shorter, plainer wording under new field keys.
    fields: [
      f("heroKeyword", "1 · Top of page — Keyword line (small text, helps Google)", "Portable storage pricing in Fallbrook"),
      f("topHeadline", "1 · Top of page — Headline", "What it"),
      f("topAccent", "1 · Top of page — Headline, bronze part", "costs."),
      f("topText", "1 · Top of page — Intro text", "Prices for every size, to rent by the month or buy outright."),
      f("heroImage", "1 · Top of page — Photo (optional; leave empty to keep the current one)", "", "IMAGE"),
      f("rentTitle", "2 · Rent — Heading (the prices are in “List: Sizes & prices”)", "Rent by the month"),
      f("rentNote", "2 · Rent — Text", "One flat monthly price per size. Most people choose the 8×16."),
      f("buyTitle", "3 · Buy — Heading", "Buy one"),
      f("buyNote", "3 · Buy — Text", "For storage, a workshop or an office you keep for good."),
      f("buyMore", "3 · Buy — Link text", "More about buying a unit"),
      f("deliveryTitle", "4 · Extras — Card 1 title", "Delivery and pickup"),
      f("deliveryNearLead", "4 · Extras — Card 1, line 1 bold start", "Within {deliveryRadius} of {town}:"),
      f("deliveryNearText", "4 · Extras — Card 1, line 1 rest", "a flat {deliveryFee} for delivery and pickup."),
      f("deliveryFarLead", "4 · Extras — Card 1, line 2 bold start", "Beyond {deliveryRadius}:"),
      f("deliveryFarText", "4 · Extras — Card 1, line 2 rest", "we'll quote your distance fee upfront, before you book."),
      f("alwaysTitle", "4 · Extras — Card 2 title", "Always included"),
      ...list(4, "Extras", "always", [
        "An insulated, weatherproof unit",
        "Secure locking",
        "Placement where you want it",
      ], "Card 2, item"),
      f("upgradeLead", "4 · Extras — Card 2, optional upgrade bold start", "Optional upgrade:"),
      f("upgradeText", "4 · Extras — Card 2, optional upgrade rest", "solar-powered motion lights inside the unit, a flat $50 for the whole rental."),
      ...seoFields("pricing"),
    ],
  },

  renovation: {
    collection: "PageRenovation",
    title: "Page: Renovation Storage",
    slug: "renovation-storage",
    // Dec 2026 copy pass: shorter, plainer wording under new field keys.
    fields: [
      f("heroKeyword", "1 · Top of page — Keyword line (small text, helps Google)", "Renovation storage in Fallbrook"),
      f("topHeadline", "1 · Top of page — Headline", "Renovating? Keep your things"),
      f("topAccent", "1 · Top of page — Headline, bronze part", "right outside."),
      f("topText", "1 · Top of page — Intro text", "Move furniture out of the rooms you're working on and into a unit on your driveway. No trips to a storage facility."),
      f("heroImage", "1 · Top of page — Photo (optional; leave empty to keep the current one)", "", "IMAGE"),
      f("helpHeading", "2 · Why it helps — Heading", "Why it helps"),
      ...pairs(2, "Why it helps", "help", [
        ["A few steps away.", "Grab what you need mid-project without driving anywhere."],
        ["Protected from dust and heat.", "The unit is insulated and weatherproof."],
        ["Month to month.", "Renovations run long, and there's no penalty for extra time."],
      ]),
      f("bizTitle", "3 · Businesses — Heading", "Businesses too"),
      f("bizNote", "3 · Businesses — Text", "Remodeling an office, shop or restaurant? Keep furniture, stock and equipment on site while the work gets done."),
      f("stepsTitle", "4 · How it works — Heading", "How it works"),
      ...list(4, "How it works", "step", [
        "Tell us your project dates and address",
        "We confirm your price and delivery date",
        "We deliver the unit and set it where you want it",
        "Keep it as long as the project needs",
      ], "Step"),
      ...seoFields("renovation-storage"),
    ],
  },

  moving: {
    collection: "PageMoving",
    title: "Page: Moving",
    slug: "moving",
    // Moving is by special request only (Jonathan Hurst, Nov 30). New field keys so the
    // old full-service copy in the CMS is retired ("Not used on the site") on the next sync.
    fields: [
      f("requestKeyword", "1 · Top of page — Keyword line (small text, helps Google)", "Moving services"),
      f("requestHeadline", "1 · Top of page — Headline", "Moving help,"),
      f("requestAccent", "1 · Top of page — Headline, bronze part", "by special request."),
      f("requestNote", "1 · Top of page — Note", "Some moving services are available upon special request. Call us to discuss what you need."),
      f("requestCall", "1 · Top of page — Call button text (the number is in Site-wide: Business details)", "Call {phone}"),
      f("requestStorageLead", "2 · Storage — Bold start", "Need storage while you move?"),
      f("requestStorageText", "2 · Storage — Rest of the sentence", "Our insulated units are delivered to your driveway, and you load them at your own pace."),
      ...seoFields("moving"),
    ],
  },

  jobsite: {
    collection: "PageJobsite",
    title: "Page: Jobsite Storage",
    slug: "jobsite-storage",
    // Dec 2026 copy pass: shorter, plainer wording under new field keys.
    fields: [
      f("heroKeyword", "1 · Top of page — Keyword line (small text, helps Google)", "Jobsite storage containers"),
      f("topHeadline", "1 · Top of page — Headline", "Storage on your"),
      f("topAccent", "1 · Top of page — Headline, bronze part", "jobsite."),
      f("topText", "1 · Top of page — Intro text", "Lock up tools and materials right where you're working, instead of loading the truck every night."),
      f("heroImage", "1 · Top of page — Photo (optional; leave empty to keep the current one)", "", "IMAGE"),
      f("crewHeading", "2 · Why contractors use it — Heading", "Why contractors use it"),
      ...pairs(2, "Why contractors use it", "crew", [
        ["Locks up.", "Leave tools and materials on site overnight."],
        ["Insulated.", "Adhesives, finishes and electronics stay out of the worst of the heat."],
        ["Easy to get into.", "A wide roll-up door, plus a walk-in side door on the larger sizes."],
        ["Works as a site office.", "The larger units have a window and a side door."],
      ]),
      f("termsTitle", "3 · Terms — Heading", "Month to month"),
      f("termsNote", "3 · Terms — Text", "Keep it as long as the job runs. Working more than one site? Ask about multiple units."),
      ...seoFields("jobsite-storage"),
    ],
  },

  buy: {
    collection: "PageBuy",
    title: "Page: Buy a Unit",
    slug: "buy",
    // Dec 2026 copy pass: shorter, plainer wording under new field keys.
    fields: [
      f("heroKeyword", "1 · Top of page — Keyword line (small text, helps Google)", "Buy a portable storage unit"),
      f("topHeadline", "1 · Top of page — Headline", "Buy your own"),
      f("topAccent", "1 · Top of page — Headline, bronze part", "unit."),
      f("topText", "1 · Top of page — Intro text", "A permanent storage unit for your property, built by our family in {town}."),
      f("heroImage", "1 · Top of page — Photo (optional; leave empty to keep the current one)", "", "IMAGE"),
      f("ownHeading", "2 · Uses — Heading", "What people use them for"),
      ...list(2, "Uses", "own", [
        "Garage overflow",
        "A workshop or hobby space",
        "Garden and outdoor equipment",
        "A backyard office",
        "Storage on a farm, ranch or business property",
      ]),
      f("pricesTitle", "3 · Prices — Heading (the prices are in “List: Sizes & prices”)", "Prices"),
      f("pricesNote", "3 · Prices — Text", "Delivery is {deliveryFee} within {deliveryRadius} of {town}. Further out, we'll quote the distance fee upfront."),
      ...titled(4, "Good to know", "note", [
        ["Rent it first", "Rent a unit, and if you like it, ask us about buying it."],
        ["Check local rules", "Your city or HOA may treat a permanent unit differently from a temporary one. It's worth checking before you buy."],
        ["Metal siding and roof", "All-metal siding and roof give greater fire resistance."],
      ]),
      ...seoFields("buy"),
    ],
  },

  faq: {
    collection: "PageFaq",
    title: "Page: FAQ",
    slug: "faq",
    // Dec 2026 copy pass: new header wording under new field keys (questions are in “List: FAQs”).
    fields: [
      f("heroKeyword", "1 · Top of page — Keyword line (small text, helps Google)", "Portable storage FAQ"),
      f("topHeadline", "1 · Top of page — Headline", "Common"),
      f("topAccent", "1 · Top of page — Headline, bronze part", "questions."),
      f("topText", "1 · Top of page — Intro text", "Don't see yours? Call us at {phone} or send a message."),
      ...seoFields("faq"),
    ],
  },

  quote: {
    collection: "PageQuote",
    title: "Page: Get a Quote",
    slug: "quote",
    // Dec 2026 copy pass: changed lines use new field keys.
    fields: [
      f("heroKeyword", "1 · Top of page — Keyword line (small text, helps Google)", "Free portable storage quote"),
      f("topHeadline", "1 · Top of page — Headline", "Get your"),
      f("topAccent", "1 · Top of page — Headline, bronze part", "free quote."),
      f("topText", "1 · Top of page — Intro text", "Tell us what you need, and we'll get back to you with a price. No obligation."),
      f("nextLabel", "2 · Form — Steps, small label", "What happens next"),
      f("next1Lead", "2 · Form — Step 1, bold start", "We respond"),
      f("next1Text", "2 · Form — Step 1, rest", "within {callbackMinutes} minutes during business hours to confirm your price"),
      f("next2Lead", "2 · Form — Step 2, bold start", "We book your delivery"),
      f("next2Text", "2 · Form — Step 2, rest", "for a date that works for you"),
      f("next3Lead", "2 · Form — Step 3, bold start", "We deliver it"),
      f("deliverNote", "2 · Form — Step 3, rest", "and set it where you want it"),
      f("callLead", "2 · Form — Line above the call link, beside the form", "Moving, or something not on the form? Call us to talk it through."),
      f("formPrivacy", "2 · Form — Small print under the button", "Business hours are {businessHours}. We only use your details for your request."),
      f("formConsent", "2 · Form — Consent line under the button (a Privacy Policy link is added after it)", "By sending this, you agree we may call, text or email you about your request. Message and data rates may apply."),
      f("thanksTitle", "2 · Form — Thank-you message, title", "Thanks, we've got your request."),
      f("thanksText", "2 · Form — Thank-you message, text", "Keep your phone close. We'll be in touch soon."),
      ...seoFields("quote"),
    ],
  },

  contact: {
    collection: "PageContact",
    title: "Page: Contact",
    slug: "contact",
    // Dec 2026 copy pass: changed lines use new field keys.
    fields: [
      f("heroKeyword", "1 · Top of page — Keyword line (small text, helps Google)", "Contact Northline Spaces"),
      f("topHeadline", "1 · Top of page — Headline", "Get in"),
      f("topAccent", "1 · Top of page — Headline, bronze part", "touch."),
      f("topText", "1 · Top of page — Intro text", "Call, text, email or send us a message."),
      f("waysLabel", "2 · Ways to reach us — Small label", "Ways to reach us"),
      f("callTitle", "2 · Ways to reach us — Phone, title (the number is in Site-wide: Business details)", "Call or text"),
      f("email1Label", "2 · Ways to reach us — Email 1, what it's for", "General questions"),
      f("email1", "2 · Ways to reach us — Email 1, address", "info@northlinespaces.com"),
      f("email2Label", "2 · Ways to reach us — Email 2, what it's for", "Sales and buying a unit"),
      f("email2", "2 · Ways to reach us — Email 2, address", "sales@northlinespaces.com"),
      f("hoursTitle", "2 · Ways to reach us — Hours, title (hours are in Site-wide: Business details)", "Business hours"),
      f("hoursText", "2 · Ways to reach us — Hours, note", "We respond within {callbackMinutes} minutes during business hours."),
      f("areaTitle", "2 · Ways to reach us — Area, title", "Where we deliver"),
      f("areaText", "2 · Ways to reach us — Area, text", "Based in {town}, serving Southern California."),
      f("quoteLead", "2 · Ways to reach us — Quote nudge, bold start", "Need a price?"),
      f("quoteNote", "2 · Ways to reach us — Quote nudge, rest", "Use the quote form."),
      f("formTitle", "3 · Message form — Title", "Send us a message"),
      f("formPrivacy", "3 · Message form — Small print under the button", "We only use your details for your request."),
      f("formConsent", "3 · Message form — Consent line under the button (a Privacy Policy link is added after it)", "By sending this, you agree we may call, text or email you about your request. Message and data rates may apply."),
      f("thanksTitle", "3 · Message form — Thank-you message, title", "Thanks, we've got your message."),
      f("thanksText", "3 · Message form — Thank-you message, text", "We'll get back to you soon."),
      ...seoFields("contact"),
    ],
  },

  privacy: { collection: "PagePrivacy", title: "Page: Privacy Policy", slug: "privacy", fields: legalFields("privacy", privacy) },
  terms: { collection: "PageTerms", title: "Page: Terms of Use", slug: "terms", fields: legalFields("terms", terms) },
  accessibility: {
    collection: "PageAccessibility",
    title: "Page: Accessibility",
    slug: "accessibility",
    fields: legalFields("accessibility", accessibility),
  },
} satisfies Record<string, PageDef>;

export type PageId = keyof typeof pages;

/** Site-wide fields added to the existing "Site Settings" collection (closing CTA + footer). */
export const siteWideFields: Field[] = [
  f("closingAvailability", "Closing section (bottom of every page) — Small line above", "(Now delivering across Southern California)"),
  f("closingHeading", "Closing section — Heading", "Ready for storage that"),
  f("closingAccent", "Closing section — Heading, bronze part", "looks the part?"),
  f("closingText", "Closing section — Text", "Get your price, and get your driveway back to looking like home."),
  f("footerBlurb", "Footer — Short description under the logo", "Beautiful, insulated storage. Delivered to your door."),
];

/** Page slug ("" = home) → page id, for the layout's SEO lookup. */
export const pageIdBySlug: Record<string, PageId> = Object.fromEntries(
  Object.entries(pages).map(([id, p]) => [p.slug, id as PageId])
);
