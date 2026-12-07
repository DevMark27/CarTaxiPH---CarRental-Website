export type SeoLandingSlug =
  | "car-rental-manila"
  | "car-rental-pampanga"
  | "manila-to-pampanga"
  | "airport-transfer"
  | "manila-to-baguio"
  | "manila-to-batangas"
  | "manila-to-tagaytay"
  | "naia-to-pampanga"
  | "clark-airport-transfer"
  | "pampanga-to-baguio";

export type SeoLandingData = {
  slug: SeoLandingSlug;
  breadcrumbLabel: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  defaultPickup: string;
  defaultDropoff: string;
  highlights: { label: string; value: string }[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  recommendedSlugs: string[];
  faqs: { q: string; a: string }[];
  relatedSlugs: SeoLandingSlug[];
};

export const seoLandingPages: Record<SeoLandingSlug, SeoLandingData> = {
  "car-rental-manila": {
    slug: "car-rental-manila",
    breadcrumbLabel: "Car Rental Manila",
    metaTitle: "Car Rental Manila & Metro Manila Private Driver",
    metaDescription:
      "Book reliable car rentals in Manila with a professional driver. CartaxiPH serves Makati, BGC, Pasay, Quezon City, and NAIA terminals for business and family travel.",
    eyebrow: "Metro Manila Service",
    h1: "Car Rental Manila with Professional Driver",
    intro:
      "Navigate Metro Manila comfortably without worrying about traffic, parking, or coding schedules. CartaxiPH provides well-maintained Toyota and Mitsubishi car rentals in Manila with experienced local drivers for meetings, errands, family outings, and airport pickups.",
    defaultPickup: "Makati / BGC",
    defaultDropoff: "NAIA Terminal 3",
    highlights: [
      { label: "Service Areas", value: "Pasay, Makati, BGC, QC, Ortigas & Manila" },
      { label: "Service Type", value: "Private car service with driver" },
      { label: "Trip Options", value: "One-way transfers or round-trip hire" },
      { label: "Booking Hours", value: "Open 24/7" },
    ],
    sections: [
      {
        heading: "Convenient Car Rentals Manila Travelers Rely On",
        paragraphs: [
          "Getting around Manila often involves tight schedules across multiple business districts or busy terminal areas. Booking a private car service lets your group travel door-to-door in a cool, air-conditioned vehicle while your driver handles navigation and drop-offs.",
          "Whether you need a compact crossover like the Toyota Raize for quick Makati and BGC hops or a spacious 7-seater MPV like the Toyota Innova or Mitsubishi Xpander for family visits, every unit is inspected before dispatch.",
        ],
        bullets: [
          "Direct pick-up from hotels, condos, offices, and residences in Metro Manila",
          "Ideal for corporate meetings, balikbayan visits, events, and city tours",
          "Transparent distance-based quote confirmed before your trip",
        ],
      },
      {
        heading: "Car Going to Pampanga & Nearby Provinces from Manila",
        paragraphs: [
          "Many Manila bookings extend beyond the metro. From our Pasay City base, CartaxiPH regularly dispatches a private car going to Pampanga and Baguio via NLEX, or south via SLEX and CALAX toward Tagaytay and Batangas.",
        ],
      },
    ],
    recommendedSlugs: ["toyota-raize", "toyota-vios", "toyota-innova", "mitsubishi-xpander"],
    faqs: [
      {
        q: "Does a car rental in Manila include a driver?",
        a: "Yes. All CartaxiPH rentals include a professional driver so you can focus on your trip without handling city traffic or parking.",
      },
      {
        q: "Which Manila areas do you cover for pick-up?",
        a: "We pick up anywhere in Pasay, Makati, BGC, Quezon City, Manila, Mandaluyong, Ortigas, Parañaque, and all NAIA terminals.",
      },
    ],
    relatedSlugs: ["airport-transfer", "manila-to-pampanga", "clark-airport-transfer", "manila-to-tagaytay"],
  },

  "car-rental-pampanga": {
    slug: "car-rental-pampanga",
    breadcrumbLabel: "Car Rental Pampanga",
    metaTitle: "Car Rental Pampanga & Car Service with Driver",
    metaDescription:
      "Reserve dependable car rental and car service in Pampanga with CartaxiPH. Ideal for Clark Airport pickups, Angeles City, San Fernando, and trips going to Manila.",
    eyebrow: "Pampanga & Clark Service",
    h1: "Car Rental Pampanga with Professional Driver",
    intro:
      "Travel across Angeles City, Clark Freeport Zone, San Fernando, and neighboring Central Luzon destinations in comfort. CartaxiPH offers chauffeured car service in Pampanga with sedans, MPVs, SUVs, and passenger vans tailored for airport arrivals, family gatherings, and provincial business trips.",
    defaultPickup: "Clark International Airport",
    defaultDropoff: "Makati / BGC",
    highlights: [
      { label: "Key Coverage", value: "Clark, Angeles City, San Fernando & Mabalacat" },
      { label: "Airport Access", value: "Clark International Airport (CRK) pickups" },
      { label: "Fleet Range", value: "4-seat sedans to 15-seat HiAce vans" },
      { label: "Availability", value: "Advance & scheduled 24/7 trip requests" },
    ],
    sections: [
      {
        heading: "Reliable Car Service Pampanga Residents & Travelers Trust",
        paragraphs: [
          "Pampanga is a major gateway for balikbayans, business travelers, and weekend food or golf trips around Clark. Instead of waiting for ride-hailing availability with heavy luggage, reserve a dedicated CartaxiPH vehicle and driver ahead of time.",
          "Our fleet includes fuel-efficient sedans for solo or couple travel as well as spacious Toyota Innova, Veloz, Fortuner, and HiAce Commuter units for larger families.",
        ],
        bullets: [
          "Timely pickups at Clark International Airport and Clark hotels",
          "Comfortable transfers across Angeles City, San Fernando, and Subic",
          "Optional Landmark field on the booking form for exact subdivisions or resorts",
        ],
      },
      {
        heading: "Direct Car Transfer Pampanga to Manila & North Luzon",
        paragraphs: [
          "Need a car going to Manila, NAIA, or Makati, or planning a provincial trip north to Baguio? You can book a one-way car transfer from Pampanga to Manila or a round-trip schedule directly online.",
        ],
      },
    ],
    recommendedSlugs: ["toyota-innova", "toyota-veloz", "toyota-fortuner", "toyota-hiace-commuter"],
    faqs: [
      {
        q: "Can I book a pickup from Clark International Airport?",
        a: "Yes. Select Clark International Airport as your pick-up location in our booking form and add your flight or arrival terminal notes.",
      },
      {
        q: "Do you offer group vans in Pampanga?",
        a: "Yes, our Toyota HiAce Commuter seats up to 15 passengers and is great for family reunions and corporate outings.",
      },
    ],
    relatedSlugs: ["manila-to-pampanga", "naia-to-pampanga", "clark-airport-transfer", "pampanga-to-baguio"],
  },

  "manila-to-pampanga": {
    slug: "manila-to-pampanga",
    breadcrumbLabel: "Manila to Pampanga",
    metaTitle: "Car Transfer Manila to Pampanga & Pampanga to Manila",
    metaDescription:
      "Book a private car transfer from Manila to Pampanga or car service from Pampanga to Manila via NLEX. Easy passenger booking with CartaxiPH.",
    eyebrow: "NLEX Express Route",
    h1: "Private Car Transfer: Manila to Pampanga & Pampanga to Manila",
    intro:
      "Enjoy stress-free, door-to-door private transportation between Metro Manila and Pampanga. Whether you need a car going to Pampanga from NAIA or Makati, or a car going to Manila from Angeles City and Clark, CartaxiPH provides reliable expressway transfers via Skyway and NLEX.",
    defaultPickup: "NAIA Terminal 3",
    defaultDropoff: "Clark International Airport",
    highlights: [
      { label: "Typical Travel Time", value: "Approx. 1.5 to 2.5 hours via NLEX" },
      { label: "Route Directions", value: "Manila → Pampanga & Pampanga → Manila" },
      { label: "Trip Types", value: "One-way transfer or same-day/multi-day round trip" },
      { label: "Driver Included", value: "Yes — experienced expressway driver" },
    ],
    sections: [
      {
        heading: "Car Service Manila to Pampanga for Business & Family Visits",
        paragraphs: [
          "Traveling between Manila and Pampanga with luggage, kids, or work equipment is far easier in a private chauffeured vehicle than transferring between buses. Our passenger booking from Manila to Pampanga lets your group ride straight from your doorstep, office, or NAIA arrival bay to your destination.",
        ],
        bullets: [
          "Smooth Skyway Stage 3 and NLEX expressway routing",
          "Space for balikbayan boxes, suitcases, or golf bags in our MPVs and vans",
          "Flexible pick-up times tailored to your flight or meeting schedule",
        ],
      },
      {
        heading: "Car Service Pampanga to Manila & NAIA Terminals",
        paragraphs: [
          "Heading south from Angeles City, San Fernando, or Clark to catch an international flight at NAIA or attend meetings in Makati and BGC? Complete a quick passenger booking from Pampanga to Manila for a punctual, door-to-door car transfer without last-minute transport stress.",
        ],
      },
    ],
    recommendedSlugs: ["toyota-innova", "mitsubishi-xpander", "toyota-veloz", "toyota-hiace-commuter"],
    faqs: [
      {
        q: "Can I book a one-way car transfer from Pampanga to Manila?",
        a: "Yes. Choose 'One-way' in the booking form and set your Pampanga pick-up and Manila drop-off locations.",
      },
      {
        q: "How long is the drive between Manila and Pampanga?",
        a: "Travel time via Skyway and NLEX is typically 1.5 to 2.5 hours depending on your exact pick-up point and traffic conditions.",
      },
    ],
    relatedSlugs: ["car-rental-pampanga", "naia-to-pampanga", "clark-airport-transfer", "car-rental-manila"],
  },

  "airport-transfer": {
    slug: "airport-transfer",
    breadcrumbLabel: "Airport Transfer",
    metaTitle: "NAIA Transport, NAIA Taxi & Clark Airport Transfer",
    metaDescription:
      "Book reliable NAIA transport and private airport transfers in the Philippines with CartaxiPH. Door-to-door rides for NAIA Terminals 1–3, NAIA to Pampanga, and Clark Airport.",
    eyebrow: "NAIA & Clark Transfers",
    h1: "Private Airport Transfer & NAIA Transport",
    intro:
      "Arrive in the Philippines to a clean, air-conditioned vehicle waiting for you and your family. CartaxiPH provides dependable NAIA transport as a comfortable private alternative to standard NAIA taxi queues, serving NAIA Terminals 1, 2, 3, and Clark International Airport.",
    defaultPickup: "NAIA Terminal 1",
    defaultDropoff: "Makati / BGC",
    highlights: [
      { label: "Terminals Served", value: "NAIA T1, T2, T3 & Clark (CRK)" },
      { label: "Luggage Capacity", value: "MPVs, SUVs & HiAce vans for balikbayan bags" },
      { label: "Destinations", value: "Metro Manila, Pampanga, Tagaytay, Batangas & Baguio" },
      { label: "Booking Confirmation", value: "Direct owner approval & driver assignment" },
    ],
    sections: [
      {
        heading: "Stress-Free NAIA Transport & Private Airport Pick-ups",
        paragraphs: [
          "After a long flight, waiting in crowded NAIA taxi lines with multiple suitcases is exhausting. With CartaxiPH, you can reserve private NAIA transport ahead of time, note your exact terminal and arrival bay in the Landmark field, and ride straight to your hotel or home.",
          "Our 7-seater Toyota Innova, Toyota Veloz, and Mitsubishi Xpander models comfortably handle family groups with luggage, while our 15-seater Toyota HiAce Commuter accommodates large balikbayan arrivals.",
        ],
        bullets: [
          "Door-to-door transfers to Makati, BGC, Pasay, Quezon City, and provinces",
          "Ideal for early-morning departures and late-night international arrivals",
          "Direct confirmation sent to your email once your driver is scheduled",
        ],
      },
      {
        heading: "Direct NAIA to Pampanga & Provincial Airport Transfers",
        paragraphs: [
          "Skip overnight Manila layovers—book direct transportation from NAIA to Pampanga, Tagaytay, Batangas, or Baguio in one seamless ride.",
        ],
      },
    ],
    recommendedSlugs: ["toyota-innova", "toyota-hiace-commuter", "mitsubishi-xpander", "toyota-raize"],
    faqs: [
      {
        q: "Which airport terminals can I select?",
        a: "NAIA Terminal 1, NAIA Terminal 2, NAIA Terminal 3, and Clark International Airport are available right in our booking form, and you can add Terminal 4 or arrival bay details in the Landmark field.",
      },
      {
        q: "Can you accommodate extra luggage or balikbayan boxes?",
        a: "Yes. Let us know in the optional trip notes so we can confirm the best-fitting MPV, SUV, or HiAce Commuter for your bags.",
      },
    ],
    relatedSlugs: ["naia-to-pampanga", "clark-airport-transfer", "car-rental-manila", "manila-to-pampanga"],
  },

  "manila-to-baguio": {
    slug: "manila-to-baguio",
    breadcrumbLabel: "Manila to Baguio",
    metaTitle: "Car Rental Manila to Baguio — Private Transportation",
    metaDescription:
      "Book private transportation and car rental from Manila to Baguio with CartaxiPH. Travel safely up Kennon or Marcos Highway with an experienced driver.",
    eyebrow: "North Luzon Mountain Route",
    h1: "Car Rental Manila to Baguio — Private Mountain Transportation",
    intro:
      "Head up to the Summer Capital of the Philippines without the fatigue of long expressway and mountain driving. CartaxiPH offers private transportation from Manila to Baguio in powerful, comfortable SUVs, MPVs, and passenger vans driven by seasoned out-of-town drivers.",
    defaultPickup: "Makati / BGC",
    defaultDropoff: "Baguio City",
    highlights: [
      { label: "Typical Travel Time", value: "Approx. 4.5 to 6 hours via TPLEX" },
      { label: "Recommended Units", value: "Fortuner, Montero Sport, Innova & HiAce" },
      { label: "Route Coverage", value: "Manila / NAIA / Pampanga to Baguio" },
      { label: "Passenger Comfort", value: "Full air-conditioning & mountain-ready power" },
    ],
    sections: [
      {
        heading: "Why Book Private Transportation to Baguio?",
        paragraphs: [
          "The climb up Marcos Highway or Kennon Road requires steady driving and a well-maintained vehicle, especially when traveling with children, seniors, or luggage for a cool-weather vacation. With CartaxiPH, you can relax, enjoy stopovers along NLEX and TPLEX, and arrive in Baguio refreshed.",
        ],
        bullets: [
          "Strong diesel SUVs (Toyota Fortuner, Mitsubishi Montero Sport) and Innova MPVs built for steep inclines",
          "Group-friendly Toyota HiAce Commuter for barkada trips and family reunions",
          "Door-to-door drop-off at Session Road, Camp John Hay, Mines View, or your transient home",
        ],
      },
      {
        heading: "Flexible Pick-ups from Manila, NAIA, or Pampanga",
        paragraphs: [
          "Start your Baguio trip directly from your home in Metro Manila, straight from NAIA upon landing, or book our Pampanga-to-Baguio car service along the SCTEX-TPLEX corridor.",
        ],
      },
    ],
    recommendedSlugs: ["toyota-fortuner", "mitsubishi-montero-sport", "toyota-innova", "toyota-hiace-commuter"],
    faqs: [
      {
        q: "Which vehicles are best for a Manila to Baguio trip?",
        a: "For 4–7 passengers, we recommend the Toyota Fortuner, Mitsubishi Montero Sport, or Toyota Innova. For larger groups up to 15 people, the Toyota HiAce Commuter is ideal.",
      },
      {
        q: "Can we request stopovers along the way to Baguio?",
        a: "Yes. You can coordinate rest or meal stops along NLEX, SCTEX, or TPLEX directly with your assigned driver.",
      },
    ],
    relatedSlugs: ["pampanga-to-baguio", "manila-to-pampanga", "car-rental-manila", "manila-to-tagaytay"],
  },

  "manila-to-batangas": {
    slug: "manila-to-batangas",
    breadcrumbLabel: "Manila to Batangas",
    metaTitle: "Manila to Batangas Car Taxi & Private Resort Transfers",
    metaDescription:
      "Reserve a private Manila to Batangas car taxi and resort transfer with CartaxiPH. Convenient rides to Batangas Port, Nasugbu, Laiya, and Anilao resorts.",
    eyebrow: "South Luzon Beach & Port Route",
    h1: "Manila to Batangas Car Taxi & Private Resort Transfers",
    intro:
      "Reach Batangas beaches, diving spots, and ferry terminals comfortably with CartaxiPH. Whether you need a private Batangas car taxi to Batangas Port for Puerto Galera or a family ride to resorts in Laiya, Nasugbu, or Anilao, our chauffeured vehicles give your group a smooth trip south.",
    defaultPickup: "Makati / BGC",
    defaultDropoff: "Batangas Port / Resort",
    highlights: [
      { label: "Typical Travel Time", value: "Approx. 2 to 3.5 hours via SLEX & STAR" },
      { label: "Key Destinations", value: "Batangas Port, Nasugbu, Laiya & Anilao" },
      { label: "Ideal For", value: "Beach outings, dive trips & ferry transfers" },
      { label: "Vehicle Options", value: "Sedans, MPVs, SUVs & 15-seat vans" },
    ],
    sections: [
      {
        heading: "Private Batangas Car Taxi for Resorts & Batangas Port",
        paragraphs: [
          "Beach vacations and island ferry schedules often mean early morning departures and extra bags, coolers, or dive gear. Booking a private Manila to Batangas car taxi lets your group travel together in one vehicle without transferring between bus terminals.",
        ],
        bullets: [
          "Direct drop-offs at Batangas Port, Nasugbu resorts, Laiya San Juan, Calatagan, and Mabini/Anilao",
          "Spacious cargo capacity in the Toyota Rush, Innova, Fortuner, and HiAce Commuter",
          "One-way drop-off for ferry travelers or round-trip bookings for resort stays",
        ],
      },
      {
        heading: "Smooth Express Travel via SLEX and STAR Tollway",
        paragraphs: [
          "Our drivers take the fastest SLEX and STAR Tollway routes from Metro Manila or NAIA so you maximize your time by the water.",
        ],
      },
    ],
    recommendedSlugs: ["toyota-innova", "toyota-rush", "toyota-fortuner", "toyota-hiace-commuter"],
    faqs: [
      {
        q: "Do you offer a direct Batangas car taxi from NAIA to Batangas Port?",
        a: "Yes. You can book a one-way airport transfer directly from NAIA Terminals 1, 2, or 3 straight to Batangas Port.",
      },
      {
        q: "Can we book a van for a barkada beach trip to Laiya or Nasugbu?",
        a: "Yes, our Toyota HiAce Commuter and 7-seater SUVs/MPVs are popular choices for Batangas beach trips.",
      },
    ],
    relatedSlugs: ["manila-to-tagaytay", "car-rental-manila", "airport-transfer"],
  },

  "manila-to-tagaytay": {
    slug: "manila-to-tagaytay",
    breadcrumbLabel: "Manila to Tagaytay",
    metaTitle: "Car Rental Manila to Tagaytay — Day Trips & Getaways",
    metaDescription:
      "Book private transportation and car rental from Manila to Tagaytay with CartaxiPH. Comfortable rides for weekend getaways, weddings, and family dining trips.",
    eyebrow: "Tagaytay Ridge Getaway",
    h1: "Car Rental Manila to Tagaytay — Private Weekend & Day Trips",
    intro:
      "Escape the Metro Manila heat in just a short drive up to Tagaytay. CartaxiPH provides private chauffeured vehicles for family lunches along Tagaytay Ridge, weekend staycations, wedding guest transport, and scenic group outings.",
    defaultPickup: "Makati / BGC",
    defaultDropoff: "Tagaytay City",
    highlights: [
      { label: "Typical Travel Time", value: "Approx. 1.5 to 2.5 hours via CALAX / SLEX" },
      { label: "Popular Stops", value: "Tagaytay Ridge, Sky Ranch & Wedding Venues" },
      { label: "Best-Fit Vehicles", value: "Raize, Vios, Veloz, Xpander & Innova" },
      { label: "Trip Flexibility", value: "One-way drop-off or round-trip getaway" },
    ],
    sections: [
      {
        heading: "Relaxed Private Transportation to Tagaytay",
        paragraphs: [
          "Tagaytay is a favorite weekend destination, which means parking near popular ridge restaurants and event venues can be crowded. With a private CartaxiPH driver, your group is dropped right at the entrance while your driver handles parking and waiting.",
        ],
        bullets: [
          "Fast access via SLEX and CALAX from Makati, BGC, Pasay, or NAIA",
          "Ideal for family celebrations, weddings, coffee runs, and staycations",
          "Comfortable 4-seater and 7-seater options for couples or extended families",
        ],
      },
      {
        heading: "Convenient Pick-up Straight from Metro Manila or NAIA",
        paragraphs: [
          "Heading straight to Tagaytay after landing in Manila? Select your NAIA terminal as the pick-up point and enter your Tagaytay hotel or venue in the form.",
        ],
      },
    ],
    recommendedSlugs: ["toyota-raize", "toyota-veloz", "mitsubishi-xpander", "toyota-innova"],
    faqs: [
      {
        q: "Which vehicle is best for a Manila to Tagaytay trip?",
        a: "For 2–4 passengers, the Toyota Raize or Toyota Vios is nimble and comfortable. For 5–7 passengers, the Toyota Veloz, Mitsubishi Xpander, or Toyota Innova offers extra legroom.",
      },
      {
        q: "Can we book a ride for a Tagaytay wedding or event?",
        a: "Yes. Just enter your venue name in the Landmark or Trip Notes field when submitting your reservation request.",
      },
    ],
    relatedSlugs: ["manila-to-batangas", "car-rental-manila", "airport-transfer"],
  },

  "naia-to-pampanga": {
    slug: "naia-to-pampanga",
    breadcrumbLabel: "NAIA to Pampanga",
    metaTitle: "NAIA to Pampanga Private Car & NAIA Transport",
    metaDescription:
      "Book reliable NAIA to Pampanga private car transport with CartaxiPH. Comfortable airport pickup from NAIA Terminals 1, 2, 3, and 4 straight to Clark, Angeles City, or San Fernando.",
    eyebrow: "NAIA Airport to Pampanga",
    h1: "NAIA to Pampanga Private Car & Airport Transport",
    intro:
      "Skip the hassle of multiple bus transfers or waiting in long NAIA taxi lines after an exhausting flight. CartaxiPH offers direct, door-to-door NAIA transport from Manila airport terminals straight to Angeles City, Clark, San Fernando, Mabalacat, and anywhere in Pampanga.",
    defaultPickup: "NAIA Terminal 3",
    defaultDropoff: "Angeles City, Pampanga",
    highlights: [
      { label: "Airport Terminals", value: "NAIA Terminals 1, 2, 3 & 4" },
      { label: "Pampanga Drop-offs", value: "Clark, Angeles City, San Fernando & more" },
      { label: "Typical Travel Time", value: "Approx. 1.5 to 2.5 hours via Skyway & NLEX" },
      { label: "Luggage & Groups", value: "Sedans, 7-seat MPVs & 15-seat HiAce vans" },
    ],
    sections: [
      {
        heading: "Smooth Airport Pickup Arrangements at NAIA",
        paragraphs: [
          "Coordinate your NAIA to Pampanga ride ahead of your arrival so your driver is ready when you clear customs and baggage claim. Whether you are arriving on an early-morning or late-night flight, you can specify your terminal and arrival bay in the booking form.",
        ],
        bullets: [
          "Dedicated private vehicle with driver—no shared passenger stops",
          "Direct expressway routing via Skyway Stage 3 and NLEX",
          "Generous luggage space for balikbayan boxes and family suitcases",
        ],
      },
      {
        heading: "How to Book Your NAIA to Pampanga Ride",
        paragraphs: [
          "Select your NAIA terminal as the pick-up location, enter your Pampanga destination (such as Angeles City, Clark, or San Fernando), pick your preferred vehicle, and submit your trip details. Our team confirms availability and sends your quote via WhatsApp.",
        ],
      },
    ],
    recommendedSlugs: ["toyota-innova", "toyota-hiace-commuter", "mitsubishi-xpander", "toyota-vios"],
    faqs: [
      {
        q: "Is this a private ride or a shared NAIA taxi?",
        a: "Every CartaxiPH booking is a 100% private vehicle with a professional driver exclusively for your party and luggage.",
      },
      {
        q: "Can you drop us off directly at Clark or our subdivision in Pampanga?",
        a: "Yes. Enter your hotel, resort, or subdivision in the Drop-off or Landmark field for direct door-to-door service.",
      },
    ],
    relatedSlugs: ["car-rental-pampanga", "manila-to-pampanga", "airport-transfer", "clark-airport-transfer"],
  },

  "clark-airport-transfer": {
    slug: "clark-airport-transfer",
    breadcrumbLabel: "Clark Airport Transfer",
    metaTitle: "Clark Airport Transfer to Manila & Private Car Service",
    metaDescription:
      "Book a private Clark transfer to Manila with CartaxiPH. Reliable Clark Airport service from CRK to NAIA, Makati, BGC, Quezon City, and Pampanga.",
    eyebrow: "Clark International Airport (CRK)",
    h1: "Clark Airport Transfer to Manila & Surrounding Areas",
    intro:
      "Touch down at Clark International Airport (CRK) and travel smoothly to Metro Manila or anywhere in Central Luzon. CartaxiPH provides dependable Clark Airport service with private chauffeured vehicles ready for direct Clark-to-Manila transfers, hotel drop-offs, and onward NAIA connections.",
    defaultPickup: "Clark International Airport",
    defaultDropoff: "Makati / BGC",
    highlights: [
      { label: "Pickup Point", value: "Clark International Airport (CRK) Arrival" },
      { label: "Manila Drop-offs", value: "Makati, BGC, Pasay, QC & NAIA Terminals" },
      { label: "Typical Travel Time", value: "Approx. 1.5 to 2.5 hours via NLEX" },
      { label: "Vehicle Options", value: "4-seat sedans, 7-seat MPVs/SUVs & HiAce" },
    ],
    sections: [
      {
        heading: "Convenient Clark Airport to Manila Transportation",
        paragraphs: [
          "Traveling from Clark Airport to Manila with luggage or family is effortless when a dedicated driver meets you at CRK. Avoid waiting for scarce airport rides and enjoy a direct, air-conditioned NLEX and Skyway trip to your home, hotel, or office in Metro Manila.",
        ],
        bullets: [
          "Door-to-door Clark transfer to Manila, Makati, BGC, Ortigas, Quezon City, and NAIA",
          "Ideal for international arrivals, corporate travelers, and balikbayan families",
          "Flexible one-way airport transfers or round-trip bookings",
        ],
      },
      {
        heading: "Simple Booking Process for Clark Airport Pickups",
        paragraphs: [
          "Choose Clark International Airport as your pick-up location, enter your Manila or provincial destination, and include your flight arrival details in the Trip Notes field. Our team reviews your schedule and confirms your assigned driver promptly.",
        ],
      },
    ],
    recommendedSlugs: ["toyota-innova", "toyota-veloz", "toyota-vios", "toyota-hiace-commuter"],
    faqs: [
      {
        q: "Can I book a Clark transfer to Manila late at night or early morning?",
        a: "Yes. CartaxiPH accepts scheduled booking requests 24/7 for both early-morning departures and late-night CRK arrivals.",
      },
      {
        q: "Do you also serve Clark Airport to NAIA transfers?",
        a: "Yes. Select Clark International Airport as your pick-up and your NAIA terminal as the drop-off location.",
      },
    ],
    relatedSlugs: ["car-rental-manila", "car-rental-pampanga", "manila-to-pampanga", "naia-to-pampanga"],
  },

  "pampanga-to-baguio": {
    slug: "pampanga-to-baguio",
    breadcrumbLabel: "Pampanga to Baguio",
    metaTitle: "Pampanga to Baguio Car Service & Private Transportation",
    metaDescription:
      "Book a private Pampanga to Baguio car service with CartaxiPH. Comfortable SUVs, MPVs, and HiAce vans with driver for family and group trips from Clark, Angeles, or San Fernando.",
    eyebrow: "Central to North Luzon Route",
    h1: "Pampanga to Baguio Car Service with Professional Driver",
    intro:
      "Start your Baguio getaway right from Pampanga without driving yourself up the mountains. CartaxiPH offers private Pampanga-to-Baguio car service—an upgraded, comfortable alternative to a long-distance taxi from Pampanga to Baguio—for families, barkadas, and corporate groups.",
    defaultPickup: "Angeles City, Pampanga",
    defaultDropoff: "Baguio City",
    highlights: [
      { label: "Pickup Areas", value: "Angeles City, Clark, San Fernando & Mabalacat" },
      { label: "Typical Travel Time", value: "Approx. 3 to 4 hours via SCTEX & TPLEX" },
      { label: "Mountain-Ready Units", value: "Fortuner, Montero Sport, Innova & HiAce" },
      { label: "Service Style", value: "Private vehicle with experienced driver" },
    ],
    sections: [
      {
        heading: "Comfortable Pampanga to Baguio Transportation via SCTEX & TPLEX",
        paragraphs: [
          "From Angeles City, Clark, or San Fernando, Baguio is only a few hours away along SCTEX and TPLEX before climbing Marcos Highway or Kennon Road. With a private CartaxiPH driver, your group can relax, make convenient stopovers, and arrive directly at your Baguio hotel or transient home.",
        ],
        bullets: [
          "Door-to-door pickup anywhere in Angeles City, Clark, or San Fernando",
          "Powerful diesel SUVs (Fortuner, Montero Sport), Innova MPVs, and 15-seat HiAce vans",
          "One-way drop-offs or multi-day round-trip vacation bookings",
        ],
      },
      {
        heading: "How to Reserve Your Pampanga to Baguio Trip",
        paragraphs: [
          "Enter your Pampanga pick-up address and Baguio drop-off location in our booking form, select the unit that fits your passenger count and luggage, and submit your request in just 3 quick steps.",
        ],
      },
    ],
    recommendedSlugs: ["toyota-fortuner", "mitsubishi-montero-sport", "toyota-innova", "toyota-hiace-commuter"],
    faqs: [
      {
        q: "Is this better than taking a regular taxi from Pampanga to Baguio?",
        a: "Yes. You get a pre-scheduled, well-maintained SUV, MPV, or passenger van with an experienced out-of-town driver and confirmed route details before departure.",
      },
      {
        q: "Can we pick up from Clark International Airport and head straight to Baguio?",
        a: "Yes. Simply set Clark International Airport as your pick-up location and Baguio City as your drop-off.",
      },
    ],
    relatedSlugs: ["car-rental-pampanga", "manila-to-baguio", "clark-airport-transfer"],
  },
};

export const seoLandingList = Object.values(seoLandingPages);
