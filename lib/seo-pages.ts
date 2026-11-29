export type SeoLandingSlug =
  | "car-rental-manila"
  | "car-rental-pampanga"
  | "manila-to-pampanga"
  | "airport-transfer"
  | "manila-to-baguio"
  | "manila-to-batangas"
  | "manila-to-tagaytay";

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
    metaTitle: "Car Rental Manila with Professional Driver",
    metaDescription:
      "Book a reliable car rental in Manila with a professional driver. CartaxiPH serves Makati, BGC, Pasay, Quezon City, and NAIA terminals for business and family travel.",
    eyebrow: "Metro Manila Service",
    h1: "Car Rental Manila with Professional Driver",
    intro:
      "Navigate Metro Manila comfortably without worrying about traffic, parking, or coding schedules. CartaxiPH provides well-maintained Toyota and Mitsubishi vehicles with experienced local drivers for meetings, errands, family outings, and airport pickups.",
    defaultPickup: "Makati / BGC",
    defaultDropoff: "NAIA Terminal 3",
    highlights: [
      { label: "Service Areas", value: "Pasay, Makati, BGC, QC, Ortigas & Manila" },
      { label: "Service Type", value: "Private car service with driver" },
      { label: "Trip Options", value: "One-way transfers or round-trip hire" },
      { label: "Booking Hours", value: "Open daily, 6:00 AM – 10:00 PM" },
    ],
    sections: [
      {
        heading: "Convenient Car Service for Rent Across Metro Manila",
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
        heading: "Seamless Connections from Manila to Nearby Provinces",
        paragraphs: [
          "Many Manila bookings extend beyond the metro. From our Pasay City base, CartaxiPH regularly dispatches private rides north via NLEX toward Pampanga and Baguio, or south via SLEX and CALAX toward Tagaytay and Batangas.",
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
    relatedSlugs: ["airport-transfer", "manila-to-pampanga", "manila-to-tagaytay"],
  },

  "car-rental-pampanga": {
    slug: "car-rental-pampanga",
    breadcrumbLabel: "Car Rental Pampanga",
    metaTitle: "Car Rental Pampanga with Driver",
    metaDescription:
      "Reserve a dependable car rental in Pampanga with CartaxiPH. Ideal for Clark International Airport pickups, Angeles City, San Fernando, and Central Luzon travel.",
    eyebrow: "Pampanga & Clark Service",
    h1: "Car Rental Pampanga with Professional Driver",
    intro:
      "Travel across Angeles City, Clark Freeport Zone, San Fernando, and neighboring Central Luzon destinations in comfort. CartaxiPH offers chauffeured sedans, MPVs, SUVs, and passenger vans tailored for airport arrivals, family gatherings, and provincial business trips.",
    defaultPickup: "Clark International Airport",
    defaultDropoff: "Makati / BGC",
    highlights: [
      { label: "Key Coverage", value: "Clark, Angeles City, San Fernando & Mabalacat" },
      { label: "Airport Access", value: "Clark International Airport (CRK) pickups" },
      { label: "Fleet Range", value: "5-seat sedans to 15-seat HiAce vans" },
      { label: "Availability", value: "Advance & scheduled 24/7 trip requests" },
    ],
    sections: [
      {
        heading: "Reliable Private Transportation in Pampanga & Clark",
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
        heading: "Direct Corridor Between Pampanga and Metro Manila",
        paragraphs: [
          "Need to connect from Pampanga to NAIA or Makati, or travel up from Manila to Pampanga? You can book either a one-way transfer or a round-trip schedule directly online.",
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
    relatedSlugs: ["manila-to-pampanga", "airport-transfer", "car-rental-manila"],
  },

  "manila-to-pampanga": {
    slug: "manila-to-pampanga",
    breadcrumbLabel: "Manila to Pampanga",
    metaTitle: "Private Car Service Manila to Pampanga & Back",
    metaDescription:
      "Book a private car rental from Manila to Pampanga or car service from Pampanga to Manila via NLEX. Door-to-door chauffeured rides with CartaxiPH.",
    eyebrow: "NLEX Express Route",
    h1: "Private Car Service: Manila to Pampanga & Pampanga to Manila",
    intro:
      "Enjoy stress-free, door-to-door private transportation between Metro Manila and Pampanga. Whether you are heading north to Clark and Angeles City or traveling south from Pampanga to NAIA, Makati, or BGC, CartaxiPH gets you there safely via Skyway and NLEX.",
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
        heading: "Car Rental Manila to Pampanga for Business & Family Visits",
        paragraphs: [
          "Traveling between Manila and Pampanga with luggage, kids, or work equipment is far easier in a private chauffeured car than transferring between buses. Your driver picks you up right at your doorstep, office, or NAIA arrival bay and drops you directly at your Pampanga destination.",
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
          "Heading from Angeles City, San Fernando, or Clark to catch an international flight at NAIA or attend meetings in Makati and BGC? Book a reliable Pampanga-to-Manila car service with advance confirmation so you arrive on time without last-minute transport stress.",
        ],
      },
    ],
    recommendedSlugs: ["toyota-innova", "mitsubishi-xpander", "toyota-veloz", "toyota-hiace-commuter"],
    faqs: [
      {
        q: "Can I book a one-way car service from Pampanga to Manila?",
        a: "Yes. Simply choose 'One-way' in the booking form and set your Pampanga pick-up and Manila drop-off locations.",
      },
      {
        q: "How long is the drive between Manila and Pampanga?",
        a: "Travel time via Skyway and NLEX is typically 1.5 to 2.5 hours depending on your exact pick-up point and traffic conditions.",
      },
    ],
    relatedSlugs: ["car-rental-pampanga", "car-rental-manila", "airport-transfer"],
  },

  "airport-transfer": {
    slug: "airport-transfer",
    breadcrumbLabel: "Airport Transfer",
    metaTitle: "Private Airport Transfer — NAIA & Clark Airport",
    metaDescription:
      "Book reliable private airport transfers in the Philippines with CartaxiPH. Door-to-door rides for NAIA Terminals 1, 2, 3, and Clark International Airport.",
    eyebrow: "NAIA & Clark Transfers",
    h1: "Private Airport Transfer for NAIA & Clark International Airport",
    intro:
      "Arrive in the Philippines to a clean, air-conditioned vehicle waiting for you and your family. CartaxiPH provides dependable airport transfers to and from NAIA Terminals 1, 2, 3, and Clark International Airport, connecting you smoothly to Metro Manila or provincial destinations.",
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
        heading: "Stress-Free NAIA & Clark Airport Pick-ups and Drop-offs",
        paragraphs: [
          "After a long flight, navigating crowded airport taxi queues with multiple suitcases is exhausting. With CartaxiPH, you can reserve your airport transfer ahead of time, specify your exact terminal and arrival bay in the Landmark field, and ride straight to your hotel or home.",
          "Our 7-seater Toyota Innova, Toyota Veloz, and Mitsubishi Xpander models comfortably handle family groups with luggage, while our 15-seater Toyota HiAce Commuter accommodates large balikbayan arrivals.",
        ],
        bullets: [
          "Door-to-door transfers to Makati, BGC, Pasay, Quezon City, and provinces",
          "Ideal for early-morning departures and late-night international arrivals",
          "Direct confirmation sent to your email once your driver is scheduled",
        ],
      },
      {
        heading: "Direct Provincial Transfers Straight from the Airport",
        paragraphs: [
          "Skip overnight Manila layovers—book an airport transfer directly from NAIA to Pampanga, Tagaytay, Batangas, or Baguio in one seamless ride.",
        ],
      },
    ],
    recommendedSlugs: ["toyota-innova", "toyota-hiace-commuter", "mitsubishi-xpander", "toyota-raize"],
    faqs: [
      {
        q: "Which airport terminals can I select?",
        a: "NAIA Terminal 1, NAIA Terminal 2, NAIA Terminal 3, and Clark International Airport are available right in our pick-up selector, and you can add Terminal 4 or bay details in the Landmark field.",
      },
      {
        q: "Can you accommodate extra luggage or balikbayan boxes?",
        a: "Yes. Let us know in the optional trip notes so we can confirm the best-fitting MPV, SUV, or HiAce Commuter for your bags.",
      },
    ],
    relatedSlugs: ["car-rental-manila", "manila-to-pampanga", "car-rental-pampanga"],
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
          "Start your Baguio trip directly from your home in Metro Manila, straight from NAIA upon landing, or from Pampanga along the NLEX-SCTEX-TPLEX corridor.",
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
    relatedSlugs: ["manila-to-pampanga", "car-rental-manila", "manila-to-tagaytay"],
  },

  "manila-to-batangas": {
    slug: "manila-to-batangas",
    breadcrumbLabel: "Manila to Batangas",
    metaTitle: "Car Rental Manila to Batangas — Resorts & Port Transfers",
    metaDescription:
      "Reserve private transportation and car rental from Manila to Batangas with CartaxiPH. Convenient rides to Batangas Port, Nasugbu, Laiya, and Anilao resorts.",
    eyebrow: "South Luzon Beach & Port Route",
    h1: "Car Rental Manila to Batangas — Private Beach & Port Transfers",
    intro:
      "Reach Batangas beaches, diving spots, and ferry terminals comfortably with CartaxiPH. Whether you are catching a ferry at Batangas Port for Puerto Galera or heading to resorts in Laiya, Nasugbu, or Anilao, our chauffeured vehicles give your group a smooth ride south.",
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
        heading: "Private Transportation to Batangas Resorts & Batangas Port",
        paragraphs: [
          "Beach vacations and island ferry schedules often mean early morning departures and extra bags, coolers, or dive gear. Booking private transportation from Manila to Batangas lets your group travel together in one vehicle without transferring between terminals.",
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
        q: "Do you offer direct transfers from NAIA to Batangas Port?",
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
          "Comfortable 5-seater and 7-seater options for couples or extended families",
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
};

export const seoLandingList = Object.values(seoLandingPages);
