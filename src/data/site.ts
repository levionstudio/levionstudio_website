import {
  Boxes, Building2, Coffee, Compass, Cpu, Factory, Filter, Globe, HardHat, HeartPulse, Landmark,
  LayoutDashboard, LineChart, Megaphone, MessageCircle, Palette, Search, Share2, ShieldCheck, Shirt,
  Smartphone, Sparkles, Store, Wheat,
} from "lucide-react";
import {
  siDjango, siDocker, siExpo, siGo, siGoogleads, siGooglesearchconsole, siMeta, siNextdotjs, siNodedotjs,
  siPostgresql, siRailway, siReact, siRender, siShopify, siTailwindcss, siTypescript, siVercel, siWhatsapp,
  siFlutter, siNestjs, siRust, siTauri,
} from "simple-icons";
import southCanara from "@/assets/south-canara.png";
import ealert from "@/assets/ealert.png";
import gvInfotech from "@/assets/gv-infotech.png";
import snackshack from "@/assets/snackshack.png";
import civilhive from "@/assets/civilhive.png";
import gfs from "@/assets/gfs-developments.png";
import askworx from "@/assets/askworx.png";
import madhochista from "@/assets/madhochista.png";
import connectCoffee from "@/assets/connect-coffee.png";
import saharRehab from "@/assets/sahar-rehab.png";
import valli from "@/assets/valli.png";
import quietignite from "@/assets/quietignite.png";
import syncnthink from "@/assets/syncnthink.png";
import civilhiveDesktop from "@/assets/work/civilhive-desktop.webp";
import southcanaraDesktop from "@/assets/work/southcanara-desktop.webp";
import askworxDesktop from "@/assets/work/askworx-desktop.webp";
import madhoDesktop from "@/assets/work/madhochista-desktop.webp";
import valliDesktop from "@/assets/work/valli-desktop.webp";
import saharDesktop from "@/assets/work/sahar-desktop.webp";
import quietigniteDesktop from "@/assets/work/quietignite-desktop.webp";

export const contact = {
  email: "contact@levionstudio.com",
  phones: [
    { display: "+91 83100 29635", href: "tel:+918310029635" },
    { display: "+91 98801 01775", href: "tel:+919880101775" },
  ],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/levionstudi0/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/levion-studio/" },
    { label: "Facebook", href: "https://www.facebook.com/share/v/1B7rACXiVT/" },
  ],
};

export const navItems = [
  { label: "Services", to: "/#services" },
  { label: "Work", to: "/#work" },
  { label: "Software", to: "/#software" },
  { label: "Approach", to: "/#approach" },
  { label: "About", to: "/about" },
];

export const clients = [
  { src: gfs, name: "GFS Developments" },
  { src: civilhive, name: "Civil Hive" },
  { src: quietignite, name: "Quietignite" },
  { src: syncnthink, name: "SyncNThink Cloud" },
  { src: askworx, name: "ASKworX" },
  { src: madhochista, name: "Madho Chista" },
  { src: connectCoffee, name: "Connect Coffee" },
  { src: saharRehab, name: "SAHAR Rehab Therapies" },
  { src: valli, name: "Valli House of Weaves" },
  { src: southCanara, name: "South Canara Agro Mart" },
  { src: gvInfotech, name: "GV InfoTech" },
  { src: ealert, name: "eAlert" },
  { src: snackshack, name: "SnackShack" },
];


