/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SECOND SERVE MAIL: ALL SITE CONTENT
 * ─────────────────────────────────────────────────────────────────────────────
 *  Edit copy, prices, guarantee terms, testimonials and FAQs here.
 *  You should not need to touch any component to change what the site says.
 *
 *  Anything in [SQUARE BRACKETS] is a placeholder. It is shown on the site in
 *  a highlighted style so you can spot it. Search this file for "[" to find
 *  them all, or read TODO.md.
 *
 *  Rules for this file (Australian Consumer Law):
 *   - Never add a testimonial, review, rating, logo or statistic that is not
 *     real and that you do not have permission to publish.
 *   - The only results promise is the 3x ROI guarantee (`grandSlam`). Keep its
 *     conditions next to it, and don't promise other revenue or sales outcomes.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ── Brand and contact ───────────────────────────────────────────────────────
export const site = {
  name: "Second Serve Emails",
  shortName: "Second Serve",
  tagline: "Email & SMS retention for Brisbane restaurants.",
  /**
   * Production URL, used for SEO, sitemap and Open Graph. No trailing slash.
   * Must be the address the domain ends up on: secondservemails.com forwards to www.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.secondservemails.com",
  description:
    "Email and SMS marketing for Brisbane restaurants and bars, done for you by a working chef. $1,800 a month per venue, with a 3x by day 90 guarantee.",
  keywords: [
    "Brisbane restaurant email marketing",
    "SMS marketing for restaurants",
    "restaurant email marketing Brisbane",
    "bar SMS marketing Queensland",
    "restaurant retention marketing",
    "win-back campaigns restaurants",
  ],
  locality: "Brisbane",
  region: "Queensland",
  regionCode: "QLD",
  country: "AU",
  email: "info.secondservemails@gmail.com",
  phone: "0451 308 609",
  abn: "81 431 380 210",
  founderName: "[FOUNDER NAME]",
  /** Leave href empty ("") to hide a social link. */
  social: [
    { label: "Instagram", href: "https://www.instagram.com/secondservemails" },
    { label: "LinkedIn", href: "" /* [LINKEDIN URL] */ },
    { label: "Facebook", href: "" /* [FACEBOOK URL] */ },
  ],
  /**
   * Cal.com or Calendly booking link, e.g. https://cal.com/your-name/audit
   * or https://calendly.com/your-name/audit. NEXT_PUBLIC_BOOKING_URL overrides it.
   */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "https://calendly.com/info-secondservemails/30min",
};

// ── Shared calls to action ──────────────────────────────────────────────────
export const cta = {
  primary: "Audit my guest list",
  secondary: "See what it could be worth",
  /** Shown near every main call to action. */
  riskReversal:
    "20 minutes, free. No contract, no pitch.",
  mobileBar: "Audit my guest list",
};

// ── 3x ROI guarantee ────────────────────────────────────────────────────────
// Shown in the top bar, hero, its own section, calculator, pricing, FAQ,
// contact and terms. This is a binding promise: keep the conditions visible.
export const grandSlam = {
  bar: "3x your fees in tracked bookings by day 90, or month 3 is refunded.",
  badge: "3x your fees in tracked bookings by day 90. If not, we refund month 3 and keep working for free until you get there.",
  conditionsLink: "How it's measured",
  figure: "3x",
  heading: "3x by day 90, or month 3 is *on us.*",
  body: "If bookings traced to our emails and texts haven't reached three times what you've paid us by day 90, we refund your third month and keep working for free until they do. It applies to every venue we work with.",
  conditionsHeading: "How it's measured",
  conditions: [
    "Day 90 is counted from the day your flows go live",
    "We count revenue from bookings traced to our emails and texts in your booking system",
    "We compare it with the monthly fees you've paid us. Software and sending costs aren't counted",
  ],
  terms: "Before we start, we agree in writing how bookings are traced, so we both read the same number on day 90.",
};

