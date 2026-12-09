import React, { useState } from 'react';
import {
  MessageCircle,
  PhoneCall,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  MapPin,
  ShieldCheck,
  Truck,
  Banknote,
  FileCheck2,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  SERVICE_PAGES,
  EMIRATE_PAGES,
  BRAND_PAGES,
  VALUATION_FACTORS,
  PAYOUT_REFERENCE_TABLE,
  RECENT_PURCHASES,
  GBP_VERIFIED_REVIEWS_SLOTS,
  HOMEPAGE_FAQS,
  buildWhatsAppUrl,
} from '../data/siteData';
import { QuoteFormCard } from '../components/QuoteFormCard';
import { MediaContainer } from '../components/MediaContainer';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onQuoteChange: (state: {
    emirate: string;
    makeModel: string;
    year: string;
    condition: string;
  }) => void;
  activeQuoteDraft?: {
    emirate?: string;
    makeModel?: string;
    year?: string;
    condition?: string;
  };
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onQuoteChange,
  activeQuoteDraft,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const whatsappHref = buildWhatsAppUrl(activeQuoteDraft);

  const howItWorksSteps = [
    {
      step: '01',
      title: 'Share Car Details & Photos',
      description:
        "Send your car's make, model, condition, and photos via our form or WhatsApp.",
    },
    {
      step: '02',
      title: 'Receive a Transparent Offer',
      description:
        'Our Sharjah-based valuation team reviews your car and gives a clear price with zero hidden towing charges.',
    },
    {
      step: '03',
      title: 'Free Pickup & Instant Payment',
      description:
        'Our recovery truck collects the vehicle from your location and pays you on the spot.',
    },
    {
      step: '04',
      title: 'RTA Deregistration Support',
      description:
        'We walk you through the exact documents and clearances needed to cancel or transfer your Mulkiya smoothly.',
    },
  ];

  const coreServicesList = [
    {
      slug: '/sell-scrap-car',
      number: '01',
      title: 'Sell Scrap Car',
      summary:
        'Direct end-of-life vehicle purchasing at our Sharjah Industrial Area 10 hub with fair metal weight & parts valuation.',
      image: '/assets/aistudio/Sell-my-Car-yard_c7de6752.webp',
    },
    {
      slug: '/accident-car-buyers',
      number: '02',
      title: 'Accident Car Buyers',
      summary:
        'Sell collision-damaged, deployed-airbag, or chassis-bent vehicles as-is without expensive body-shop repairs.',
      image: '/assets/aistudio/toyota-avanza-accident_bf9fcefd.webp',
    },
    {
      slug: '/expired-mulkiya-car-buyers',
      number: '03',
      title: 'Expired Mulkiya Car Buyers',
      summary:
        'Sell vehicles with expired UAE registration without paying to pass Tasjeel/Shamil testing or renewing insurance.',
      image: '/assets/aistudio/toyota-rav4_8bcd2613.webp',
    },
    {
      slug: '/non-running-car-buyers',
      number: '04',
      title: 'Non-Running Car Buyers',
      summary:
        'Free hydraulic winch & flatbed pickup for immobile cars stranded in residential basements, homes, or roadsides.',
      image: '/assets/aistudio/hero-tow-truck-explorer_38328f8a.webp',
    },
    {
      slug: '/old-car-buyers',
      number: '05',
      title: 'Old Car Buyers',
      summary:
        'Fast, single-visit cash sale for aging, high-mileage sedans, 4x4 SUVs, and family vans across all 7 Emirates.',
      image: '/assets/aistudio/lexus-lx470_e87bca9f.webp',
    },
    {
      slug: '/damaged-car-buyers',
      number: '06',
      title: 'Damaged & Mechanical Fault Cars',
      summary:
        'Fair quotes for seized engines, blown head gaskets, failed CVT gearboxes, and flood/electrical faults.',
      image: '/assets/aistudio/bmw-650i_d4bb9b96.webp',
    },
  ];

  return (
    <div>
      {/* A. HERO SECTION (2-Column Split) */}
      <section className="bg-[#0F172A] text-white py-12 sm:py-16 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Value Proposition + Real Yard/Tow Photos */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#F59E0B]">
                  Sharjah Industrial Area 10 Hub • Free Pickup Across All 7 Emirates
                </p>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                  Sell Your Scrap, Accident or Expired-Registration Car for Instant Cash in the UAE
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  Get a fair, no-obligation quote in minutes. Free flatbed towing from anywhere in
                  the UAE, instant payment on pickup, and clear guidance through RTA deregistration.
                </p>

                {/* Primary CTAs */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-event="whatsapp_click"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#16A34A] hover:bg-emerald-600 text-white font-bold text-sm transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Send Photos on WhatsApp</span>
                  </a>

                  <a
                    href={BRAND_CONFIG.phoneHref}
                    data-event="call_click"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm transition-colors whitespace-nowrap shrink-0"
                  >
                    <PhoneCall className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    <span>Call Now: {BRAND_CONFIG.phoneDisplay}</span>
                  </a>
                </div>

                {/* Honest Policy Commitments (Audit Fix 3) */}
                <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300">
                  <span>Fair, Transparent Market Valuation</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span>Same-Day Pickup & Instant On-the-Spot Payment</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span>Step-by-Step RTA Deregistration Guidance</span>
                </div>
              </div>

              {/* Real Photos from Sharjah Yard & Recovery Truck Fleet */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                  <MediaContainer
                    src="/assets/aistudio/hero-tow-truck-explorer_38328f8a.webp"
                    alt="SellMyCarScrap flatbed recovery truck loading non-running Ford Explorer SUV in UAE"
                    aspectRatio="16:9"
                    caption="Free Flatbed Recovery Across All 7 Emirates (Plate Masked)"
                  />
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                  <MediaContainer
                    src="/assets/aistudio/Sell-my-Car-yard_c7de6752.webp"
                    alt="SellMyCarScrap dismantling and scrap car yard in Industrial Area 10, Sharjah"
                    aspectRatio="16:9"
                    caption="Our Physical Yard at 27 Street, Industrial Area 10, Sharjah"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Quote Form Card */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <QuoteFormCard onQuoteChange={onQuoteChange} />
            </div>
          </div>
        </div>
      </section>

      {/* B. TRUST & VERIFICATION BAR */}
      <section aria-label="Trust and Verification" className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm font-semibold text-slate-800">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#0F172A] shrink-0" />
              <span>UAE Registered Business • {BRAND_CONFIG.tradeLicence}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-[#0F172A] shrink-0" />
              <span>Free UAE-Wide Towing</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Banknote className="w-4 h-4 text-[#0F172A] shrink-0" />
              <span>Instant Cash / Bank Transfer</span>
            </div>
            <div className="flex items-center gap-2.5">
              <FileCheck2 className="w-4 h-4 text-[#0F172A] shrink-0" />
              <a
                href={BRAND_CONFIG.gbpReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline inline-flex items-center gap-1"
              >
                <span>Rated on Google Business Profile</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* C. REWRITTEN "WHAT WE DO" SECTION (Mandatory Audit Fix 4 & Fix 3) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-slate-500">
                Primary Category: {BRAND_CONFIG.primaryCategory} • {BRAND_CONFIG.address}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Specialized Scrap & Damaged Car Buyers Across the UAE
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                SellMyCarScrap buys end-of-life, accident-damaged, non-running, and
                expired-registration vehicles directly from owners across Sharjah, Dubai, Ajman, Abu
                Dhabi, Umm Al Quwain, Ras Al Khaimah, and Fujairah. Based in Industrial Area 10,
                Sharjah, we provide free recovery towing from your home, office, or workshop, pay on
                the spot upon inspection, and guide you clearly through the RTA deregistration
                steps.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                <div className="bg-white rounded-lg border border-slate-200 p-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    Fast Photo-Based Valuation by Our Specialist Team
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Real Sharjah dismantling specialists inspect your photos, parts demand, and
                    curb weight—not automated guesswork—to give an honest market offer.
                  </p>
                </div>

                <div className="bg-white rounded-lg border border-slate-200 p-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    Clear Guidance on Owner Clearances
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Honest, accurate instructions on settling Traffic Fines, Salik, Bank Mortgage
                    releases, and Insurance before RTA deregistration.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <MediaContainer
                  src="/assets/aistudio/imgi_7_thumbnail_6e8592b9.jpg"
                  alt="SellMyCarScrap Sharjah Industrial Area 10 Yard Entrance and Recovery Truck"
                  aspectRatio="16:9"
                />
                <div className="p-5 space-y-2">
                  <div className="text-xs text-slate-500">
                    Verified Physical Location • No Fake Branch Addresses
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{BRAND_CONFIG.address}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {BRAND_CONFIG.hours}. All UAE recovery dispatches are coordinated directly from
                    our Industrial Area 10 headquarters.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. "HOW IT WORKS" (4-Step Process) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">
                Simple, Transparent 4-Step Process
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                How Selling Your Scrap or Damaged Car Works
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/how-it-works')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-[#F59E0B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>View Full RTA Deregistration Checklist</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorksSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-xs font-bold text-slate-500">
                    STEP {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mt-1.5 mb-2">
                    {item.step}. {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. CORE SERVICES GRID (6 Cards Linking to Dedicated Pages) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold text-slate-500 mb-1">
              6 Specialized Vehicle Purchasing Categories
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              What Types of Vehicles We Buy Across the UAE
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Click any service category below for dedicated checklists, RTA requirements, and
              tailored valuation criteria.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreServicesList.map((srv) => (
              <article
                key={srv.slug}
                onClick={() => {
                  onNavigate(srv.slug);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-slate-400 transition-colors cursor-pointer flex flex-col"
              >
                <MediaContainer
                  src={srv.image}
                  alt={srv.title}
                  aspectRatio="16:9"
                  imgClassName="group-hover:scale-[1.02]"
                />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-mono text-slate-500 mb-1">
                      {srv.number}. Specialized Buyer Service
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0F172A]">
                      {srv.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{srv.summary}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-900">
                    <span>Explore {srv.title} Guide</span>
                    <ArrowRight className="w-4 h-4 text-[#F59E0B] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* F. "WHAT AFFECTS YOUR CAR'S PRICE" (Transparent Valuation Guide + Reference Table) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold text-slate-500 mb-1">
              Fair, Transparent Market Valuation
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              What Affects Your Car’s Scrap or Salvage Price in the UAE
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              We never bait customers with unrealistic online numbers only to slash the price at
              pickup. Here are the 6 real factors our Sharjah Industrial Area 10 team evaluates:
            </p>
          </div>

          {/* 6 Valuation Factor Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {VALUATION_FACTORS.map((factor) => (
              <div
                key={factor.number}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <div className="text-xs font-mono font-semibold text-slate-500 mb-1.5">
                  Factor {factor.number}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{factor.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{factor.description}</p>
              </div>
            ))}
          </div>

          {/* Clean Reference Table */}
          <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
            <div className="bg-[#0F172A] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-base font-bold">
                UAE Vehicle Category Valuation & Recovery Reference Table
              </h3>
              <span className="text-xs text-slate-300">
                Evaluated at 27 Street, Industrial Area 10, Sharjah
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-700">
                    <th className="py-3.5 px-5">Vehicle Category</th>
                    <th className="py-3.5 px-5">Common UAE Examples</th>
                    <th className="py-3.5 px-5">Typical Curb Weight</th>
                    <th className="py-3.5 px-5">Primary Payout Drivers</th>
                    <th className="py-3.5 px-5">Included Recovery Equipment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  {PAYOUT_REFERENCE_TABLE.map((row) => (
                    <tr key={row.category} className="hover:bg-slate-50/80">
                      <td className="py-4 px-5 font-bold text-slate-900 whitespace-nowrap">
                        {row.category}
                      </td>
                      <td className="py-4 px-5 text-slate-600">{row.examples}</td>
                      <td className="py-4 px-5 font-mono tabular-nums text-slate-800 whitespace-nowrap">
                        {row.curbWeightRange}
                      </td>
                      <td className="py-4 px-5 text-slate-600">{row.primaryValueDrivers}</td>
                      <td className="py-4 px-5 text-emerald-700 font-medium">
                        {row.pickupEquipment}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-slate-50 border-t border-slate-200 px-6 py-3 text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>
                <strong>Honest Valuation Note:</strong> Final offer depends on physical inspection,
                parts demand, and current scrap rates.
              </span>
              <button
                type="button"
                onClick={() => {
                  onNavigate('/brands');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="font-bold text-slate-900 hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <span>See Spare-Parts Demand by Car Brand ({BRAND_PAGES.length} Makes)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* G. 7 EMIRATES COVERAGE GRID */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold text-slate-500 mb-1">
              UAE-Wide Flatbed & Winch Recovery Network
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Free Pickup Across All 7 UAE Emirates From Our Sharjah Hub
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Select your Emirate below for local neighborhood coverage, pickup dispatch logistics,
              and Emirate-specific plate cancellation guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Object.values(EMIRATE_PAGES).map((em) => (
              <div
                key={em.slug}
                onClick={() => {
                  onNavigate(em.slug);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`group rounded-xl border p-5 cursor-pointer transition-colors flex flex-col justify-between ${
                  em.isHQ
                    ? 'bg-[#0F172A] text-white border-slate-800 hover:border-[#F59E0B] sm:col-span-2'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-2">
                    <span
                      className={`font-mono ${
                        em.isHQ ? 'text-[#F59E0B] font-semibold' : 'text-slate-500'
                      }`}
                    >
                      {em.dispatchWindow}
                    </span>
                    {em.isHQ && (
                      <span className="text-xs font-semibold text-slate-300">
                        Main Yard & Headquarters
                      </span>
                    )}
                  </div>

                  <h3
                    className={`text-lg font-bold flex items-center gap-2 ${
                      em.isHQ ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    <MapPin
                      className={`w-4 h-4 shrink-0 ${
                        em.isHQ ? 'text-[#F59E0B]' : 'text-slate-700'
                      }`}
                    />
                    <span>Scrap Car Buyers {em.emirateName}</span>
                  </h3>

                  <p
                    className={`text-xs mt-2 leading-relaxed ${
                      em.isHQ ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {em.shortDesc}
                  </p>
                </div>

                <div
                  className={`mt-5 pt-3 border-t flex items-center justify-between text-xs font-bold ${
                    em.isHQ
                      ? 'border-slate-800 text-[#F59E0B]'
                      : 'border-slate-100 text-slate-900'
                  }`}
                >
                  <span>View {em.emirateName} Pickup Areas</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. REAL PROOF & YARD GALLERY PREVIEW + VERIFIED GBP REVIEW SECTION (Fix 5) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">
                Real Purchased Vehicles • Number Plates Masked for Owner Privacy
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Recent Cars Bought by Our Sharjah Industrial Area 10 Team
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                onNavigate('/recent-purchases');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-[#F59E0B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Browse All {RECENT_PURCHASES.length} Real Purchased Vehicles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {RECENT_PURCHASES.slice(0, 8).map((car) => (
              <article
                key={car.id}
                className="bg-[#F8FAFC] rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <MediaContainer
                  src={car.image}
                  alt={`${car.title} purchased in ${car.emirate} (${car.conditionTag})`}
                  aspectRatio="4:3"
                  plateMaskPosition={car.plateMaskPosition}
                />
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                      <span>{car.emirate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{car.category}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{car.title}</h3>
                    <p className="text-xs font-semibold text-slate-700 mt-0.5">
                      Condition: {car.conditionTag}
                    </p>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{car.summary}</p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-200/80 text-[11px] text-slate-500 flex items-center justify-between">
                    <span>{car.towingType}</span>
                    <span>Plate Masked</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Verified Google Business Profile Review Section (Audit Fix 5 — Zero Fake Dummy Testimonials) */}
          <div className="rounded-2xl bg-[#0F172A] text-white p-6 sm:p-10 border border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-semibold text-[#F59E0B]">
                  100% Authentic Google Business Profile Verification
                </p>
                <h3 className="text-2xl font-extrabold tracking-tight text-white">
                  Verified Customer Reviews on Google Maps
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  We do not publish fabricated stock-photo testimonials. Every review of our
                  Industrial Area 10, Sharjah yard and recovery team is publicly verifiable directly
                  on our official Google Business Profile.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={BRAND_CONFIG.gbpReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F59E0B] hover:bg-amber-400 text-[#0F172A] font-bold text-xs sm:text-sm transition-colors whitespace-nowrap"
                  >
                    <span>Read or Write a Review on Google</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('/reviews');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-4 py-3 rounded-lg border border-slate-700 hover:bg-slate-800 text-xs font-semibold text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    View Verification Hub
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {GBP_VERIFIED_REVIEWS_SLOTS.map((slot) => (
                  <div
                    key={slot.id}
                    className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-[11px] font-mono text-[#F59E0B] mb-2">{slot.syncLabel}</p>
                      <h4 className="text-sm font-bold text-white mb-1.5">{slot.serviceContext}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {slot.verificationNote}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-800">
                      <a
                        href={BRAND_CONFIG.gbpReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#F59E0B] hover:underline"
                      >
                        <span>Open on Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* I. HOMEPAGE FAQs ACCORDION (Honest, Accurate UAE Answers) */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-slate-500 mb-1">
              Clear Guidance on Owner Clearances & UAE Regulations
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Frequently Asked Questions About Selling a Scrap Car in the UAE
            </h2>
          </div>

          <div className="space-y-3">
            {HOMEPAGE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-bold text-sm sm:text-base text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0F172A]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
