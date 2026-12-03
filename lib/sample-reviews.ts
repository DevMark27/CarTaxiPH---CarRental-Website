export type ReviewCategory =
  | "Family Trips"
  | "Airport Transfers"
  | "Out-of-town Trips"
  | "Business Travel"
  | "Barkada Trips";

export const REVIEW_CATEGORIES: readonly ReviewCategory[] = [
  "Family Trips",
  "Airport Transfers",
  "Out-of-town Trips",
  "Business Travel",
  "Barkada Trips",
] as const;

export type CustomerReview = {
  id: string;
  customerName: string;
  initials: string;
  location: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  comment: string;
  category: ReviewCategory;
  date: string;
  /** Clearly distinguishes placeholder/sample stories from future owner-approved submissions. */
  isSample: boolean;
  featured?: boolean;
};

/**
 * Reserved schema for future customer feedback submissions.
 * Submissions will require owner approval before being published.
 */
export type FutureReviewSubmissionPayload = {
  customerName: string;
  contactOrReference: string;
  rating: 1 | 2 | 3 | 4 | 5;
  category: ReviewCategory;
  comment: string;
  photoUrl?: string;
  status: "PENDING_APPROVAL" | "APPROVED" | "DECLINED";
};

export const SAMPLE_REVIEW_HIGHLIGHTS = [
  {
    title: "Punctual Pick-ups",
    description: "Drivers arrive ahead of schedule for airport arrivals and early-morning departures.",
  },
  {
    title: "Clean, Maintained Units",
    description: "Well-kept interiors, strong air-conditioning, and comfortable seating for long drives.",
  },
  {
    title: "Courteous Drivers",
    description: "Experienced drivers who know Metro Manila and provincial routes well.",
  },
  {
    title: "Easy Coordination",
    description: "Straightforward booking requests and clear communication before your trip.",
  },
] as const;

/**
 * Fictional Philippine-based sample reviews for initial page preview.
 * Kept separate from future verified customer review storage in lib/reviews.ts.
 */
export const SAMPLE_REVIEWS: CustomerReview[] = [
  {
    id: "sample-1",
    customerName: "Marco Villanueva",
    initials: "MV",
    location: "Quezon City",
    rating: 5,
    title: "Stress-free Tagaytay weekend with the whole family",
    comment:
      "Booked a 7-seater Innova for our parents' anniversary lunch in Tagaytay. Our driver arrived 15 minutes early sa bahay in QC, super maingat mag-drive, and the aircon stayed cold even during Sunday traffic. Sobrang convenient compared to bringing two separate cars.",
    category: "Family Trips",
    date: "November 2026",
    isSample: true,
    featured: true,
  },
  {
    id: "sample-2",
    customerName: "Clarisse Mendoza",
    initials: "CM",
    location: "Manila",
    rating: 5,
    title: "Smooth midnight NAIA Terminal 3 pickup",
    comment:
      "My sister's flight from Singapore landed past 11 PM with four big balikbayan boxes. Good thing we reserved ahead—the driver was already waiting at the arrival bay and helped load everything cleanly. Direct drop-off to our condo in Malate.",
    category: "Airport Transfers",
    date: "November 2026",
    isSample: true,
  },
  {
    id: "sample-3",
    customerName: "Rafael Pangilinan",
    initials: "RP",
    location: "Angeles City",
    rating: 5,
    title: "Reliable Pampanga to Makati ride for client meetings",
    comment:
      "Had back-to-back meetings in Makati and BGC coming from Angeles City. Instead of getting tired driving through NLEX and EDSA, I was able to finish my presentation in the backseat. Very professional service and neat car interior.",
    category: "Business Travel",
    date: "October 2026",
    isSample: true,
  },
  {
    id: "sample-4",
    customerName: "Bea Santos",
    initials: "BS",
    location: "Pampanga",
    rating: 5,
    title: "Great van for our barkada trip to Baguio",
    comment:
      "We were 12 friends going up to Baguio for the long weekend, and the HiAce Commuter had plenty of room for our bags and pasalubong on the way back. Driver knew the shortcut routes and kept the ride steady going up Kennon/Marcos Highway.",
    category: "Barkada Trips",
    date: "October 2026",
    isSample: true,
  },
  {
    id: "sample-5",
    customerName: "Jerome Bautista",
    initials: "JB",
    location: "Cavite",
    rating: 5,
    title: "Convenient Batangas beach outing for our kids",
    comment:
      "Rented an Xpander for an overnight trip from Bacoor to Laiya, Batangas. Traveling with two toddlers is usually chaotic, so having a dedicated driver and spacious cabin made a huge difference. Will definitely keep CartaxiPH in mind for our next outing.",
    category: "Out-of-town Trips",
    date: "October 2026",
    isSample: true,
  },
  {
    id: "sample-6",
    customerName: "Trisha De Leon",
    initials: "TD",
    location: "Bulacan",
    rating: 4,
    title: "Easy early-morning Clark Airport drop-off",
    comment:
      "Booked a sedan from Malolos to Clark International Airport for a 6 AM flight. Pickup was right on time at 3:30 AM and the ride was quiet and smooth. Booking confirmation was quick and clear.",
    category: "Airport Transfers",
    date: "September 2026",
    isSample: true,
  },
  {
    id: "sample-7",
    customerName: "Paolo Navarro",
    initials: "PN",
    location: "Laguna",
    rating: 5,
    title: "Comfortable Fortuner for our Laguna to Baguio drive",
    comment:
      "Brought my elderly parents up to Baguio from Santa Rosa, Laguna. We chose the Fortuner for the extra legroom and smooth suspension. Driver was patient with our stopovers along TPLEX and very respectful.",
    category: "Out-of-town Trips",
    date: "September 2026",
    isSample: true,
  },
  {
    id: "sample-8",
    customerName: "Nicole Tolentino",
    initials: "NT",
    location: "Quezon City",
    rating: 5,
    title: "Spacious MPV for our Sunday family reunion",
    comment:
      "We needed a clean, presentable ride to bring our lola and titas from Quezon City to Pampanga for a family lunch. The Veloz was spotless inside and easy for seniors to step into. Smooth trip from start to finish.",
    category: "Family Trips",
    date: "September 2026",
    isSample: true,
  },
  {
    id: "sample-9",
    customerName: "Kevin Soriano",
    initials: "KS",
    location: "Manila",
    rating: 5,
    title: "Hassle-free barkada food trip to Pampanga",
    comment:
      "Me and five college friends booked a weekend food trip from Manila to San Fernando and Clark. Nobody had to worry about parking or designated driving. Super chill and convenient arrangement.",
    category: "Barkada Trips",
    date: "August 2026",
    isSample: true,
  },
  {
    id: "sample-10",
    customerName: "Andrea Reyes",
    initials: "AR",
    location: "Pampanga",
    rating: 5,
    title: "On-time executive pickup for visiting partners",
    comment:
      "Arranged a vehicle to pick up our visiting business partners from NAIA and bring them to Clark Freeport Zone. Communication before pickup was seamless and the car arrived clean and ready.",
    category: "Business Travel",
    date: "August 2026",
    isSample: true,
  },
];
