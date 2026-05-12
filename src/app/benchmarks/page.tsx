'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

// Import language files
import enTeam from '@/data/text/en/team.json';
import zhTeam from '@/data/text/zh/team.json';
import jaTeam from '@/data/text/ja/team.json';
import esTeam from '@/data/text/es/team.json';

const languageMap = {
  en: enTeam,
  zh: zhTeam,
  ja: jaTeam,
  es: esTeam,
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

const IconChart = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const IconStar = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

const navItems = [
  { name: 'Home', icon: IconHome, path: '/', active: false },
  { name: 'Competitions', icon: IconCompetitions, path: '/competitions', active: false },
  { name: 'Benchmarks', icon: IconBenchmarks, path: '/benchmarks', active: true },
  { name: 'Game Arena', icon: IconGameArena, path: '/gamearena', active: false },
  { name: 'Data Hub', icon: IconDataHub, path: '/datasets', active: false },
];

const categoryKeys = ['all', 'research', 'community', 'gameArena', 'reasoning', 'coding', 'factuality', 'math'];

const BenchmarkCard: React.FC<{ benchmark: any }> = ({ benchmark }) => {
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
          <h3 className="font-bold text-lg text-gray-900 line-clamp-1">{benchmark.title}</h3>
          {benchmark.featured && (
            <div className="flex items-center gap-1 bg-yellow-100 px-2 py-0.5 rounded-full">
              <IconStar />
              <span className="text-xs font-medium text-yellow-700">Featured</span>
            </div>
          )}
        </div>
        
        <p className="text-xs text-gray-500 mb-3">by {benchmark.creator}</p>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{benchmark.description}</p>
        
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
            {benchmark.type}
          </span>
          <span className="text-xs text-gray-500">{benchmark.tasks} {benchmark.tasks === 1 ? 'task' : 'tasks'}</span>
        </div>
        
        <div className="pt-3 border-t border-gray-100">
          <p className="text-xs font-medium text-gray-500 mb-2">Current top 3 (of {benchmark.totalModels})</p>
          <div className="space-y-1.5">
            {benchmark.topModels?.slice(0, 3).map((model: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <span className="font-medium text-gray-800">{model.name}</span>
                <div className="flex items-center gap-2">
                  {model.score && <span className="text-gray-600">{model.score}</span>}
                  {model.percentage && <span className="text-gray-600">{model.percentage}%</span>}
                  <span className="text-xs text-gray-400">#{model.rank}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-4 pt-2">
          <div className="flex items-center gap-1">
            <IconChart />
            <span className="text-xs text-gray-500">{benchmark.totalSubmissions || 25} submissions</span>
          </div>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View →
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default function BenchmarksPage() {
  const { currentLanguage } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const content = useMemo(() => {
    const langCode = currentLanguage?.code || 'en';
    return languageMap[langCode as keyof typeof languageMap] || languageMap.en;
  }, [currentLanguage]);

  const allBenchmarks = content.benchmarks || [];

  const categories = content.categories || {
    all: 'All Benchmarks',
    research: 'Research',
    community: 'Community',
    gameArena: 'Game Arena',
    reasoning: 'Reasoning',
    coding: 'Coding',
    factuality: 'Factuality',
    math: 'Math'
  };

  const categoryList = categoryKeys.map(key => ({
    key,
    label: categories[key as keyof typeof categories]
  }));

  const filteredBenchmarks = useMemo(() => {
    return allBenchmarks.filter((benchmark: any) => {
      const matchesSearch = benchmark.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           benchmark.creator.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (benchmark.description && benchmark.description.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = activeCategory === 'all' || benchmark.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory, allBenchmarks]);

  const featuredBenchmarks = useMemo(() => {
    return allBenchmarks.filter((b: any) => b.featured).slice(0, 3);
  }, [allBenchmarks]);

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
            <div className="bg-gradient-to-r from-green-600 to-teal-700 rounded-2xl overflow-hidden mb-8">
              <div className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12">
                <div className="text-white mb-6 md:mb-0">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{content.pageTitle}</h1>
                  <p className="text-green-100 max-w-2xl text-base md:text-lg">{content.pageSubtitle}</p>
                </div>
                <div className="w-40 h-40 md:w-56 md:h-56">
                  <img 
                    src="https://www.kaggle.com/static/images/benchmarks/landing-header-light.svg" 
                    alt="Benchmarks" 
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
                  className="w-full border border-gray-300 rounded-lg py-3 pl-12 pr-4 focus:ring-2 focus:ring-green-500 focus:border-green-500 text-gray-900 placeholder-gray-400"
                />
              </div>
            </div>

            <div className="mb-8">
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {categoryList.map((category) => (
                  <button
                    key={category.key}
                    onClick={() => setActiveCategory(category.key)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeCategory === category.key ? 'bg-green-600 text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'}`}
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
                    {featuredBenchmarks.map((benchmark: any) => (
                      <BenchmarkCard key={benchmark.id} benchmark={benchmark} />
                    ))}
                  </div>
                </div>
              )}

              {(searchTerm || activeCategory !== 'all') && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {searchTerm ? `Search Results (${filteredBenchmarks.length})` : categories[activeCategory as keyof typeof categories]}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredBenchmarks.map((benchmark: any) => (
                      <BenchmarkCard key={benchmark.id} benchmark={benchmark} />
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
