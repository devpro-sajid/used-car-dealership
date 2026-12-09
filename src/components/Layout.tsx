import React, { useState } from 'react';
import {
  PhoneCall,
  MessageCircle,
  Calculator,
  Menu,
  X,
  MapPin,
  Clock,
  Mail,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  SERVICE_PAGES,
  EMIRATE_PAGES,
  BRAND_PAGES,
  buildWhatsAppUrl,
} from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  activeQuoteDraft?: {
    emirate?: string;
    makeModel?: string;
    year?: string;
    condition?: string;
  };
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  currentPath,
  onNavigate,
  activeQuoteDraft,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToQuoteForm = () => {
    setMobileMenuOpen(false);
    const el = document.getElementById('quote-form-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      onNavigate('/contact');
    }
  };

  const dynamicWhatsAppHref = buildWhatsAppUrl(activeQuoteDraft);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] pb-16 md:pb-0">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-16">
          {/* Zone 1: Updated Vector Brand Logo */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            aria-label="SellMyCarScrap Home"
            className="whitespace-nowrap shrink-0 focus:outline-none"
          >
            <BrandLogo variant="dark" size="md" />
          </a>

          {/* Zone 2: 5 clean single-line text navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
          >
            <a
              href="/sell-scrap-car"
              onClick={(e) => handleNavClick(e, '/sell-scrap-car')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                currentPath in SERVICE_PAGES ? 'text-[#F59E0B] underline underline-offset-8' : ''
              }`}
            >
              Services
            </a>
            <a
              href="/scrap-car-buyers-sharjah"
              onClick={(e) => handleNavClick(e, '/scrap-car-buyers-sharjah')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                currentPath in EMIRATE_PAGES ? 'text-[#F59E0B] underline underline-offset-8' : ''
              }`}
            >
              Emirates
            </a>
            <a
              href="/brands"
              onClick={(e) => handleNavClick(e, '/brands')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                currentPath.startsWith('/brands')
                  ? 'text-[#F59E0B] underline underline-offset-8'
                  : ''
              }`}
            >
              Car Brands
            </a>
            <a
              href="/recent-purchases"
              onClick={(e) => handleNavClick(e, '/recent-purchases')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                currentPath === '/recent-purchases'
                  ? 'text-[#F59E0B] underline underline-offset-8'
                  : ''
              }`}
            >
              Recent Purchases
            </a>
            <a
              href="/how-it-works"
              onClick={(e) => handleNavClick(e, '/how-it-works')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                currentPath === '/how-it-works'
                  ? 'text-[#F59E0B] underline underline-offset-8'
                  : ''
              }`}
            >
              How It Works
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={scrollToQuoteForm}
              data-event="quote_form_submit"
              className="px-4 py-2 text-xs sm:text-sm font-bold text-[#0F172A] bg-[#F59E0B] rounded-lg hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get Free Quote
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle site directory menu"
              className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full Directory Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F172A] text-white border-b border-slate-800 px-4 py-5 space-y-5">
          <div>
            <p className="text-xs font-semibold text-slate-400 mb-2">Core Car Buying Services</p>
            <div className="grid grid-cols-1 gap-1.5">
              {Object.values(SERVICE_PAGES).map((srv) => (
                <a
                  key={srv.slug}
                  href={srv.slug}
                  onClick={(e) => handleNavClick(e, srv.slug)}
                  className="text-sm text-slate-200 hover:text-[#F59E0B] py-1"
                >
                  {srv.shortTitle}
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4">
            <p className="text-xs font-semibold text-slate-400 mb-2">7 UAE Emirates Coverage</p>
            <div className="grid grid-cols-2 gap-1.5">
              {Object.values(EMIRATE_PAGES).map((em) => (
                <a
                  key={em.slug}
                  href={em.slug}
                  onClick={(e) => handleNavClick(e, em.slug)}
                  className="text-sm text-slate-200 hover:text-[#F59E0B] py-1"
                >
                  {em.emirateName} {em.isHQ ? '(HQ)' : ''}
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4">
            <p className="text-xs font-semibold text-slate-400 mb-2">Guides, Proof & Company</p>
            <div className="grid grid-cols-2 gap-1.5 text-sm">
              <a
                href="/brands"
                onClick={(e) => handleNavClick(e, '/brands')}
                className="text-slate-200 hover:text-[#F59E0B] py-1"
              >
                Car Brands We Buy
              </a>
              <a
                href="/how-it-works"
                onClick={(e) => handleNavClick(e, '/how-it-works')}
                className="text-slate-200 hover:text-[#F59E0B] py-1"
              >
                RTA Deregistration Guide
              </a>
              <a
                href="/recent-purchases"
                onClick={(e) => handleNavClick(e, '/recent-purchases')}
                className="text-slate-200 hover:text-[#F59E0B] py-1"
              >
                Recent Purchases
              </a>
              <a
                href="/reviews"
                onClick={(e) => handleNavClick(e, '/reviews')}
                className="text-slate-200 hover:text-[#F59E0B] py-1"
              >
                Google Reviews
              </a>
              <a
                href="/about-us"
                onClick={(e) => handleNavClick(e, '/about-us')}
                className="text-slate-200 hover:text-[#F59E0B] py-1"
              >
                About Our Sharjah Yard
              </a>
              <a
                href="/blog"
                onClick={(e) => handleNavClick(e, '/blog')}
                className="text-slate-200 hover:text-[#F59E0B] py-1"
              >
                UAE Scrapping Blog
              </a>
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, '/contact')}
                className="text-slate-200 hover:text-[#F59E0B] py-1"
              >
                Contact & Location
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Quick Multi-Page Sub-Navigation Bar (Desktop & Tablet) */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4 overflow-x-auto text-xs">
          <div className="flex items-center gap-4 text-slate-600 shrink-0">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              className={`hover:text-slate-900 whitespace-nowrap font-medium ${
                currentPath === '/' ? 'text-slate-900 font-bold' : ''
              }`}
            >
              Home
            </a>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href="/about-us"
              onClick={(e) => handleNavClick(e, '/about-us')}
              className={`hover:text-slate-900 whitespace-nowrap font-medium ${
                currentPath === '/about-us' ? 'text-slate-900 font-bold' : ''
              }`}
            >
              About Us
            </a>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href="/reviews"
              onClick={(e) => handleNavClick(e, '/reviews')}
              className={`hover:text-slate-900 whitespace-nowrap font-medium ${
                currentPath === '/reviews' ? 'text-slate-900 font-bold' : ''
              }`}
            >
              Google Reviews
            </a>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href="/blog"
              onClick={(e) => handleNavClick(e, '/blog')}
              className={`hover:text-slate-900 whitespace-nowrap font-medium ${
                currentPath.startsWith('/blog') ? 'text-slate-900 font-bold' : ''
              }`}
            >
              UAE Scrapping Guides
            </a>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, '/contact')}
              className={`hover:text-slate-900 whitespace-nowrap font-medium ${
                currentPath === '/contact' ? 'text-slate-900 font-bold' : ''
              }`}
            >
              Contact & Sharjah Yard
            </a>
          </div>

          <div className="hidden lg:flex items-center gap-3 text-slate-600 shrink-0">
            <span>HQ: {BRAND_CONFIG.address}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href={BRAND_CONFIG.phoneHref}
              data-event="call_click"
              className="font-mono font-semibold text-slate-900 hover:underline whitespace-nowrap"
            >
              {BRAND_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Comprehensive Footer with Unified NAP & All Routes */}
      <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Column 1: Brand & Verified NAP */}
            <div className="lg:col-span-2 space-y-4">
              <div>
                <a
                  href="/"
                  onClick={(e) => handleNavClick(e, '/')}
                  aria-label="SellMyCarScrap Home"
                  className="inline-block focus:outline-none"
                >
                  <BrandLogo variant="dark" size="lg" />
                </a>
                <p className="text-xs text-slate-400 mt-2">
                  Primary Category: {BRAND_CONFIG.primaryCategory} • {BRAND_CONFIG.domain}
                </p>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed max-w-md">
                Direct buyers of scrap, accident-damaged, non-running, old, and expired-registration
                (Mulkiya) cars across all 7 Emirates of the UAE. Free flatbed towing, instant
                on-the-spot payment, and clear RTA deregistration guidance.
              </p>

              <div className="space-y-2 text-xs text-slate-300 pt-1">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Verified Yard & HQ Address:</strong>{' '}
                    {BRAND_CONFIG.address}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <PhoneCall className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Phone & WhatsApp:</strong>{' '}
                    <a
                      href={BRAND_CONFIG.phoneHref}
                      data-event="call_click"
                      className="font-mono hover:text-white underline"
                    >
                      {BRAND_CONFIG.phoneDisplay}
                    </a>
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Email:</strong>{' '}
                    <a
                      href={`mailto:${BRAND_CONFIG.email}`}
                      className="hover:text-white underline"
                    >
                      {BRAND_CONFIG.email}
                    </a>
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Hours:</strong> {BRAND_CONFIG.hours}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span className="font-medium text-white">{BRAND_CONFIG.tradeLicence}</span>
                </div>
              </div>
            </div>

            {/* Column 2: 6 Specialized Services */}
            <div>
              <h3 className="text-sm font-bold text-white mb-3.5">Car Buying Services</h3>
              <ul className="space-y-2.5 text-xs">
                {Object.values(SERVICE_PAGES).map((srv) => (
                  <li key={srv.slug}>
                    <a
                      href={srv.slug}
                      onClick={(e) => handleNavClick(e, srv.slug)}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {srv.shortTitle}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/brands"
                    onClick={(e) => handleNavClick(e, '/brands')}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    Car Brands We Buy ({BRAND_PAGES.length} Makes)
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: 7 Emirates Coverage */}
            <div>
              <h3 className="text-sm font-bold text-white mb-3.5">7 Emirates Pickup</h3>
              <ul className="space-y-2.5 text-xs">
                {Object.values(EMIRATE_PAGES).map((em) => (
                  <li key={em.slug}>
                    <a
                      href={em.slug}
                      onClick={(e) => handleNavClick(e, em.slug)}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      Scrap Car Buyers {em.emirateName} {em.isHQ ? '(Main Yard)' : ''}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Guides, Proof & Verification */}
            <div>
              <h3 className="text-sm font-bold text-white mb-3.5">Trust, Proof & Guides</h3>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <a
                    href="/how-it-works"
                    onClick={(e) => handleNavClick(e, '/how-it-works')}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    How It Works & RTA Guide
                  </a>
                </li>
                <li>
                  <a
                    href="/recent-purchases"
                    onClick={(e) => handleNavClick(e, '/recent-purchases')}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    Recent Purchases Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="/reviews"
                    onClick={(e) => handleNavClick(e, '/reviews')}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    Google Business Reviews
                  </a>
                </li>
                <li>
                  <a
                    href="/about-us"
                    onClick={(e) => handleNavClick(e, '/about-us')}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    About Us & Sharjah Yard
                  </a>
                </li>
                <li>
                  <a
                    href="/blog"
                    onClick={(e) => handleNavClick(e, '/blog')}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    UAE Car Scrapping Blog
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    onClick={(e) => handleNavClick(e, '/contact')}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    Contact & Free Valuation
                  </a>
                </li>
                <li className="pt-2">
                  <a
                    href={BRAND_CONFIG.gbpReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F59E0B] hover:underline font-semibold"
                  >
                    <span>Review Us on Google</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {BRAND_CONFIG.brandName} ({BRAND_CONFIG.domain}). All
              rights reserved. {BRAND_CONFIG.tradeLicence}.
            </p>
            <p>
              Single Verified UAE Facility: {BRAND_CONFIG.address}
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar (Fixed on mobile screens — 3 clean buttons, <10% viewport height) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#0F172A] border-t border-slate-800 px-3 py-2 shadow-lg">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={BRAND_CONFIG.phoneHref}
            data-event="call_click"
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
            <span>Call Now</span>
          </a>

          <a
            href={dynamicWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            data-event="whatsapp_click"
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#16A34A] hover:bg-emerald-700 text-white font-semibold text-xs whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={scrollToQuoteForm}
            data-event="quote_form_submit"
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#F59E0B] hover:bg-amber-400 text-[#0F172A] font-bold text-xs whitespace-nowrap cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5 shrink-0" />
            <span>Get Price</span>
          </button>
        </div>
      </div>
    </div>
  );
};
