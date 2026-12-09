export interface ServicePageData {
  slug: string;
  navLabel: string;
  shortTitle: string;
  heroBadge: string;
  h1: string;
  subheadline: string;
  defaultCondition: string;
  heroImage: string;
  heroImageCaption: string;
  introHeading: string;
  introParagraphs: string[];
  whatWeBuyList: string[];
  ownerChecklist: {
    title: string;
    detail: string;
  }[];
  processHighlights: {
    step: string;
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  seoTitle: string;
  seoDescription: string;
}

export interface EmiratePageData {
  slug: string;
  emirateName: string;
  isHQ?: boolean;
  shortDesc: string;
  dispatchWindow: string;
  heroBadge: string;
  h1: string;
  subheadline: string;
  heroImage: string;
  localAreas: string[];
  pickupLogisticsHeading: string;
  pickupLogisticsCopy: string[];
  rtaAndAuthorityNote: string;
  recentLocalPurchases: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  seoTitle: string;
  seoDescription: string;
}

export interface BrandPageData {
  slug: string;
  brandName: string;
  originTag: string;
  partsDemandLevel: string;
  popularModels: string[];
  commonScrapReasons: string[];
  whyHighPayout: string;
  featuredImage: string;
  featuredCaption: string;
  valuationFactors: string[];
}

export interface RecentPurchaseItem {
  id: string;
  title: string;
  year: number;
  make: string;
  model: string;
  emirate: string;
  area: string;
  category: 'Scrap' | 'Accident' | 'SUV/4x4' | 'Sedan';
  conditionTag: string;
  towingType: string;
  image: string;
  plateMaskPosition?: 'dodge-front' | 'aveo-front';
  summary: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  updatedDate: string;
  excerpt: string;
  heroImage: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    checklist?: string[];
  }[];
}

export const BRAND_CONFIG = {
  brandName: 'SellMyCarScrap',
  domain: 'sellmycarscrap.com',
  primaryCategory: 'Scrap, Damaged & Accident Car Buyer',
  address: '27 Street, Industrial Area 10, Sharjah, UAE',
  email: 'info@sellmycarscrap.com',
  phoneDisplay: '[+971 XX XXX XXXX]',
  phoneHref: 'tel:+971000000000',
  whatsappNumberRaw: '971000000000',
  hours: 'Open 7 Days: 8:00 AM – 10:00 PM (24/7 Towing Dispatch Available)',
  tradeLicence: 'UAE Trade Licence No: [XXXXXX]',
  tradeLicenceShort: 'Trade Licence #[XXXXXX]',
  gbpReviewUrl: 'https://g.page/r/Cf10e-myJm0OEBI/review',
  logoImage:
    '/assets/aistudio/imgi_36_ANWiy9QT4XycGAONZFkUTX6FdtgjHeCvfmYg5Skx-MVEdM5hnCJUXaPweinlwkEHhDlsumtHK1sl-C6tlTWgclOrshmTRvuXxNG6MpunStMtuZ4PJrPm0d5n6zdYqOsSgtYbyaLDUBykHqVS_328_w203-h112-k-no_8bf10f51.png',
};

export const EMIRATES_LIST = [
  'Sharjah',
  'Dubai',
  'Ajman',
  'Abu Dhabi',
  'Umm Al Quwain',
  'Ras Al Khaimah',
  'Fujairah',
] as const;

export const CAR_CONDITIONS = [
  'Scrap Car',
  'Accident-Damaged',
  'Non-Running / Engine Failed',
  'Expired Mulkiya',
  'Old Car',
] as const;

export function buildWhatsAppUrl(params?: {
  year?: string;
  makeModel?: string;
  emirate?: string;
  condition?: string;
}): string {
  const year = params?.year?.trim() || '[Year]';
  const makeModel = params?.makeModel?.trim() || '[Make/Model]';
  const emirate = params?.emirate?.trim() || '[Emirate]';
  const condition = params?.condition?.trim() || '[Condition]';

  const message = `Hi SellMyCarScrap, I'd like a quote for my ${year} ${makeModel} in ${emirate}. Condition: ${condition}. Sharing photos now.`;
  return `https://wa.me/${BRAND_CONFIG.whatsappNumberRaw}?text=${encodeURIComponent(message)}`;
}

export const HOMEPAGE_FAQS = [
  {
    question: 'Do you clear unpaid traffic fines, Salik, or bank loans?',
    answer:
      'Vehicle owners must settle any unpaid traffic fines, Salik tolls, and active bank mortgage releases directly with the relevant authorities or financing bank before RTA deregistration can be completed. We do not make false promises to bypass official clearances—instead, our team provides clear, step-by-step guidance on exactly what clearances you need so your deregistration goes through smoothly.',
  },
  {
    question: 'Can I sell a car with an expired Mulkiya?',
    answer:
      'Yes. We buy cars with an expired Mulkiya across all 7 Emirates—even if the registration has been expired for several months or years and the car cannot pass inspection. Because the vehicle is being sold for scrap or dismantling, you do not need to renew the Mulkiya or pay for repairs to pass Tasjeel/Shamil testing. We guide you through obtaining the RTA scrap/deregistration certificate.',
  },
  {
    question: "Is towing really free if my car doesn't start?",
    answer:
      'Yes. Once you accept our valuation offer, flatbed or winch recovery towing is 100% free from any home, basement parking, roadside location, or workshop across Sharjah, Dubai, Ajman, Abu Dhabi, Umm Al Quwain, Ras Al Khaimah, and Fujairah. There are zero hidden recovery or hook-up fees deducted from your agreed payout.',
  },
  {
    question: 'What documents do I need to sell my scrap car?',
    answer:
      'You will need your original Emirates ID, the vehicle registration card (Mulkiya) or digital RTA/MOI registration record, and a bank clearance / no-objection release if the vehicle was previously under auto finance. You should also remove your physical number plates to surrender them to the RTA or traffic department during deregistration.',
  },
];

export const VALUATION_FACTORS = [
  {
    number: '01',
    title: 'Make & Model',
    description:
      'Popular UAE models such as Toyota, Nissan, Lexus, Mitsubishi, Honda, and Range Rover carry strong demand in the local spare-parts market, increasing your total offer above bare scrap metal value.',
  },
  {
    number: '02',
    title: 'Manufacturing Year',
    description:
      'Newer model years with compatible body panels, electronics, transmissions, and interior assemblies typically qualify for higher component-recovery pricing.',
  },
  {
    number: '03',
    title: 'Physical & Mechanical Condition',
    description:
      'Whether the engine, gearbox, catalytic converter, AC compressor, and chassis are intact—or affected by fire, flood, or severe collision—directly shapes the valuation.',
  },
  {
    number: '04',
    title: 'Scrap Metal Weight',
    description:
      'Heavier 4x4 SUVs, pickups, and commercial vans yield higher baseline ferrous and non-ferrous metal weight at our Sharjah Industrial Area 10 yard compared to compact hatchbacks.',
  },
  {
    number: '05',
    title: 'Demand for Reusable Spare Parts',
    description:
      'Working alternators, starter motors, intact doors, headlights, differentials, and alloy wheels from high-circulation UAE vehicles allow us to pay significantly more.',
  },
  {
    number: '06',
    title: 'Registration / Clearance Status',
    description:
      'Vehicles ready for immediate RTA or MOI scrap deregistration with clear title, settled fines, and original Emirates ID allow fastest same-day handover and payment.',
  },
];

export const PAYOUT_REFERENCE_TABLE = [
  {
    category: 'Compact & Mid-Size Sedans',
    examples: 'Nissan Sunny, Toyota Yaris, Corolla, Camry, Honda Civic, Chevrolet Aveo',
    curbWeightRange: '1,050 – 1,550 kg',
    primaryValueDrivers: 'Engine/gearbox salvagability, catalytic converter, front body panels, AC components',
    pickupEquipment: 'Standard Flatbed Recovery (Free UAE-Wide)',
  },
  {
    category: '4x4 SUVs & Luxury Crossovers',
    examples: 'Lexus LX470/570, Toyota Land Cruiser, RAV4, Range Rover HSE, Ford Explorer, Porsche Macan',
    curbWeightRange: '1,850 – 2,650 kg',
    primaryValueDrivers: 'Heavy curb weight, 4WD transfer case, differentials, suspension assemblies, high UAE parts demand',
    pickupEquipment: 'Heavy-Duty Flatbed / Low-Clearance Basement Winch (Free)',
  },
  {
    category: 'MPVs, Vans & Commercial Pickups',
    examples: 'Honda Odyssey, Toyota Avanza, Hiace, Hilux, Mitsubishi L200, Nissan Urvan',
    curbWeightRange: '1,600 – 2,400 kg',
    primaryValueDrivers: 'Commercial fleet parts demand, diesel/petrol drivetrain, sliding doors, rear axle & chassis',
    pickupEquipment: 'Commercial Flatbed Recovery Truck (Free UAE-Wide)',
  },
];

