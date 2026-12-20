// Everything a visitor reads lives here. Change the brand, prices and copy in this one file.

export const brand = {
  name: "MarketAid",
  short: "MarketAid",
  // The wordmark: lead in bold, accent in the italic serif.
  wordmark: { lead: "Market", accent: "Aid" },
  tagline: "Full-service marketing for businesses that build things.",
  // Placeholders: set your real inbox, phone and city before launch.
  email: "hello@example.com",
  phone: "",
  city: "Pittsburgh, PA",
  url: "https://www.example.com",
  instagram: "",
  linkedin: "",
} as const;

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
] as const;

export const marquee = ["Brand identity", "Websites", "Google Ads", "Meta Ads", "Social content", "SEO", "Local search", "Email", "Analytics"] as const;

export type ServiceKey = "brand" | "web" | "ads" | "social" | "seo";

export const services: ReadonlyArray<{
  key: ServiceKey;
  title: string;
  pitch: string;
  deliverables: readonly string[];
}> = [
  {
    key: "brand",
    title: "Brand identity",
    pitch: "A look and a voice people remember, applied everywhere you show up.",
    deliverables: ["Logo refresh or new mark", "Color & type system", "Brand voice guide", "Templates for social & print"],
  },
  {
    key: "web",
    title: "Websites",
    pitch: "Fast, mobile-first sites built to turn visitors into calls, forms and bookings.",
    deliverables: ["Strategy & copywriting", "Custom design & build", "Lead forms wired to your inbox or CRM", "Hosting & care plans"],
  },
  {
    key: "ads",
    title: "Paid ads",
    pitch: "Google and Meta campaigns aimed at buyers, tracked to the lead, not the click.",
    deliverables: ["Google Search & Local Services", "Facebook & Instagram", "Landing pages & A/B tests", "Conversion tracking"],
  },
  {
    key: "social",
    title: "Social content",
    pitch: "A steady stream of posts and short video that looks like you, without you living on your phone.",
    deliverables: ["Monthly content calendar", "Short-form video & photo", "Captions & scheduling", "Community replies"],
  },
  {
    key: "seo",
    title: "SEO & local search",
    pitch: "Show up when people nearby search for what you do — on Google, in Maps, and in AI answers.",
    deliverables: ["Google Business Profile", "On-page & technical SEO", "Local citations & reviews plan", "Monthly content"],
  },
];

export const caseStudy = {
  client: "Black Rose Development",
  label: "Concept redesign",
  sector: "Real estate · Homestead, PA",
  summary:
    "A Homestead real estate company that buys, renovates and smart-upgrades homes. Their story was strong — the first smart home sold in the Steel Valley, at a record $163k — but their website hid it.",
  found: [
    "Homepage buttons literally labeled \u201cButton\u201d",
    "Their best proof point buried three clicks deep",
    "Seller form asked for a name before the address",
    "No way to call from a phone without hunting",
  ],
  built: [
    "One clear promise and one main action above the fold",
    "Track-record strip with the $163k sale up front",
    "Two-step, address-first cash-offer form",
    "Pinned call bar on mobile, structured data for Google",
  ],
  stack: ["Strategy", "Copy", "Web design", "Next.js build", "Local SEO"],
  images: {
    desktop: { src: "/work/blackrose-desktop.png", alt: "Black Rose Development redesign, homepage hero on desktop" },
    mobile: { src: "/work/blackrose-mobile.png", alt: "Black Rose Development redesign on a phone" },
    form: { src: "/work/blackrose-form.png", alt: "Black Rose Development two-step cash offer form" },
  },
} as const;

export const processSteps = [
  { title: "Free audit", time: "Week 0", text: "We review your site, ads, search presence and competitors, then walk you through what's costing you customers." },
  { title: "Plan", time: "Week 1", text: "A one-page plan: goals, channels, budget and the numbers we'll report on. You approve it before we start." },
  { title: "Build", time: "Weeks 2–6", text: "Brand, site, tracking and campaigns built in parallel by one team, so everything says the same thing." },
  { title: "Grow", time: "Monthly", text: "We run it, test it and tighten it. You get a plain-English report and a call every month." },
] as const;

export type Plan = {
  name: string;
  price: string;
  cadence: string;
  note: string;
  blurb: string;
  features: readonly string[];
  featured?: boolean;
  cta: string;
};

// Suggested starting prices — adjust to your market and costs.
export const plans: readonly Plan[] = [
  {
    name: "Launch",
    price: "$4,500",
    cadence: "one-time",
    note: "Ready in 4–6 weeks",
    blurb: "For businesses that need to look the part and start capturing leads.",
    features: ["Brand refresh: logo, colors, type", "5–7 page website, written & built", "Lead forms + call tracking", "Google Business Profile setup", "Analytics dashboard", "30 days of post-launch support"],
    cta: "Start with Launch",
  },
  {
    name: "Grow",
    price: "$1,800",
    cadence: "/ month",
    note: "+ ad spend · 3-month start",
    blurb: "For businesses with a solid site that need a steady flow of customers.",
    features: ["Google & Meta ads management", "12 social posts a month", "Monthly SEO & local search", "Landing pages as needed", "Monthly report & strategy call"],
    featured: true,
    cta: "Start growing",
  },
  {
    name: "Partner",
    price: "$3,500",
    cadence: "/ month",
    note: "+ ad spend · 6-month start",
    blurb: "Your whole marketing department, for less than one hire.",
    features: ["Everything in Grow", "Launch included in month one", "Quarterly photo & video shoot", "Email marketing", "Priority turnaround", "Bi-weekly calls"],
    cta: "Talk partnership",
  },
];

export const faqs = [
  { q: "Do I have to sign a long contract?", a: "No. Grow starts with three months so campaigns have time to learn; Partner starts with six. After that, it's month to month with 30 days' notice." },
  { q: "Is ad spend included?", a: "No — ad spend is paid straight to Google and Meta from your card, so you always see exactly where it goes. We'll recommend a budget in your plan." },
  { q: "Who owns the website and accounts?", a: "You do. Your domain, site code, ad accounts, analytics and social profiles are in your name. If you leave, everything stays with you." },
  { q: "Can you work with what I already have?", a: "Yes. If your site or brand is in good shape we'll keep it and start with Grow. The free audit tells you honestly which parts need work." },
  { q: "What kinds of businesses do you work with?", a: "Local and growing businesses — contractors, real estate, home services, restaurants, clinics, retail and B2B — anyone who needs more of the right customers." },
  { q: "How do I know it's working?", a: "We agree on the numbers that matter — calls, form leads, bookings, cost per lead — before we start, and report on them every month." },
] as const;

export const budgets = ["Under $1k / mo", "$1k–$3k / mo", "$3k–$6k / mo", "$6k+ / mo", "One-time project"] as const;

export const mailto = (subject: string, body?: string) =>
  `mailto:${brand.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
