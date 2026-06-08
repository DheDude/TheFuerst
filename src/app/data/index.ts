// TODO: API integration — replace with real backend calls
// Dummy/demo data for "The Fürst" presentation prototype.
// Hamburg-only. Loyalty model: Statuspunkte (tier) + Kronen (redeemable).

export type DropCatalogStatus =
  | "upcoming" // application not open yet
  | "memberOpen" // Silver/Gold application open (Fri 15:00)
  | "open" // general application open (Sat 15:00)
  | "applied" // user has submitted an application
  | "drawPending" // application closed, lottery pending
  | "won" // slot confirmed
  | "lost" // not drawn
  | "past"; // past drop / history

export interface Drop {
  id: string;
  number: string; // "Drop 014"
  subtitle: string; // poetic drop name, e.g. "Velvet Hour"
  symbol: string; // asset key for the drop SVG, e.g. "velvet-hour"
  brand: string; // highlighted partner brand (logo placeholder for now)
  location: string; // always "Hamburg"
  address: string;
  date: string; // display date, e.g. "Sa 20.06."
  rawDate: string; // ISO (drop day)
  memberApplyStart: string; // "Fr 15:00"
  applyStart: string; // "Sa 15:00"
  applyEnd: string; // "So 20:00"
  lotteryAt: string; // "So 20:30"
  status: DropCatalogStatus;
}

export interface Slot {
  id: string;
  label: string; // "10:00 – 11:00 Uhr"
  timeRange: string; // "10:00–11:00"
  price: number; // normal price (Bronze)
  silverPrice: number;
  goldPrice: number;
  capacity: number; // total places
  memberReserved: number; // reserved for Silver/Gold
}

export interface Piece {
  id: string;
  name: string;
  price: number;
}

// Single store — Hamburg only.
export const STORE = {
  city: "Hamburg",
  address: "Neuer Wall 43",
} as const;

export const drops: Drop[] = [
  {
    id: "014",
    number: "Drop 014",
    subtitle: "Velvet Hour",
    symbol: "velvet-hour",
    brand: "Hugo Boss",
    location: STORE.city,
    address: STORE.address,
    date: "Sa 20.06.",
    rawDate: "2026-06-20T10:00:00",
    memberApplyStart: "Fr 15:00",
    applyStart: "Sa 15:00",
    applyEnd: "So 20:00",
    lotteryAt: "So 20:30",
    status: "applied",
  },
  {
    id: "015",
    number: "Drop 015",
    subtitle: "Iron Bloom",
    symbol: "iron-bloom",
    brand: "GANT",
    location: STORE.city,
    address: STORE.address,
    date: "Sa 04.07.",
    rawDate: "2026-07-04T10:00:00",
    memberApplyStart: "Fr 15:00",
    applyStart: "Sa 15:00",
    applyEnd: "So 20:00",
    lotteryAt: "So 20:30",
    status: "open",
  },
  {
    id: "016",
    number: "Drop 016",
    subtitle: "Moon Fern",
    symbol: "moon-fern",
    brand: "Lacoste",
    location: STORE.city,
    address: STORE.address,
    date: "Sa 18.07.",
    rawDate: "2026-07-18T10:00:00",
    memberApplyStart: "Fr 15:00",
    applyStart: "Sa 15:00",
    applyEnd: "So 20:00",
    lotteryAt: "So 20:30",
    status: "upcoming",
  },
  {
    id: "013",
    number: "Drop 013",
    subtitle: "Noir Virelle",
    symbol: "noir-virelle",
    brand: "Michael Kors",
    location: STORE.city,
    address: STORE.address,
    date: "Sa 24.05.",
    rawDate: "2026-05-24T10:00:00",
    memberApplyStart: "Fr 15:00",
    applyStart: "Sa 15:00",
    applyEnd: "So 20:00",
    lotteryAt: "So 20:30",
    status: "past",
  },
];