export const SERVICE_PAGES: Record<string, ServicePageData> = {
  '/sell-scrap-car': {
    slug: '/sell-scrap-car',
    navLabel: 'Sell Scrap Car',
    shortTitle: 'Sell Scrap Car',
    heroBadge: 'Sharjah Industrial Area 10 Yard • Direct Scrap Car Buyers',
    h1: 'Scrap Car Buyers in the UAE: Turn End-of-Life Vehicles into Instant Cash',
    subheadline:
      'Skip middleman brokers and workshop storage fees. Sell your end-of-life vehicle directly to our Sharjah Industrial Area 10 yard with free UAE-wide flatbed towing, instant on-the-spot payment, and step-by-step RTA deregistration guidance.',
    defaultCondition: 'Scrap Car',
    heroImage: '/assets/aistudio/Sell-my-Car-yard_c7de6752.webp',
    heroImageCaption: 'Real photo from our dismantling and scrap yard in Industrial Area 10, Sharjah',
    introHeading: 'Direct End-of-Life Vehicle Purchasing Without Middlemen',
    introParagraphs: [
      'When a car reaches the end of its road life—whether due to failed Tasjeel inspection, severe chassis rust, blown head gasket, or repair estimates that exceed the car’s value—leaving it parked on the street or in a building lot risks municipal abandonment fines.',
      'SellMyCarScrap buys scrap vehicles directly from private owners and company fleets across all 7 Emirates. Because we operate from our physical hub at 27 Street, Industrial Area 10, Sharjah, we evaluate both the recyclable metal weight and any reusable mechanical or body parts to give you a fair, transparent market valuation.',
    ],
    whatWeBuyList: [
      'End-of-life sedans, hatchbacks, 4x4 SUVs, vans, and commercial pickups',
      'Vehicles that failed RTA / Tasjeel / Shamil roadworthiness inspection',
      'Long-parked cars sitting in residential basements, sand lots, or garages',
      'Cars with rusted chassis, seized engines, or stripped interiors',
      'Flood-affected and electrical-shorted vehicles across the UAE',
    ],
    ownerChecklist: [
      {
        title: 'Emirates ID of Registered Owner',
        detail: 'Required to verify ownership and issue the purchase agreement and scrap deregistration paperwork.',
      },
      {
        title: 'Mulkiya (Vehicle Registration Card)',
        detail: 'Physical card or digital registration record from the RTA Dubai Drive / MOI UAE app.',
      },
      {
        title: 'Owner Clearances (Fines, Salik & Bank Release)',
        detail: 'Any unpaid traffic fines, Salik, or bank auto-loan mortgages must be settled by the owner before RTA cancellation.',
      },
      {
        title: 'Remove Personal Belongings & Salik Tag',
        detail: 'Check glovebox, trunk, and sun visors, and note your Salik account before our recovery truck loads the car.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Fast Photo-Based Valuation by Our Specialist Team',
        description: 'Send 3–4 clear photos and your car details via WhatsApp or our quote form for an honest price range.',
      },
      {
        step: '02',
        title: 'Same-Day Pickup & Instant On-the-Spot Payment',
        description: 'Our recovery driver arrives at your location, verifies the vehicle, and pays you in cash or instant bank transfer.',
      },
      {
        step: '03',
        title: 'Step-by-Step RTA Deregistration Guidance',
        description: 'We assist with removing the number plates and guide you through canceling the registration so no future liability remains in your name.',
      },
    ],
    faqs: [
      {
        question: 'How do you calculate the scrap price of my car?',
        answer:
          'We evaluate your vehicle based on its curb weight (ferrous and aluminum scrap value), make, model, year, and whether high-demand parts like the gearbox, engine block, catalytic converter, or body panels can be salvaged.',
      },
      {
        question: 'Can you pick up my scrap car directly from my mechanic’s workshop?',
        answer:
          'Yes. Many owners contact us right after receiving an expensive repair quote at a garage in Al Quoz, Ras Al Khor, Sharjah Industrial Area, or Mussafah. We coordinate directly with you to collect the car from the workshop at no towing cost.',
      },
      {
        question: 'Do I get a receipt when you pick up my vehicle?',
        answer:
          'Yes. Upon inspection and payment, we provide written purchase documentation and guide you through surrendering the number plates to complete official RTA/MOI scrap deregistration.',
      },
    ],
    seoTitle: 'Scrap Car Buyers in UAE | Sell Scrap Car for Instant Cash | SellMyCarScrap',
    seoDescription:
      'Sell your scrap or end-of-life car in Sharjah, Dubai, Abu Dhabi & all 7 Emirates. Fair market valuation, free flatbed towing, and instant on-the-spot payment.',
  },

  '/accident-car-buyers': {
    slug: '/accident-car-buyers',
    navLabel: 'Accident Car Buyers',
    shortTitle: 'Accident Car Buyers',
    heroBadge: 'Collision & Total-Loss Specialists • Free Flatbed Recovery',
    h1: 'Accident & Total-Loss Car Buyers: Sell Collision-Damaged Cars Without Repair Hassle',
    subheadline:
      'Involved in a major collision or facing third-party insurance write-off? We buy accident-damaged, deployed-airbag, and chassis-bent vehicles across all 7 Emirates with free winch recovery and instant payment.',
    defaultCondition: 'Accident-Damaged',
    heroImage: '/assets/aistudio/toyota-avanza-accident_bf9fcefd.webp',
    heroImageCaption: 'Real side-impact accident vehicle purchased by our team with free recovery pickup',
    introHeading: 'A Practical Alternative to Expensive Body Shop Repairs',
    introParagraphs: [
      'After a serious road accident, drivers with third-party insurance—or owners who accept a cash-in-lieu settlement—are often left with a heavily damaged vehicle that costs more to repair than its post-accident market value. Frame distortion, deployed airbags, and cracked radiators can also prevent the car from ever passing a comprehensive chassis test.',
      'SellMyCarScrap purchases collision-damaged vehicles in any state directly from your home, police impound release point, or body shop. Our Sharjah Industrial Area 10 specialists assess the remaining undamaged drivetrain and body components to give you a fair, transparent offer.',
    ],
    whatWeBuyList: [
      'Front-end, rear-end, and side-impact collision vehicles',
      'Cars with deployed airbags, shattered windshields, or locked seatbelts',
      'Chassis-bent or structural frame-damaged cars that cannot pass RTA testing',
      'Rollover and suspension-collapsed vehicles requiring winch loading',
      'Uninsured or third-party-insured accident cars sold as-is',
    ],
    ownerChecklist: [
      {
        title: 'Police Accident Report (If Required for Deregistration)',
        detail: 'Keep your digital police report handy if the vehicle has visible major collision damage.',
      },
      {
        title: 'Emirates ID & Mulkiya',
        detail: 'Original Emirates ID of the vehicle owner and current or expired registration details.',
      },
      {
        title: 'Workshop / Yard Release',
        detail: 'Ensure any garage estimation or storage fees at your current body shop are settled before our tow truck arrives.',
      },
      {
        title: 'Traffic Fines & Bank Loan Clearance',
        detail: 'Any existing police fines or bank finance liens must be cleared by the owner prior to final RTA deregistration.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Send Photos of the Damage on WhatsApp',
        description: 'Share photos of the impact area, interior, and odometer along with the make, model, and year.',
      },
      {
        step: '02',
        title: 'Transparent Salvage & Scrap Offer',
        description: 'Our valuation team prices the surviving engine, transmission, and undamaged panels fairly.',
      },
      {
        step: '03',
        title: 'Winch-Equipped Flatbed Pickup & Cash Payment',
        description: 'Even if the wheels are locked or suspension is broken, our hydraulic winch loads the vehicle safely and we pay you on the spot.',
      },
    ],
    faqs: [
      {
        question: 'Can you tow a car if the wheels or axles are broken from an accident?',
        answer:
          'Yes. Our flatbed recovery trucks are equipped with heavy-duty hydraulic winches and wheel skates to load vehicles with broken control arms, locked steering, or flat tires safely.',
      },
      {
        question: 'Should I repair my accident car before selling it to you?',
        answer:
          'No. Do not spend money on bodywork or mechanical repairs. We buy accident cars 100% as-is and handle dismantling or parts recovery at our Sharjah yard.',
      },
      {
        question: 'Can I sell an accident car if it is still under a bank auto loan?',
        answer:
          'To transfer or deregister any vehicle in the UAE, the bank mortgage must first be settled and electronically released in the RTA/MOI system. Our team can explain the exact bank clearance sequence before pickup.',
      },
    ],
    seoTitle: 'Accident Car Buyers UAE | Sell Collision & Total-Loss Cars | SellMyCarScrap',
    seoDescription:
      'Sell your accident-damaged or total-loss car anywhere in Sharjah, Dubai & the UAE. Free winch & flatbed recovery, fair valuation, and instant payment.',
  },

  '/expired-mulkiya-car-buyers': {
    slug: '/expired-mulkiya-car-buyers',
    navLabel: 'Expired Mulkiya Buyers',
    shortTitle: 'Expired Mulkiya Car Buyers',
    heroBadge: 'No Renewal or Inspection Needed • RTA Deregistration Guidance',
    h1: 'Expired Mulkiya Car Buyers: Sell Vehicles with Expired UAE Registration',
    subheadline:
      'Registration expired for months or years? You do not need to pay for expensive repairs, new tires, or insurance just to pass inspection. Sell your expired-registration car for instant cash with free flatbed pickup.',
    defaultCondition: 'Expired Mulkiya',
    heroImage: '/assets/aistudio/toyota-rav4_8bcd2613.webp',
    heroImageCaption: 'Real expired-registration SUV purchased and recovered by SellMyCarScrap (plate blurred)',
    introHeading: 'Sell Your Car Without Paying to Renew the Mulkiya First',
    introParagraphs: [
      'Many UAE car owners hesitate to sell an older vehicle because its Mulkiya (vehicle registration card) has expired and passing the annual Tasjeel, Shamil, or ADNOC technical inspection would require thousands of dirhams in suspension, brake, tire, or emissions repairs.',
      'With SellMyCarScrap, you never need to renew your registration or buy a new insurance policy to sell the car. Because the vehicle is transported on our recovery truck (not driven on public roads) and processed for scrap or deregistration, you can sell it immediately in its current condition.',
    ],
    whatWeBuyList: [
      'Cars with Mulkiya expired for a few weeks, months, or multiple years',
      'Vehicles that failed Tasjeel, Shamil, Tamam, or ADNOC technical testing',
      'Cars left parked during long travel that now have dead batteries and flat tires',
      'Older vehicles where renewal, insurance, and repairs cost more than the car is worth',
      'Vehicles registered in any of the 7 UAE Emirates',
    ],
    ownerChecklist: [
      {
        title: 'Expired Mulkiya Card or Digital Record',
        detail: 'Even if expired, the registration details or chassis number (VIN) in your RTA/MOI app are sufficient.',
      },
      {
        title: 'Valid Emirates ID',
        detail: 'The registered owner must present their Emirates ID for verification and deregistration steps.',
      },
      {
        title: 'Both Front & Rear Number Plates',
        detail: 'Our driver removes the metal plates upon pickup so you can surrender them when cancelling the vehicle file.',
      },
      {
        title: 'Clearance of Any Late Fines or Traffic Violations',
        detail: 'All traffic fines and late registration penalties must be cleared with the traffic authority during deregistration.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Share Your Car Details & Mulkiya Status',
        description: 'Let us know your car make, model, year, and which Emirate the plates belong to.',
      },
      {
        step: '02',
        title: 'Free Flatbed Transport (No Road Driving Risks)',
        description: 'Driving an expired-Mulkiya car on UAE roads carries hefty fines. We load it onto our recovery flatbed legally and safely.',
      },
      {
        step: '03',
        title: 'Instant Payment & Plate Surrender Guidance',
        description: 'Get paid on the spot and follow our clear checklist to hand in your plates and receive your official scrap/cancellation certificate.',
      },
    ],
    faqs: [
      {
        question: 'Can I drive my expired Mulkiya car to your Sharjah yard?',
        answer:
          'We strongly advise against driving a vehicle with expired registration and insurance on UAE roads, as automatic cameras issue fines and impound penalties. Instead, use our free flatbed recovery service from your doorstep.',
      },
      {
        question: 'What if my car has Dubai plates but is parked in Sharjah or Ajman?',
        answer:
          'That is completely fine. We pick up vehicles anywhere in the UAE regardless of which Emirate issued the number plates, and we explain the exact RTA Dubai or MOI plate cancellation steps.',
      },
      {
        question: 'Do I have to pay for a new Tasjeel test before scrapping the car?',
        answer:
          'No roadworthiness pass certificate is required when a vehicle is being permanently deregistered as scrap.',
      },
    ],
    seoTitle: 'Expired Mulkiya Car Buyers UAE | Sell Expired Registration Car | SellMyCarScrap',
    seoDescription:
      'Sell your car with expired Mulkiya in Sharjah, Dubai & across the UAE without renewing registration or passing inspection. Free flatbed towing & instant cash.',
  },

  '/non-running-car-buyers': {
    slug: '/non-running-car-buyers',
    navLabel: 'Non-Running Car Buyers',
    shortTitle: 'Non-Running Car Buyers',
    heroBadge: '24/7 Flatbed & Winch Dispatch • Basement & Roadside Pickup',
    h1: 'Non-Running & Broken-Down Car Buyers: Free Winch & Flatbed Pickup',
    subheadline:
      'Car won’t crank, stuck in gear, or stranded in underground basement parking? We buy non-running cars across all 7 Emirates with specialized recovery equipment and instant on-the-spot payment.',
    defaultCondition: 'Non-Running / Engine Failed',
    heroImage: '/assets/aistudio/hero-tow-truck-explorer_38328f8a.webp',
    heroImageCaption: 'Real non-running SUV loaded onto our flatbed recovery truck for transport to Sharjah Industrial Area 10',
    introHeading: 'Specialized Recovery for Dead, Immobile & Stranded Vehicles',
    introParagraphs: [
      'Selling a car that does not start is frustrating with regular used-car buyers who expect you to drive the vehicle to an inspection center. When a car has a seized engine, dead ECU, locked transmission, or collapsed air suspension, even moving it out of a tight parking bay requires professional recovery gear.',
      'SellMyCarScrap dispatches our own recovery trucks from Sharjah across Dubai, Ajman, Abu Dhabi, and the Northern Emirates. Whether your vehicle is in a multi-story tower basement, a villa driveway, or a mechanic’s yard, we handle the extraction at zero cost to you.',
    ],
    whatWeBuyList: [
      'Cars with completely dead engines, snapped timing chains, or zero compression',
      'Vehicles with locked automatic gearboxes or failed electronic shift modules',
      'Cars stuck in low-clearance residential or commercial basement parking',
      'Air-suspension collapsed luxury SUVs (Range Rover, Mercedes, BMW, Porsche, Lexus)',
      'Cars with severe wiring harness, ECU, or immobilizer failure',
    ],
    ownerChecklist: [
      {
        title: 'Notify Building Security for Basement Access',
        detail: 'If your car is in a tower basement in Dubai Marina, Al Nahda, or Al Majaz, let security know a recovery truck is arriving.',
      },
      {
        title: 'Keep Car Key Available for Steering Unlock',
        detail: 'Having the key helps release the steering column and shift lock during winch loading.',
      },
      {
        title: 'Original Emirates ID & Mulkiya',
        detail: 'Have your identification and registration details ready for on-the-spot handover.',
      },
      {
        title: 'Clearance of Traffic Fines & Mortgages',
        detail: 'Ensure owner clearances are ready so RTA deregistration can be finalized promptly.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Describe the Fault & Parking Location',
        description: 'Tell us what stopped the car from running and whether it is parked outdoors, at a garage, or in a basement.',
      },
      {
        step: '02',
        title: 'Fair Offer With Zero Towing Deductions',
        description: 'The price we agree on is the exact amount you receive—winch recovery and flatbed transport are 100% free.',
      },
      {
        step: '03',
        title: 'Safe Extraction & Immediate Payment',
        description: 'Our experienced recovery operators load the immobile car, remove your plates, and pay you immediately.',
      },
    ],
    faqs: [
      {
        question: 'My car is parked in an underground basement with a 2.1m height limit. Can you still collect it?',
        answer:
          'Yes. Just let us know the basement height limit when you contact us so we can coordinate low-clearance extraction to bring the car out to our flatbed truck.',
      },
      {
        question: 'What if the battery is dead and the electronic parking brake is locked?',
        answer:
          'Our recovery drivers carry jump-packs, wheel dollies, and manual release tools to safely move vehicles with locked electronic parking brakes or transmissions.',
      },
      {
        question: 'Do you charge if I only ask for a quote on WhatsApp?',
        answer:
          'Never. Our photo-based valuation is 100% free and carries no obligation.',
      },
    ],
    seoTitle: 'Non-Running Car Buyers UAE | Sell Broken-Down Car with Free Towing | SellMyCarScrap',
    seoDescription:
      'Sell your non-running, dead-engine, or immobile car anywhere in the UAE. Free winch & flatbed pickup from homes, basements, and garages with instant cash.',
  },

  '/old-car-buyers': {
    slug: '/old-car-buyers',
    navLabel: 'Old Car Buyers',
    shortTitle: 'Old Car Buyers',
    heroBadge: 'High-Mileage & Aging Vehicles • Fair Parts & Scrap Valuation',
    h1: 'Old Car Buyers in the UAE: Easy Sale for High-Mileage & Aging Vehicles',
    subheadline:
      'Owning a 10 to 20+ year old car with 300,000+ km, worn paint, or weak AC? Avoid endless online classifieds haggling and sell your aging vehicle directly to our Sharjah team in one visit.',
    defaultCondition: 'Old Car',
    heroImage: '/assets/aistudio/lexus-lx470_e87bca9f.webp',
    heroImageCaption: 'Real high-mileage older Lexus SUV purchased directly from the owner (plate blurred)',
    introHeading: 'Why Selling an Old Car to Private Buyers Often Costs More Than It Pays',
    introParagraphs: [
      'Listing a 12- or 18-year-old vehicle with high mileage, sun-faded clear coat, oil leaks, or worn suspension on classifieds sites usually means weeks of time-wasters and buyers demanding you pass an RTA inspection first.',
      'SellMyCarScrap offers a straightforward, single-day exit for aging vehicles across all 7 Emirates. Whether your old sedan, 4x4, or family van still starts or has been sitting unused for months, we value its metal weight and reusable original components fairly and pick it up for free.',
    ],
    whatWeBuyList: [
      '2000–2016 model-year cars with 250,000 km to 500,000+ km on the odometer',
      'Vehicles with sun-peeled paint, cracked dashboards, and worn upholstery',
      'Aging cars that fail UAE exhaust emissions or chassis rust inspections',
      'Old company fleet vans, staff transport buses, and delivery pickups',
      'Second or third family cars no longer needed that are taking up parking space',
    ],
    ownerChecklist: [
      {
        title: 'No Detailing or Repairs Required',
        detail: 'Do not pay for polishing, new tires, or AC recharge—we buy old cars in their exact current condition.',
      },
      {
        title: 'Original Emirates ID & Mulkiya',
        detail: 'Required to verify ownership and complete the sale agreement.',
      },
      {
        title: 'Check for Any Old Fines',
        detail: 'Verify on the RTA or MOI portal that no unpaid fines remain on the traffic file before deregistration.',
      },
      {
        title: 'Collect Spare Keys & Personal Items',
        detail: 'Remove personal items, toll tags, and parking access cards before pickup.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Quick Photo Assessment',
        description: 'Send exterior photos and your car’s year and model on WhatsApp for a fast quote.',
      },
      {
        step: '02',
        title: 'Direct Offer From Our Sharjah Hub',
        description: 'We value older Japanese, Korean, American, and European makes based on real UAE spare-parts demand.',
      },
      {
        step: '03',
        title: 'Doorstep Collection & Instant Payout',
        description: 'We collect the vehicle at a time convenient for you and pay on the spot.',
      },
    ],
    faqs: [
      {
        question: 'Is there an age limit or mileage limit on the cars you buy?',
        answer:
          'No. Whether your vehicle is from 1998 or 2018 and has over 400,000 km on the clock, we will provide a fair scrap and parts-recovery quote.',
      },
      {
        question: 'Why do older Toyota, Lexus, and Nissan cars get stronger scrap offers?',
        answer:
          'Older Japanese models have very high spare-parts demand across Sharjah Industrial Area and UAE export markets, allowing us to pay more for intact engines, body panels, and differentials.',
      },
      {
        question: 'Can you pick up an old car with flat tires that hasn’t moved in a year?',
        answer:
          'Yes. Our flatbed recovery trucks can winch-load vehicles with flat tires and dead batteries directly from your parking spot.',
      },
    ],
    seoTitle: 'Old Car Buyers in UAE | Sell High-Mileage & Aging Cars | SellMyCarScrap',
    seoDescription:
      'Sell your old, high-mileage, or aging car anywhere in Sharjah, Dubai & the UAE. No repairs or inspection required. Free towing and instant cash payment.',
  },

  '/damaged-car-buyers': {
    slug: '/damaged-car-buyers',
    navLabel: 'Damaged & Fault Cars',
    shortTitle: 'Damaged & Mechanical Fault Cars',
    heroBadge: 'Engine, Gearbox & Electrical Faults • Workshop Pickup Available',
    h1: 'Damaged & Engine-Failed Car Buyers: Fair Quotes for Major Mechanical Faults',
    subheadline:
      'Quoted AED 8,000+ for an engine rebuild, CVT gearbox replacement, or mechatronics overhaul? Sell your mechanically damaged vehicle as-is for instant cash and free towing from any UAE garage or home.',
    defaultCondition: 'Non-Running / Engine Failed',
    heroImage: '/assets/aistudio/bmw-650i_d4bb9b96.webp',
    heroImageCaption: 'Real mechanically damaged vehicle purchased directly by SellMyCarScrap (plate blurred)',
    introHeading: 'When Major Mechanical Repairs Make No Financial Sense',
    introParagraphs: [
      'In the UAE heat, a blown head gasket, overheated V6/V8 engine, failed CVT transmission, or flooded ECU can easily result in a workshop estimate that exceeds 60–100% of the vehicle’s clean market value. Even after spending thousands on used replacement engines, reliability is rarely guaranteed.',
      'SellMyCarScrap specializes in purchasing vehicles with severe mechanical, electrical, or transmission defects. Instead of pouring more money into an aging car, you can convert it into immediate cash and let our recovery team collect it directly from the mechanic’s lift or your driveway.',
    ],
    whatWeBuyList: [
      'Overheated engines, blown head gaskets, cracked blocks, and knocking rods',
      'Failed automatic transmissions, CVT gearboxes, and dual-clutch mechatronics',
      'Rainwater / flood-damaged cars with corroded modules and electrical faults',
      'Turbocharger, supercharger, or high-pressure fuel system failures',
      'Partially dismantled cars sitting at workshops after diagnostic teardown',
    ],
    ownerChecklist: [
      {
        title: 'Share the Workshop Diagnosis (Optional)',
        detail: 'Letting us know whether the issue is the engine, gearbox, or electrical system helps us quote accurately.',
      },
      {
        title: 'Keep Removed Parts Inside the Trunk',
        detail: 'If your mechanic removed the bumper, radiator, or cylinder head during diagnosis, place those parts in the car for pickup.',
      },
      {
        title: 'Settle Diagnostic Fee With Your Garage',
        detail: 'Confirm the workshop has released the vehicle so our recovery driver can load it without delay.',
      },
      {
        title: 'Emirates ID, Mulkiya & Clearances',
        detail: 'Have your Emirates ID, registration info, and cleared fines ready for smooth RTA deregistration.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Compare Our Cash Offer Against Your Repair Bill',
        description: 'Send us photos and the fault description on WhatsApp to see how much cash you can recover today.',
      },
      {
        step: '02',
        title: 'Direct Collection From Any UAE Workshop',
        description: 'We pick up daily from garages in Sharjah Industrial Areas 1–18, Al Quoz, Ras Al Khor, Ajman Al Jurf, and Mussafah.',
      },
      {
        step: '03',
        title: 'On-the-Spot Payment & Deregistration Support',
        description: 'Receive immediate payment on collection and follow our simple guide to deregister the vehicle.',
      },
    ],
    faqs: [
      {
        question: 'My car’s engine is partially disassembled in the trunk at the garage. Will you still buy it?',
        answer:
          'Yes. We regularly buy vehicles directly from workshops after an engine or transmission teardown. Just let us know what parts are disassembled when requesting your quote.',
      },
      {
        question: 'Do you buy flood-damaged or rain-affected cars in Sharjah and Dubai?',
        answer:
          'Yes. We buy water-damaged vehicles with hydrolocked engines or shorted electronic control units across all 7 Emirates, including free flatbed pickup.',
      },
      {
        question: 'How fast can you pick up my car from a workshop to avoid daily storage charges?',
        answer:
          'In Sharjah, Dubai, and Ajman we provide same-day pickup, and across Abu Dhabi, RAK, UAQ, and Fujairah we schedule same-day or next-morning recovery.',
      },
    ],
    seoTitle: 'Damaged & Engine-Failed Car Buyers UAE | Sell Faulty Car | SellMyCarScrap',
    seoDescription:
      'Sell your car with engine failure, gearbox damage, or electrical faults across Sharjah, Dubai & the UAE. Free workshop pickup and instant cash payment.',
  },
};