// ── Navigation ──────────────────────────────────────────────────────────────
export const nav = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Calculator", href: "/#calculator" },
  { label: "Compare", href: "/#compare" },
  { label: "Guarantee", href: "/#guarantee" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

// ── Hero ────────────────────────────────────────────────────────────────────
export const hero = {
  eyebrow: "Email & SMS for Brisbane restaurants and bars",
  headline: "Seconds, *anyone?*",
  subhead:
    "Email and SMS that bring your diners back for another table. Written in your venue's voice, approved by you, sent by us.",
  // The hero card stack: one guest's first months, for a fictional venue.
  dockets: [
    { when: "Day 1", channel: "Email", title: "Thanks for last night", line: "A short note from the owner. No offer, just thanks." },
    { when: "Day 4", channel: "Email", title: "How did we do?", line: "A Google review ask, sent to every guest, happy or not." },
    { when: "Day 21", channel: "SMS", title: "Friday's looking good", line: "A rebook nudge timed to the night they usually come in." },
    { when: "Day 60", channel: "Email", title: "We've missed you", line: "A win-back with dessert on us if they book this month." },
    { when: "Birthday", channel: "Email", title: "It's your month", line: "Sent a week before, so there's time to book a group." },
  ] as const,
  preview: {
    label: "Sample messages for a fictional venue",
    sms: {
      from: "Fig & Ember",
      body: "Hi Sam, it's been a while! Your table by the window misses you. Here's a complimentary dessert with any main this month. Book: fig.ember/book  Reply STOP to opt out",
    },
    email: {
      from: "Fig & Ember",
      subject: "Happy birthday, Sam. Dinner's on us (well, dessert is)",
      preview: "A small something for your birthday month, plus our new winter menu.",
    },
  },
};

// ── Problem strip ───────────────────────────────────────────────────────────
// Do not add statistics unless you can cite a real source. Put the source in
// `source` and it will be shown under the line.
export const problems = {
  heading: "Most guests don't stop loving you. They just stop hearing from you.",
  items: [
    {
      title: "One great night, then silence",
      body: "Guests leave happy, but nothing reminds them to book again. In one study of nearly a million first-time guests, about 85% had only one recorded visit.",
      source: "Bloom Intelligence, 2026",
    },
    {
      title: "The list sits there unused",
      body: "Booking systems and Wi-Fi logins collect thousands of contacts that rarely get a single message.",
      source: "",
    },
    {
      title: "Nobody has the time",
      body: "Between rosters, suppliers and service, writing campaigns is always the job that slips to next week.",
      source: "",
    },
  ],
};

// ── What we do ──────────────────────────────────────────────────────────────
export const services = {
  heading: "What goes out, *and when.*",
  intro:
    "Six flows that run on their own, timed to how your guests book and dine. Plus campaigns planned around your menu and events.",
  items: [
    {
      title: "Welcome flow",
      fires: "After a first booking or sign-up",
      body: "A warm hello after a guest's first booking or sign-up, introducing your venue, your people and the dishes worth coming back for.",
    },
    {
      title: "Post-visit flow",
      fires: "In the weeks after they dine",
      body: "A thank-you the next day, a review request to every guest a few days later, then a nudge to book again.",
    },
    {
      title: "Win-back flow",
      fires: "When a regular goes quiet",
      body: "Friendly nudges to guests who haven't visited in a while, timed to your venue's rhythm rather than a generic template.",
    },
    {
      title: "Birthdays and milestones",
      fires: "A week before the date",
      body: "Birthday, anniversary and 'first visit a year ago' messages that give guests a reason to celebrate with you.",
    },
    {
      title: "Booking reminders",
      fires: "The day before they dine",
      body: "Clear SMS and email reminders that help guests keep their booking, with an easy way to change it.",
    },
    {
      title: "VIP flow",
      fires: "When someone becomes a regular",
      body: "Early word on new menus and events for the guests who already love you.",
    },
    {
      title: "Monthly reports",
      fires: "First week of every month",
      body: "A one-page, plain-English summary each month: what we sent, who opened and clicked, bookings we can trace, and what we'll try next.",
    },
  ],
  /** Line under the list, linking to the service page. */
  more: { before: "Here's what ", link: "restaurant email marketing in Brisbane", after: " includes, and what it costs." },
};

// ── How it works ────────────────────────────────────────────────────────────
export const howItWorks = {
  heading: "How it *works.*",
  intro: "Nothing reaches a guest until you've read it.",
  steps: [
    {
      title: "Audit",
      when: "Week 1",
      body: "A free call to look at your guest list, your tools and what you send now. You get an honest view of what's worth doing, even if you don't hire us.",
    },
    {
      title: "Build",
      when: "Weeks 1–3",
      body: "We clean your list, check consent and write your welcome and win-back flows in your venue's voice. You approve every message.",
    },
    {
      title: "Send",
      when: "Ongoing",
      body: "Flows run automatically, plus regular campaigns planned around your menu, events and quiet nights. We A/B test as we go.",
    },
    {
      title: "Report",
      when: "Monthly",
      body: "A short plain-English report and a quick check-in on what to change next month. Not at 3x by day 90? Month 3 is refunded and we keep working for free.",
    },
  ],
};

// ── Revenue calculator ──────────────────────────────────────────────────────
export const calculatorContent = {
  heading: "What could a win-back program be worth?",
  intro:
    "Put in your own numbers. Defaults are deliberately conservative. Everything stays in your browser unless you ask us to email it to you.",
  disclaimer:
    "This is an estimate based on the assumptions you entered. It is not a guarantee of results.",
  /**
   * Monthly fee per venue used by the calculator. Set to your real price once
   * decided (e.g. 990). 0 means "not set": visitors can type their own.
   */
  defaultMonthlyFee: 0,
  feeHint: "Our package is $1,800 a month per venue.",
};

// ── Us vs them comparison ───────────────────────────────────────────────────
export type CompareStatus = "yes" | "no" | "partly";
export type CompareCell = { status: CompareStatus; note?: string };
export const comparison = {
  heading: "Us, doing it yourself, or a big agency",
  intro:
    "A general guide. Every venue and agency is different.",
  columns: ["Second Serve Emails", "Doing it yourself", "Typical big agency"] as const,
  rows: [
    {
      label: "Built only for restaurants and bars",
      cells: [
        { status: "yes" },
        { status: "partly", note: "You know your venue; most tools are generic" },
        { status: "partly", note: "Often serve many industries" },
      ],
    },
    {
      label: "Email and SMS together",
      cells: [
        { status: "yes" },
        { status: "partly", note: "Possible, often two separate tools" },
        { status: "partly", note: "Sometimes, can be separate teams" },
      ],
    },
    {
      label: "Done for you",
      cells: [
        { status: "yes" },
        { status: "no", note: "You or your team do the work" },
        { status: "yes" },
      ],
    },
    {
      label: "Written in your venue's voice",
      cells: [
        { status: "yes" },
        { status: "yes", note: "It's your voice" },
        { status: "partly", note: "Can lean on templates" },
      ],
    },
    {
      label: "Consent and unsubscribes handled",
      cells: [
        { status: "yes" },
        { status: "partly", note: "Your responsibility to set up" },
        { status: "yes" },
      ],
    },
    {
      label: "Monthly plain-English report",
      cells: [
        { status: "yes" },
        { status: "partly", note: "If you find the time" },
        { status: "partly", note: "Often dashboards or long decks" },
      ],
    },
    {
      label: "3x your fees by day 90, or month 3 refunded",
      cells: [
        { status: "yes", note: "Every venue" },
        { status: "no" },
        { status: "partly", note: "Some offer guarantees; terms vary" },
      ],
    },
    {
      label: "Short commitment",
      cells: [
        { status: "yes", note: "3 months, then 30 days' notice" },
        { status: "yes", note: "Software plans vary" },
        { status: "partly", note: "Fixed terms are common" },
      ],
    },
    {
      label: "Transparent pricing",
      cells: [
        { status: "yes" },
        { status: "yes", note: "Software costs only" },
        { status: "partly", note: "Often quote-based" },
      ],
    },
    {
      label: "Direct contact with the person doing the work",
      cells: [
        { status: "yes" },
        { status: "yes", note: "It's you" },
        { status: "partly", note: "Usually via an account manager" },
      ],
    },
  ] satisfies { label: string; cells: CompareCell[] }[],
};

// ── What we do better ───────────────────────────────────────────────────────
export const benefits = {
  heading: "Built by someone who works service",
  items: [
    {
      title: "Hospitality only",
      body: "Every flow is designed around bookings, covers, service times and the way guests actually choose where to eat.",
    },
    {
      title: "One person, start to finish",
      body: "You deal directly with the person writing and sending your messages. No hand-offs, no account-manager telephone.",
    },
    {
      title: "Your voice, not a template",
      body: "We learn how your venue talks: the menu, the staff, the regulars. Messages read like they came from you, because you approve them.",
    },
    {
      title: "Consent done properly",
      body: "Every send is consent-based with a working unsubscribe. We tidy your list and keep records so you're not left guessing.",
    },
    {
      title: "Built around quiet nights",
      body: "Campaigns are planned to fill the gaps in your week, not to discount the nights you'd sell out anyway.",
    },
    {
      title: "Reports you can read in two minutes",
      body: "Plain English, one page, with what worked, what didn't and what we'll change next.",
    },
  ],
};

// ── Sample campaigns gallery ────────────────────────────────────────────────
// Fictional venue. Clearly labelled as samples on the site.
export const samples = {
  heading: "What your guests *would read.*",
  intro:
    "Written for Fig & Ember, a fictional Brisbane bistro. Yours are written from scratch.",
  venue: "Fig & Ember (fictional venue)",
  // Designed in Figma ("SSE Website Demo Emails", V2 frames), exported at 1000px wide.
  email: [
    {
      name: "Welcome",
      subject: "You ate the lamb. Now meet the secret seat.",
      preheader: "Sam, there is a seat at our kitchen bar with your name on it.",
      image: "/samples/welcome.jpg",
      width: 1000,
      height: 3203,
      alt: "Welcome email from Fig & Ember. Headline: That lamb took nine hours. You're welcome. It tells Sam about the off-menu kitchen bar seats and how to book one, with a Save me a seat button.",
    },
    {
      name: "Win-back",
      subject: "Your table is still here. The menu is not.",
      preheader: "New spring dishes, one very good dessert, and a first glass on us.",
      image: "/samples/winback.jpg",
      width: 1000,
      height: 3982,
      alt: "Win-back email from Fig & Ember. Headline: We kept your seat warm. We changed everything else. It shows the new spring dish, the fig tart and Queensland wine, then offers a first glass on us for a table for two booked before the end of the month.",
    },
    {
      name: "Birthday",
      subject: "Sam, it is your month. Dessert is on us.",
      preheader: "No code, no catch. One dessert, any day this month.",
      image: "/samples/birthday.jpg",
      width: 1000,
      height: 2562,
      alt: "Birthday email from Fig & Ember. Headline: Your birthday. Our dessert. No notes. A ticket reads One dessert. On us, valid any day in the birthday month, with a Book my birthday table button.",
    },
  ],
  sms: [
    {
      name: "Booking reminder",
      body: "Hi Sam, see you tomorrow at 7pm at Fig & Ember, table for 4. Need to change? fig.ember/b/7Q2 Reply STOP to opt out",
    },
    {
      name: "Win-back",
      body: "Fig & Ember: Sam, it's been a while! New spring menu is on. Book this week and your first glass is on us: fig.ember/back Reply STOP to opt out",
    },
    {
      name: "Quiet-night campaign",
      body: "Fig & Ember: Tuesday Pasta Club is back. 2 bowls + a bottle of house red, $69. Book: fig.ember/tue Reply STOP to opt out",
    },
  ],
};

// ── Testimonials, reviews and case studies ──────────────────────────────────
// IMPORTANT: Only add REAL testimonials from REAL clients who have given you
// written permission to publish. Fake reviews are illegal under the Australian
// Consumer Law. While these arrays are empty, the site automatically shows an
// "Early results coming soon" state instead.
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  venue: string;
  /** 1 to 5, only if the client gave a rating. */
  rating?: number;
  /** Path in /public, e.g. "/testimonials/jane.jpg". Optional. */
  photo?: string;
  /** Link to the original public review, e.g. a Google review. Optional. */
  sourceUrl?: string;
};
export type CaseStudy = {
  venue: string;
  summary: string;
  period: string;
  metrics: { label: string; before: string; after: string }[];
};

