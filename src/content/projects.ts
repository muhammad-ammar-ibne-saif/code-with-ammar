import type { StaticImageData } from "next/image";
import adSolution from "@/assets/ad-solution.webp";
import aklikx from "@/assets/aklikx.webp";
import biginkbash from "@/assets/biginkbash.webp";
import blueberry from "@/assets/blueberry.webp";
import cloudrika from "@/assets/cloudrika.webp";
import cloudrikaPhone from "@/assets/cloudrika-phone.webp";
import cls from "@/assets/cls.webp";
import clsPhone from "@/assets/cls-phone.webp";
import efRetrofit from "@/assets/ef-retrofit.webp";
import levateChat from "@/assets/levate-chat.webp";
import levateGoals from "@/assets/levate-goals.webp";
import levateHome from "@/assets/levate-home.webp";
import levateProgram from "@/assets/levate-program.webp";
import levateProgress from "@/assets/levate-progress.webp";
import levateWorkout from "@/assets/levate-workout.webp";
import marchbloom from "@/assets/marchbloom.webp";
import marchbloomHome from "@/assets/marchbloom-home.webp";
import marchbloomPhone from "@/assets/marchbloom-phone.webp";
import srinnovations from "@/assets/srinnovations.webp";
import techonskills from "@/assets/techonskills.webp";
import techonskillsPhone from "@/assets/techonskills-phone.webp";
import varkaya from "@/assets/varkaya.webp";
import varkayaPhone from "@/assets/varkaya-phone.webp";
import welkin from "@/assets/welkin.webp";

export type Shot = { src: StaticImageData; alt: string };
export type Kind = "Websites" | "Business systems" | "Mobile apps" | "Automation and AI";
export type Step = { name: string; detail: string };

export type Project = {
  slug: string;
  name: string;
  /** What it is, in one plain line. Used as the card text and the page introduction. */
  summary: string;
  kinds: Kind[];
  /** Backdrop behind the pictures. */
  color: string;
  wide?: Shot;
  phone?: Shot;
  phones?: Shot[];
  phonesNote?: string;
  extra?: Shot;
  steps?: Step[];
  need: string;
  built: string[];
  result: string;
  role: string;
  stack: string[];
  link?: { href: string; label: string };
  /** The invitation at the end of the page, and the WhatsApp message it starts. */
  offer: { ask: string; text: string; message: string };
};