export const EMIRATE_PAGES: Record<string, EmiratePageData> = {
  '/scrap-car-buyers-sharjah': {
    slug: '/scrap-car-buyers-sharjah',
    emirateName: 'Sharjah',
    isHQ: true,
    shortDesc: 'Main HQ Yard at 27 Street, Industrial Area 10 • Fastest Local Recovery',
    dispatchWindow: '30 – 60 Min Local Dispatch',
    heroBadge: 'Sharjah Headquarters • 27 Street, Industrial Area 10',
    h1: 'Scrap, Accident & Expired-Mulkiya Car Buyers in Sharjah (Industrial Area 10 Hub)',
    subheadline:
      'Deal directly with our main Sharjah yard at 27 Street, Industrial Area 10. We provide fast local flatbed recovery across Al Nahda, Al Majaz, Muwaileh, Al Sajaa, Rolla, and Al Khan with instant on-the-spot cash payment.',
    heroImage: '/assets/aistudio/Sell-my-Car-yard_c7de6752.webp',
    localAreas: [
      'Industrial Area 10 (Our Main Yard on 27 Street)',
      'Industrial Areas 1 to 18 & BMW Road',
      'Al Nahda & Al Taawun',
      'Al Majaz 1, 2 & 3',
      'Muwaileh Commercial & University City',
      'Al Khan & Al Mamzar Sharjah',
      'Rolla, Al Qasimia & Abu Shagara',
      'Al Sajaa Industrial & Emirates Industrial City',
    ],
    pickupLogisticsHeading: 'Direct Yard Pricing & Fast Recovery Across Sharjah',
    pickupLogisticsCopy: [
      'Because our primary yard and recovery fleet are headquartered at 27 Street, Industrial Area 10, Sharjah, vehicle owners in Sharjah benefit from our fastest dispatch times and direct-to-yard valuations with zero broker markups.',
      'Whether your vehicle is parked in a high-rise basement in Al Nahda or Al Majaz, sitting outside a workshop in Industrial Area 6, or stored in Al Sajaa, our recovery trucks can reach you the same day. You are also welcome to visit our yard on 27 Street in person during opening hours (8:00 AM – 10:00 PM, 7 days a week).',
    ],
    rtaAndAuthorityNote:
      'For Sharjah-registered vehicles (Sharjah Police / Tasjeel Village near Auto Park), our team removes the number plates upon pickup and guides you through the exact plate surrender and scrap certificate process after owner fines are cleared.',
    recentLocalPurchases: ['rav4-shj', 'avanza-shj', 'lincoln-shj', 'sunny-shj', 'aveo-shj'],
    faqs: [
      {
        question: 'Where exactly is your Sharjah scrap yard located?',
        answer:
          'Our sole physical facility and headquarters is located at 27 Street, Industrial Area 10, Sharjah, UAE. We are open 7 days a week from 8:00 AM to 10:00 PM.',
      },
      {
        question: 'Can you collect my broken-down car from a garage in Sharjah Industrial Area?',
        answer:
          'Yes. Because we are based right inside Industrial Area 10, we can dispatch a flatbed truck to any workshop across Industrial Areas 1 through 18 or Al Sajaa within the hour.',
      },
      {
        question: 'How do I cancel Sharjah number plates after selling my car for scrap?',
        answer:
          'Once our driver removes the physical plates and pays you for the vehicle, you take the plates, your Emirates ID, and cleared traffic file to Tasjeel / Sharjah Traffic Department to obtain your scrap deregistration certificate.',
      },
    ],
    seoTitle: 'Scrap Car Buyers in Sharjah | Industrial Area 10 Yard | SellMyCarScrap',
    seoDescription:
      'Sell your scrap, accident, or expired Mulkiya car directly to our Sharjah Industrial Area 10 yard. Free towing across Al Nahda, Al Majaz, Muwaileh & all Sharjah.',
  },

  '/scrap-car-buyers-dubai': {
    slug: '/scrap-car-buyers-dubai',
    emirateName: 'Dubai',
    shortDesc: 'Daily Flatbed Recovery Across Al Quoz, Ras Al Khor, Deira, Jebel Ali & Marina',
    dispatchWindow: '45 – 90 Min Dispatch from Sharjah HQ',
    heroBadge: 'Daily Dubai Recovery Fleet • Free Towing Across All Dubai Communities',
    h1: 'Scrap, Damaged & Expired-Mulkiya Car Buyers Serving Dubai',
    subheadline:
      'Dispatched directly from our Sharjah Industrial Area 10 hub, our recovery trucks operate daily across Al Quoz, Ras Al Khor, Deira, Al Barsha, Dubai Marina, International City, and Jebel Ali—with free towing and instant on-the-spot payment.',
    heroImage: '/assets/aistudio/hero-tow-truck-explorer_38328f8a.webp',
    localAreas: [
      'Al Quoz Industrial Areas 1, 2, 3 & 4',
      'Ras Al Khor Industrial Area',
      'Deira, Al Qusais & Al Nahda Dubai',
      'Al Barsha, JVC & Dubai Hills',
      'Dubai Marina, JLT & Palm Jumeirah (Basement Recovery)',
      'International City, Silicon Oasis & Dragon Mart Area',
      'Jebel Ali Industrial, DIP & Discovery Gardens',
      'Mirdif, Al Rashidiya & Al Warqa',
    ],
    pickupLogisticsHeading: 'How Our Sharjah-to-Dubai Recovery & Payment Works',
    pickupLogisticsCopy: [
      'SellMyCarScrap operates out of our verified central yard at 27 Street, Industrial Area 10, Sharjah, with recovery trucks running daily across Dubai via Sheikh Mohammed Bin Zayed Road (E311), Emirates Road (E611), and Al Khail Road.',
      'Why do Dubai car owners sell to a Sharjah Industrial Area 10 buyer? Because Industrial Area 10 is the UAE’s primary hub for automotive dismantling and spare parts recovery—meaning we can offer competitive, transparent direct-yard pricing without charging you a single dirham for Dubai-to-Sharjah flatbed towing.',
    ],
    rtaAndAuthorityNote:
      'For Dubai-registered vehicles, we remove your front and rear plates at pickup and provide step-by-step guidance on surrendering the plates at any RTA Customer Happiness Center or Tasjeel/Shamil testing center once your Salik, traffic fines, and any bank mortgage are cleared.',
    recentLocalPurchases: ['lx470-dxb', 'bmw650-dxb', 'macan-dxb', 'explorer-dxb', 'charger-dxb'],
    faqs: [
      {
        question: 'Do you charge extra to tow a car from Dubai to your Sharjah yard?',
        answer:
          'No. Flatbed and winch recovery is 100% free from any neighborhood in Dubai—including Jebel Ali, Dubai Marina, Al Quoz, and International City—once you accept our offer.',
      },
      {
        question: 'Can you collect a non-running car from a workshop in Al Quoz or Ras Al Khor?',
        answer:
          'Yes. Our trucks pick up daily from mechanics and body shops in Al Quoz Industrial Area, Ras Al Khor, and Al Qusais. We coordinate directly with you to collect the vehicle and pay you on the spot.',
      },
      {
        question: 'What do I need to do with my Salik tag and RTA Dubai plates?',
        answer:
          'Before our driver loads the car, peel off your windshield Salik tag (or deactivate the vehicle in your Salik app) and ensure any negative Salik balance or Dubai Police fines are settled prior to visiting RTA to cancel the registration.',
      },
    ],
    seoTitle: 'Scrap Car Buyers in Dubai | Free Pickup & Instant Cash | SellMyCarScrap',
    seoDescription:
      'Sell your scrap, accident-damaged, or expired Mulkiya car in Dubai. Free flatbed towing across Al Quoz, Ras Al Khor, Deira, Marina & Jebel Ali from our Sharjah HQ.',
  },

  '/scrap-car-buyers-ajman': {
    slug: '/scrap-car-buyers-ajman',
    emirateName: 'Ajman',
    shortDesc: 'Fast Pickup Across Al Jurf Industrial, Rashidiya, Nuaimiya & Emirates City',
    dispatchWindow: '30 – 60 Min Dispatch',
    heroBadge: 'Neighboring Sharjah Hub • Fast Ajman Flatbed Recovery',
    h1: 'Scrap, Accident & Non-Running Car Buyers in Ajman',
    subheadline:
      'Located just minutes away in Sharjah Industrial Area 10, our recovery fleet provides rapid same-day pickup across Al Jurf Industrial, Al Nuaimiya, Al Rashidiya, and Emirates City with instant cash payment.',
    heroImage: '/assets/aistudio/ford-ecosport_eadb5605.webp',
    localAreas: [
      'Al Jurf Industrial Areas 1, 2 & 3',
      'Ajman Industrial Areas 1 & 2',
      'Al Nuaimiya 1, 2 & 3',
      'Al Rashidiya 1, 2 & 3',
      'Al Rawda & Al Mowaihat',
      'Emirates City & Al Helio',
      'Ajman Corniche & Al Rumailah',
      'Al Zahya & Al Yasmeen',
    ],
    pickupLogisticsHeading: 'Immediate Neighboring Dispatch for Ajman Vehicle Owners',
    pickupLogisticsCopy: [
      'Because our Sharjah Industrial Area 10 yard sits right beside the Sharjah–Ajman border corridor, we can dispatch recovery trucks to Al Nuaimiya, Al Rashidiya, Ajman Industrial, and Al Jurf faster than almost anywhere else in the UAE.',
      'Whether your car is parked in an apartment tower parking lot in Al Rashidiya, sitting at a garage in Al Jurf Industrial, or parked at a villa in Al Rawda or Al Yasmeen, we inspect and pay on the spot with zero towing charges.',
    ],
    rtaAndAuthorityNote:
      'For Ajman-registered vehicles (MOI / Ajman Traffic Department & Shamil/Tasjeel centers), we remove your plates on collection and guide you through the exact MOI app or traffic center steps to finalize scrap deregistration.',
    recentLocalPurchases: ['ecosport-ajm'],
    faqs: [
      {
        question: 'How quickly can you pick up a scrap car in Ajman?',
        answer:
          'In most Ajman neighborhoods—including Al Nuaimiya, Al Rashidiya, and Al Jurf—our flatbed truck can reach you within 30 to 60 minutes of confirming the offer.',
      },
      {
        question: 'Can I sell a car in Ajman if it has Dubai or Sharjah number plates?',
        answer:
          'Yes. We collect vehicles in Ajman regardless of which Emirate issued the plates, and we explain the exact deregistration steps for that specific traffic authority.',
      },
    ],
    seoTitle: 'Scrap Car Buyers in Ajman | Free Towing & Instant Cash | SellMyCarScrap',
    seoDescription:
      'Sell your scrap, accident, or expired Mulkiya car in Ajman. Fast free recovery across Al Jurf, Al Nuaimiya, Al Rashidiya & Emirates City.',
  },

  '/scrap-car-buyers-abu-dhabi': {
    slug: '/scrap-car-buyers-abu-dhabi',
    emirateName: 'Abu Dhabi',
    shortDesc: 'Covers Mussafah Industrial, Khalifa City, Al Reem Island, Baniyas & Al Ain',
    dispatchWindow: 'Same-Day Scheduled Recovery',
    heroBadge: 'Free Abu Dhabi & Mussafah Recovery • Zero Long-Distance Towing Fees',
    h1: 'Scrap, Accident & Expired-Registration Car Buyers in Abu Dhabi',
    subheadline:
      'Selling a broken-down, accident-damaged, or failed-inspection car in Abu Dhabi? We coordinate free flatbed recovery across Mussafah Industrial Area, Khalifa City, Al Reem Island, Baniyas, and Al Ain with instant on-the-spot payment.',
    heroImage: '/assets/aistudio/range-rover-hse_73d4123e.webp',
    localAreas: [
      'Mussafah Industrial Area (M1 to M45) & Shabiya',
      'Khalifa City, Masdar City & Al Raha',
      'Al Reem Island, Al Maryah & Abu Dhabi Corniche',
      'Baniyas, Mohammed Bin Zayed (MBZ) City & Mafraq',
      'Al Shahama, Al Rahba & Yas Island Corridor',
      'Madinat Zayed & Tourist Club Area (Al Zahiyah)',
      'Al Ain Industrial Area & Scheduled Al Ain Recovery',
    ],
    pickupLogisticsHeading: 'Free Long-Distance Flatbed Transport From Abu Dhabi to Our Yard',
    pickupLogisticsCopy: [
      'Many Abu Dhabi car owners face steep towing quotes when trying to move a non-running car from a residential tower on Al Reem Island or a villa in Khalifa City/MBZ City to Mussafah—or find that local brokers offer low prices after deducting transport costs.',
      'SellMyCarScrap provides a clear, upfront photo-based offer before our recovery truck departs. Once agreed, we collect your vehicle from anywhere in Abu Dhabi or Mussafah Industrial Area and transport it to our Sharjah Industrial Area 10 facility at zero towing cost to you.',
    ],
    rtaAndAuthorityNote:
      'For Abu Dhabi-registered vehicles (TAMM / Abu Dhabi Police & ADNOC Vehicle Inspection), we remove your plates at pickup and guide you clearly through clearing any traffic fines and completing plate cancellation via TAMM or the traffic center.',
    recentLocalPurchases: ['rangerover-auh', 'odyssey-auh'],
    faqs: [
      {
        question: 'Is towing from Abu Dhabi or Mussafah really free?',
        answer:
          'Yes. Once we agree on the purchase price based on your photos and car details, long-distance flatbed recovery from Abu Dhabi to our Sharjah yard is 100% included with zero deductions.',
      },
      {
        question: 'My car failed the ADNOC vehicle inspection in Abu Dhabi. Can I sell it as-is?',
        answer:
          'Yes. You do not need to repair the car or pass the ADNOC test to sell it for scrap or dismantling.',
      },
    ],
    seoTitle: 'Scrap Car Buyers in Abu Dhabi | Free Mussafah & City Pickup | SellMyCarScrap',
    seoDescription:
      'Sell your scrap, accident, or non-running car in Abu Dhabi. Free flatbed pickup across Mussafah, Khalifa City, Al Reem Island, MBZ City & Al Ain.',
  },

  '/scrap-car-buyers-umm-al-quwain': {
    slug: '/scrap-car-buyers-umm-al-quwain',
    emirateName: 'Umm Al Quwain',
    shortDesc: 'Covers New Industrial Area, Al Salamah, UAQ Marina & E311 Corridor',
    dispatchWindow: '45 – 75 Min Dispatch',
    heroBadge: 'Fast Northern Emirates Recovery • Free UAQ Flatbed Pickup',
    h1: 'Scrap, Damaged & Old Car Buyers in Umm Al Quwain',
    subheadline:
      'Direct flatbed recovery from our Sharjah Industrial Area 10 hub to Umm Al Quwain New Industrial Area, Al Salamah, and UAQ Marina. Fair valuation and instant cash payment on pickup.',
    heroImage: '/assets/aistudio/ford-explorer-tow-truck_544ba8a5.webp',
    localAreas: [
      'Umm Al Quwain New Industrial Area (Umm Al Thuoob)',
      'Old Industrial Area UAQ',
      'Al Salamah 1, 2 & 3',
      'UAQ Marina & Al Khor',
      'Al Raas, Al Riqqah & Al Humrah',
      'Falaj Al Mualla & E311 / E611 Highway Corridor',
    ],
    pickupLogisticsHeading: 'Direct E311 & E611 Recovery Dispatch to Umm Al Quwain',
    pickupLogisticsCopy: [
      'Located just down Sheikh Mohammed Bin Zayed Road (E311) in Sharjah Industrial Area 10, our recovery trucks reach Umm Al Quwain quickly without middleman delays.',
      'Whether you have an old SUV parked at a villa in Al Salamah, a commercial pickup in Umm Al Thuoob Industrial Area, or an accident vehicle near the UAQ highway corridor, we provide free winch recovery and immediate payment.',
    ],
    rtaAndAuthorityNote:
      'For Umm Al Quwain-registered vehicles (MOI UAE / UAQ Traffic & Licensing), our driver removes your number plates upon pickup and explains the straightforward steps to surrender the plates and cancel the registration file.',
    recentLocalPurchases: ['rav4-shj', 'ecosport-ajm'],
    faqs: [
      {
        question: 'Do you pick up non-running cars from Al Salamah and UAQ Industrial Area?',
        answer:
          'Yes. We provide free flatbed and winch pickup across all residential and industrial areas of Umm Al Quwain 7 days a week.',
      },
      {
        question: 'Can I get paid in cash when the recovery driver arrives in UAQ?',
        answer:
          'Yes. We pay on the spot via cash or instant UAE bank transfer as soon as we inspect the vehicle and complete the handover agreement.',
      },
    ],
    seoTitle: 'Scrap Car Buyers in Umm Al Quwain | Free Pickup & Instant Cash | SellMyCarScrap',
    seoDescription:
      'Sell your scrap, old, or non-running car in Umm Al Quwain. Free flatbed towing across Al Salamah, New Industrial Area & UAQ Marina.',
  },

  '/scrap-car-buyers-ras-al-khaimah': {
    slug: '/scrap-car-buyers-ras-al-khaimah',
    emirateName: 'Ras Al Khaimah',
    shortDesc: 'Covers Al Nakheel, Al Hamra, Al Ghail Industrial, Julphar & Rams',
    dispatchWindow: 'Same-Day Scheduled Dispatch',
    heroBadge: 'Ras Al Khaimah Coverage • Free Flatbed Towing to Sharjah Yard',
    h1: 'Scrap, Accident & Expired-Mulkiya Car Buyers in Ras Al Khaimah',
    subheadline:
      'Sell your scrap, engine-failed, or accident-damaged vehicle anywhere in Ras Al Khaimah—including Al Nakheel, Al Hamra Village, Al Ghail Industrial, and Al Rams—with free recovery and instant payment.',
    heroImage: '/assets/aistudio/chrysler-300c_075af624.webp',
    localAreas: [
      'Al Nakheel, Dafan Al Nakheel & Corniche',
      'Al Hamra Village, Mina Al Arab & Al Jazeera Al Hamra',
      'AlQusaidat, Khuzam & Al Dhait North / South',
      'Al Ghail Industrial Area & Khor Khwair',
      'Julphar, Al Mairid & Al Rams',
      'Digdaga & Khatt Corridor',
    ],
    pickupLogisticsHeading: 'Bringing Sharjah Industrial Area 10 Payouts to Ras Al Khaimah Owners',
    pickupLogisticsCopy: [
      'In Ras Al Khaimah, local scrap options are often limited, which can lead to low offers for older 4x4s, American V8 sedans, or European cars with mechanical issues.',
      'By selling directly to SellMyCarScrap, you get Sharjah Industrial Area 10 valuation rates while we cover the full cost of flatbed transport along E311/E611 from Ras Al Khaimah to our yard.',
    ],
    rtaAndAuthorityNote:
      'For Ras Al Khaimah-registered vehicles (MOI / RAK Traffic Department & Tasjeel RAK), our driver removes your number plates at collection and guides you through clearing any traffic fines and obtaining your official scrap deregistration certificate.',
    recentLocalPurchases: ['chrysler-rak'],
    faqs: [
      {
        question: 'Is there any charge for towing my car from Ras Al Khaimah to Sharjah?',
        answer:
          'No. Free flatbed recovery from Al Hamra, Al Dhait, Al Nakheel, Al Ghail, or anywhere in RAK is included in our agreed offer.',
      },
      {
        question: 'How do we agree on the price before you send the tow truck to RAK?',
        answer:
          'You send clear photos and honest details of the car via WhatsApp or our quote form. Our specialist team gives you a transparent offer before dispatching the recovery truck.',
      },
    ],
    seoTitle: 'Scrap Car Buyers in Ras Al Khaimah (RAK) | Free Towing | SellMyCarScrap',
    seoDescription:
      'Sell your scrap, accident, or non-running car in Ras Al Khaimah. Free flatbed pickup across Al Nakheel, Al Hamra, Al Dhait & Al Ghail Industrial.',
  },

  '/scrap-car-buyers-fujairah': {
    slug: '/scrap-car-buyers-fujairah',
    emirateName: 'Fujairah',
    shortDesc: 'Covers Fujairah City, Al Faseel, Dibba, Free Zone & East Coast Recovery',
    dispatchWindow: 'Same-Day East Coast Recovery',
    heroBadge: 'East Coast & Fujairah Coverage • Free Flatbed Recovery',
    h1: 'Scrap, Damaged & Non-Running Car Buyers in Fujairah & East Coast',
    subheadline:
      'Whether your car is in Fujairah City, Al Faseel, Fujairah Free Zone, Dibba, or Khor Fakkan, we provide free flatbed towing to our Sharjah Industrial Area 10 yard and pay you on the spot.',
    heroImage: '/assets/aistudio/lincoln-mkx_5f1dddd0.webp',
    localAreas: [
      'Fujairah City Center & Hamad Bin Abdulla Road',
      'Al Faseel, Sakamkam & Mirbah',
      'Fujairah Free Zone & Industrial Area (Al Hayl)',
      'Dibba Al Fujairah & Al Aqah',
      'Masafi, Bithnah & Sheikh Khalifa Highway (E84) Corridor',
      'Khor Fakkan & Kalba East Coast Coordination',
    ],
    pickupLogisticsHeading: 'Hassle-Free East Coast Recovery & Direct Sharjah Valuation',
    pickupLogisticsCopy: [
      'Transporting a broken-down or accident-damaged vehicle over the mountains from Fujairah or Dibba to Sharjah usually costs hundreds of dirhams if you hire a private recovery truck.',
      'With SellMyCarScrap, you get a fair, photo-verified offer from our Sharjah Industrial Area 10 team and completely free flatbed recovery via Sheikh Khalifa Highway (E84) or Masafi Road—with instant cash or bank transfer on collection.',
    ],
    rtaAndAuthorityNote:
      'For Fujairah-registered vehicles (MOI / Fujairah Traffic & Licensing Department), we remove your number plates during pickup and provide clear instructions for plate surrender and vehicle file cancellation.',
    recentLocalPurchases: ['lincoln-shj', 'chrysler-rak'],
    faqs: [
      {
        question: 'Do you cover Dibba and the surrounding East Coast towns in addition to Fujairah City?',
        answer:
          'Yes. Our recovery trucks cover Fujairah City, Al Faseel, Al Hayl Industrial, Dibba, Masafi, Khor Fakkan, and Kalba.',
      },
      {
        question: 'What if my car in Fujairah has flood damage or engine overheating failure?',
        answer:
          'We buy flood-affected, overheated, and collision-damaged cars in Fujairah 100% as-is with free winch loading and immediate payment.',
      },
    ],
    seoTitle: 'Scrap Car Buyers in Fujairah | Free East Coast Recovery | SellMyCarScrap',
    seoDescription:
      'Sell your scrap, accident-damaged, or non-running car in Fujairah, Al Faseel, Dibba & East Coast. Free flatbed towing and instant on-the-spot cash.',
  },
};

