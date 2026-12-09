import React, { useState } from 'react';
import {
  MessageCircle,
  PhoneCall,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  SERVICE_PAGES,
  ServicePageData,
  buildWhatsAppUrl,
} from '../data/siteData';
import { QuoteFormCard } from '../components/QuoteFormCard';
import { MediaContainer } from '../components/MediaContainer';

interface ServicePageProps {
  service: ServicePageData;
  onNavigate: (path: string) => void;
  onQuoteChange: (state: {
    emirate: string;
    makeModel: string;
    year: string;
    condition: string;
  }) => void;
}

export const ServicePage: React.FC<ServicePageProps> = ({
  service,
  onNavigate,
  onQuoteChange,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const whatsappHref = buildWhatsAppUrl({
    condition: service.defaultCondition,
  });

  return (
    <div>
      {/* Service Page Switcher Subbar */}
      <div className="bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-semibold text-slate-500 whitespace-nowrap mr-1">
            Specialized Services:
          </span>
          {Object.values(SERVICE_PAGES).map((s) => {
            const active = s.slug === service.slug;
            return (
              <button
                key={s.slug}
                type="button"
                onClick={() => {
                  onNavigate(s.slug);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-200/70 border border-slate-200'
                }`}
              >
                {s.navLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Service Hero (2-Column Split) */}
      <section className="bg-[#0F172A] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs sm:text-sm font-semibold text-[#F59E0B]">
                  {service.heroBadge}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.14]">
                  {service.h1}
                </h1>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  {service.subheadline}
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
                    <span>Send Photos on WhatsApp</span>
                  </a>

                  <a
                    href={BRAND_CONFIG.phoneHref}
                    data-event="call_click"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm transition-colors whitespace-nowrap"
                  >
                    <PhoneCall className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    <span>Call Now: {BRAND_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                <MediaContainer
                  src={service.heroImage}
                  alt={service.shortTitle}
                  aspectRatio="16:9"
                  caption={service.heroImageCaption}
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <QuoteFormCard
                defaultCondition={service.defaultCondition}
                onQuoteChange={onQuoteChange}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Specific Copy & What We Buy List */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-slate-500">
                HQ: {BRAND_CONFIG.address} • Free Pickup Across All 7 Emirates
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                {service.introHeading}
              </h2>
              {service.introParagraphs.map((para, i) => (
                <p key={i} className="text-base text-slate-700 leading-relaxed">
                  {para}
                </p>
              ))}

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {service.processHighlights.map((ph) => (
                  <div
                    key={ph.step}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                  >
                    <div className="font-mono text-xs font-bold text-slate-500">
                      STEP {ph.step}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mt-1.5 mb-1">
                      {ph.step}. {ph.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{ph.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-4">
                <h3 className="text-lg font-bold text-slate-900">
                  Vehicles Accepted Under This Service
                </h3>
                <ul className="space-y-3">
                  {service.whatWeBuyList.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-slate-200 text-xs text-slate-500 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-slate-800 shrink-0" />
                  <span>Fair, Transparent Market Valuation • Zero Hidden Towing Charges</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Owner Document & Clearance Checklist */}
      <section className="py-14 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-semibold text-slate-500 mb-1">
              Step-by-Step RTA Deregistration Guidance
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Owner Checklist for {service.shortTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.ownerChecklist.map((check, idx) => (
              <div key={check.title} className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="text-xs font-mono font-bold text-slate-500 mb-2">
                  Checklist 0{idx + 1}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1.5">{check.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{check.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service-Specific FAQs */}
      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 mb-6">
            Frequently Asked Questions: {service.shortTitle}
          </h2>
          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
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

          <div className="mt-10 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                onNavigate('/how-it-works');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-[#F59E0B] cursor-pointer"
            >
              <span>Read Full RTA & MOI Deregistration Guide</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                onNavigate('/recent-purchases');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-[#F59E0B] cursor-pointer"
            >
              <span>View Real Purchased Cars Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
