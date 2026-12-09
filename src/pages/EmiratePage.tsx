import React, { useState } from 'react';
import {
  MapPin,
  MessageCircle,
  PhoneCall,
  CheckCircle2,
  ChevronDown,
  Truck,
  Building2,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  EMIRATE_PAGES,
  EmiratePageData,
  RECENT_PURCHASES,
  buildWhatsAppUrl,
} from '../data/siteData';
import { QuoteFormCard } from '../components/QuoteFormCard';
import { MediaContainer } from '../components/MediaContainer';

interface EmiratePageProps {
  emirateData: EmiratePageData;
  onNavigate: (path: string) => void;
  onQuoteChange: (state: {
    emirate: string;
    makeModel: string;
    year: string;
    condition: string;
  }) => void;
}

export const EmiratePage: React.FC<EmiratePageProps> = ({
  emirateData,
  onNavigate,
  onQuoteChange,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const whatsappHref = buildWhatsAppUrl({
    emirate: emirateData.emirateName,
  });

  const matchingPurchases = RECENT_PURCHASES.filter((item) =>
    emirateData.recentLocalPurchases.includes(item.id)
  );

  return (
    <div>
      {/* 7 Emirates Quick Switcher Bar */}
      <div className="bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-semibold text-slate-500 whitespace-nowrap mr-1">
            7 Emirates Coverage:
          </span>
          {Object.values(EMIRATE_PAGES).map((em) => {
            const active = em.slug === emirateData.slug;
            return (
              <button
                key={em.slug}
                type="button"
                onClick={() => {
                  onNavigate(em.slug);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-200/70 border border-slate-200'
                }`}
              >
                {em.emirateName} {em.isHQ ? '(HQ)' : ''}
              </button>
            );
          })}
        </div>
      </div>

      {/* Emirate Hero Section */}
      <section className="bg-[#0F172A] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs sm:text-sm font-semibold text-[#F59E0B]">
                  {emirateData.heroBadge} • {emirateData.dispatchWindow}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.14]">
                  {emirateData.h1}
                </h1>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  {emirateData.subheadline}
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-event="whatsapp_click"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#16A34A] hover:bg-emerald-600 text-white font-bold text-sm transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>WhatsApp {emirateData.emirateName} Valuation Desk</span>
                  </a>

                  <a
                    href={BRAND_CONFIG.phoneHref}
                    data-event="call_click"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm transition-colors whitespace-nowrap"
                  >
                    <PhoneCall className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    <span>Call Dispatch: {BRAND_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                <MediaContainer
                  src={emirateData.heroImage}
                  alt={`Scrap and damaged car recovery in ${emirateData.emirateName}`}
                  aspectRatio="16:9"
                  caption={`Free Flatbed Recovery in ${emirateData.emirateName} • Dispatched from 27 Street, Industrial Area 10, Sharjah`}
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <QuoteFormCard
                defaultEmirate={emirateData.emirateName}
                onQuoteChange={onQuoteChange}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Local Neighborhood Coverage & Pickup Logistics */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-semibold text-slate-500">
                Verified Central Facility: {BRAND_CONFIG.address}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                {emirateData.pickupLogisticsHeading}
              </h2>
              {emirateData.pickupLogisticsCopy.map((para, i) => (
                <p key={i} className="text-base text-slate-700 leading-relaxed">
                  {para}
                </p>
              ))}

              {/* RTA / MOI Local Deregistration Note */}
              <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                <h3 className="text-sm font-bold text-slate-900 mb-1.5">
                  Step-by-Step RTA & Traffic Authority Deregistration in {emirateData.emirateName}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {emirateData.rtaAndAuthorityNote}
                </p>
              </div>

              {/* Single Verified Address Notice (Audit Fix 1) */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 flex items-start gap-3">
                <Building2 className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-600 space-y-1">
                  <p className="font-bold text-slate-900">
                    Single Verified UAE Facility & Yard Address
                  </p>
                  <p>
                    All {emirateData.emirateName} vehicle collections are dispatched from and
                    processed at our headquarters: <strong>{BRAND_CONFIG.address}</strong> (
                    {BRAND_CONFIG.hours}).
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">
                    {emirateData.emirateName} Areas Covered
                  </h3>
                  <Truck className="w-5 h-5 text-slate-700" />
                </div>
                <p className="text-xs text-slate-600">
                  Free flatbed & winch pickup from residential towers, villas, roadside breakdowns,
                  and industrial workshops across:
                </p>
                <ul className="space-y-2.5">
                  {emirateData.localAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2.5 text-sm text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Purchased Vehicles in / near this Emirate */}
      {matchingPurchases.length > 0 && (
        <section className="py-14 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <p className="text-xs font-semibold text-slate-500 mb-1">
                Real Recovery Proof • Number Plates Blurred/Masked
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Recent Cars Purchased & Recovered in {emirateData.emirateName}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchingPurchases.map((car) => (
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
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-700" />
                        <span>
                          {car.emirate} ({car.area})
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{car.title}</h3>
                      <p className="text-xs font-semibold text-slate-700 mt-0.5">
                        {car.conditionTag}
                      </p>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">{car.summary}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Emirate-Specific FAQs */}
      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 mb-6">
            {emirateData.emirateName} Car Scrapping & Pickup FAQs
          </h2>
          <div className="space-y-3">
            {emirateData.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-bold text-sm sm:text-base text-slate-900 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70">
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