export const practices = [
  {
    id: "build",
    tab: "Build",
    eyebrow: "Web & tech systems",
    title: "Software that fits how you actually work.",
    description:
      "Websites, apps and platforms built around your operations, so the technology removes work instead of adding it.",
    items: [
      { icon: Globe, color: "#2563EB", name: "Websites", text: "We design and build your business website, fast on mobile and set up to rank on Google and bring in enquiries." },
      { icon: Smartphone, color: "#7C3AED", name: "Mobile apps", text: "We build your Android and iOS app from one codebase and publish it on the Play Store and App Store." },
      { icon: Store, color: "#EA580C", name: "Marketplaces & eCommerce", text: "We build online stores and multi-vendor marketplaces with catalogues, orders, RFQs and payments." },
      { icon: Landmark, color: "#059669", name: "FinTech platforms", text: "We build secure payment and transaction platforms, with portals for retailers, distributors and admins." },
      { icon: LayoutDashboard, color: "#0891B2", name: "CRMs & dashboards", text: "We build custom software to track your leads, quotes, sales and reports in one place." },
      { icon: MessageCircle, color: "#16A34A", name: "WhatsApp automation", text: "We set up WhatsApp bots that reply to customers, take bookings and send offers automatically." },
      { icon: Factory, color: "#475569", name: "Industrial software", text: "We build software for factories and automation companies: plant tools, licensing and monitoring." },
      { icon: Boxes, color: "#D97706", name: "POS & inventory", text: "We build billing and stock management systems for shops, distributors and wholesalers." },
    ],
  },
  {
    id: "grow",
    tab: "Grow",
    eyebrow: "Marketing & advertising",
    title: "Marketing that's measured in customers.",
    description:
      "Performance-led campaigns across search, social and paid media, with creative and reporting tied to the numbers that matter to you.",
    items: [
      { icon: Search, color: "#2563EB", name: "SEO", text: "We get your website ranking on Google for the searches your customers make, with content and technical fixes." },
      { icon: Megaphone, color: "#DC2626", name: "Meta & Google Ads", text: "We plan, run and optimise your Facebook, Instagram and Google ads to get leads at a lower cost." },
      { icon: Filter, color: "#7C3AED", name: "Lead generation", text: "We build landing pages and forms that turn ad and website visitors into enquiries you can call." },
      { icon: Share2, color: "#DB2777", name: "Social media", text: "We plan and post content for your Instagram, Facebook and LinkedIn to grow an audience that buys." },
      { icon: Palette, color: "#EA580C", name: "Branding", text: "We design your logo, colours and brand style so you look consistent and professional everywhere." },
      { icon: Sparkles, color: "#9333EA", name: "AI ad creatives", text: "We create ad images and copy with AI tools, so you can test more ads faster and keep the ones that work." },
      { icon: LineChart, color: "#0891B2", name: "Analytics & reporting", text: "We set up Google Analytics and tracking, and send clear reports on where your leads come from." },
      { icon: Compass, color: "#059669", name: "Strategy & research", text: "We research your market and customers, and give you a clear plan for what to build and how to sell it." },
    ],
  },
];

/** Real projects. Only facts we can stand behind — no invented metrics. */
export const projects = [
  {
    id: "civilhive",
    client: "Civil Hive",
    logo: civilhive,
    accent: "#F5A623",
    category: "Construction marketplace",
    title: "One platform for the whole construction supply chain.",
    text: "Clients, service providers and material suppliers each get their own web app, with an admin dashboard and a mobile app on top of a shared API.",
    deliverables: ["Web app", "Admin dashboard", "Mobile app", "API"],
    stack: ["React", "React Native", "Node.js", "PostgreSQL"],
    href: "https://www.civilhive.com",
    images: { desktop: civilhiveDesktop, url: "civilhive.com" },
    featured: true,
  },
  {
    id: "southcanara",
    client: "South Canara Agro Mart",
    logo: southCanara,
    accent: "#1E88E5",
    category: "B2B agri marketplace",
    title: "India's B2B dry fruits & wholesale marketplace.",
    text: "An Android app for buyers and sellers with RFQs, leads and live chat, live on Google Play, plus an SEO website for cashew and dry-fruit sourcing.",
    deliverables: ["Mobile app", "Website", "SEO"],
    stack: ["Expo", "React", "WebSockets"],
    href: "https://www.southcanaraagromart.com",
    images: { desktop: southcanaraDesktop, url: "southcanaraagromart.com", app: true },
    featured: true,
  },
  {
    id: "askworx",
    client: "ASKworX",
    logo: askworx,
    accent: "#817B71",
    category: "Industrial automation",
    title: "Digital products for an industrial automation company.",
    text: "Sales enquiries, quotes, daily reports and KPIs in one CRM, and a control centre that licenses and tracks their plant software.",
    deliverables: ["Website", "CRM", "Licensing platform"],
    stack: ["Next.js", "React", "Go", "PostgreSQL"],
    href: "https://askworx.in",
    featured: true,
    images: { desktop: askworxDesktop, url: "askworx.in" },
  },



];

/** Smaller pieces of work, shown as a compact row under the main projects. */
export const examples = [
  { client: "Madho Chista", kind: "Shopify store", image: madhoDesktop, href: "https://www.madhochista.com" },
  { client: "Valli House of Weaves", kind: "Shopify store", image: valliDesktop, href: "https://vallihouseofweaves.com" },
  { client: "SAHAR Rehab Therapies", kind: "Website", image: saharDesktop, href: "https://www.saharrehab.in" },
  { client: "Quietignite", kind: "Website", image: quietigniteDesktop, href: "https://www.quietignite.com" },
];