export const testimonials: Testimonial[] = [
  // Example shape (do not uncomment unless real):
  // {
  //   quote: "…",
  //   name: "…",
  //   role: "Owner",
  //   venue: "…",
  //   rating: 5,
  //   sourceUrl: "https://g.page/…",
  // },
];

export const caseStudies: CaseStudy[] = [];

export const reviewsContent = {
  heading: "What clients say",
  emptyHeading: "Early results coming soon",
  emptyBody:
    "Second Serve Emails is a new Brisbane agency, so we don't have published client reviews yet. We won't fake them. Instead, our first venues get our full attention while we earn them.",
  foundingOffer: "The full Core package at $1,800 a month per venue (about $4,350 a month if bought separately). Every venue gets the 3x by day 90 guarantee. We take on two venues at a time, then there's a waitlist.",
  submitHeading: "Worked with us? Share your experience",
  submitIntro:
    "Your words help other venue owners decide. We only publish testimonials with your permission, and we never edit the meaning of what you write.",
};

// ── Pricing and guarantee ───────────────────────────────────────────────────
export type ValueLine = { service: string; detail: string; price: string };
export const pricing = {
  heading: "One package. *Everything in it.*",
  intro: "No tiers to decode. Every venue gets the full kit.",
  name: "Core",
  price: "$1,800",
  priceUnit: "per venue, per month",
  // Standalone prices: only show a service here if it is genuinely sold on its own at this price.
  value: [
    { service: "Lifecycle flows", detail: "All six, plus anniversary and guest-type versions, kept up to date", price: "$800" },
    { service: "Campaigns", detail: "Up to 8 a month, split by guest type", price: "$2,400" },
    { service: "SMS", detail: "Birthday and win-back texts", price: "$300" },
    { service: "Sign-up popup", detail: "For your website, with A/B testing", price: "$200" },
    { service: "Google review requests", detail: "To every guest on day 4, worded neutrally", price: "$150" },
    { service: "Testing", detail: "Subject lines and plain vs designed, on every flow", price: "$200" },
    { service: "Reporting and strategy", detail: "Monthly report with traced bookings, quarterly planning", price: "$300" },
  ] as ValueLine[],
  separately: "$4,350",
  separatelyLabel: "If bought separately",
  capacity: "We take on two venues at a time, so each gets our full attention. After that, there's a waitlist.",
  ctaLabel: "Ask about a spot",
  /** One-line summary, used in the terms and calculator hint. */
  summary: "Core is $1,800 per venue, per month",
  softwareCosts: "Software and sending costs are billed to you by the platform",
  /** Must match `legal.paymentTerms`. */
  commitment: "There's a 3-month minimum, then you can leave any time with 30 days' notice",
  gst: "Prices are in Australian dollars and exclude any GST",
};