// Five timeslots with 15-minute buffers. Prices by tier (concept §7.1).
export const slots: Slot[] = [
  { id: "1", label: "10:00 – 11:00 Uhr", timeRange: "10:00–11:00", price: 20, silverPrice: 10, goldPrice: 5, capacity: 20, memberReserved: 5 },
  { id: "2", label: "11:15 – 12:15 Uhr", timeRange: "11:15–12:15", price: 10, silverPrice: 5, goldPrice: 2.5, capacity: 20, memberReserved: 5 },
  { id: "3", label: "12:30 – 13:30 Uhr", timeRange: "12:30–13:30", price: 5, silverPrice: 2.5, goldPrice: 1.25, capacity: 20, memberReserved: 5 },
  { id: "4", label: "13:45 – 14:45 Uhr", timeRange: "13:45–14:45", price: 2.5, silverPrice: 1.25, goldPrice: 0, capacity: 20, memberReserved: 5 },
  { id: "5", label: "15:00 – 16:00 Uhr", timeRange: "15:00–16:00", price: 1, silverPrice: 0, goldPrice: 0, capacity: 20, memberReserved: 5 },
];

export const pieces: Piece[] = [
  { id: "1", name: "Crest Hoodie", price: 280 },
  { id: "2", name: "Sigil Tee", price: 95 },
  { id: "3", name: "Court Jacket", price: 420 },
  { id: "4", name: "Regalia Cap", price: 65 },
];

// Loyalty tiers (Fürstenkreis) — Statuspunkte thresholds + perks.
export type Tier = "Bronze" | "Silber" | "Gold";

export const TIERS: Record<Tier, { min: number; kronenFactor: number }> = {
  Bronze: { min: 0, kronenFactor: 1.0 },
  Silber: { min: 300, kronenFactor: 1.25 },
  Gold: { min: 700, kronenFactor: 1.5 },
};

export const TIER_ORDER: Tier[] = ["Bronze", "Silber", "Gold"];

// Tier symbol: same flower, more petals per tier, in a muted metallic tone.
export const TIER_PETALS: Record<Tier, number> = { Bronze: 3, Silber: 5, Gold: 8 };
export const TIER_COLOR: Record<Tier, string> = {
  Bronze: "#A06A3D",
  Silber: "#98A09C",
  Gold: "#C2A14C",
};

// Statuspunkte per qualifying activity (qualifizierter Besuch ab 30 € Umsatz).
export const SP_PER_DROP_VISIT = 100;
export const SP_PER_WEEKDAY_VISIT = 40;
export const QUALIFIED_MIN_SPEND = 30;

// Kronen redemption price list (Vorteilsübersicht).
export const KRONEN_PRICES: { id: string; label: string; cost: number; note?: string }[] = [
  { id: "sekt", label: "Glas Sekt", cost: 400, note: "nur an Drop-Tagen" },
  { id: "plus1", label: "Drop-Begleitperson", cost: 1500, note: "Gold" },
  { id: "rabatt", label: "Aktions-Rabatt (10 €)", cost: 800 },
];

// Referral system — the referrer earns Kronen at three milestones of each invited friend.
export const REFERRAL_CODE = "KATHARINA-7K2X";
export const REFERRAL_REWARDS = {
  signup: 200, // friend creates account
  firstApply: 150, // friend's first drop application
  firstPurchase: 300, // friend's first purchase ≥ 30 €
  firstPurchaseSP: 50, // + Statuspunkte on first purchase
};

export type ReferralStage = "invited" | "signup" | "applied" | "purchased";

export const REFERRAL_FRIENDS: { id: string; name: string; stage: ReferralStage }[] = [
  { id: "1", name: "Anna M.", stage: "purchased" },
  { id: "2", name: "Jonas K.", stage: "applied" },
  { id: "3", name: "Lena S.", stage: "signup" },
  { id: "4", name: "Max T.", stage: "invited" },
];

// Cumulative Kronen earned by the referrer for a friend at a given stage.
export function referralKronen(stage: ReferralStage): number {
  const r = REFERRAL_REWARDS;
  if (stage === "purchased") return r.signup + r.firstApply + r.firstPurchase;
  if (stage === "applied") return r.signup + r.firstApply;
  if (stage === "signup") return r.signup;
  return 0;
}