/** Software products we've built. Content only — facts from each product's own docs. */
export const products = [
  {
    id: "softworx",
    type: "Industrial software",
    name: "SoftworX",
    client: "ASKworX",
    tagline: "Every machine. One platform.",
    text: "Plant software that connects every machine on the shop floor (PLCs, meters, controllers and drives) and turns their data into live screens, alarms, reports and production insight. It runs on a Windows PC at the plant, so process data stays on-premise.",
    facts: [
      { value: "15", label: "machine protocols" },
      { value: "Unlimited", label: "users" },
      { value: "On-premise", label: "data stays at the plant" },
      { value: "3", label: "editions, 30 to 200 machines" },
    ],
    features: [
      "Connects Siemens, Allen-Bradley, Mitsubishi, Omron, Beckhoff, Modbus, OPC UA and MQTT devices",
      "Drag-and-drop screen designer; live screens open in any browser on the plant network",
      "Alarms with four priorities, acknowledgement, history and email notifications",
      "Live OEE, energy and utilities, preventive maintenance, recipes and shift logbook",
      "Reports per shift, day, week or month as PDF, Excel or CSV, emailed automatically",
      "SoftworX AI: ask about machines and alarms in plain words, draft screens, approve changes",
      "Online or offline licence activation, managed from a control centre we also built",
    ],
    stack: ["Windows", "Web UI", "SQL", "OPC UA", "MQTT"],
    featured: true,
  },
  {
    id: "softworx-ai",
    type: "AI software",
    name: "SoftworX AI",
    client: "ASKworX",
    tagline: "Ask your plant in plain words.",
    text: "An AI assistant built into SoftworX. It knows the plant's machines, alarms and screens, and nothing it proposes touches a machine until a person approves it.",
    features: [
      "Answers questions about machines and alarms in plain language",
      "Drafts new plant screens for an engineer to review and publish",
      "Proposes machine changes that run only after approval",
      "Administrators choose who may use it",
      "Included in SoftworX i and i Pro; i Pro can use the plant's own AI provider key",
    ],
    stack: ["Built into SoftworX", "LLM APIs"],
  },

  {
    id: "civilhive-web",
    type: "Web application",
    name: "Civil Hive",
    client: "Quietignite",
    tagline: "A construction marketplace for Karnataka.",
    text: "Homeowners find architects, engineers and contractors near them, check what a build will cost and see today's material prices.",
    features: [
      "Separate apps for clients, service providers and material suppliers",
      "Search for verified professionals by location",
      "Cost estimator and daily material prices",
      "Admin dashboard to verify providers and run operations",
      "One shared API serving the web apps and the mobile app",
    ],
    stack: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: "askworx-crm",
    type: "Web application",
    name: "ASKworX CRM",
    client: "ASKworX",
    tagline: "Sales, reporting and KPIs in one hub.",
    text: "An internal hub for ASKworX's team: enquiries, quotes, daily reports and KPIs in one place.",
    features: [
      "Sales enquiries and quotes, from first contact to order",
      "Sales reports for the management team",
      "Daily reports from every team member",
      "KPI tracking against targets",
      "Admin area for users, roles and settings",
    ],
    stack: ["React", "Go", "PostgreSQL"],
  },
  {
    id: "southcanara-app",
    type: "Mobile app",
    name: "South Canara Agro Mart",
    client: "South Canara Agro Mart",
    tagline: "B2B dry fruits marketplace, on Android.",
    text: "Buyers and sellers of cashews and dry fruits trade directly, without middlemen.",
    features: [
      "Product listings and categories from verified sellers",
      "RFQs and leads for bulk buying",
      "Live chat between buyers and sellers",
      "Enquiries, wishlists and seller follow",
      "Phone OTP and Google sign-in",
    ],
    stack: ["React Native", "Expo", "WebSockets"],
    store: "Live on Google Play",
  },
];

export const industries = [
  { icon: Building2, color: "#2563EB", name: "Real estate" },
  { icon: HardHat, color: "#EA580C", name: "Construction" },
  { icon: Landmark, color: "#059669", name: "FinTech" },
  { icon: Wheat, color: "#CA8A04", name: "Agri & wholesale" },
  { icon: Coffee, color: "#92400E", name: "Food & beverage" },
  { icon: HeartPulse, color: "#DC2626", name: "Healthcare" },
  { icon: Shirt, color: "#DB2777", name: "Fashion & retail" },
  { icon: Factory, color: "#475569", name: "Industrial automation" },
  { icon: ShieldCheck, color: "#7C3AED", name: "Cybersecurity" },
  { icon: Cpu, color: "#0891B2", name: "Technology" },
];