// ── Learn, test, improve ────────────────────────────────────────────────────
export const improvement = {
  heading: "We learn your venue. *Then keep improving.*",
  intro: "Your first emails are the starting point. Each month we use what your guests do to make the next ones better.",
  items: [
    {
      title: "We dive deep into your venue",
      body: "Your menu, your team, your busy nights and your quiet ones. We learn what makes people choose you before we write a word.",
    },
    {
      title: "We get to know your guests",
      body: "We build simple personas from your bookings and reviews: the Friday regulars, the birthday groups, the once-a-year couples. They shape what we write and when we send it.",
    },
    {
      title: "We A/B test",
      body: "Two versions go to two groups of guests, changing one thing at a time: the subject line, the offer, the timing. We keep the winner and test again.",
    },
    {
      title: "We stay in touch",
      body: "You'll hear from us regularly, not only when the report lands. Tell us about a new dish or a slow Tuesday and we'll work it in.",
    },
  ],
};

export const guarantee = {
  heading: "What we promise",
  // DRAFT: approve or edit before launch. The 3x wording lives in `grandSlam`.
  points: [
    "3x your fees in tracked bookings by day 90, or we refund month 3 and keep working for free.",
    "After the first 3 months, leave any time with 30 days' notice.",
  ],
  note: "The 3x guarantee is measured on tracked bookings, using a method we agree on in writing before we start.",
};

