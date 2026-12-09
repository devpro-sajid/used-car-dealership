import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  PhoneCall,
  MessageCircle,
  Clock,
  Mail,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  FileText,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  RECENT_PURCHASES,
  GBP_VERIFIED_REVIEWS_SLOTS,
  BLOG_ARTICLES,
  BlogArticle,
  buildWhatsAppUrl,
} from '../data/siteData';
import { QuoteFormCard } from '../components/QuoteFormCard';
import { MediaContainer } from '../components/MediaContainer';

interface SharedPageProps {
  onNavigate: (path: string) => void;
  onQuoteChange: (state: {
    emirate: string;
    makeModel: string;
    year: string;
    condition: string;
  }) => void;
}

/* ============================================================================
   1. /how-it-works — Full How It Works & RTA Deregistration Guide
============================================================================ */
export const HowItWorksPage: React.FC<SharedPageProps> = ({ onNavigate, onQuoteChange }) => {
  const readyChecklist = [
    {
      title: '1. Original Emirates ID',
      description:
        'The registered vehicle owner must present a valid Emirates ID (or notarized Power of Attorney if selling on behalf of a relative or company).',
    },
    {
      title: '2. Mulkiya (Vehicle Registration Card)',
      description:
        'Current or expired physical Mulkiya card, or digital registration card available in the RTA Dubai Drive, MOI UAE, or TAMM Abu Dhabi app.',
    },
    {
      title: '3. Settlement of Traffic Fines & Salik',
      description:
        'All unpaid police traffic fines and negative Salik/Darb toll balances must be settled by the owner with the traffic authority before plate cancellation.',
    },
    {
      title: '4. Bank Auto-Loan Mortgage Release (If Financed)',
      description:
        'If the car was purchased under bank finance, the loan must be cleared and the bank must issue an electronic NOC / mortgage release in the RTA/MOI system.',
    },
    {
      title: '5. Both Physical Number Plates',
      description:
        'Our recovery driver unscrews the front and rear metal number plates upon pickup so you can hand them in at RTA/Tasjeel/Traffic Department for deregistration.',
    },
    {
      title: '6. Remove Personal Items & Toll Tags',
      description:
        'Clear out your glovebox, trunk, gate passes, and peel off your windshield Salik tag before our flatbed truck loads the vehicle.',
    },
  ];

  return (
    <div>
      <section className="bg-[#0F172A] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#F59E0B]">
              Step-by-Step RTA Deregistration Guidance • Clear Owner Checklist
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              How It Works & Complete UAE RTA Deregistration Guide
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              From sending your car photos on WhatsApp to free flatbed pickup, instant on-the-spot
              payment, and surrendering your number plates—here is the exact, transparent process.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 mb-3">
                  The 4-Step Vehicle Sale & Recovery Process
                </h2>
                <p className="text-sm text-slate-600">
                  Coordinated directly from our verified headquarters at {BRAND_CONFIG.address}.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    step: 'Step 01',
                    title: 'Share Car Details & Photos',
                    detail:
                      'Send your car’s make, model, year, Emirate, condition, and 3–4 clear photos via our online quote form or WhatsApp. You do not need to clean or repair the vehicle.',
                  },
                  {
                    step: 'Step 02',
                    title: 'Receive a Transparent Offer',
                    detail:
                      'Our Sharjah Industrial Area 10 specialist team evaluates your vehicle’s curb weight and reusable spare-parts demand to give you a clear offer with zero hidden towing deductions.',
                  },
                  {
                    step: 'Step 03',
                    title: 'Free Pickup & Instant Payment',
                    detail:
                      'Our flatbed or winch recovery truck arrives at your home, basement, or workshop across any of the 7 Emirates. After a quick visual check matching your photos, we pay you immediately via cash or bank transfer.',
                  },
                  {
                    step: 'Step 04',
                    title: 'RTA Deregistration Support',
                    detail:
                      'Our driver removes both number plates and provides purchase paperwork. We walk you through the exact clearances and plate surrender steps to cancel your Mulkiya.',
                  },
                ].map((s) => (
                  <div
                    key={s.step}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                  >
                    <div className="font-mono text-xs font-bold text-slate-500 uppercase">
                      {s.step}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mt-1.5 mb-1">{s.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{s.detail}</p>
                  </div>
                ))}
              </div>

              {/* Visual "What to Keep Ready" Checklist */}
              <div className="pt-4">
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 mb-2">
                  Visual Checklist: What to Keep Ready Before Pickup & Deregistration
                </h2>
                <p className="text-sm text-slate-600 mb-6">
                  Clear Guidance on Owner Clearances (Traffic Fines, Salik, Bank Mortgage &
                  Insurance):
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {readyChecklist.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200 bg-white p-5 space-y-2"
                    >
                      <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                        <span>{item.title}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <QuoteFormCard onQuoteChange={onQuoteChange} />

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-xs text-slate-600 space-y-2">
                <p className="font-bold text-slate-900">Need Help With a Specific Situation?</p>
                <p>
                  Whether your car has Dubai plates parked in Sharjah, an expired Mulkiya from 3
                  years ago, or is sitting disassembled at an Al Quoz or Industrial Area workshop,
                  call or WhatsApp our team at{' '}
                  <strong className="font-mono text-slate-900">{BRAND_CONFIG.phoneDisplay}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/blog')}
                  className="inline-flex items-center gap-1 font-bold text-slate-900 hover:underline pt-1 cursor-pointer"
                >
                  <span>Read Detailed UAE Scrapping Articles</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   2. /recent-purchases — Filterable Real Purchases Gallery
============================================================================ */
export const RecentPurchasesPage: React.FC<SharedPageProps> = ({ onQuoteChange }) => {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | 'Scrap' | 'Accident' | 'SUV/4x4' | 'Sedan'
  >('All');

  const categories: ('All' | 'Scrap' | 'Accident' | 'SUV/4x4' | 'Sedan')[] = [
    'All',
    'Scrap',
    'Accident',
    'SUV/4x4',
    'Sedan',
  ];

  const filteredCars =
    selectedCategory === 'All'
      ? RECENT_PURCHASES
      : RECENT_PURCHASES.filter((car) => car.category === selectedCategory);

  return (
    <div>
      <section className="bg-[#0F172A] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#F59E0B]">
              100% Real Vehicles Purchased by SellMyCarScrap • Number Plates Masked
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Recent Scrap, Accident & Non-Running Cars Purchased Across the UAE
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Browse real photos from our recovery trucks and our facility at{' '}
              {BRAND_CONFIG.address}. All vehicle registration plates are blurred or masked to
              protect previous owner privacy.
            </p>
          </div>

          {/* Interactive Filter Controls (Functional Buttons) */}
          <div className="flex flex-wrap items-center gap-2 mt-8">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              const count =
                cat === 'All'
                  ? RECENT_PURCHASES.length
                  : RECENT_PURCHASES.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#F59E0B] text-[#0F172A]'
                      : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {filteredCars.map((car) => (
              <article
                key={car.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <MediaContainer
                  src={car.image}
                  alt={`${car.title} purchased in ${car.emirate}`}
                  aspectRatio="4:3"
                  plateMaskPosition={car.plateMaskPosition}
                />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1.5">
                      <span>{car.emirate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{car.area}</span>
                      <span aria-hidden="true">·</span>
                      <span>{car.category}</span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900">{car.title}</h2>
                    <p className="text-xs font-semibold text-slate-700 mt-1">
                      Condition: {car.conditionTag}
                    </p>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{car.summary}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="font-medium text-emerald-700">{car.towingType}</span>
                    <span>Plate Privacy Masked</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            <QuoteFormCard onQuoteChange={onQuoteChange} />
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   3. /reviews — Verified Google Business Profile Review Showcase (Audit Fix 5)
============================================================================ */
export const ReviewsPage: React.FC<SharedPageProps> = ({ onQuoteChange }) => {
  return (
    <div>
      <section className="bg-[#0F172A] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#F59E0B]">
              Zero Fake Testimonials • Direct Google Business Profile Verification
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Verified Google Business Profile Reviews & Yard Proof
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              We believe in 100% transparency. Instead of publishing unverified website quotes, we
              connect you directly to our official Google Business Profile for{' '}
              <strong>{BRAND_CONFIG.address}</strong>.
            </p>

            <div className="pt-2">
              <a
                href={BRAND_CONFIG.gbpReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#F59E0B] hover:bg-amber-400 text-[#0F172A] font-bold text-sm transition-colors whitespace-nowrap"
              >
                <span>Write or Read Reviews on Google Business Profile</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 mb-2">
                  Live Google Business Profile Review Sync Slots
                </h2>
                <p className="text-sm text-slate-600">
                  Official GBP Review Link:{' '}
                  <a
                    href={BRAND_CONFIG.gbpReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-slate-900 underline"
                  >
                    {BRAND_CONFIG.gbpReviewUrl}
                  </a>
                </p>
              </div>

              <div className="space-y-4">
                {GBP_VERIFIED_REVIEWS_SLOTS.map((slot) => (
                  <div
                    key={slot.id}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-slate-800">
                        {slot.syncLabel}
                      </span>
                      <span>Coverage: {slot.emirate}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{slot.serviceContext}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {slot.verificationNote}
                    </p>
                    <p className="text-xs text-slate-500">{slot.promptText}</p>
                    <div className="pt-2">
                      <a
                        href={BRAND_CONFIG.gbpReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-[#F59E0B]"
                      >
                        <span>Verify on Google Maps ({BRAND_CONFIG.brandName})</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Google Business Profile Photos Preview */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Real Photos From Our Google Business Profile & Sharjah Yard
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl overflow-hidden border border-slate-200">
                    <MediaContainer
                      src="/assets/aistudio/Sell-my-Car-yard_c7de6752.webp"
                      alt="SellMyCarScrap Industrial Area 10 Sharjah Yard"
                      aspectRatio="16:9"
                      caption="Industrial Area 10, Sharjah Dismantling & Scrap Yard"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden border border-slate-200">
                    <MediaContainer
                      src="/assets/aistudio/imgi_7_thumbnail_6e8592b9.jpg"
                      alt="SellMyCarScrap Yard Gate and Recovery Truck on 27 Street"
                      aspectRatio="16:9"
                      caption="27 Street, Industrial Area 10, Sharjah Yard Entrance"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <QuoteFormCard onQuoteChange={onQuoteChange} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   4. /about-us — Company Story in Sharjah Industrial Area 10, Fleet & Licence
============================================================================ */
export const AboutUsPage: React.FC<SharedPageProps> = ({ onQuoteChange }) => {
  return (
    <div>
      <section className="bg-[#0F172A] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#F59E0B]">
              Headquartered at 27 Street, Industrial Area 10, Sharjah • {BRAND_CONFIG.tradeLicence}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              About SellMyCarScrap: Direct UAE Scrap & Damaged Car Buyers
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              We are a specialized scrap, damaged, and accident car buyer—not a traditional used-car
              showroom or an anonymous online lead broker.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                  Our Story in Industrial Area 10, Sharjah
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">
                  Industrial Area 10 in Sharjah is the heart of the UAE’s automotive recycling,
                  dismantling, and used spare-parts ecosystem. SellMyCarScrap was built to give
                  private car owners and fleet managers across all 7 Emirates a direct, transparent
                  way to sell end-of-life, collision-damaged, non-running, and expired-Mulkiya
                  vehicles directly to a licensed Sharjah yard.
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  Instead of dealing with middlemen who haggle at your doorstep or charge hidden
                  recovery fees, our team provides fast photo-based valuations, dispatches our own
                  flatbed recovery trucks for free, pays on the spot, and guides every owner
                  honestly through RTA or MOI deregistration.
                </p>
              </div>

              {/* Verified Business & Trade Licence Block (Audit Fix 1) */}
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <ShieldCheck className="w-5 h-5 text-[#0F172A]" />
                  <span>Verified Business & Trade Licence Details</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700 pt-1">
                  <div>
                    <span className="text-slate-500 block">Brand Name:</span>
                    <strong className="text-slate-900">{BRAND_CONFIG.brandName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Primary Business Category:</span>
                    <strong className="text-slate-900">{BRAND_CONFIG.primaryCategory}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Trade Licence Slot:</span>
                    <strong className="text-slate-900">{BRAND_CONFIG.tradeLicence}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Verified Yard Address:</span>
                    <strong className="text-slate-900">{BRAND_CONFIG.address}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Official Domain & Email:</span>
                    <strong className="text-slate-900">
                      {BRAND_CONFIG.domain} | {BRAND_CONFIG.email}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Operating Hours:</span>
                    <strong className="text-slate-900">{BRAND_CONFIG.hours}</strong>
                  </div>
                </div>
              </div>

              {/* Yard & Recovery Fleet Gallery */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">
                  Our Sharjah Yard & Flatbed Recovery Fleet Gallery
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl overflow-hidden border border-slate-200">
                    <MediaContainer
                      src="/assets/aistudio/Sell-my-Car-yard_c7de6752.webp"
                      alt="Sharjah Industrial Area 10 dismantling yard"
                      aspectRatio="16:9"
                      caption="Dismantling & Parts Recovery at Industrial Area 10, Sharjah"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden border border-slate-200">
                    <MediaContainer
                      src="/assets/aistudio/hero-tow-truck-explorer_38328f8a.webp"
                      alt="Flatbed recovery truck loading Ford Explorer"
                      aspectRatio="16:9"
                      caption="24/7 Flatbed Recovery Dispatch Across All 7 Emirates"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden border border-slate-200">
                    <MediaContainer
                      src="/assets/aistudio/imgi_7_thumbnail_6e8592b9.jpg"
                      alt="Yard entrance on 27 Street Industrial Area 10 Sharjah"
                      aspectRatio="16:9"
                      caption="Our Yard Gate at 27 Street, Industrial Area 10, Sharjah"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden border border-slate-200">
                    <MediaContainer
                      src="/assets/aistudio/ford-explorer-tow-truck_544ba8a5.webp"
                      alt="Recovery truck flatbed loading"
                      aspectRatio="16:9"
                      caption="Free Doorstep, Workshop & Basement Winch Extraction"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <QuoteFormCard onQuoteChange={onQuoteChange} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   5. /blog — UAE Car Scrapping Guides with Full Readable Article Views
============================================================================ */
export const BlogPage: React.FC<
  SharedPageProps & {
    selectedArticleSlug?: string;
  }
> = ({ selectedArticleSlug, onNavigate, onQuoteChange }) => {
  const activeArticle: BlogArticle | undefined = selectedArticleSlug
    ? BLOG_ARTICLES.find((a) => a.slug === selectedArticleSlug)
    : undefined;

  if (activeArticle) {
    return (
      <div>
        <section className="bg-[#0F172A] text-white py-12 border-b border-slate-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('/blog')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F59E0B] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All UAE Car Scrapping Guides</span>
            </button>

            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span>{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.updatedDate}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              {activeArticle.title}
            </h1>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <article className="lg:col-span-7 space-y-8">
                <div className="rounded-xl overflow-hidden border border-slate-200">
                  <MediaContainer
                    src={activeArticle.heroImage}
                    alt={activeArticle.title}
                    aspectRatio="16:9"
                  />
                </div>

                {/* Key Takeaways Box */}
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-3">
                  <h2 className="text-base font-bold text-slate-900">Key UAE Owner Takeaways</h2>
                  <ul className="space-y-2">
                    {activeArticle.keyTakeaways.map((kt) => (
                      <li key={kt} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                        <span>{kt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Article Sections */}
                <div className="space-y-8">
                  {activeArticle.sections.map((sec) => (
                    <div key={sec.heading} className="space-y-3">
                      <h2 className="text-xl font-bold text-slate-900">{sec.heading}</h2>
                      {sec.paragraphs.map((p, i) => (
                        <p key={i} className="text-base text-slate-700 leading-relaxed">
                          {p}
                        </p>
                      ))}
                      {sec.checklist && (
                        <ul className="space-y-2 pt-2 pl-1">
                          {sec.checklist.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-200"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </article>

              <aside className="lg:col-span-5 space-y-6">
                <QuoteFormCard onQuoteChange={onQuoteChange} />

                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">More UAE Scrapping Guides</h3>
                  <div className="space-y-2.5">
                    {BLOG_ARTICLES.filter((a) => a.slug !== activeArticle.slug).map((other) => (
                      <button
                        key={other.slug}
                        type="button"
                        onClick={() => {
                          onNavigate(`/blog/${other.slug}`);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full text-left p-3 rounded-lg bg-white border border-slate-200 hover:border-slate-400 transition-colors cursor-pointer"
                      >
                        <p className="text-xs text-slate-500">{other.readTime}</p>
                        <p className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                          {other.title}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-[#0F172A] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#F59E0B]">
              Practical UAE Vehicle Deregistration & Valuation Guides
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              UAE Car Scrapping, Expired Mulkiya & RTA Deregistration Guides
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Honest, accurate answers on scrapping a vehicle in Sharjah, Dubai, and across all 7
              Emirates—written by our Industrial Area 10 valuation specialists.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.slug}
                onClick={() => {
                  onNavigate(`/blog/${article.slug}`);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-slate-400 transition-colors cursor-pointer flex flex-col"
              >
                <MediaContainer
                  src={article.heroImage}
                  alt={article.title}
                  aspectRatio="16:9"
                  imgClassName="group-hover:scale-[1.02]"
                />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
                      <FileText className="w-3.5 h-3.5 text-slate-700" />
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900">{article.title}</h2>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-900">
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-4 h-4 text-[#F59E0B] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   6. /contact — Sharjah Industrial Area 10 Address, Map Card & Full Quote Form
============================================================================ */
export const ContactPage: React.FC<SharedPageProps> = ({ onQuoteChange }) => {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <div>
      <section className="bg-[#0F172A] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#F59E0B]">
              Single Verified UAE Headquarters • 24/7 Towing Dispatch Available
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Contact SellMyCarScrap in Industrial Area 10, Sharjah
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Send your vehicle photos on WhatsApp, call our valuation desk, or visit our main yard
              at {BRAND_CONFIG.address}.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Verified NAP, Direct Action Buttons & Map Card */}
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="whatsapp_click"
                  className="rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white p-5 flex items-center gap-3.5 transition-colors"
                >
                  <MessageCircle className="w-7 h-7 shrink-0" />
                  <div>
                    <p className="text-xs text-emerald-100">Fastest Photo Valuation</p>
                    <p className="text-base font-bold">WhatsApp: {BRAND_CONFIG.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={BRAND_CONFIG.phoneHref}
                  data-event="call_click"
                  className="rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white p-5 flex items-center gap-3.5 transition-colors"
                >
                  <PhoneCall className="w-7 h-7 text-[#F59E0B] shrink-0" />
                  <div>
                    <p className="text-xs text-slate-300">Direct Dispatch & Valuation Desk</p>
                    <p className="text-base font-bold">Call: {BRAND_CONFIG.phoneDisplay}</p>
                  </div>
                </a>
              </div>

              {/* Unified NAP Details Card */}
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-4">
                <h2 className="text-xl font-bold text-slate-900">
                  Verified Business Information (Unified NAP)
                </h2>

                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs text-slate-500 block">
                        Single Verified Yard & Office Address
                      </span>
                      <strong className="text-slate-900">{BRAND_CONFIG.address}</strong>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs text-slate-500 block">Operating Hours</span>
                      <strong className="text-slate-900">{BRAND_CONFIG.hours}</strong>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs text-slate-500 block">Official Email & Domain</span>
                      <strong className="text-slate-900">
                        {BRAND_CONFIG.email} • {BRAND_CONFIG.domain}
                      </strong>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs text-slate-500 block">
                        Business Category & Trade Licence
                      </span>
                      <strong className="text-slate-900">
                        {BRAND_CONFIG.primaryCategory} • {BRAND_CONFIG.tradeLicence}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sharjah Industrial Area 10 Map & Yard Visual Card */}
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                <div className="grid grid-cols-1 sm:grid-cols-2">
                  <MediaContainer
                    src="/assets/aistudio/imgi_37_thumbnail_b099678f.jpg"
                    alt="27 Street Industrial Area 10 Sharjah Yard Street View"
                    aspectRatio="4:3"
                  />
                  <div className="p-6 flex flex-col justify-between bg-slate-900 text-white">
                    <div className="space-y-2">
                      <p className="text-xs font-mono text-[#F59E0B]">GOOGLE MAPS HUB</p>
                      <h3 className="text-lg font-bold">27 Street, Industrial Area 10, Sharjah</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Easy access from Sheikh Mohammed Bin Zayed Road (E311), Maliha Road, and
                        Al Khan / Industrial Area corridors. Free flatbed recovery dispatched to all
                        7 Emirates.
                      </p>
                    </div>
                    <div className="pt-4">
                      <a
                        href={BRAND_CONFIG.gbpReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F59E0B] hover:underline"
                      >
                        <span>View Our Listing on Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Full Quote Form */}
            <div className="lg:col-span-5">
              <QuoteFormCard onQuoteChange={onQuoteChange} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