export const BRAND_PAGES: BrandPageData[] = [
  {
    slug: 'toyota',
    brandName: 'Toyota',
    originTag: 'Japanese Make • Highest UAE Parts Demand',
    partsDemandLevel: 'Very High UAE & Export Spare-Parts Demand',
    popularModels: [
      'Land Cruiser & Prado',
      'RAV4 & Fortuner',
      'Camry & Corolla',
      'Yaris & Avanza',
      'Hilux & Hiace',
    ],
    commonScrapReasons: [
      'High mileage (350,000+ km) after years of family or commercial fleet use',
      'Major front or side collision where repair exceeds market value',
      'Expired Mulkiya and worn suspension / chassis rust failing Tasjeel',
    ],
    whyHighPayout:
      'Toyota is the most widely driven make in the UAE. Even when a Toyota RAV4, Camry, Avanza, or Land Cruiser is heavily damaged or non-running, its engine assemblies, gearboxes, differentials, AC compressors, and body panels are in constant demand in Sharjah Industrial Area 10—allowing us to pay strong prices above base scrap metal weight.',
    featuredImage: '/assets/aistudio/toyota-rav4_8bcd2613.webp',
    featuredCaption: 'Real Toyota RAV4 & Toyota Avanza vehicles purchased by our Sharjah team (plates blurred)',
    valuationFactors: [
      'V6 / V8 and 4-cylinder VVTi engine core condition',
      '4WD transfer case and differential integrity on SUVs/pickups',
      'Original catalytic converter and intact body panels',
    ],
  },
  {
    slug: 'nissan',
    brandName: 'Nissan',
    originTag: 'Japanese Make • High Fleet & SUV Demand',
    partsDemandLevel: 'Very High UAE Spare-Parts Demand',
    popularModels: [
      'Patrol Safari & Y62',
      'Sunny & Tiida',
      'Altima & Maxima',
      'Pathfinder & X-Trail',
      'Urvan & Navara',
    ],
    commonScrapReasons: [
      'CVT automatic transmission failure on Altima, Pathfinder, Maxima, and Sentra',
      'High-mileage fleet wear on Nissan Sunny and Urvan vans',
      'Accident damage or overheating engine faults',
    ],
    whyHighPayout:
      'Many Nissan owners contact us when a CVT gearbox fails and the repair bill exceeds the car’s value. Because Nissan Sunny, Altima, and Patrol parts move rapidly in Sharjah’s spare-parts market, we can offer competitive payouts even when the transmission has failed.',
    featuredImage:
      '/assets/aistudio/imgi_32_ANWiy9Tv2vEiRhfVwPe7YQAqFZB-8qwAFvZVCcVwAxh-DUzBqScXIELb_snUrwh9B2FoMU74bX-FRJJyhKsk5ObNlK4m8W3v6X-Poqi-dtHHVaS5SNNjCaqiNx5BrVfpC3vLUVjXOJXARTaai45B_w203-h269-k-no_92c87d93.jpg',
    featuredCaption: 'Real Nissan Sunny purchased for scrap & parts recovery (plate covered)',
    valuationFactors: [
      'Engine block condition (especially when only the CVT gearbox has failed)',
      'Patrol 4x4 axles, suspension, and interior components',
      'Intact doors, headlights, and cooling assemblies',
    ],
  },
  {
    slug: 'lexus',
    brandName: 'Lexus',
    originTag: 'Japanese Luxury • Premium Component Recovery',
    partsDemandLevel: 'High V8 / V6 Drivetrain & Body Panel Demand',
    popularModels: [
      'LX 470 & LX 570',
      'LS 430, LS 460 & ES 350',
      'RX 350 & GX 460',
      'IS 250 / IS 300 & GS Series',
    ],
    commonScrapReasons: [
      'Hydraulic / air suspension failure and age-related electrical faults',
      'High-mileage V8 overheating or transmission slippage on older imports',
      'Collision damage with expensive OEM headlight and radar sensor replacement costs',
    ],
    whyHighPayout:
      'Lexus vehicles—especially the LX 470/570, LS 430/460, and ES 350—have a massive enthusiast and daily-driver base across the UAE. Original Lexus V8 engines, ECUs, interior trim, and body panels command strong component recovery value at our Sharjah yard.',
    featuredImage: '/assets/aistudio/lexus-lx470_e87bca9f.webp',
    featuredCaption: 'Real Lexus LX 470 purchased by SellMyCarScrap with free pickup (plate blurred)',
    valuationFactors: [
      'UZ / UR V8 and GR V6 engine and transmission condition',
      'Heavy SUV curb weight on LX and GX models',
      'Original alloy wheels, headlights, and body modules',
    ],
  },
  {
    slug: 'range-rover',
    brandName: 'Range Rover',
    originTag: 'British Luxury 4x4 • High Aluminum & Parts Value',
    partsDemandLevel: 'Strong Specialist Dismantling Demand',
    popularModels: [
      'Range Rover Vogue & HSE',
      'Range Rover Sport & Velar',
      'Range Rover Evoque & LR4 / Discovery',
    ],
    commonScrapReasons: [
      'Supercharged V8 / V6 cooling system failure and blown head gaskets',
      'Collapsed air suspension struts, compressor failure, and electronic faults',
      'Workshop repair quotes exceeding AED 15,000 – AED 30,000',
    ],
    whyHighPayout:
      'Out-of-warranty Range Rovers often face steep repair bills for air suspension, timing chains, or supercharged engine overheating. Because OEM Range Rover body panels, aluminum chassis assemblies, differentials, and interior components are expensive new, used salvaged parts carry substantial value.',
    featuredImage: '/assets/aistudio/range-rover-hse_73d4123e.webp',
    featuredCaption: 'Real Range Rover HSE purchased and recovered by our team (plate blurred)',
    valuationFactors: [
      'Aluminum body panels, tailgate, LED lamps, and alloy wheels',
      'ZF 6-speed / 8-speed automatic transmission and transfer case',
      'Heavy curb weight (~2,300+ kg) and luxury interior electronics',
    ],
  },
  {
    slug: 'mitsubishi',
    brandName: 'Mitsubishi',
    originTag: 'Japanese Make • Commercial & SUV Staple',
    partsDemandLevel: 'High UAE Commercial & Export Demand',
    popularModels: [
      'Pajero V6 (3.0L / 3.5L / 3.8L)',
      'Lancer EX & Attrage',
      'Outlander & ASX',
      'L200 Pickup, Canter & Rosa',
    ],
    commonScrapReasons: [
      'Aging Pajero SUVs with high fuel consumption, oil leaks, or transfer-case wear',
      'High-mileage delivery and fleet Lancer / Attrage sedans with expired Mulkiya',
      'Commercial pickup and van end-of-life fleet retirement',
    ],
    whyHighPayout:
      'Mitsubishi Pajero, Lancer, and L200 models are workhorses across Sharjah, Dubai, and Ajman. Their 4WD drivetrains, doors, and engine components have steady demand among local workshops and regional parts traders.',
    featuredImage: '/assets/aistudio/Sell-my-Car-yard_c7de6752.webp',
    featuredCaption: 'Direct dismantling and parts valuation at our Sharjah Industrial Area 10 yard',
    valuationFactors: [
      'Pajero 4WD gearbox, differentials, and V6 engine blocks',
      'L200 / Canter commercial chassis and diesel drivetrain components',
      'Complete metal weight and intact catalytic converters',
    ],
  },
  {
    slug: 'honda',
    brandName: 'Honda',
    originTag: 'Japanese Make • Reliable Drivetrain Recovery',
    partsDemandLevel: 'High Engine, Gearbox & Body Panel Demand',
    popularModels: [
      'Odyssey & Pilot',
      'Accord & Civic',
      'CR-V & HR-V',
      'City & Jazz',
    ],
    commonScrapReasons: [
      'Older family Odyssey vans and CR-Vs with power sliding door, AC, or transmission wear',
      'High-mileage Accord and Civic sedans with suspension or steering rack failure',
      'Accident damage with deployed airbags',
    ],
    whyHighPayout:
      'Honda i-VTEC engines, K-series/J-series blocks, and body panels for Accord, Civic, CR-V, and Odyssey models are highly sought after by UAE mechanics—helping owners get a solid payout even for non-running or expired-registration cars.',
    featuredImage: '/assets/aistudio/honda-odyssey_cf700062.webp',
    featuredCaption: 'Real Honda Odyssey purchased by SellMyCarScrap (plate blurred)',
    valuationFactors: [
      'i-VTEC engine block and cylinder head condition',
      'Odyssey / Pilot doors, glass, and rear assemblies',
      'Unmodified exhaust and catalytic systems',
    ],
  },
  {
    slug: 'ford',
    brandName: 'Ford',
    originTag: 'American Make • SUV & Truck Heavyweight',
    partsDemandLevel: 'Solid SUV Weight & Drivetrain Value',
    popularModels: [
      'Explorer & Expedition',
      'EcoSport & Edge',
      'F-150 & Ranger',
      'Taurus, Fusion, Focus & Mustang',
    ],
    commonScrapReasons: [
      'PowerShift / automatic transmission failure on EcoSport, Focus, and Explorer',
      'Internal water pump / timing chain failure on 3.5L V6 Explorer and Edge',
      'Long-parked basement vehicles with expired Mulkiya',
    ],
    whyHighPayout:
      'We frequently purchase Ford Explorer, EcoSport, Edge, and Lincoln MKX vehicles across Dubai and Sharjah when transmission or internal water-pump repairs become too costly. Heavy SUV curb weight plus reusable body panels, differentials, and electronics ensure a fair offer.',
    featuredImage: '/assets/aistudio/ford-ecosport_eadb5605.webp',
    featuredCaption: 'Real Ford EcoSport & Ford Explorer vehicles recovered by our flatbed team (plates blurred)',
    valuationFactors: [
      'Heavy curb weight on Explorer, Expedition, and F-150 models',
      'Transfer case, rear differential, and intact body panels',
      'Free low-clearance basement extraction for non-running SUVs',
    ],
  },
  {
    slug: 'mercedes-benz',
    brandName: 'Mercedes-Benz',
    originTag: 'German Luxury • High Electronic & Body Component Value',
    partsDemandLevel: 'High Specialist German Parts Demand',
    popularModels: [
      'S-Class (S350 / S500 / S550)',
      'E-Class & C-Class',
      'ML / GLE & GL / GLS SUVs',
      'CLS, SLK & G-Class',
    ],
    commonScrapReasons: [
      'Airmatic / ABC suspension collapse and expensive 7G-Tronic conductor plate faults',
      'Balance shaft wear, timing chain issues, or flooded SAM control modules',
      'Expired Mulkiya on older luxury sedans and SUVs parked in basements',
    ],
    whyHighPayout:
      'Like BMW and Porsche, older Mercedes-Benz sedans and SUVs can cost a fortune to repair at specialist garages. However, their original headlights, AMG body kits, transmissions, alloy wheels, and heavy chassis weight retain strong dismantling value in Sharjah Industrial Area 10.',
    featuredImage: '/assets/aistudio/porsche-macan-parked_eddb15c3.webp',
    featuredCaption: 'European luxury cars and SUVs recovered directly from residential basements',
    valuationFactors: [
      'Intact headlights, bumpers, doors, and alloy wheels',
      'Engine block, 7G/9G transmission, and differential assemblies',
      'Free winch recovery for suspension-collapsed vehicles',
    ],
  },
];