/** Tools we build with. `logo` is a simple-icons slug; AWS has none there, so it falls back to an icon. */
export const stack = [
  { name: "React", group: "Web", logo: siReact },
  { name: "Next.js", group: "Web", logo: siNextdotjs },
  { name: "TypeScript", group: "Web", logo: siTypescript },
  { name: "Tailwind CSS", group: "Web", logo: siTailwindcss },
  { name: "React Native", group: "Mobile", logo: siReact },
  { name: "Expo", group: "Mobile", logo: siExpo },
  { name: "Flutter", group: "Mobile", logo: siFlutter },
  { name: "Go", group: "Backend", logo: siGo },
  { name: "Node.js", group: "Backend", logo: siNodedotjs },
  { name: "NestJS", group: "Backend", logo: siNestjs },
  { name: "Django", group: "Backend", logo: siDjango },
  { name: "PostgreSQL", group: "Backend", logo: siPostgresql },
  { name: "Rust", group: "Desktop", logo: siRust },
  { name: "Tauri", group: "Desktop", logo: siTauri },
  { name: "AWS", group: "Cloud", logo: null },
  { name: "Vercel", group: "Cloud", logo: siVercel },
  { name: "Docker", group: "Cloud", logo: siDocker },
  { name: "Render", group: "Cloud", logo: siRender },
  { name: "Railway", group: "Cloud", logo: siRailway },
  { name: "Shopify", group: "Commerce", logo: siShopify },
  { name: "WhatsApp API", group: "Growth", logo: siWhatsapp },
  { name: "Meta Ads", group: "Growth", logo: siMeta },
  { name: "Google Ads", group: "Growth", logo: siGoogleads },
  { name: "Search Console", group: "Growth", logo: siGooglesearchconsole },
];


export const stats = [
  { value: "15+", label: "Clients worked with" },
  { value: "20+", label: "Projects delivered" },
  { value: `${industries.length}`, label: "Industries served" },
];

export const approach = [
  { letter: "L", title: "Listen-first approach", text: "Built for where your brand is going." },
  { letter: "E", title: "Effortless to engage", text: "Clear communication, no complications." },
  { letter: "V", title: "Value your vision", text: "Your ideas matter at every stage of the process." },
  { letter: "I", title: "Driven by ROI", text: "Simple ideas that deliver results." },
  { letter: "O", title: "Open to collaboration", text: "We build things together with you." },
  { letter: "N", title: "Clarity in execution", text: "Every move has a clear reason." },
];

/**
 * Client reviews. Deekshith's and Gaurav's quotes are from the original site.
 * Rakshith's and Shravan's are drafts written from the delivered work — get each person's
 * approval before publishing.
 */
export const testimonials = [
  {
    quote:
      "Levion Studio built Civil Hive end to end, from the web apps and admin dashboard to the mobile app, and made construction simple for our users.",
    name: "Rakshith",
    company: "Civil Hive",
  },
  {
    quote:
      "From our website and CRM to SoftworX, Levion Studio is our technology team. They turn complex industrial requirements into software that works.",
    name: "Shravan",
    company: "ASKworX",
  },
  {
    quote:
      "Levion Studio helped us turn a complex B2B marketplace idea into a seamless mobile platform.",
    name: "Deekshith",
    company: "South Canara Agro Mart",
  },
  {
    quote:
      "Levion Studio has been great to work with. Shubhang and Srujan are talented engineers who helped bring our platform to life.",
    name: "Gaurav",
    company: "GV InfoTech",
  },
]

export const steps = [
  {
    title: "Schedule a call",
    text: "Start with a free consultation so we can understand your needs and see if we're the right fit.",
  },
  {
    title: "Review the proposal",
    text: "We prepare a custom proposal with scope, timeline and cost for you to review and approve.",
  },
  {
    title: "Get to work",
    text: "Once the proposal is signed, we onboard your team and start building.",
  },
];

export const faqs = [
  {
    q: "What do you build?",
    a: "Websites, Android and iOS apps, web applications such as marketplaces, CRMs and fintech platforms, Shopify stores, WhatsApp automation and industrial software. Civil Hive, South Canara Agro Mart and SoftworX for ASKworX are all live examples.",
  },
  {
    q: "Do you build apps for both Android and iOS?",
    a: "Yes. We build cross-platform apps with React Native or Flutter, so one codebase runs on both, and we handle publishing to the Google Play Store and the Apple App Store. South Canara Agro Mart's app is live on Google Play.",
  },
  {
    q: "Can you build custom software for my industry?",
    a: "Yes. We've built a construction marketplace, a B2B agri marketplace, fintech platforms and SoftworX, plant software that connects PLCs and machines to live screens, alarms and reports. We learn how your business works first, then build around it.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on scope. A focused website usually takes a few weeks; apps, platforms and custom software take a few months. You get a timeline in the proposal before any work starts.",
  },
  {
    q: "How much will it cost?",
    a: "After a free consultation we send a proposal with the scope, timeline and cost. You know exactly what you're paying for before you sign.",
  },
  {
    q: "Do you also handle marketing?",
    a: "Yes. Alongside the build, we run SEO, Meta and Google Ads, lead generation pages and social media, so the product and the marketing are handled by one team.",
  },
  {
    q: "What happens after launch?",
    a: "We stay on to support, fix and improve what we've built. For example, we provide ongoing technology support for GV InfoTech's fintech platforms.",
  },
]
