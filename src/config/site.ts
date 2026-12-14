// Every fact Aya still needs to confirm is kept here in [brackets]. Pages read from this file, never hard-code these values.
export type ChallengeStatus = "waitlist" | "early-bird" | "open" | "closed";

export type Testimonial = { quote: string; name: string; city: string };

/**
 * Where the Systeme.io funnels live: their own subdomain, go.ayaugc.com (moved from the old Systeme.io site on
 * www.ayaugc.com, which is now this website). The page paths stayed the same.
 */
const systeme = "https://go.ayaugc.com";

export const site = {
  name: "AYA UGC", // in sentences; the logo is aya.ugc
  owner: "Aya Karroum",
  location: "Dubai, UAE",
  domain: "https://www.ayaugc.com",
  email: "contact@ayaugc.com",
  instagram: { handle: "@aya.ugc", url: "https://www.instagram.com/aya.ugc" },
  // Aya's Amazon wishlist, linked as "Shop equipment must-haves" on the old Systeme.io home page.
  equipmentUrl: "https://www.amazon.ae/hz/wishlist/ls/39UW0OLXZ1250",
  brandsCount: "250+", // must match Instagram (confirmed 25 Nov 2026)
  sinceYear: "[year]",
  replyTime: "2 working days",
  // Aya's portrait (4:5, window light), a path under public/ such as "photos/aya-portrait.jpg". Shows a grey placeholder card until then.
  portraitPhoto: "media/photos/aya-portrait.jpg",

  challenge: {
    name: "The 15-Day UGC Creator Challenge",
    short: "15-Day Challenge",
    tagline: "From first deal to fully booked",
    // Drives every challenge CTA on the site (see src/config/challenge.ts).
    // "waitlist" since 14 Dec 2026: cohort 1 (7 Dec) is running and the next cohort's strategy is being reworked.
    status: "waitlist" as ChallengeStatus,
    // false hides the start date and the price everywhere on the site (Aya, 14 Dec 2026, until the new strategy is
    // set). Set the next cohort's startDate and prices, then switch back to true.
    announced: false,
    // Confirmed 1 Dec 2026: full price AED 957, discounted to AED 737. The space after AED is a non-breaking space
    // (U+00A0) so the price never splits across two lines.
    price: "AED 957",
    earlyBirdPrice: "AED 737",
    priceAnnounceDate: "[price announcement date]",
    // AED 737 is the early-bird and waitlist price until the end of 4 December (Dubai time), then AED 957.
    earlyBirdEnds: "4 December",
    earlyBirdUntil: "2026-12-05T00:00:00+04:00",
    startDate: "7 December 2026",
    closeDate: "[doors-close date]",
    portfolioVideos: "At least 3",
    // Two 1:1 sessions with Aya during the 15 days (one to set goals, one to map what's next), booked through a link.
    checkInBooking: "You'll get a booking link when you register.",
    language: "The lessons will be in English. You can request Arabic ebooks if you prefer.",
    // Systeme.io funnel "15-Day Challenge Checkout" (built 1 Dec 2026): order form with the templates order bump.
    checkoutUrl: `${systeme}/join-challenge`,
    // Systeme.io course (member area) where buyers log in to the daily lessons: footer and mobile menu "Student login".
    lessonsUrl: `${systeme}/school/course/15-day-challenge`,
    // How long the lessons stay open in the member area after the challenge ends.
    accessPeriod: "[access period]",
    // Live Systeme.io waitlist page: a sign-up form ("Join the waitlist & save") that moves people to the next funnel step.
    waitlistUrl: `${systeme}/waitlist`,
  },
  studio: {
    categories: "[Beauty, skincare, food, home, fashion, tech]",
    turnaround: "3 to 6 days",
    revisions: "[one]",
    languages: "English and Levantine (Lebanese) Arabic",
    budgetBands: ["Under AED 500", "AED 500 to 1,000", "AED 1,000 to 2,000", "Above AED 2,000"],
    // Real, consented brand reviews (quote, name, role and brand). The reviews section on /brands stays hidden while this is empty.
    reviews: [] as { quote: string; name: string; role: string }[],
    samplePlaceholder: "[Category · format]",
  },
  templates: {
    name: "UGC starter templates",
    price: "AED 79",
    // Live Systeme.io order page: "Templates", AED 79, one-off payment.
    checkoutUrl: `${systeme}/template`,
    editAnswer: "Yes, they're editable. Make them your own.",
  },
  guide: { name: "The beginner's guide to UGC", optInUrl: `${systeme}/ugc-guide` },

  // Draft legal text: Aya reviews it before launch.
  legal: {
    updated: "[date]",
    whatsappVisibility: "visible to the community admins and other members [confirm]",
    challengeRefund: "[Refund window and conditions, e.g. full refund up to day [x] if you've completed the first tasks.] A refund ends your access to the lessons and the WhatsApp community.",
    templatesRefund: "[Refund terms for digital downloads.]",
  },

  // Copy Aya writes in her own words.
  story: {
    // Shown as "Meet Aya" on Home and "I teach what I do every week" on the challenge page.
    short: "I left my full-time job two years ago to do this for real, and it's been the best decision I've made. I've since worked with over 250 brands. I'm not teaching from a course I took once; I'm still in it every week, filming, editing, pitching. So everything here is just what's actually working for me right now.",
    about: [
      "I started making UGC content without really planning to. I filmed a simple video for a product I was already using, just to see what would happen. It did better than anything I'd ever posted for myself. That was enough to make me take it seriously, and two years ago I left my full-time job to do this properly.",
      "For a while I took whatever rate a brand offered, because I didn't know what else to ask for. Once I actually worked out the time behind one video (the concept, the filming, the editing, the back-and-forth), I realized I was being paid for a fraction of the work. That's when I built my own pricing, usage terms and contracts, instead of using whatever the brand sent over.",
    ],
  },

  // Real, consented quotes only (first name and city). Sections that show them stay hidden while this is empty.
  testimonials: [] as Testimonial[],
};

export const nav = [
  { label: "For brands", to: "/brands" },
  { label: "15-Day Challenge", to: "/challenge" },
  { label: "Free guide", to: "/free-guide" },
  { label: "Templates", to: "/templates" },
  { label: "About", to: "/about" },
];