export const RECENT_PURCHASES: RecentPurchaseItem[] = [
  {
    id: 'rav4-shj',
    title: '2011 Toyota RAV4',
    year: 2011,
    make: 'Toyota',
    model: 'RAV4',
    emirate: 'Sharjah',
    area: 'Industrial Area 10 / Al Nahda',
    category: 'SUV/4x4',
    conditionTag: 'Expired Mulkiya & High Mileage',
    towingType: 'Flatbed Recovery',
    image: '/assets/aistudio/toyota-rav4_8bcd2613.webp',
    summary:
      'Purchased directly from owner in Sharjah with expired registration and high mileage. Paid on the spot and guided through plate cancellation.',
  },
  {
    id: 'lx470-dxb',
    title: '2006 Lexus LX 470 V8',
    year: 2006,
    make: 'Lexus',
    model: 'LX 470',
    emirate: 'Dubai',
    area: 'Al Quoz / Al Barsha',
    category: 'SUV/4x4',
    conditionTag: 'Suspension & Mechanical Faults',
    towingType: 'Heavy-Duty Flatbed',
    image: '/assets/aistudio/lexus-lx470_e87bca9f.webp',
    summary:
      'Aging V8 4x4 SUV with hydraulic suspension issues and high repair estimate. Valued for strong UAE Lexus V8 spare-parts demand.',
  },
  {
    id: 'rangerover-auh',
    title: '2015 Range Rover HSE',
    year: 2015,
    make: 'Range Rover',
    model: 'HSE Vogue',
    emirate: 'Abu Dhabi',
    area: 'Khalifa City / Mussafah',
    category: 'SUV/4x4',
    conditionTag: 'Engine Overheating & Air Suspension',
    towingType: 'Free Abu Dhabi Flatbed Pickup',
    image: '/assets/aistudio/range-rover-hse_73d4123e.webp',
    summary:
      'Out-of-warranty Range Rover HSE facing expensive engine cooling and suspension rebuild quotes. Collected free from Abu Dhabi with instant payment.',
  },
  {
    id: 'avanza-shj',
    title: '2017 Toyota Avanza',
    year: 2017,
    make: 'Toyota',
    model: 'Avanza',
    emirate: 'Sharjah',
    area: 'Muwaileh / Industrial Area',
    category: 'Accident',
    conditionTag: 'Side-Impact Collision Damage',
    towingType: 'Winch & Flatbed Pickup',
    image: '/assets/aistudio/toyota-avanza-accident_bf9fcefd.webp',
    summary:
      'Front-right door, fender, and pillar impact damage. Purchased as-is without the owner spending a dirham on body-shop repairs.',
  },
  {
    id: 'bmw650-dxb',
    title: '2013 BMW 650i Coupe',
    year: 2013,
    make: 'BMW',
    model: '650i',
    emirate: 'Dubai',
    area: 'Jumeirah / Al Quoz',
    category: 'Sedan',
    conditionTag: 'V8 Engine & Electrical Fault',
    towingType: 'Flatbed Recovery',
    image: '/assets/aistudio/bmw-650i_d4bb9b96.webp',
    summary:
      'Twin-turbo V8 coupe with major engine mechanical fault. Valued fairly for intact body panels, interior, and transmission components.',
  },
  {
    id: 'macan-dxb',
    title: '2016 Porsche Macan',
    year: 2016,
    make: 'Porsche',
    model: 'Macan',
    emirate: 'Dubai',
    area: 'Dubai Marina Basement',
    category: 'SUV/4x4',
    conditionTag: 'Long-Parked / Expired Mulkiya',
    towingType: 'Basement Extraction & Flatbed',
    image: '/assets/aistudio/porsche-macan-parked_eddb15c3.webp',
    summary:
      'Dust-covered Porsche Macan left parked in an underground garage with expired registration and dead electronics. Extracted and paid same day.',
  },
  {
    id: 'ecosport-ajm',
    title: '2016 Ford EcoSport',
    year: 2016,
    make: 'Ford',
    model: 'EcoSport',
    emirate: 'Ajman',
    area: 'Al Nuaimiya / Al Jurf',
    category: 'SUV/4x4',
    conditionTag: 'Non-Running Gearbox Fault',
    towingType: 'Underground Parking Recovery',
    image: '/assets/aistudio/ford-ecosport_eadb5605.webp',
    summary:
      'Collected directly from indoor parking after automatic transmission failure. Zero towing charges and immediate cash payout.',
  },
  {
    id: 'odyssey-auh',
    title: '2014 Honda Odyssey',
    year: 2014,
    make: 'Honda',
    model: 'Odyssey',
    emirate: 'Abu Dhabi',
    area: 'Al Reem / MBZ City',
    category: 'Scrap',
    conditionTag: 'High-Mileage Old Family Van',
    towingType: 'Free Flatbed Recovery',
    image: '/assets/aistudio/honda-odyssey_cf700062.webp',
    summary:
      'High-mileage family MPV with expired registration and mechanical wear. Purchased for scrap and i-VTEC / body component recovery.',
  },
  {
    id: 'lincoln-shj',
    title: '2010 Lincoln MKX',
    year: 2010,
    make: 'Lincoln',
    model: 'MKX',
    emirate: 'Sharjah',
    area: 'Al Majaz / Industrial Area 10',
    category: 'Scrap',
    conditionTag: 'End-of-Life Scrap & Parts',
    towingType: 'Same-Day Flatbed Pickup',
    image: '/assets/aistudio/lincoln-mkx_5f1dddd0.webp',
    summary:
      'Older American crossover sold for scrap rather than paying for suspension, AC, and registration renewal repairs.',
  },
  {
    id: 'chrysler-rak',
    title: '2009 Chrysler 300C',
    year: 2009,
    make: 'Chrysler',
    model: '300C',
    emirate: 'Ras Al Khaimah',
    area: 'Al Nakheel / Al Dhait',
    category: 'Sedan',
    conditionTag: 'Overheated Engine / Scrap Car',
    towingType: 'Free RAK-to-Sharjah Flatbed',
    image: '/assets/aistudio/chrysler-300c_075af624.webp',
    summary:
      'Heavy full-size sedan with engine overheating issues recovered from Ras Al Khaimah with free flatbed transport to our Sharjah yard.',
  },
  {
    id: 'explorer-dxb',
    title: '2008 Ford Explorer 4x4',
    year: 2008,
    make: 'Ford',
    model: 'Explorer',
    emirate: 'Dubai',
    area: 'Deira / Al Qusais',
    category: 'Scrap',
    conditionTag: 'Non-Running Transmission & Engine',
    towingType: 'Winch-Loaded Flatbed',
    image: '/assets/aistudio/ford-explorer-tow-truck_544ba8a5.webp',
    summary:
      'Loaded directly onto our yellow-deck flatbed recovery truck and transported to 27 Street, Industrial Area 10, Sharjah.',
  },
  {
    id: 'sunny-shj',
    title: '2015 Nissan Sunny',
    year: 2015,
    make: 'Nissan',
    model: 'Sunny',
    emirate: 'Sharjah',
    area: 'Rolla / Industrial Area',
    category: 'Sedan',
    conditionTag: 'High-Mileage Scrap & Parts',
    towingType: 'Local Flatbed Pickup',
    image:
      '/assets/aistudio/imgi_32_ANWiy9Tv2vEiRhfVwPe7YQAqFZB-8qwAFvZVCcVwAxh-DUzBqScXIELb_snUrwh9B2FoMU74bX-FRJJyhKsk5ObNlK4m8W3v6X-Poqi-dtHHVaS5SNNjCaqiNx5BrVfpC3vLUVjXOJXARTaai45B_w203-h269-k-no_92c87d93.jpg',
    summary:
      'Former daily commuter sedan with over 320,000 km sold directly to our Sharjah yard for immediate cash and RTA deregistration.',
  },
  {
    id: 'charger-dxb',
    title: '2010 Dodge Charger',
    year: 2010,
    make: 'Dodge',
    model: 'Charger',
    emirate: 'Dubai',
    area: 'International City / Silicon Oasis',
    category: 'Sedan',
    conditionTag: 'Expired Mulkiya & Mechanical Faults',
    towingType: 'Flatbed Recovery',
    image:
      '/assets/aistudio/imgi_6_ANWiy9S3XmC2qKMF-Qd_6SR4kJdn5Txp4ZYirGOWKGtefw78dGcuCcZpP_UwM0xtYkg2zLr-rro3tYU6jaD2Qvmu-Oq48jsRRNoFpexpc4sZLP0bQyErGUTnEc5v-pq7MFsBiFaISM6IYVXdHuo_w224-h298-n-k-no_729dff46.jpg',
    plateMaskPosition: 'dodge-front',
    summary:
      'Older Dodge Charger collected from parking lot with free recovery towing, on-the-spot payout, and number plates removed for RTA cancellation.',
  },
  {
    id: 'aveo-shj',
    title: '2012 Chevrolet Aveo',
    year: 2012,
    make: 'Chevrolet',
    model: 'Aveo',
    emirate: 'Sharjah',
    area: 'Abu Shagara / Al Qasimia',
    category: 'Sedan',
    conditionTag: 'Failed Inspection / Old Car',
    towingType: 'Local Flatbed Pickup',
    image:
      '/assets/aistudio/imgi_30_ANWiy9RLltni_tAzsDZBcU106DNLwX5hRmlz-wjoTf_XmMsybs5IPsDEH5Lfs5L8VjAsCwKR1UNgK2eJj7hRiDC1jGuIXeWimqzhIj2YkUY67mhJNeEwnb3XFYFdJoLbB0pX0mp3D9yZ315uL0wZ_w203-h270-k-no_5849c1ba.jpg',
    plateMaskPosition: 'aveo-front',
    summary:
      'Compact sedan that failed annual testing due to engine and chassis wear. Bought same day with free recovery to Industrial Area 10.',
  },
];