// ── FAQ ─────────────────────────────────────────────────────────────────────
export const faqs: { q: string; a: string }[] = [
  {
    q: "How does the 3x guarantee work?",
    a: "Day 90 is counted from the day your flows go live. If revenue from bookings traced to our emails and texts isn't at least three times the monthly fees you've paid us by then, we refund your third month and keep working for free until it is. It applies to every venue we work with.",
  },
  {
    q: "Who is this for?",
    a: "Independent restaurants, bars and small hospitality groups in Brisbane and South East Queensland that already have a guest list (from bookings, Wi-Fi, loyalty or a POS) and want it to bring people back. It suits venues where a repeat visit is worth a meaningful amount.",
  },
  {
    q: "Which tools do you use?",
    a: "We work with the tools you already have where we can, and recommend simple ones where you don't. Current tools include SevenRooms, Klaviyo and Mailchimp. We'll talk through the costs of any software before you sign up for it.",
  },
  {
    q: "Do guests have to opt in?",
    a: "Yes. Every message we send is consent-based. Guests must have opted in (or have an existing relationship that meets the Spam Act's inferred-consent rules), and every message clearly identifies your venue and includes a working unsubscribe.",
  },
  {
    q: "Is this compliant with the Spam Act?",
    a: "We design every flow to meet the Spam Act 2003: consent, clear sender identification and a functional unsubscribe that's honoured within five working days (we process them automatically, usually immediately). We also keep consent records. See our Spam Act and consent policy for details. This isn't legal advice, and you remain responsible for how your guest data was collected.",
  },
  {
    q: "How long until we see results?",
    a: "Your first flows go live within 3 weeks of onboarding. Opens and clicks show up straight away; bookings take longer to measure and depend on your list, your offer and the season. We guarantee 3x your fees in tracked bookings by day 90, or we refund month 3 and keep working for free.",
  },
  {
    q: "What do I need to provide?",
    a: "Access to your guest list or booking system, your logo and a few photos, menu details, and around 30 minutes a month to approve messages and talk through the report. We handle everything else.",
  },
  {
    q: "Who owns the guest list?",
    a: "You do, always. Your list stays in your accounts. If you stop working with us, you keep everything: the list, the flows and the templates.",
  },
  {
    q: "How do you write in our brand voice?",
    a: "We start with your menu, your socials, your reviews and a short chat with you or your team about how you talk to guests. You approve every message before it goes out, and we adjust until it sounds like you.",
  },
  {
    q: "What does it cost and are there contracts?",
    a: `${pricing.summary}. ${pricing.softwareCosts}. ${pricing.gst}. ${pricing.commitment}.`,
  },
  {
    q: "How do you keep improving results?",
    a: "We start by learning your venue, your guests and why they come. Then we A/B test one thing at a time, such as the subject line, offer or timing, and keep what works. We talk with you regularly and use what we learn in the next round.",
  },
  {
    q: "What if we already use Mailchimp or similar?",
    a: "Great. If your current tool does the job, we'll usually keep it and build inside your account. If it's holding you back, we'll explain why and you decide.",
  },
  {
    q: "Can you handle multiple venues?",
    a: "Yes. Each venue gets its own voice, flows and reporting, and we can segment a shared list by venue. Pricing is per venue, and we can talk through a group arrangement on your audit call.",
  },
  {
    q: "How do you report results?",
    a: "A one-page monthly report in plain English: messages sent, opens, clicks, unsubscribes, bookings or redemptions we can trace, and what we'll change next month. Plus a short call if you want one.",
  },
];

