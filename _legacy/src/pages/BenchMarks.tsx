// src/pages/Benchmarks.tsx - Complete with Benchmarks UI and Language Support
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

// Import language files
import enTeam from '../data/text/en/team.json';
import zhTeam from '../data/text/zh/team.json';
import jaTeam from '../data/text/ja/team.json';
import esTeam from '../data/text/es/team.json';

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

const IconMore = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
  </svg>
);

const IconSearch = () => (
  <svg className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const IconUser = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const IconTrophy = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18v-5m0 0a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v5a2 2 0 002 2h7zm0 0a2 2 0 01-2 2H7a2 2 0 01-2-2m10-4h3a2 2 0 002-2V6a2 2 0 00-2-2h-3" />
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

// Navigation items (same as other pages)
const navItems = [
  { name: 'Home', icon: IconHome, path: '/', active: false },
  { name: 'Competitions', icon: IconCompetitions, path: '/competitions', active: false },
  { name: 'Benchmarks', icon: IconBenchmarks, path: '/benchmarks', active: true },
  { name: 'Game Arena', icon: IconGameArena, path: '/game-arena', active: false },
  { name: 'Data Hub', icon: IconDataHub, path: '/data-hub', active: false },
  { name: 'More', icon: IconMore, path: '/more', active: false },
];

// Category filters
const categoryKeys = ['all', 'research', 'community', 'gameArena', 'reasoning', 'coding', 'factuality', 'math'];

// Benchmark Card Component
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
        {/* Title and Creator */}
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-lg text-gray-900 line-clamp-1">{benchmark.title}</h3>
          {benchmark.featured && (
            <div className="flex items-center gap-1 bg-yellow-100 px-2 py-0.5 rounded-full">
              <IconStar />
              <span className="text-xs font-medium text-yellow-700">Featured</span>
            </div>
          )}
        </div>
        
        {/* Creator */}
        <p className="text-xs text-gray-500 mb-3">by {benchmark.creator}</p>
        
        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{benchmark.description}</p>
        
        {/* Type and Tasks */}
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
            {benchmark.type}
          </span>
          <span className="text-xs text-gray-500">{benchmark.tasks} {benchmark.tasks === 1 ? 'task' : 'tasks'}</span>
        </div>
        
        {/* Top Models */}
        <div className="pt-3 border-t border-gray-100">
          <p className="text-xs font-medium text-gray-500 mb-2">Current top 3 (of {benchmark.totalModels})</p>
          <div className="space-y-1.5">
            {benchmark.topModels.slice(0, 3).map((model: any, idx: number) => (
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
        
        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-2">
          <div className="flex items-center gap-1">
            <IconChart />
            <span className="text-xs text-gray-500">{benchmark.totalSubmissions || Math.floor(Math.random() * 100) + 10} submissions</span>
          </div>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View →
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Main Benchmarks Component
const Benchmarks: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Get content based on language
  const content = useMemo(() => {
    const langCode = currentLanguage?.code || 'en';
    return languageMap[langCode] || languageMap.en;
  }, [currentLanguage]);

  // Get benchmarks from content
  const allBenchmarks = content.benchmarks || [];

  // Get categories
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
    label: categories[key]
  }));

  // Filter benchmarks
  const filterBenchmarks = (search: string, category: string) => {
    return allBenchmarks.filter((benchmark: any) => {
      const matchesSearch = benchmark.title.toLowerCase().includes(search.toLowerCase()) ||
                           benchmark.creator.toLowerCase().includes(search.toLowerCase()) ||
                           (benchmark.description && benchmark.description.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = category === 'all' || benchmark.category === category;
      return matchesSearch && matchesCategory;
    });
  };

  const filteredBenchmarks = useMemo(() => 
    filterBenchmarks(searchTerm, activeCategory),
    [searchTerm, activeCategory, allBenchmarks]
  );

  // Group benchmarks by category
  const benchmarksByCategory = useMemo(() => {
    const grouped: Record<string, any[]> = {};
    categoryKeys.forEach(key => {
      if (key !== 'all') {
        grouped[key] = allBenchmarks.filter((benchmark: any) => benchmark.category === key);
      }
    });
    return grouped;
  }, [allBenchmarks]);

  // Featured benchmarks (first 3)
  const featuredBenchmarks = useMemo(() => {
    return allBenchmarks.filter((b: any) => b.featured).slice(0, 3);
  }, [allBenchmarks]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cookie Notice */}
      <div className="bg-gray-800 text-white text-sm p-3 text-center sticky top-0 z-50">
        <span>{content.cookieNotice} </span>
        <button className="underline ml-2 font-semibold hover:text-gray-300">{content.cookieLearnMore}</button>
        <button className="ml-4 bg-blue-600 px-3 py-1 rounded text-xs font-bold hover:bg-blue-700">{content.cookieOk}</button>
      </div>

      <div className="flex">
        {/* SIDEBAR (LEFT) */}
        <aside className={`fixed left-0 top-12 h-full bg-white border-r border-gray-200 z-40 transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-64'} hidden md:block`}>
          <div className="flex flex-col h-full">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">MD</span>
                </div>
                {!sidebarCollapsed && <span className="font-bold text-xl text-gray-800">MLDataSci.go</span>}
              </div>
            </div>

            <button 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="absolute -right-3 top-20 bg-white border border-gray-200 rounded-full p-1 shadow-md hidden lg:block"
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
                      to={item.path}
                      className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-colors ${item.active ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'}`}
                    >
                      <item.icon />
                      {!sidebarCollapsed && <span className="font-medium">{item.name}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                  <IconUser />
                </div>
                {!sidebarCollapsed && (
                  <div>
                    <p className="text-sm font-medium text-gray-700">{content.sidebar?.guestUser || 'Guest User'}</p>
                    <div className="flex gap-2 text-xs">
                      <button className="text-blue-600 hover:text-blue-700">{content.sidebar?.signIn || 'Sign In'}</button>
                      <span className="text-gray-400">|</span>
                      <button className="text-blue-600 hover:text-blue-700">{content.sidebar?.register || 'Register'}</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'md:ml-20' : 'md:ml-64'} w-full`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            
            {/* Header Section */}
            <div className="bg-gradient-to-r from-green-600 to-teal-700 rounded-2xl overflow-hidden mb-8">
              <div className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12">
                <div className="text-white mb-6 md:mb-0">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{content.pageTitle}</h1>
                  <p className="text-green-100 max-w-2xl text-base md:text-lg">{content.pageSubtitle}</p>
                  <div className="flex gap-3 mt-4">
                    <button className="bg-white text-green-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition">
                      {content.viewDocsButton}
                    </button>
                    <button className="border border-white text-white px-4 py-2 rounded-lg font-medium hover:bg-white/10 transition">
                      {content.sdkButton}
                    </button>
                  </div>
                </div>
                <div className="w-40 h-40 md:w-56 md:h-56">
                  <img 
                    src="https://www.kaggle.com/static/images/benchmarks/landing-header-light.svg " 
                    alt="Benchmarks" 
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://storage.googleapis.com/kaggle-organizations/3986/thumbnail.png';
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Search Bar */}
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

            {/* Category Filters */}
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

            {/* FEATURED BENCHMARKS SECTION */}
            {activeCategory === 'all' && !searchTerm && (
              <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{content.featuredTitle}</h2>
                    <p className="text-gray-500 text-sm">{content.featuredSubtitle}</p>
                  </div>
                  <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                    {content.seeAllFeatured || "See all featured"} →
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredBenchmarks.map((benchmark: any) => (
                    <BenchmarkCard key={benchmark.id} benchmark={benchmark} />
                  ))}
                </div>
              </div>
            )}

            {/* INTRODUCING COMMUNITY BENCHMARKS SECTION */}
            {activeCategory === 'all' && !searchTerm && (
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 mb-12 border border-purple-100">
                <div className="flex flex-col md:flex-row items-center justify-between">
                  <div className="mb-4 md:mb-0">
                    <h2 className="text-xl font-bold text-gray-900">{content.communityIntroTitle}</h2>
                    <p className="text-gray-600 text-sm mt-1">{content.communityIntroDesc}</p>
                  </div>
                  <button className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg font-medium transition">
                    {content.viewCommunityButton}
                  </button>
                </div>
              </div>
            )}

            {/* EXPLORE GAME ARENA SECTION */}
            {activeCategory === 'all' && !searchTerm && (
              <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">{content.exploreGameArenaTitle}</h2>
                  <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                    {content.seeAllGames || "See All"} →
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {content.gameArenaGames?.map((game: any, idx: number) => (
                    <div key={idx} className="bg-white rounded-xl border border-gray-200 p-4 text-center hover:shadow-md transition cursor-pointer">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <IconGameArena />
                      </div>
                      <p className="font-medium text-gray-800 text-sm">{game.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* COMMUNITY BENCHMARKS SECTION */}
            {activeCategory === 'all' && !searchTerm && benchmarksByCategory.community && benchmarksByCategory.community.length > 0 && (
              <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">{categories.community}</h2>
                  <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                    {content.seeAllCommunity || "See All"} →
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {benchmarksByCategory.community.slice(0, 3).map((benchmark: any) => (
                    <BenchmarkCard key={benchmark.id} benchmark={benchmark} />
                  ))}
                </div>
              </div>
            )}

            {/* REASONING SECTION */}
            {activeCategory === 'all' && !searchTerm && benchmarksByCategory.reasoning && benchmarksByCategory.reasoning.length > 0 && (
              <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">{categories.reasoning}</h2>
                  <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                    {content.seeAllReasoning || "See All"} →
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {benchmarksByCategory.reasoning.slice(0, 3).map((benchmark: any) => (
                    <BenchmarkCard key={benchmark.id} benchmark={benchmark} />
                  ))}
                </div>
              </div>
            )}

            {/* CODING SECTION */}
            {activeCategory === 'all' && !searchTerm && benchmarksByCategory.coding && benchmarksByCategory.coding.length > 0 && (
              <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">{categories.coding}</h2>
                  <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                    {content.seeAllCoding || "See All"} →
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {benchmarksByCategory.coding.slice(0, 3).map((benchmark: any) => (
                    <BenchmarkCard key={benchmark.id} benchmark={benchmark} />
                  ))}
                </div>
              </div>
            )}

            {/* FACTUALITY SECTION */}
            {activeCategory === 'all' && !searchTerm && benchmarksByCategory.factuality && benchmarksByCategory.factuality.length > 0 && (
              <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">{categories.factuality}</h2>
                  <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                    {content.seeAllFactuality || "See All"} →
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {benchmarksByCategory.factuality.slice(0, 3).map((benchmark: any) => (
                    <BenchmarkCard key={benchmark.id} benchmark={benchmark} />
                  ))}
                </div>
              </div>
            )}

            {/* MATH SECTION */}
            {activeCategory === 'all' && !searchTerm && benchmarksByCategory.math && benchmarksByCategory.math.length > 0 && (
              <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">{categories.math}</h2>
                  <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                    {content.seeAllMath || "See All"} →
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {benchmarksByCategory.math.slice(0, 3).map((benchmark: any) => (
                    <BenchmarkCard key={benchmark.id} benchmark={benchmark} />
                  ))}
                </div>
              </div>
            )}

            {/* FILTERED/SEARCH RESULTS */}
            {(searchTerm || activeCategory !== 'all') && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {searchTerm ? `Search Results (${filteredBenchmarks.length})` : categories[activeCategory]}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredBenchmarks.map((benchmark: any) => (
                    <BenchmarkCard key={benchmark.id} benchmark={benchmark} />
                  ))}
                </div>
                {filteredBenchmarks.length === 0 && (
                  <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                    <p className="text-gray-500">No benchmarks found matching "{searchTerm}"</p>
                  </div>
                )}
              </div>
            )}

            {/* Footer Section */}
            <div className="text-center py-12 border-t border-gray-200 mt-12">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{content.footerTitle}</h3>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg shadow-sm transition">
                  {content.exploreAllButton}
                </button>
                <button className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 font-medium py-2 px-6 rounded-lg shadow-sm transition">
                  {content.applyGrantButton}
                </button>
              </div>
              <div className="mt-8 pt-4 text-sm text-gray-500">
                <span>© 2025 MLDataSci.go</span>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Mobile Menu Button */}
      <button className="md:hidden fixed bottom-4 right-4 bg-green-600 text-white p-3 rounded-full shadow-lg z-50">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
  );
};

export default Benchmarks;