export const projects: Project[] = [
  {
    slug: "techonskills",
    name: "TechOnSkills",
    summary: "An online school with a student portal, an admin panel and certificates anyone can check.",
    kinds: ["Business systems", "Websites"],
    color: "#3437b8",
    wide: { src: techonskills, alt: "TechOnSkills home page with a preview of the student dashboard" },
    phone: { src: techonskillsPhone, alt: "TechOnSkills home page on a phone" },
    need: "Running live courses means lessons, homework, marks, attendance and fees. I wanted all of it in one system for students, teachers and admins.",
    built: [
      "A public site with courses, articles and enrolment",
      "A student portal for lessons, assignments, quizzes, marks, attendance and fees",
      "An admin and teacher panel to run courses, grading and payments",
      "Certificates with a public page to check that they are real",
    ],
    result: "The platform is live and runs the school from enrolment to certificate.",
    role: "Founder. Rebuilt and expanded the platform",
    stack: ["Next.js", "React", "GraphQL", "Express", "MongoDB", "AWS S3", "Sentry"],
    link: { href: "https://www.techonskills.com", label: "Visit techonskills.com" },
    offer: {
      ask: "Want an LMS for your institute?",
      text: "Courses, attendance, fees, quizzes and certificates in one system, with your name on it.",
      message: "Hi Ammar, I would like a learning system like TechOnSkills for my institute.",
    },
  },
  {
    slug: "big-ink-bash",
    name: "Big Ink Bash",
    summary: "The website and marketing for the first edition of a two-day UK tattoo festival with around 160 artists and 40 traders.",
    kinds: ["Websites"],
    color: "#4b1a6b",
    wide: { src: biginkbash, alt: "The 2026 Big Ink Bash home page: Step right up to the greatest show on skin, Sat 20th and Sun 21st June 2026" },
    need: "Big Ink Bash was new in 2026. It had to win the trust of artists, traders and ticket buyers in one season, and explain an unusual mix: a tattoo convention inside a carnival, at Hooton Lodge Farm near Rotherham.",
    built: [
      "The event website on Wix, in the Carnival of Chaos theme, with dates, venue, sponsors and tickets up front",
      "Information and questions pages for visitors, artists and traders",
      "Clear routes to buy tickets, with under-16s free and offers shown at the top of the page",
      "The marketing for the event, alongside the website",
    ],
    result:
      "The show ran on 20 and 21 June 2026 with live tattooing, circus acts, live music, traders and Best of Show awards. A second edition is set for 31 July and 1 August 2027. The organisers have since redesigned the site, so the picture here shows the 2026 version.",
    role: "Website design and build, and event marketing",
    stack: ["Wix"],
    link: { href: "https://www.worldtattooevents.com/event/big-ink-bash-2026", label: "See the 2026 event listing" },
    offer: {
      ask: "Planning an event of your own?",
      text: "I can build the website and plan the marketing, so artists, traders and visitors all know where to go.",
      message: "Hi Ammar, I am planning an event and would like a website and marketing like Big Ink Bash.",
    },
  },
  {
    slug: "march-bloom-law",
    name: "March & Bloom Law",
    summary: "A website and lead system for a London property law firm, from instant quote to finished case.",
    kinds: ["Websites", "Business systems"],
    color: "#1d4638",
    wide: { src: marchbloom, alt: "The instant quote page, asking what type of property transaction the visitor needs" },
    phone: { src: marchbloomPhone, alt: "March & Bloom Law home page on a phone" },
    extra: { src: marchbloomHome, alt: "March & Bloom Law home page: Clear, careful legal guidance for every property move" },
    need: "The firm wanted its own enquiries in its own hands, with a clear record of who asked for what and what happened next.",
    built: [
      "A four-step quote calculator that shows an estimate on screen",
      "Every request saved to the firm's own database and emailed to the team",
      "A private dashboard with search, filters and dates",
      "A status for each lead, from new to contacted, quoted, instructed and completed",
    ],
    result: "The firm runs its enquiries from one place that it owns. I still look after the site.",
    role: "Design, build and ongoing care",
    stack: ["Next.js", "TypeScript", "MongoDB", "Resend", "Tailwind CSS", "Framer Motion"],
    link: { href: "https://marchbloomlaw.com", label: "Visit marchbloomlaw.com" },
    offer: {
      ask: "Want instant quotes and every lead in one place?",
      text: "A quote calculator, a private dashboard and email alerts, made for the way your firm works.",
      message: "Hi Ammar, I would like a quote and lead system like the one for March & Bloom Law.",
    },
  },
  {
    slug: "l-evate",
    name: "L-Evate",
    summary: "A fitness app with an eight-week programme, a live timer and an AI training coach.",
    kinds: ["Mobile apps", "Automation and AI"],
    color: "#2a2560",
    phones: [
      { src: levateHome, alt: "L-Evate home screen with today's workouts" },
      { src: levateWorkout, alt: "L-Evate workout timer" },
      { src: levateProgress, alt: "L-Evate progress screen with weekly training and a strength chart" },
      { src: levateProgram, alt: "L-Evate programme screen with goals and days per week" },
      { src: levateGoals, alt: "L-Evate goals screen" },
      { src: levateChat, alt: "L-Evate AI training assistant" },
    ],
    phonesNote: "Shown with demo data",
    need: "People who mix running and lifting needed one plan, one timer and quick answers while they train.",
    built: [
      "Onboarding, goals and an eight-week programme",
      "A live workout timer, history and progress charts",
      "An AI coach that answers questions about training",
      "Community chat, push messages and an admin area",
    ],
    result: "One codebase for iPhone and Android, with its own backend.",
    role: "App and backend",
    stack: ["React Native", "Expo", "Express", "MongoDB", "Claude API", "Socket.io", "Stripe"],
    link: { href: "https://github.com/muhammad-ammar-ibne-saif/levate", label: "See the code on GitHub" },
    offer: {
      ask: "Have an app idea?",
      text: "Tell me what it should do. I can take it from first screens to a working app for iPhone and Android.",
      message: "Hi Ammar, I have an app idea and saw L-Evate on your portfolio.",
    },
  },
  {
    slug: "varkaya",
    name: "Varkaya",
    summary: "A fashion store with its own shop, admin panel, API and automation plan.",
    kinds: ["Business systems", "Automation and AI"],
    color: "#7a2435",
    wide: { src: varkaya, alt: "Varkaya home page with a model in a white shirt" },
    phone: { src: varkayaPhone, alt: "Varkaya home page on a phone" },
    need: "A made-to-order label needs orders, stock, payments and customer messages to stay in step without a large team.",
    built: [
      "An online shop with search, collections, checkout and cash on delivery",
      "An admin panel for products, orders, stock, finance and offers",
      "One API and database behind both",
      "An 18-workflow n8n design for orders, payments, stock, reports and social posts",
    ],
    result: "Shop, admin and API are live and share one source of truth.",
    role: "Design and build",
    stack: ["Next.js", "Express", "PostgreSQL", "Prisma", "Turborepo", "Docker", "n8n"],
    link: { href: "https://www.varkaya.com", label: "Visit varkaya.com" },
    offer: {
      ask: "Want a store that runs in one place?",
      text: "Shop, orders, stock, finance and customer messages in one system you control.",
      message: "Hi Ammar, I would like an online store with its own admin panel, like Varkaya.",
    },
  },
  {
    slug: "comsats-literary-society",
    name: "COMSATS Literary Society",
    summary: "A society website that members run themselves, with a magazine reader and a 3D hall of past years.",
    kinds: ["Websites", "Business systems"],
    color: "#565b36",
    wide: { src: cls, alt: "The CLS magazine page showing the first issue, IN'IKAAS" },
    phone: { src: clsPhone, alt: "The CLS magazine page on a phone" },
    need: "The team changes every year, so the site had to be easy to hand over and edit without a developer.",
    built: [
      "A content system for pages, events, people, writings and media",
      "Member profiles that go live only after approval",
      "A magazine reader with page flip, zoom and full screen",
      "A 3D hall that shows each past year of the society",
    ],
    result: "The magazine and leadership pages are live, and the team switches on the rest when it is ready.",
    role: "Design and build",
    stack: ["Next.js", "React", "MongoDB", "GridFS", "Three.js", "pdf.js"],
    link: { href: "https://www.clslahore.com/magazine", label: "Read the magazine" },
    offer: {
      ask: "Want a site your team can edit?",
      text: "Pages, events, people and media your team can change without calling a developer.",
      message: "Hi Ammar, I would like a website our team can edit, like the COMSATS Literary Society one.",
    },
  },
  {
    slug: "cloudrika",
    name: "Cloudrika Technologies",
    summary: "The website for the company I co-founded, made for dental and aesthetic clinics.",
    kinds: ["Websites"],
    color: "#2c4fb8",
    wide: { src: cloudrika, alt: "Cloudrika home page: Your clinic closes at six. Your patients don't." },
    phone: { src: cloudrikaPhone, alt: "Cloudrika home page on a phone" },
    need: "Clinics lose enquiries that arrive after hours. The site had to show that problem quickly and make booking a call easy.",
    built: [
      "A short self-check that scores how a clinic handles enquiries",
      "A booking flow with open times and no double bookings",
      "A cost calculator and pages for each service",
    ],
    result: "Live, with booking and enquiries handled on the site.",
    role: "Co-founder. Design and build",
    stack: ["Next.js", "GSAP", "Motion", "MongoDB", "Resend"],
    link: { href: "https://www.cloudrika.com", label: "Visit cloudrika.com" },
    offer: {
      ask: "Want bookings while your clinic is closed?",
      text: "A clear website with online booking, made for clinics and other appointment businesses.",
      message: "Hi Ammar, I would like a booking website like Cloudrika.",
    },
  },
  {
    slug: "lineup",
    name: "Lineup",
    summary: "A lead management product for call centers, from upload to closed sale.",
    kinds: ["Business systems"],
    color: "#8a3a22",
    steps: [
      { name: "Upload", detail: "CSV, Excel or a web form" },
      { name: "Assign", detail: "Shared out in turn, or by hand" },
      { name: "Call", detail: "One click, with do-not-call checks" },
      { name: "Follow up", detail: "Reminders and late-reply alerts" },
      { name: "Close", detail: "Reports by source and by person" },
    ],
    need: "Call teams lose sales when new leads sit in a spreadsheet and nobody knows who should call.",
    built: [
      "Fair sharing of leads across the team",
      "Pipelines each company can shape for itself",
      "Alerts when a reply is late, and a list that blocks calls to people who opted out",
      "Roles, team invites, two-factor sign-in for admins and an audit log",
    ],
    result: "Built in three phases as a product for several companies. Billing was still to come.",
    role: "Product, design and build",
    stack: ["Next.js", "TypeScript", "MongoDB", "BullMQ", "Twilio", "Vitest"],
    offer: {
      ask: "Need a CRM for your sales team?",
      text: "Lead sharing, reminders and reports, shaped around how your team already sells.",
      message: "Hi Ammar, I need a CRM or lead system for my sales team, like Lineup.",
    },
  },
];

