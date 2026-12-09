import React, { useState, useEffect } from 'react';
import { Upload, X, CheckCircle2, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react';
import {
  BRAND_CONFIG,
  EMIRATES_LIST,
  CAR_CONDITIONS,
  buildWhatsAppUrl,
} from '../data/siteData';

interface QuoteFormCardProps {
  defaultEmirate?: string;
  defaultCondition?: string;
  defaultMakeModel?: string;
  onQuoteChange?: (state: {
    emirate: string;
    makeModel: string;
    year: string;
    condition: string;
  }) => void;
  compact?: boolean;
}

interface UploadedPhoto {
  id: string;
  name: string;
  url: string;
}

export const QuoteFormCard: React.FC<QuoteFormCardProps> = ({
  defaultEmirate = 'Sharjah',
  defaultCondition = 'Scrap Car',
  defaultMakeModel = '',
  onQuoteChange,
}) => {
  const [emirate, setEmirate] = useState<string>(defaultEmirate);
  const [makeModel, setMakeModel] = useState<string>(defaultMakeModel);
  const [year, setYear] = useState<string>('2012');
  const [condition, setCondition] = useState<string>(defaultCondition);
  const [phone, setPhone] = useState<string>('');
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setEmirate(defaultEmirate);
  }, [defaultEmirate]);

  useEffect(() => {
    setCondition(defaultCondition);
  }, [defaultCondition]);

  useEffect(() => {
    if (defaultMakeModel) {
      setMakeModel(defaultMakeModel);
    }
  }, [defaultMakeModel]);

  useEffect(() => {
    onQuoteChange?.({ emirate, makeModel, year, condition });
  }, [emirate, makeModel, year, condition, onQuoteChange]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newPhotos: UploadedPhoto[] = Array.from(files)
      .slice(0, 4 - photos.length)
      .map((file) => ({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        url: URL.createObjectURL(file),
      }));

    setPhotos((prev) => [...prev, ...newPhotos].slice(0, 4));
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!makeModel.trim()) {
      setErrorMsg('Please enter your car make and model (e.g. Toyota Camry, Nissan Patrol).');
      return;
    }

    if (!phone.trim() || phone.trim().length < 7) {
      setErrorMsg('Please enter a valid UAE phone or WhatsApp number so we can send your quote.');
      return;
    }

    const randomCode = `SMCS-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(randomCode);
  };

  const dynamicWhatsAppHref = buildWhatsAppUrl({
    year,
    makeModel: makeModel || 'Car',
    emirate,
    condition,
  });

  const yearsList = Array.from({ length: 32 }, (_, idx) => String(2026 - idx));

  if (submittedRef) {
    return (
      <div
        id="quote-form-card"
        className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm text-slate-900"
      >
        <div className="flex items-center gap-3 text-emerald-700 mb-4">
          <CheckCircle2 className="w-7 h-7 shrink-0 text-[#16A34A]" />
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Valuation Request Logged • Ref #{submittedRef}
            </p>
            <h3 className="text-xl font-bold text-slate-900">
              Your Vehicle Details Are Ready for Instant Valuation
            </h3>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          Our Sharjah Industrial Area 10 specialist team reviews every vehicle manually for a fair,
          transparent market valuation. For the fastest response, tap below to send your pre-filled
          vehicle summary and photos directly to our valuation desk on WhatsApp.
        </p>

        <div className="bg-slate-50 rounded-lg border border-slate-200 p-4 mb-6 text-xs text-slate-700 space-y-1.5">
          <div className="flex justify-between">
            <span className="text-slate-500">Vehicle:</span>
            <span className="font-semibold text-slate-900">
              {year} {makeModel}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Pickup Location:</span>
            <span className="font-semibold text-slate-900">{emirate}, UAE (Free Flatbed Towing)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Condition:</span>
            <span className="font-semibold text-slate-900">{condition}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Contact Number:</span>
            <span className="font-mono font-semibold text-slate-900">{phone}</span>
          </div>
          {photos.length > 0 && (
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
              <span className="text-slate-500">Photos Selected:</span>
              <span className="font-semibold text-emerald-700">{photos.length} photo(s) ready</span>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <a
            href={dynamicWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            data-event="whatsapp_click"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#16A34A] hover:bg-emerald-700 text-white font-semibold text-sm transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Open WhatsApp with My Car Details</span>
          </a>

          <a
            href={BRAND_CONFIG.phoneHref}
            data-event="call_click"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-semibold text-sm transition-colors whitespace-nowrap"
          >
            <PhoneCall className="w-4 h-4 shrink-0" />
            <span>Call Valuation Desk: {BRAND_CONFIG.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="w-full text-center text-xs text-slate-500 hover:text-slate-800 pt-1 underline"
          >
            Edit vehicle details or submit another car
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="quote-form-card"
      className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 shadow-sm text-slate-900"
    >
      <div className="border-b border-slate-100 pb-4 mb-5">
        <div className="text-xs font-medium text-slate-500 mb-1">
          Fast Photo-Based Valuation by Our Specialist Team
        </div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          Request Your Free Scrap or Damaged Car Quote
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="quote-emirate"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Pickup Emirate *
            </label>
            <select
              id="quote-emirate"
              value={emirate}
              onChange={(e) => setEmirate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F172A]/15"
            >
              {EMIRATES_LIST.map((em) => (
                <option key={em} value={em}>
                  {em} {em === 'Sharjah' ? '(Industrial Area 10 HQ)' : '— Free Pickup'}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="quote-year" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Manufacturing Year *
            </label>
            <select
              id="quote-year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F172A]/15"
            >
              {yearsList.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
              <option value="Before 1995">Before 1995</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="quote-makemodel"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Car Make & Model *
            </label>
            <input
              id="quote-makemodel"
              type="text"
              value={makeModel}
              onChange={(e) => setMakeModel(e.target.value)}
              placeholder="e.g. Toyota RAV4, Nissan Sunny"
              required
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F172A]/15"
            />
          </div>

          <div>
            <label
              htmlFor="quote-condition"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Car Condition *
            </label>
            <select
              id="quote-condition"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F172A]/15"
            >
              {CAR_CONDITIONS.map((cond) => (
                <option key={cond} value={cond}>
                  {cond}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Photo Upload Dropzone with Image Preview */}
        <div>
          <span className="block text-xs font-semibold text-slate-700 mb-1.5">
            Car Photos (Optional — Helps Us Quote Faster)
          </span>
          <label
            htmlFor="quote-photo-upload"
            className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50/70 hover:bg-slate-100/80 px-4 py-3.5 cursor-pointer transition-colors text-center"
          >
            <Upload className="w-4 h-4 text-slate-500 mb-1" />
            <span className="text-xs font-medium text-slate-700">
              Click to attach up to 4 car photos (Exterior, Damage, or Mulkiya)
            </span>
            <span className="text-[11px] text-slate-500 mt-0.5">
              JPG, PNG, WEBP • Instant preview below
            </span>
            <input
              id="quote-photo-upload"
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoUpload}
              className="sr-only"
            />
          </label>

          {photos.length > 0 && (
            <div className="grid grid-cols-4 gap-2 mt-2.5">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="relative group aspect-square rounded-md overflow-hidden border border-slate-200 bg-slate-100"
                >
                  <img
                    src={photo.url}
                    alt={photo.name}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removePhoto(photo.id)}
                    aria-label={`Remove ${photo.name}`}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="quote-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            id="quote-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. +971 5X XXX XXXX"
            required
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 font-mono placeholder:font-sans placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F172A]/15"
          />
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700"
          >
            {errorMsg}
          </div>
        )}

        <div className="pt-1 space-y-2.5">
          <button
            type="submit"
            data-event="quote_form_submit"
            className="w-full py-3.5 px-5 rounded-lg bg-[#F59E0B] hover:bg-amber-400 text-[#0F172A] font-bold text-sm tracking-tight transition-colors shadow-xs cursor-pointer whitespace-nowrap"
          >
            Get My Free Quote
          </button>

          <a
            href={dynamicWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            data-event="whatsapp_click"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#16A34A] hover:bg-emerald-700 text-white font-semibold text-xs transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Or Send Pre-Filled Car Details on WhatsApp</span>
          </a>
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-slate-700 shrink-0" />
            Zero hidden towing fees
          </span>
          <span>·</span>
          <span>Same-day pickup & instant payment</span>
        </div>
      </form>
    </div>
  );
};