// ── About / founder ─────────────────────────────────────────────────────────
export const about = {
  heading: "I'm a chef. I know what an empty Tuesday costs.",
  /** Path in /public, e.g. "/founder.jpg". Leave empty for a text-only block. */
  photo: "/founder.jpg",
  photoAlt: "The founder of Second Serve Emails in chef whites and a black apron, in a restaurant kitchen",
  story: [
    "I've been cooking for three years, and I see the same thing in every kitchen. Restaurants spend a fortune getting new guests in the door and almost nothing keeping the ones who already came.",
    "Brisbane has over 5,000 restaurants, cafés and takeaways, and attention spans are short. A guest has a great night, forgets about you by the weekend, and ads keep getting more expensive.",
    "But the people who already ate with you already love your food. They just need a reason and a reminder to come back.",
    "That's Second Serve. I build the relationship between guest and venue, so the second visit happens.",
  ],
};

// ── Free guest-list health check (lead magnet) ──────────────────────────────
export const healthCheck = {
  heading: "Free guest-list health check",
  body: "Tell us three things about your list and we'll send back a short, honest assessment: what's working, what's at risk and the quickest win.",
  promptHeading: "Is your guest list working for you?",
  promptBody: "Get a free guest-list health check. Three questions, under a minute.",
  listSizes: ["Under 1,000", "1,000–5,000", "5,000–20,000", "20,000+", "Not sure"],
  lastSendOptions: [
    "In the last month",
    "1–3 months ago",
    "3–12 months ago",
    "Over a year ago",
    "Never",
    "Not sure",
  ],
};