// Defekt-Flagging demo data.
export const FLAG_DEMO_ARTICLE = {
  name: "Crest Hoodie",
  articleId: "VH-014-2291",
  drop: "Velvet Hour",
};
export const FLAG_TICKET_ID = "DR-7K29";

// Per-tier demo values so the tier switcher shows coherent numbers
// (Gold has enough Kronen for a +1).
export const TIER_DEMO: Record<
  Tier,
  { statusPoints: number; nextAt: number | null; kronen: number }
> = {
  Bronze: { statusPoints: 180, nextAt: 300, kronen: 150 },
  Silber: { statusPoints: 480, nextAt: 700, kronen: 620 },
  Gold: { statusPoints: 760, nextAt: null, kronen: 1850 },
};

// Current perks per tier (Konzept §13.3 / §13.6).
export const TIER_PERKS: Record<Tier, string[]> = {
  Bronze: [
    "Kronen sammeln & einlösen",
    "Zugang zu Drop-Bewerbungen",
    "Normale Bewerbung",
  ],
  Silber: [
    "Exklusive Plätze",
    "50 % Rabatt auf Slotpreise",
    "2 Bewerbungen gleichzeitig",
    "Drop-Vorschau",
  ],
  Gold: [
    "Exklusive Plätze",
    "75 % Rabatt auf Slotpreise",
    "3 Bewerbungen gleichzeitig",
    "+1 für 1.500 Kronen anfragen",
  ],
};

// Slot price for a given tier.
export function priceForTier(slot: Slot, tier: Tier): number {
  if (tier === "Gold") return slot.goldPrice;
  if (tier === "Silber") return slot.silverPrice;
  return slot.price;
}

export const DEMO_USER = {
  firstName: "Katharina",
  fullName: "Katharina Lindner",
  initials: "KL",
  customerNumber: "F-104827",
  memberSince: "März 2026",
  tier: "Bronze" as Tier,
  statusPoints: 180,
  nextTierAt: 300, // Silber threshold
  kronen: 150,
  dropsVisited: 3,
  slotsWon: 1,
};

export const WINNER_CODE = "F7K2-9X";

// Partner brands shown in the post-login interest picker (for personalized pushes).
export const PARTNER_BRANDS = [
  "Samsøe",
  "Levi's",
  "Calvin Klein",
  "Lacoste",
  "GANT",
  "Coach",
  "Michael Kors",
  "Furla",
  "Kate Spade",
];

// The demo user's active application (drives Home card, Drops section, Status view).
// Drop 014 = Velvet Hour, slot index 1 = 11:15–12:15 ("Slot 2").
export const ACTIVE_APPLICATION = {
  dropId: "014",
  slotIndex: 1,
};

// "Drop-Bewerbungen" (formerly Bewerbungshistorie). Hamburg only.
export const APPLICATION_HISTORY = [
  { id: "1", drop: "Drop 014 · Velvet Hour", location: "Hamburg", slot: "11:15–12:15 Uhr", fee: 5, result: "gewonnen" },
  { id: "2", drop: "Drop 013 · Noir Virelle", location: "Hamburg", slot: "10:00–11:00 Uhr", fee: 20, result: "nicht gewonnen" },
  { id: "3", drop: "Drop 012 · Dust Form", location: "Hamburg", slot: "12:30–13:30 Uhr", fee: 5, result: "nicht gewonnen" },
];

export const NOTIFICATIONS = [
  {
    id: "1",
    type: "result",
    title: "Du hast einen Slot erhalten",
    body: "Drop 014 · Velvet Hour · Hamburg · Slot 2",
    time: "Heute, 20:31",
    read: false,
  },
  {
    id: "2",
    type: "reminder",
    title: "Auslosung heute um 20:30 Uhr",
    body: "Drop 014 · Velvet Hour · Hamburg",
    time: "Heute, 18:00",
    read: true,
  },
  {
    id: "3",
    type: "restock",
    title: "Neuer Drop angekündigt",
    body: "Drop 016 · Moon Fern · Hamburg · Sa 18.07.",
    time: "Mo, 01.06.",
    read: true,
  },
];