export const GBP_VERIFIED_REVIEWS_SLOTS = [
  {
    id: 'gbp-slot-1',
    syncLabel: 'Google Business Profile Sync Slot #1 • Industrial Area 10, Sharjah',
    serviceContext: 'Scrap Car Pickup & RTA Deregistration Guidance',
    emirate: 'Sharjah / Dubai',
    verificationNote:
      'Verified customer review slot synced with our official Google Business Profile at 27 Street, Industrial Area 10, Sharjah.',
    promptText:
      'Sold a vehicle to SellMyCarScrap recently? Click below to view live ratings or publish your review directly on Google Maps.',
  },
  {
    id: 'gbp-slot-2',
    syncLabel: 'Google Business Profile Sync Slot #2 • Free Flatbed Recovery',
    serviceContext: 'Non-Running & Expired Mulkiya Vehicle Collection',
    emirate: 'All 7 UAE Emirates',
    verificationNote:
      'We never display fabricated testimonials. All public feedback is hosted and verified directly on Google Business Profile.',
    promptText:
      'Check real photos of our Sharjah yard, recovery trucks, and verified customer experiences on our Google Business Profile.',
  },
  {
    id: 'gbp-slot-3',
    syncLabel: 'Google Business Profile Sync Slot #3 • On-the-Spot Payment',
    serviceContext: 'Accident & Engine-Failed Car Valuation',
    emirate: 'Sharjah, Dubai, Ajman & Abu Dhabi',
    verificationNote:
      'Direct link to our verified Google listing (g.page/r/Cf10e-myJm0OEBI/review) for transparent public accountability.',
    promptText:
      'Leave an honest review of your valuation, towing dispatch speed, and handover experience on Google.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'how-to-scrap-a-car-in-the-uae-rta-deregistration-guide',
    title: 'How to Scrap a Car in the UAE: Step-by-Step RTA Deregistration Guide',
    category: 'RTA & MOI Deregistration Guide',
    readTime: '5 min read',
    updatedDate: 'Updated for UAE Regulations',
    excerpt:
      'Learn the exact documents, owner clearances (fines, Salik, bank mortgage release), number plate surrender steps, and scrap certificate process required across Dubai, Sharjah, and all 7 Emirates.',
    heroImage: '/assets/aistudio/Sell-my-Car-yard_c7de6752.webp',
    keyTakeaways: [
      'You do not need a valid Mulkiya or a passed roadworthiness test to scrap a vehicle.',
      'Owners must settle traffic fines, Salik tolls, and bank auto-loan mortgages before RTA/MOI deregistration can complete.',
      'Physical number plates must be removed and surrendered to cancel the vehicle file permanently.',
      'Flatbed recovery from a licensed scrap buyer avoids fines for driving an expired or unroadworthy vehicle.',
    ],
    sections: [
      {
        heading: '1. Why Proper Vehicle Deregistration Matters in the UAE',
        paragraphs: [
          'Leaving an end-of-life, broken-down, or accident-damaged car parked indefinitely in a sandy lot, public street, or building basement in the UAE can result in municipality warning stickers, impoundment fees, and ongoing liability under your traffic file.',
          'When you sell your car to a specialized scrap and damaged car buyer like SellMyCarScrap in Industrial Area 10, Sharjah, the vehicle is physically collected for recycling and dismantling—and you must complete official deregistration so the plate and chassis are permanently removed from your name.',
        ],
      },
      {
        heading: '2. Owner Clearances Required Before RTA / MOI Cancellation',
        paragraphs: [
          'Be cautious of anyone claiming they can bypass government systems without owner clearances. Under UAE traffic regulations (RTA Dubai, MOI UAE, and TAMM Abu Dhabi), the registered owner must ensure the traffic file is clear before a scrap or possession certificate is issued:',
        ],
        checklist: [
          'Traffic Fines: All police and municipal traffic violations registered on the vehicle or traffic code must be settled.',
          'Salik & Darb Tolls: Ensure your Salik account has no unpaid violations and remove/deactivate the windshield tag.',
          'Bank Mortgage Release: If the car was bought on auto finance, the loan must be settled and the bank must submit an electronic mortgage release to RTA/MOI.',
          'Original Emirates ID: The registered owner (or an authorized representative with a notarized Power of Attorney) must present a valid Emirates ID.',
        ],
      },
      {
        heading: '3. Step-by-Step: From Doorstep Pickup to Plate Surrender',
        paragraphs: [
          'First, send photos of your vehicle and its Mulkiya (even if expired) to our specialist team on WhatsApp to receive a transparent valuation. Once you agree to the offer, our flatbed recovery truck arrives at your location anywhere in the 7 Emirates.',
          'Upon on-site inspection, we pay you immediately via cash or instant bank transfer, provide purchase documentation, and our driver unscrews both front and rear number plates for you. You then take the physical number plates and your Emirates ID to the relevant RTA Customer Happiness Center, Tasjeel, or Traffic Department to surrender the plates and receive your official deregistration/scrap certificate.',
        ],
      },
    ],
  },
  {
    slug: 'selling-a-car-with-expired-mulkiya-sharjah-dubai',
    title: 'Selling a Car with Expired Mulkiya in Sharjah & Dubai: What You Need to Know',
    category: 'Expired Registration & Mulkiya',
    readTime: '4 min read',
    updatedDate: 'UAE Owner Guide',
    excerpt:
      'Can you sell a car if its Mulkiya expired months or years ago? Here is why you should never drive an expired car on UAE roads—and how to sell it without paying for inspection repairs or renewal.',
    heroImage: '/assets/aistudio/toyota-rav4_8bcd2613.webp',
    keyTakeaways: [
      'Never drive a car with expired registration and expired insurance on UAE roads—ANPR cameras issue automatic fines.',
      'You do not need to repair the car or pass Tasjeel/Shamil testing when selling it for scrap or deregistration.',
      'We collect expired-Mulkiya cars via free flatbed recovery across Sharjah, Dubai, and all 7 Emirates.',
    ],
    sections: [
      {
        heading: '1. The Hidden Cost of Trying to Renew an Old Car Just to Sell It',
        paragraphs: [
          'When an older car’s Mulkiya expires, passing the mandatory technical inspection at Tasjeel, Shamil, or Tamam often requires replacing tires, suspension bushes, brake rotors, catalytic converters, or fixing chassis rust and oil leaks.',
          'Spending AED 3,500 to AED 6,000 on repairs plus insurance and renewal fees for a car worth AED 4,000 to AED 7,000 rarely makes financial sense.',
        ],
      },
      {
        heading: '2. How to Sell an Expired-Mulkiya Vehicle Legally Without Renewing',
        paragraphs: [
          'Instead of renewing the Mulkiya for road use, the vehicle can be sold directly as a scrap or non-running vehicle and deregistered. Because our flatbed recovery truck loads the car directly from your parking spot, the vehicle never touches public roads under its own power.',
        ],
        checklist: [
          'Keep your expired Mulkiya card or pull up the vehicle details in the RTA Dubai Drive / MOI app.',
          'Do not spend money on new tires, battery replacement, or mechanical fixes.',
          'Let our driver remove the number plates at pickup so you can surrender them and cancel the registration.',
        ],
      },
    ],
  },
  {
    slug: 'repair-or-scrap-after-major-accident-or-engine-failure',
    title: 'Repair or Scrap? How to Decide After a Major Accident or Engine Failure',
    category: 'Valuation & Decision Guide',
    readTime: '5 min read',
    updatedDate: 'Valuation Specialist Guide',
    excerpt:
      'Facing an AED 8,000+ engine rebuild, failed CVT transmission, or major collision damage? Use this practical UAE cost-comparison framework before authorizing expensive workshop repairs.',
    heroImage: '/assets/aistudio/toyota-avanza-accident_bf9fcefd.webp',
    keyTakeaways: [
      'If repair costs exceed 50–60% of the vehicle’s post-repair resale value, selling for scrap/salvage almost always leaves you ahead.',
      'Used replacement engines and gearboxes in high-mileage cars often trigger secondary cooling, electrical, or suspension bills.',
      'We pick up vehicles directly from workshops in Sharjah Industrial Area, Al Quoz, Ras Al Khor, Ajman, and Mussafah for free.',
    ],
    sections: [
      {
        heading: '1. The 50% Rule for Engine, Gearbox & Collision Repairs',
        paragraphs: [
          'Suppose your 2012 SUV or sedan has a market value of AED 12,000 in clean running order, and your mechanic quotes AED 7,500 to replace an overheated engine or failed CVT transmission. Even after you pay AED 7,500 and wait two weeks at the workshop, the car is still a 14-year-old vehicle that may fail its next inspection due to suspension or AC issues.',
          'By comparing that repair bill against an instant cash offer from SellMyCarScrap, you save the AED 7,500 outlay AND put immediate cash in your pocket today.',
        ],
      },
      {
        heading: '2. Why Structural & Airbag Collision Cars Are Hard to Resell',
        paragraphs: [
          'In the UAE, any vehicle with chassis frame distortion or deployed airbags faces strict RTA technical inspection scrutiny and severe resale depreciation whenever a buyer checks the VIN accident history.',
          'Selling a collision-damaged car directly to our Sharjah Industrial Area 10 facility lets us recover the undamaged engine, gearbox, and rear/side components while paying you a fair, transparent price with zero repair risk.',
        ],
        checklist: [
          'Ask your workshop for the total itemized repair quote before authorizing teardown.',
          'Send 3–4 photos of your car to SellMyCarScrap on WhatsApp for a free comparison offer.',
          'If you decide to sell, we collect the car directly from the workshop at zero towing cost.',
        ],
      },
    ],
  },
];
