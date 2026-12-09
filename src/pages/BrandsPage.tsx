import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, MessageCircle, Wrench } from 'lucide-react';
import {
  BRAND_PAGES,
  BRAND_CONFIG,
  BrandPageData,
  buildWhatsAppUrl,
} from '../data/siteData';
import { QuoteFormCard } from '../components/QuoteFormCard';
import { MediaContainer } from '../components/MediaContainer';

interface BrandsPageProps {
  selectedBrandSlug?: string;
  onNavigate: (path: string) => void;
  onQuoteChange: (state: {
    emirate: string;
    makeModel: string;
    year: string;
    condition: string;
  }) => void;
}

export const BrandsPage: React.FC<BrandsPageProps> = ({
  selectedBrandSlug,
  onNavigate,
  onQuoteChange,
}) => {
  const initialBrand =
    BRAND_PAGES.find((b) => b.slug === selectedBrandSlug) || BRAND_PAGES[0];

  const [activeBrand, setActiveBrand] = useState<BrandPageData>(initialBrand);

  const selectBrand = (brand: BrandPageData) => {
    setActiveBrand(brand);
    onNavigate(`/brands/${brand.slug}`);
  };

  const whatsappHref = buildWhatsAppUrl({
    makeModel: activeBrand.brandName,
  });

  return (
    <div>
      {/* Hero & Brand Selector */}
      <section className="bg-[#0F172A] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-8">
            <p className="text-xs sm:text-sm font-semibold text-[#F59E0B]">
              Sharjah Industrial Area 10 Dismantling & Spare-Parts Hub
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Car Brands We Buy: How UAE Spare-Parts Demand Increases Your Payout
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Unlike generic scrap metal yards that only weigh iron by the ton, our Industrial Area
              10 team evaluates high-demand reusable components across Toyota, Nissan, Lexus, Range
              Rover, Mitsubishi, Honda, Ford, and Mercedes-Benz.
            </p>
          </div>

          {/* Interactive 8-Brand Segmented Selector (Functional Buttons) */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {BRAND_PAGES.map((brand) => {
              const isSelected = brand.slug === activeBrand.slug;
              return (
                <button
                  key={brand.slug}
                  type="button"
                  onClick={() => selectBrand(brand)}
                  className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#F59E0B] text-[#0F172A]'
                      : 'bg-slate-800/90 text-slate-200 hover:bg-slate-700 border border-slate-700'
                  }`}
                >
                  {brand.brandName}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Brand Detailed Spotlight + Quote Form */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Selected Make Details */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {activeBrand.originTag} · {activeBrand.partsDemandLevel}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
                  Sell Your Scrap, Damaged or Non-Running {activeBrand.brandName} in the UAE
                </h2>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-200">
                <MediaContainer
                  src={activeBrand.featuredImage}
                  alt={`Purchased ${activeBrand.brandName} vehicle`}
                  aspectRatio="16:9"
                  caption={activeBrand.featuredCaption}
                />
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-900">
                  Why {activeBrand.brandName} Vehicles Command Strong Offers in Sharjah Industrial
                  Area 10
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {activeBrand.whyHighPayout}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                  <h4 className="text-sm font-bold text-slate-900 mb-3">
                    {activeBrand.brandName} Models We Buy Daily
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {activeBrand.popularModels.map((model) => (
                      <li key={model} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                        <span>
                          {activeBrand.brandName} {model}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                  <h4 className="text-sm font-bold text-slate-900 mb-3">
                    Key Valuation Drivers for {activeBrand.brandName}
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {activeBrand.valuationFactors.map((vf) => (
                      <li key={vf} className="flex items-start gap-2">
                        <Wrench className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
                        <span>{vf}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h4 className="text-sm font-bold text-slate-900 mb-2">
                  Common Reasons UAE Owners Sell Their {activeBrand.brandName} to Us
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                  {activeBrand.commonScrapReasons.map((reason) => (
                    <li key={reason}>• {reason}</li>
                  ))}
                </ul>
                <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    HQ: {BRAND_CONFIG.address}
                  </span>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-event="whatsapp_click"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16A34A] hover:underline"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Photos of Your {activeBrand.brandName}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Pre-filled Quote Form for Selected Brand */}
            <div className="lg:col-span-5">
              <QuoteFormCard
                defaultMakeModel={activeBrand.brandName}
                onQuoteChange={onQuoteChange}
              />
            </div>
          </div>
        </div>
      </section>

      {/* All 8 Makes Overview Directory Grid */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 mb-6">
            All 8 High-Demand Car Brands & Spare-Parts Valuation Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BRAND_PAGES.map((b) => (
              <div
                key={b.slug}
                onClick={() => {
                  selectBrand(b);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`rounded-xl border p-5 cursor-pointer transition-colors flex flex-col justify-between ${
                  b.slug === activeBrand.slug
                    ? 'bg-[#0F172A] text-white border-slate-800'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                }`}
              >
                <div>
                  <p
                    className={`text-xs mb-1 ${
                      b.slug === activeBrand.slug ? 'text-[#F59E0B]' : 'text-slate-500'
                    }`}
                  >
                    {b.partsDemandLevel}
                  </p>
                  <h3 className="text-lg font-bold">{b.brandName} Scrap Buyers</h3>
                  <p
                    className={`text-xs mt-2 leading-relaxed ${
                      b.slug === activeBrand.slug ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    Models: {b.popularModels.slice(0, 3).join(', ')}
                  </p>
                </div>

                <div
                  className={`mt-4 pt-3 border-t flex items-center justify-between text-xs font-bold ${
                    b.slug === activeBrand.slug
                      ? 'border-slate-800 text-[#F59E0B]'
                      : 'border-slate-100 text-slate-900'
                  }`}
                >
                  <span>View {b.brandName} Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