// ── Win-back pop-up (visitor sign-up) ───────────────────────────────────────
/**
 * Offers three ready-to-use emails in return for joining our own mailing list.
 * `consent` is the marketing consent people agree to by signing up. It is saved
 * with each sign-up, so keep it accurate and next to the button (Spam Act 2003).
 */
export const winBackOffer = {
  /** There is no X, so this line is how people close the pop-up. Keep it easy to see. */
  decline: "No thanks, I'll let them forget us",
  heading: "Steal our *win-back.*",
  body: "Three emails for guests who've gone quiet. Add your venue's name and send.",
  cards: ["We've kept your table warm", "Dessert's on us", "Should we stop writing?"],
  button: "Claim my 3 emails",
  consent: "You'll also join our email list for restaurant tips and the odd offer from Second Serve Emails. Unsubscribe any time.",
  successHeading: "They're in *your inbox.*",
  successBody: "Can't see them? Check your spam or promotions folder.",
  successClose: "Back to the site",
};

// ── Integrations strip (text only) ──────────────────────────────────────────
export const integrations = {
  heading: "Tools we work with",
  /** Replace with the real tools you support. Text only, no logos. */
  tools: ["SevenRooms", "Klaviyo", "Mailchimp"],
};

// ── Contact section ─────────────────────────────────────────────────────────
export const contact = {
  heading: "Book your free guest-list audit",
  body: "Pick a time below, or send a few details and we'll be in touch within one business day.",
  formHeading: "Prefer to send a message?",
  bookingHeading: "Pick a time",
};

