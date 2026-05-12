// src/pages/Home.tsx
import React, { useMemo, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { websiteInfo } from '../data/website/info';
import { colors } from '../data/colors/theme';

const LazyImage = lazy(() => import('../components/LazyImage'));
const LazyVideo = lazy(() => import('../components/LazyVideo'));

// Import language files
import enHome from '../data/text/en/home.json';
import zhHome from '../data/text/zh/home.json';
import jaHome from '../data/text/ja/home.json';
import esHome from '../data/text/es/home.json';

const languageMap = {
  en: enHome,
  zh: zhHome,
  ja: jaHome,
  es: esHome,
};

interface HomeContent {
  pageA?: {
    title?: string;
    subtitle?: string;
    ctaGoogle?: { text?: string; to?: string };
    ctaEmail?: { text?: string; to?: string };
    rightImage?: { url?: string; alt?: string };
  };
  pageB?: {
    title?: string;
    subtitle?: string;
    icon?: { url?: string; alt?: string };
    cards?: Array<{
      title?: string;
      subtitle?: string;
      keyFeatures?: string[];
      icon?: string;
    }>;
  };
  pageC?: {
    title?: string;
    subtitle?: string;
    icon?: { url?: string; alt?: string };
    cards?: Array<{
      title?: string;
      type?: string;
      description?: string;
      icon?: string;
    }>;
  };
  // Additional pages
  pageA1?: any;
  pageA2?: any;
  pageA3?: any;
  pageA4?: any;
  pageA5?: any;
  pageB1?: any;
  pageB2?: any;
  pageC1?: any;
  pageC2?: any;
  pageC3?: any;
  pageC4?: any;
  pageC5?: any;
  pageC6?: any;
  pageC7?: any;
  pageC8?: any;
}

const Home: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en as HomeContent;

  const pageContent = useMemo(() => {
    return languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;
  }, [currentLanguage?.code]);

  const primaryColor = '#3b82f6';

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      
      {/* ==================== PAGE A ==================== */}
      <section className="min-h-screen flex items-center py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-black">
              {pageContent.pageA?.title}
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {pageContent.pageA?.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to={pageContent.pageA?.ctaGoogle?.to || '#'} className="px-8 py-3 rounded-lg font-medium text-white transition-all hover:shadow-lg flex items-center justify-center gap-2" style={{ backgroundColor: primaryColor }}>
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                {pageContent.pageA?.ctaGoogle?.text}
              </Link>
              <Link to={pageContent.pageA?.ctaEmail?.to || '#'} className="px-8 py-3 rounded-lg font-medium border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-black transition-colors flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {pageContent.pageA?.ctaEmail?.text}
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Suspense fallback={<div className="aspect-square bg-gray-200 animate-pulse rounded-2xl" />}>
                <LazyImage src={pageContent.pageA?.rightImage?.url || 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=800&fit=crop'} alt={pageContent.pageA?.rightImage?.alt || 'AI Platform'} className="w-full h-auto" />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PAGE B ==================== */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-16 h-16 flex-shrink-0">
              <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse rounded-xl" />}>
                <LazyImage src={pageContent.pageB?.icon?.url || 'https://cdn-icons-png.flaticon.com/512/1055/1055687.png'} alt={pageContent.pageB?.icon?.alt || 'Users Icon'} className="w-full h-full object-contain" />
              </Suspense>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black">{pageContent.pageB?.title}</h2>
              <p className="text-lg text-gray-600 mt-2">{pageContent.pageB?.subtitle}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pageContent.pageB?.cards?.map((card, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="p-6 pb-0">
                  <div className="w-12 h-12 mb-4">
                    <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse rounded-lg" />}>
                      <LazyImage src={card.icon || 'https://cdn-icons-png.flaticon.com/512/1055/1055664.png'} alt={card.title || ''} className="w-full h-full object-contain" />
                    </Suspense>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <h3 className="text-2xl font-bold mb-3 text-black">{card.title}</h3>
                  <p className="text-gray-600 mb-4">{card.subtitle}</p>
                  <div className="space-y-2">
                    <p className="font-semibold text-gray-800 mb-2">Key Features:</p>
                    {card.keyFeatures?.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-600">
                        <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PAGE C ==================== */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-16 h-16 flex-shrink-0">
              <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse rounded-xl" />}>
                <LazyImage src={pageContent.pageC?.icon?.url || 'https://cdn-icons-png.flaticon.com/512/1827/1827384.png'} alt={pageContent.pageC?.icon?.alt || 'News Icon'} className="w-full h-full object-contain" />
              </Suspense>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black">{pageContent.pageC?.title}</h2>
              <p className="text-lg text-gray-600 mt-2">{pageContent.pageC?.subtitle}</p>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-x-auto scrollbar-hide pb-6">
              <div className="flex gap-6" style={{ minWidth: 'max-content' }}>
                {pageContent.pageC?.cards?.map((card, index) => (
                  <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: index * 0.05 }} viewport={{ once: true }} className="w-[350px] flex-shrink-0 bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                    <div className="p-5 pb-0">
                      <div className="w-full h-10 flex items-center justify-start gap-2">
                        <Suspense fallback={<div className="w-10 h-full bg-gray-200 animate-pulse rounded-lg" />}>
                          <LazyImage src={card.icon || 'https://cdn-icons-png.flaticon.com/512/1827/1827384.png'} alt={card.title || ''} className="w-10 h-full object-contain" />
                        </Suspense>
                        <h3 className="text-lg font-bold text-black">{card.title}</h3>
                      </div>
                    </div>
                    <div className="p-5 pt-0">
                      <div className="mb-3">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: card.type === 'Announcement' ? '#fef3c7' : card.type === 'Blog' ? '#e0e7ff' : card.type === 'Competition' ? '#d1fae5' : card.type === 'Event' ? '#f3e8ff' : '#fee2e2', color: card.type === 'Announcement' ? '#d97706' : card.type === 'Blog' ? '#4f46e5' : card.type === 'Competition' ? '#059669' : card.type === 'Event' ? '#7c3aed' : '#dc2626' }}>
                          {card.type}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-3">{card.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-gradient-to-l from-white via-white/80 to-transparent p-8 pointer-events-none lg:block hidden">
              <svg className="w-8 h-8 text-gray-400 animate-bounce-x" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PAGE A1 ==================== */}
      <section className="min-h-screen flex items-center py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-black">{pageContent.pageA1?.title}</h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">{pageContent.pageA1?.subtitle}</p>
          </div>
          <div className="order-1 lg:order-2">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Suspense fallback={<div className="aspect-square bg-gray-200 animate-pulse rounded-2xl" />}>
                <LazyImage src={pageContent.pageA1?.rightImage?.url} alt={pageContent.pageA1?.rightImage?.alt} className="w-full h-auto" />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PAGE B1 ==================== */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-16 h-16 flex-shrink-0">
              <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse rounded-xl" />}>
                <LazyImage src={pageContent.pageB1?.icon?.url} alt={pageContent.pageB1?.icon?.alt} className="w-full h-full object-contain" />
              </Suspense>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black">{pageContent.pageB1?.title}</h2>
              <p className="text-lg text-gray-600 mt-2">{pageContent.pageB1?.subtitle}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pageContent.pageB1?.cards?.map((card, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="p-6 pb-0">
                  <div className="w-12 h-12 mb-4">
                    <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse rounded-lg" />}>
                      <LazyImage src={card.icon} alt={card.title} className="w-full h-full object-contain" />
                    </Suspense>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <h3 className="text-2xl font-bold mb-3 text-black">{card.title}</h3>
                  <p className="text-gray-600 mb-4">{card.subtitle}</p>
                  <div className="space-y-2">
                    <p className="font-semibold text-gray-800 mb-2">Key Features:</p>
                    {card.keyFeatures?.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-600">
                        <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PAGE C1 ==================== */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-16 h-16 flex-shrink-0">
              <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse rounded-xl" />}>
                <LazyImage src={pageContent.pageC1?.icon?.url} alt={pageContent.pageC1?.icon?.alt} className="w-full h-full object-contain" />
              </Suspense>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black">{pageContent.pageC1?.title}</h2>
              <p className="text-lg text-gray-600 mt-2">{pageContent.pageC1?.subtitle}</p>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-x-auto scrollbar-hide pb-6">
              <div className="flex gap-6" style={{ minWidth: 'max-content' }}>
                {pageContent.pageC1?.cards?.map((card, index) => (
                  <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: index * 0.05 }} viewport={{ once: true }} className="w-[350px] flex-shrink-0 bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                    <div className="p-5 pb-0">
                      <div className="w-full h-10 flex items-center justify-start gap-2">
                        <Suspense fallback={<div className="w-10 h-full bg-gray-200 animate-pulse rounded-lg" />}>
                          <LazyImage src={card.icon} alt={card.title} className="w-10 h-full object-contain" />
                        </Suspense>
                        <h3 className="text-lg font-bold text-black">{card.title}</h3>
                      </div>
                    </div>
                    <div className="p-5 pt-0">
                      <div className="mb-3">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: card.type === 'Announcement' ? '#fef3c7' : card.type === 'Blog' ? '#e0e7ff' : card.type === 'Competition' ? '#d1fae5' : '#fee2e2', color: card.type === 'Announcement' ? '#d97706' : card.type === 'Blog' ? '#4f46e5' : card.type === 'Competition' ? '#059669' : '#dc2626' }}>
                          {card.type}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-3">{card.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PAGE A2 ==================== */}
      <section className="min-h-screen flex items-center py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-black">{pageContent.pageA2?.title}</h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">{pageContent.pageA2?.subtitle}</p>
        
          </div>
          <div className="order-1 lg:order-2">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Suspense fallback={<div className="aspect-square bg-gray-200 animate-pulse rounded-2xl" />}>
                <LazyImage src={pageContent.pageA2?.rightImage?.url} alt={pageContent.pageA2?.rightImage?.alt} className="w-full h-auto" />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PAGE C2 ==================== */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-16 h-16 flex-shrink-0">
              <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse rounded-xl" />}>
                <LazyImage src={pageContent.pageC2?.icon?.url} alt={pageContent.pageC2?.icon?.alt} className="w-full h-full object-contain" />
              </Suspense>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black">{pageContent.pageC2?.title}</h2>
              <p className="text-lg text-gray-600 mt-2">{pageContent.pageC2?.subtitle}</p>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-x-auto scrollbar-hide pb-6">
              <div className="flex gap-6" style={{ minWidth: 'max-content' }}>
                {pageContent.pageC2?.cards?.map((card, index) => (
                  <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: index * 0.05 }} viewport={{ once: true }} className="w-[350px] flex-shrink-0 bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                    <div className="p-5 pb-0">
                      <div className="w-full h-10 flex items-center justify-start gap-2">
                        <Suspense fallback={<div className="w-10 h-full bg-gray-200 animate-pulse rounded-lg" />}>
                          <LazyImage src={card.icon} alt={card.title} className="w-10 h-full object-contain" />
                        </Suspense>
                        <h3 className="text-lg font-bold text-black">{card.title}</h3>
                      </div>
                    </div>
                    <div className="p-5 pt-0">
                      <div className="mb-3">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: '#d1fae5', color: '#059669' }}>
                          {card.type}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-3">{card.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PAGE A3 ==================== */}
      <section className="min-h-screen flex items-center py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-black">{pageContent.pageA3?.title}</h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">{pageContent.pageA3?.subtitle}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to={pageContent.pageA3?.ctaGoogle?.to || '#'} className="px-8 py-3 rounded-lg font-medium text-white transition-all hover:shadow-lg flex items-center justify-center gap-2" style={{ backgroundColor: primaryColor }}>
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                {pageContent.pageA3?.ctaGoogle?.text}
              </Link>
              <Link to={pageContent.pageA3?.ctaEmail?.to || '#'} className="px-8 py-3 rounded-lg font-medium border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-black transition-colors flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                {pageContent.pageA3?.ctaEmail?.text}
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Suspense fallback={<div className="aspect-square bg-gray-200 animate-pulse rounded-2xl" />}>
                <LazyImage src={pageContent.pageA3?.rightImage?.url} alt={pageContent.pageA3?.rightImage?.alt} className="w-full h-auto" />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PAGE C3 ==================== */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-16 h-16 flex-shrink-0">
              <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse rounded-xl" />}>
                <LazyImage src={pageContent.pageC3?.icon?.url} alt={pageContent.pageC3?.icon?.alt} className="w-full h-full object-contain" />
              </Suspense>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black">{pageContent.pageC3?.title}</h2>
              <p className="text-lg text-gray-600 mt-2">{pageContent.pageC3?.subtitle}</p>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-x-auto scrollbar-hide pb-6">
              <div className="flex gap-6" style={{ minWidth: 'max-content' }}>
                {pageContent.pageC3?.cards?.map((card, index) => (
                  <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: index * 0.05 }} viewport={{ once: true }} className="w-[350px] flex-shrink-0 bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                    <div className="p-5 pb-0">
                      <div className="w-full h-10 flex items-center justify-start gap-2">
                        <Suspense fallback={<div className="w-10 h-full bg-gray-200 animate-pulse rounded-lg" />}>
                          <LazyImage src={card.icon} alt={card.title} className="w-10 h-full object-contain" />
                        </Suspense>
                        <h3 className="text-lg font-bold text-black">{card.title}</h3>
                      </div>
                    </div>
                    <div className="p-5 pt-0">
                      <div className="mb-3">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: '#e0e7ff', color: '#4f46e5' }}>
                          {card.type}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-3">{card.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PAGE C4 ==================== */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-16 h-16 flex-shrink-0">
              <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse rounded-xl" />}>
                <LazyImage src={pageContent.pageC4?.icon?.url} alt={pageContent.pageC4?.icon?.alt} className="w-full h-full object-contain" />
              </Suspense>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black">{pageContent.pageC4?.title}</h2>
              <p className="text-lg text-gray-600 mt-2">{pageContent.pageC4?.subtitle}</p>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-x-auto scrollbar-hide pb-6">
              <div className="flex gap-6" style={{ minWidth: 'max-content' }}>
                {pageContent.pageC4?.cards?.map((card, index) => (
                  <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: index * 0.05 }} viewport={{ once: true }} className="w-[350px] flex-shrink-0 bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                    <div className="p-5 pb-0">
                      <div className="w-full h-10 flex items-center justify-start gap-2">
                        <Suspense fallback={<div className="w-10 h-full bg-gray-200 animate-pulse rounded-lg" />}>
                          <LazyImage src={card.icon} alt={card.title} className="w-10 h-full object-contain" />
                        </Suspense>
                        <h3 className="text-lg font-bold text-black">{card.title}</h3>
                      </div>
                    </div>
                    <div className="p-5 pt-0">
                      <div className="mb-3">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: '#fef3c7', color: '#d97706' }}>
                          {card.type}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-3">{card.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

    
      {/* ==================== PAGE A4 ==================== */}
      <section className="min-h-screen flex items-center py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-4xl font-bold mb-6 text-black">{pageContent.pageA4?.title}</h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">{pageContent.pageA4?.subtitle}</p>
     
          </div>
          <div className="order-1 lg:order-2">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Suspense fallback={<div className="aspect-square bg-gray-200 animate-pulse rounded-2xl" />}>
                <LazyImage src={pageContent.pageA4?.rightImage?.url} alt={pageContent.pageA4?.rightImage?.alt} className="w-full h-auto" />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

  {/* ==================== PAGE C5 ==================== */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-16 h-16 flex-shrink-0">
              <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse rounded-xl" />}>
                <LazyImage src={pageContent.pageC5?.icon?.url} alt={pageContent.pageC5?.icon?.alt} className="w-full h-full object-contain" />
              </Suspense>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black">{pageContent.pageC5?.title}</h2>
              <p className="text-lg text-gray-600 mt-2">{pageContent.pageC5?.subtitle}</p>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-x-auto scrollbar-hide pb-6">
              <div className="flex gap-6" style={{ minWidth: 'max-content' }}>
                {pageContent.pageC5?.cards?.map((card, index) => (
                  <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: index * 0.05 }} viewport={{ once: true }} className="w-[350px] flex-shrink-0 bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                    <div className="p-5 pb-0">
                      <div className="w-full h-10 flex items-center justify-start gap-2">
                        <Suspense fallback={<div className="w-10 h-full bg-gray-200 animate-pulse rounded-lg" />}>
                          <LazyImage src={card.icon} alt={card.title} className="w-10 h-full object-contain" />
                        </Suspense>
                        <h3 className="text-lg font-bold text-black">{card.title}</h3>
                      </div>
                    </div>
                    <div className="p-5 pt-0">
                      <div className="mb-3">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: '#fee2e2', color: '#dc2626' }}>
                          {card.type}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-3">{card.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PAGE C6 ==================== */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-16 h-16 flex-shrink-0">
              <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse rounded-xl" />}>
                <LazyImage src={pageContent.pageC6?.icon?.url} alt={pageContent.pageC6?.icon?.alt} className="w-full h-full object-contain" />
              </Suspense>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black">{pageContent.pageC6?.title}</h2>
              <p className="text-lg text-gray-600 mt-2">{pageContent.pageC6?.subtitle}</p>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-x-auto scrollbar-hide pb-6">
              <div className="flex gap-6" style={{ minWidth: 'max-content' }}>
                {pageContent.pageC6?.cards?.map((card, index) => (
                  <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: index * 0.05 }} viewport={{ once: true }} className="w-[350px] flex-shrink-0 bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                    <div className="p-5 pb-0">
                      <div className="w-full h-10 flex items-center justify-start gap-2">
                        <Suspense fallback={<div className="w-10 h-full bg-gray-200 animate-pulse rounded-lg" />}>
                          <LazyImage src={card.icon} alt={card.title} className="w-10 h-full object-contain" />
                        </Suspense>
                        <h3 className="text-lg font-bold text-black">{card.title}</h3>
                      </div>
                    </div>
                    <div className="p-5 pt-0">
                      <div className="mb-3">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: '#f3e8ff', color: '#7c3aed' }}>
                          {card.type}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-3">{card.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PAGE C7 ==================== */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-16 h-16 flex-shrink-0">
              <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse rounded-xl" />}>
                <LazyImage src={pageContent.pageC7?.icon?.url} alt={pageContent.pageC7?.icon?.alt} className="w-full h-full object-contain" />
              </Suspense>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black">{pageContent.pageC7?.title}</h2>
              <p className="text-lg text-gray-600 mt-2">{pageContent.pageC7?.subtitle}</p>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-x-auto scrollbar-hide pb-6">
              <div className="flex gap-6" style={{ minWidth: 'max-content' }}>
                {pageContent.pageC7?.cards?.map((card, index) => (
                  <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: index * 0.05 }} viewport={{ once: true }} className="w-[350px] flex-shrink-0 bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                    <div className="p-5 pb-0">
                      <div className="w-full h-10 flex items-center justify-start gap-2">
                        <Suspense fallback={<div className="w-10 h-full bg-gray-200 animate-pulse rounded-lg" />}>
                          <LazyImage src={card.icon} alt={card.title} className="w-10 h-full object-contain" />
                        </Suspense>
                        <h3 className="text-lg font-bold text-black">{card.title}</h3>
                      </div>
                    </div>
                    <div className="p-5 pt-0">
                      <div className="mb-3">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: '#d1fae5', color: '#059669' }}>
                          {card.type}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-3">{card.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ==================== PAGE A5 ==================== */}
      <section className="min-h-screen flex items-center py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-3xl font-bold mb-6 text-black">{pageContent.pageA5?.title}</h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">{pageContent.pageA5?.subtitle}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to={pageContent.pageA5?.ctaGoogle?.to || '#'} className="px-8 py-3 rounded-lg font-medium text-white transition-all hover:shadow-lg flex items-center justify-center gap-2" style={{ backgroundColor: primaryColor }}>
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                {pageContent.pageA5?.ctaGoogle?.text}
              </Link>
              <Link to={pageContent.pageA5?.ctaEmail?.to || '#'} className="px-8 py-3 rounded-lg font-medium border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-black transition-colors flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                {pageContent.pageA5?.ctaEmail?.text}
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Suspense fallback={<div className="aspect-square bg-gray-200 animate-pulse rounded-2xl" />}>
                <LazyImage src={pageContent.pageA5?.rightImage?.url} alt={pageContent.pageA5?.rightImage?.alt} className="w-full h-auto" />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;