'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

// Import language files
import enServices from '@/data/text/en/services.json';
import jaServices from '@/data/text/ja/services.json';
import zhServices from '@/data/text/zh/services.json';

const languageMap = {
  en: enServices,
  ja: jaServices,
  zh: zhServices
};

// Icon components
const IconHome = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const IconCompetitions = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const IconBenchmarks = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const IconGameArena = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const IconDataHub = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
  </svg>
);

const IconSearch = () => (
  <svg className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const IconDownload = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

const IconDatabase = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
  </svg>
);

const IconEye = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const IconThumbUp = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
  </svg>
);

const IconX = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const IconMail = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const navItems = [
  { name: 'Home', icon: IconHome, path: '/', active: false },
  { name: 'Competitions', icon: IconCompetitions, path: '/competitions', active: false },
  { name: 'Benchmarks', icon: IconBenchmarks, path: '/benchmarks', active: false },
  { name: 'Game Arena', icon: IconGameArena, path: '/gamearena', active: false },
  { name: 'Data Hub', icon: IconDataHub, path: '/datasets', active: true },
];

const categoryKeys = ['all', 'tabular', 'computerVision', 'nlp', 'audio', 'timeSeries', 'geospatial', 'synthetic'];

const DatasetCard: React.FC<{ dataset: any }> = ({ dataset }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
              <IconDatabase />
            </div>
            <h3 className="font-bold text-lg text-gray-900 line-clamp-1">{dataset.title}</h3>
          </div>
          {dataset.featured && (
            <span className="text-xs px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full font-medium">Featured</span>
          )}
        </div>
        
        <p className="text-xs text-gray-500 mb-3">by {dataset.creator} · Updated {dataset.lastUpdated}</p>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{dataset.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">{dataset.type}</span>
          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">{dataset.format}</span>
          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">{dataset.size}</span>
        </div>
        
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <IconDownload />
              <span>{dataset.downloads?.toLocaleString() || 0}</span>
            </div>
            <div className="flex items-center gap-1">
              <IconEye />
              <span>{dataset.views?.toLocaleString() || 0}</span>
            </div>
            <div className="flex items-center gap-1">
              <IconThumbUp />
              <span>{dataset.likes || 0}</span>
            </div>
          </div>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Download →</button>
        </div>
      </div>
    </motion.div>
  );
};

export default function DatasetsPage() {
  const { currentLanguage } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const content = useMemo(() => {
    const langCode = currentLanguage?.code || 'en';
    return languageMap[langCode as keyof typeof languageMap] || languageMap.en;
  }, [currentLanguage]);

  const allDatasets = content.datasets || [];

  const categories = content.categories || {
    all: 'All Datasets',
    tabular: 'Tabular Data',
    computerVision: 'Computer Vision',
    nlp: 'NLP',
    audio: 'Audio',
    timeSeries: 'Time Series',
    geospatial: 'Geospatial',
    synthetic: 'Synthetic Data'
  };

  const categoryList = categoryKeys.map(key => ({
    key,
    label: categories[key as keyof typeof categories]
  }));

  const filteredDatasets = useMemo(() => {
    return allDatasets.filter((dataset: any) => {
      const matchesSearch = dataset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           dataset.creator.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (dataset.description && dataset.description.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = activeCategory === 'all' || dataset.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory, allDatasets]);

  const featuredDatasets = useMemo(() => {
    return allDatasets.filter((d: any) => d.featured).slice(0, 3);
  }, [allDatasets]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* SIDEBAR */}
        <aside className={`fixed left-0 top-16 h-full bg-white border-r border-gray-200 z-40 transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-64'} hidden md:block`}>
          <div className="flex flex-col h-full">
            <button 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="absolute -right-3 top-4 bg-white border border-gray-200 rounded-full p-1 shadow-md"
            >
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sidebarCollapsed ? "M13 5l7 7-7 7" : "M11 19l-7-7 7-7"} />
              </svg>
            </button>

            <nav className="flex-1 py-6">
              <ul className="space-y-1">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.path}
                      className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-colors ${item.active ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'}`}
                    >
                      <item.icon />
                      {!sidebarCollapsed && <span className="font-medium">{item.name}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'md:ml-20' : 'md:ml-64'} w-full`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl overflow-hidden mb-8">
              <div className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12">
                <div className="text-white mb-6 md:mb-0">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{content.pageTitle}</h1>
                  <p className="text-orange-100 max-w-lg text-base md:text-lg">{content.pageSubtitle}</p>
                </div>
                <div className="w-40 h-40 md:w-56 md:h-56">
                  <img 
                    src="https://www.kaggle.com/static/images/data-hub/header-illustration.svg" 
                    alt="Data Hub" 
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="mb-8">
              <div className="relative max-w-2xl">
                <IconSearch />
                <input
                  type="text"
                  placeholder={content.searchPlaceholder}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg py-3 pl-12 pr-4 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-gray-900 placeholder-gray-400"
                />
              </div>
            </div>

            <div className="mb-8">
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {categoryList.map((category) => (
                  <button
                    key={category.key}
                    onClick={() => setActiveCategory(category.key)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeCategory === category.key ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'}`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-12">
              {activeCategory === 'all' && !searchTerm && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.featuredTitle}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featuredDatasets.map((dataset: any) => (
                      <DatasetCard key={dataset.id} dataset={dataset} />
                    ))}
                  </div>
                </div>
              )}

              {(searchTerm || activeCategory !== 'all') && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {searchTerm ? `Search Results (${filteredDatasets.length})` : categories[activeCategory as keyof typeof categories]}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDatasets.map((dataset: any) => (
                      <DatasetCard key={dataset.id} dataset={dataset} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