export const kinds: Kind[] = ["Websites", "Business systems", "Mobile apps", "Automation and AI"];

export const services: { name: Kind; text: string; tools: string }[] = [
  {
    name: "Websites",
    text: "Fast sites that explain a business and bring in enquiries.",
    tools: "Next.js, React, TypeScript, WordPress, Shopify, Wix, Framer, Squarespace",
  },
  {
    name: "Business systems",
    text: "Accounts, dashboards, payments and data, built to run the daily work.",
    tools: "Node.js, Express, REST APIs, GraphQL, MongoDB, PostgreSQL, Power BI",
  },
  {
    name: "Mobile apps",
    text: "iPhone and Android from one codebase, with chat, alerts and subscriptions.",
    tools: "React Native, Expo, NativeWind, Socket.io, Stripe",
  },
  {
    name: "Automation and AI",
    text: "Workflows that take over repeat tasks, and AI helpers that answer from real information.",
    tools: "GoHighLevel, n8n, Claude API, Python, webhooks",
  },
];

export const moreSites = [
  { name: "The SR Innovations", what: "Agency site with leads, admin and payment tracking", href: "https://www.thesrinnovations.com", src: srinnovations, alt: "The SR Innovations home page", color: "#1c1440" },
  { name: "Aklikx Technologies", what: "Marketing agency, Canada", href: "https://aklikx.ca", src: aklikx, alt: "Aklikx Technologies home page", color: "#5a3fd6" },
  { name: "E&F Retrofit Services", what: "Energy surveys and retrofit, UK", href: "https://efretrofitservices.com", src: efRetrofit, alt: "E&F Retrofit Services home page", color: "#1f6b3a" },
  { name: "Ad Solution", what: "Creative and marketing agency", href: "https://ad-solution.co.uk", src: adSolution, alt: "Ad Solution home page", color: "#e0862a" },
  { name: "Blueberry Dental", what: "Private dentist in Bracknell, UK", href: "https://www.blueberrydental.co.uk", src: blueberry, alt: "Blueberry Dental home page", color: "#7d6a9c" },
  { name: "Welkin Accounting", what: "Accounting and payroll, Canada", href: "https://welkinaccounting.ca", src: welkin, alt: "Welkin Accounting home page", color: "#1577c2" },
];

export const moreWork = [
  { name: "Cambria Energy Group", what: "Energy efficiency and funding, UK", href: "https://cambriaenergy.co.uk" },
  { name: "STAG Family Care", what: "Care and companionship at home", href: "https://www.stagfamilycare.co.uk" },
  { name: "DMK Plumbing and Heating", what: "Emergency plumber, Cardiff", href: "https://www.emergencyplumbingcardiff.co.uk" },
  { name: "Mega Electrical Solutions", what: "Electrician, Cardiff", href: "https://www.megaelectricalsolutions.com" },
  { name: "Emergency Plumbing Ltd", what: "Plumber, Cardiff", href: "https://www.emergencyplumbingltd.co.uk" },
  { name: "Ultratherm Site Services", what: "Thermal insulation, UK", href: "https://ultrathermservices.co.uk" },
  { name: "Janette Lee", what: "Chiropractor, Peterborough", href: "https://janetteleechiropractorpeterborough.com" },
  { name: "Proxy BDC", what: "Call team for car dealerships", href: "https://proxy-bdc.vercel.app" },
];