// ── Email copy (auto-replies) ───────────────────────────────────────────────
export const emails = {
  /** Shown as the sender in the inbox. The follow-up series in Resend sets its own copy of this. */
  senderName: "Sital | Second Serve Emails",
  signoff: "Cheers,\nSecond Serve Emails\nBrisbane",
  auditReply: {
    subject: "Thanks, we've got your audit request",
    intro:
      "Thanks for getting in touch about a free guest-list audit. We'll reply within one business day to find a time. If you'd rather book straight away, use the link below.",
  },
  healthCheckReply: {
    subject: "Your guest-list health check is on its way",
    intro:
      "Thanks for the details. We'll review them and send your health check within two business days.",
  },
  calculatorReply: {
    subject: "Your Second Serve revenue estimate",
    intro: "Here's the breakdown you asked for, based on the numbers you entered.",
  },
  /** Delivers the pop-up offer. [Brackets] are for the venue to fill in. */
  winBackReply: {
    subject: "Your three win-back emails",
    signoff: "Sital Mainali\nSecond Serve Emails",
    body: `Hi,

Here are the three emails. Change anything in [brackets], and read each one out loud before you send it. If you wouldn't say it at the table, reword it.

Send them only to guests who agreed to hear from you, and take a guest out of the sequence as soon as they book.


EMAIL 1: THE NUDGE
Send when a guest has been away for about twice their usual gap

Subject: We've kept your table warm

Hi [first name],

It's been a while since we saw you at [venue].

Since your last visit we've put [new dish] on the menu. [One line on what makes it good, in the chef's words.]

If you've been meaning to come back, this is a good week for it: [booking link]

[Your name], [venue]


EMAIL 2: THE REASON
Send 10 days later, if they haven't booked

Subject: Dessert's on us, [first name]

Hi [first name],

Come in for dinner before [date] and dessert is on us. Order any main, pick any dessert, and mention this email when you sit down.

[Quiet night, such as Tuesday] is the best night for a table by [the window, the bar, the kitchen].

Book here: [booking link]

[Your name], [venue]


EMAIL 3: THE GOODBYE
Send two weeks later, if they still haven't booked

Subject: Should we stop writing?

Hi [first name],

We haven't seen you in a while, and we don't want to crowd your inbox.

If you'd still like to hear from us, click here and we'll keep you on the list: [stay link]

If not, there's nothing to do. This is the last one we'll send.

Thanks for eating with us.

[Your name], [venue]


Every one of these needs your venue's name, contact details and a working unsubscribe link at the bottom. Your email tool can add those for you.

If you get stuck, reply to this email.`,
    /** Goes under the sign-off, with the booking link after it. */
    ps: `P.S. Not sure which guests to send these to? Book a free guest-list audit. It's a 20-minute call, and we'll go through:

- who's on your list, and who's gone quiet
- what your booking system and email tool can already do
- what you send now, and the first thing worth fixing

You'll get an honest view of what's worth doing, even if you never hire us.`,
  },
  testimonialReply: {
    subject: "Thank you for your testimonial",
    intro:
      "Thank you for taking the time to share your experience. We'll check it with you before anything is published.",
  },
};

// ── Service page (/restaurant-email-marketing) ──────────────────────────────
export const servicePage = {
  path: "/restaurant-email-marketing",
  title: "Restaurant email and SMS marketing in Brisbane",
  description:
    "What restaurant email and SMS marketing includes, what it costs in Brisbane, who it suits and how results are measured. $1,800 a month per venue.",
  intro:
    "Second Serve Emails writes, sends and measures email and SMS for Brisbane restaurants and bars, so guests who've already eaten with you book again. It costs $1,800 a month per venue.",
  updated: "2026-12-25",
};

// ── Resources (MDX articles live in src/app/resources/<slug>/page.mdx) ──────
export const resources = [
  {
    slug: "welcome-email-for-restaurants",
    published: "2026-12-21",
    updated: "2026-12-25",
    title: "How to write a welcome email for your restaurant",
    description:
      "What to say after a guest's first booking, when to send it, and the mistakes that make welcome emails feel like spam.",
  },
  {
    slug: "win-back-timing",
    published: "2026-12-21",
    updated: "2026-12-25",
    title: "Win-back timing: when to message lapsed guests",
    description:
      "How to work out when a guest has 'lapsed' for your venue, and how to space win-back messages without wearing out your list.",
  },
  {
    slug: "sms-consent-basics",
    published: "2026-12-21",
    updated: "2026-12-25",
    title: "SMS consent basics for Australian venues",
    description:
      "Who you can text, what every message must include, and how the SMS Sender ID Register affects your venue's name.",
  },
];

// ── Legal pages ─────────────────────────────────────────────────────────────
export const legal = {
  lastUpdated: "26 December 2026",
  businessName: "Second Serve Emails",
  /** How long enquiry data is kept if someone doesn't become a client. */
  retentionPeriod: "24 months",
  bookingProvider: "Calendly",
  analyticsProvider: "Vercel Web Analytics, which uses no cookies; any extra analytics tool loads only if you accept it",
  paymentTerms: "Fees are invoiced monthly in advance and are payable within 7 days of the invoice. After the first 3 months, either of us can end the service with 30 days' written notice.",
  liabilityCap: "Nothing in these terms excludes, restricts or changes any right or remedy you have under the Australian Consumer Law. Subject to that, our total liability for any claim connected with our services is limited to the fees you paid us in the 3 months before the claim arose, and where the law allows, to supplying the services again or paying the cost of having them supplied again.",
};
