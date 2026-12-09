/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { SERVICE_PAGES, EMIRATE_PAGES } from './data/siteData';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServicePage } from './pages/ServicePage';
import { EmiratePage } from './pages/EmiratePage';
import { BrandsPage } from './pages/BrandsPage';
import {
  HowItWorksPage,
  RecentPurchasesPage,
  ReviewsPage,
  AboutUsPage,
  BlogPage,
  ContactPage,
} from './pages/TrustAndProofPages';

const HOME_TITLE =
  'SellMyCarScrap | Scrap, Accident & Expired-Registration Car Buyers in UAE';
const HOME_DESCRIPTION =
  'Sell your scrap, accident-damaged, non-running, or expired Mulkiya car for instant cash across Sharjah, Dubai & all 7 UAE Emirates. Free valuation & free towing.';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const path = window.location.pathname;
    return path && path !== '' ? path : '/';
  });

  const [activeQuoteDraft, setActiveQuoteDraft] = useState<{
    emirate: string;
    makeModel: string;
    year: string;
    condition: string;
  }>({
    emirate: 'Sharjah',
    makeModel: '',
    year: '2012',
    condition: 'Scrap Car',
  });

  const navigate = useCallback((nextPath: string) => {
    const normalized = nextPath.startsWith('/') ? nextPath : `/${nextPath}`;
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update SEO Title & Meta Description per route (Audit Fix 2 — never add meta keywords)
  useEffect(() => {
    let title = HOME_TITLE;
    let description = HOME_DESCRIPTION;

    if (currentPath in SERVICE_PAGES) {
      title = SERVICE_PAGES[currentPath].seoTitle;
      description = SERVICE_PAGES[currentPath].seoDescription;
    } else if (currentPath in EMIRATE_PAGES) {
      title = EMIRATE_PAGES[currentPath].seoTitle;
      description = EMIRATE_PAGES[currentPath].seoDescription;
    } else if (currentPath.startsWith('/brands')) {
      title = 'Car Brands We Buy in UAE | Spare-Parts & Scrap Valuation | SellMyCarScrap';
      description =
        'See how UAE spare-parts demand increases scrap and damaged car payouts for Toyota, Nissan, Lexus, Range Rover, Mitsubishi, Honda, Ford, and Mercedes-Benz.';
    } else if (currentPath === '/how-it-works') {
      title = 'How It Works & RTA Deregistration Guide | SellMyCarScrap UAE';
      description =
        'Step-by-step guide to selling your scrap or damaged car in the UAE, including owner clearances, free flatbed recovery, instant payment, and RTA plate cancellation.';
    } else if (currentPath === '/recent-purchases') {
      title = 'Recent Scrap & Damaged Cars Purchased in UAE | SellMyCarScrap';
      description =
        'Browse real scrap, accident-damaged, and non-running vehicles purchased across Sharjah, Dubai, Abu Dhabi & all 7 Emirates by SellMyCarScrap.';
    } else if (currentPath === '/reviews') {
      title = 'Verified Google Business Profile Reviews | SellMyCarScrap Sharjah';
      description =
        'Read or write verified customer reviews on our official Google Business Profile for 27 Street, Industrial Area 10, Sharjah, UAE.';
    } else if (currentPath === '/about-us') {
      title = 'About SellMyCarScrap | Industrial Area 10, Sharjah Scrap Car Buyers';
      description =
        'Learn about SellMyCarScrap at 27 Street, Industrial Area 10, Sharjah. Direct buyers of scrap, accident, and non-running cars across all 7 UAE Emirates.';
    } else if (currentPath.startsWith('/blog')) {
      title = 'UAE Car Scrapping, Expired Mulkiya & RTA Guides | SellMyCarScrap';
      description =
        'Practical guides on RTA deregistration, selling a car with expired Mulkiya in Sharjah & Dubai, and deciding whether to repair or scrap a damaged car.';
    } else if (currentPath === '/contact') {
      title = 'Contact SellMyCarScrap | 27 Street, Industrial Area 10, Sharjah';
      description =
        'Contact SellMyCarScrap at 27 Street, Industrial Area 10, Sharjah, UAE. Open 7 days 8:00 AM – 10:00 PM with 24/7 towing dispatch across all 7 Emirates.';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [currentPath]);

  const handleQuoteChange = useCallback(
    (state: { emirate: string; makeModel: string; year: string; condition: string }) => {
      setActiveQuoteDraft(state);
    },
    []
  );

  const renderPage = () => {
    if (currentPath in SERVICE_PAGES) {
      return (
        <ServicePage
          service={SERVICE_PAGES[currentPath]}
          onNavigate={navigate}
          onQuoteChange={handleQuoteChange}
        />
      );
    }

    if (currentPath in EMIRATE_PAGES) {
      return (
        <EmiratePage
          emirateData={EMIRATE_PAGES[currentPath]}
          onNavigate={navigate}
          onQuoteChange={handleQuoteChange}
        />
      );
    }

    if (currentPath === '/brands' || currentPath.startsWith('/brands/')) {
      const slug = currentPath.replace('/brands/', '').replace('/brands', '');
      return (
        <BrandsPage
          selectedBrandSlug={slug || undefined}
          onNavigate={navigate}
          onQuoteChange={handleQuoteChange}
        />
      );
    }

    if (currentPath === '/how-it-works') {
      return <HowItWorksPage onNavigate={navigate} onQuoteChange={handleQuoteChange} />;
    }

    if (currentPath === '/recent-purchases') {
      return <RecentPurchasesPage onNavigate={navigate} onQuoteChange={handleQuoteChange} />;
    }

    if (currentPath === '/reviews') {
      return <ReviewsPage onNavigate={navigate} onQuoteChange={handleQuoteChange} />;
    }

    if (currentPath === '/about-us') {
      return <AboutUsPage onNavigate={navigate} onQuoteChange={handleQuoteChange} />;
    }

    if (currentPath === '/blog' || currentPath.startsWith('/blog/')) {
      const articleSlug = currentPath.replace('/blog/', '').replace('/blog', '');
      return (
        <BlogPage
          selectedArticleSlug={articleSlug || undefined}
          onNavigate={navigate}
          onQuoteChange={handleQuoteChange}
        />
      );
    }

    if (currentPath === '/contact') {
      return <ContactPage onNavigate={navigate} onQuoteChange={handleQuoteChange} />;
    }

    return (
      <HomePage
        onNavigate={navigate}
        onQuoteChange={handleQuoteChange}
        activeQuoteDraft={activeQuoteDraft}
      />
    );
  };

  return (
    <Layout
      currentPath={currentPath}
      onNavigate={navigate}
      activeQuoteDraft={activeQuoteDraft}
    >
      {renderPage()}
    </Layout>
  );
}
