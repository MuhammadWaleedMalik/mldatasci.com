// src/pages/Home.tsx - Complete with Image-Top Cards and Language Support
import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

// Import language files
import enCompetitions from '../data/text/en/about.json';
import zhCompetitions from '../data/text/zh/about.json';
import jaCompetitions from '../data/text/ja/about.json';
import esCompetitions from '../data/text/es/about.json';

const languageMap: Record<string, any> = {
  en: enCompetitions,
  zh: zhCompetitions,
  ja: jaCompetitions,
  es: esCompetitions,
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

const IconCalendar = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const IconTrophy = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18v-5m0 0a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v5a2 2 0 002 2h7zm0 0a2 2 0 01-2 2H7a2 2 0 01-2-2m10-4h3a2 2 0 002-2V6a2 2 0 00-2-2h-3" />
  </svg>
);

const IconUsers = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

// Navigation items
const navItems = [
  { name: 'Home', icon: IconHome, path: '/', active: false },
  { name: 'Competitions', icon: IconCompetitions, path: '/competitions', active: true },
  { name: 'Benchmarks', icon: IconBenchmarks, path: '/benchmarks', active: false },
  { name: 'Game Arena', icon: IconGameArena, path: '/game-arena', active: false },
  { name: 'Data Hub', icon: IconDataHub, path: '/data-hub', active: false },
  { name: 'More', icon: IconMore, path: '/more', active: false },
];

// Competition Card Component with Image on Top
const CompetitionCard: React.FC<{ competition: any }> = ({ competition }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      {/* Image - Top half of the card */}
      <div className="h-48 w-full overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100">
        <img 
          src={competition.image} 
          alt={competition.title} 
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop';
          }}
        />
      </div>
      
      {/* Content Area */}
      <div className="p-5">
        {/* Title */}
        <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1 hover:text-blue-600 transition">
          {competition.title}
        </h3>
        
        {/* Organizer */}
        <p className="text-xs text-gray-500 mb-3">organized by {competition.organizer}</p>
        
        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{competition.description}</p>
        
        {/* Details Row - Prize, Date, Teams */}
        <div className="flex flex-wrap items-center gap-4 mb-3 pt-2 border-t border-gray-100">
          {competition.prize && (
            <div className="flex items-center gap-1">
              <IconTrophy />
              <span className="text-sm font-semibold text-green-600">{competition.prize}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <IconCalendar />
            <span className="text-xs text-gray-500">{competition.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <IconUsers />
            <span className="text-xs text-gray-500">{competition.teams}</span>
          </div>
        </div>
        
        {/* Price and Type Tags */}
        <div className="flex flex-wrap gap-2 mt-2">
          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
            {competition.type}
          </span>
          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
            {competition.price}
          </span>
          {competition.status && (
            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
              {competition.status}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// Main Home Component
const Competitions: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Get content based on language
  const content = useMemo(() => {
    const langCode = currentLanguage?.code || 'en';
    return languageMap[langCode] || languageMap.en;
  }, [currentLanguage]);

  // Get competitions from content
  const allCompetitions = content.competitions || [];

  // Get category translations
  const categories = content.categories || {
    all: 'All competitions',
    featured: 'Featured',
    hackathons: 'Hackathons',
    gettingStarted: 'Getting Started',
    research: 'Research',
    community: 'Community',
    playground: 'Playground',
    simulations: 'Simulations'
  };

  // Category keys for display
  const categoryKeys = ['all', 'featured', 'hackathons', 'gettingStarted', 'research', 'community', 'playground', 'simulations'];
  
  // Map category keys to values
  const categoryList = categoryKeys.map(key => ({
    key,
    label: categories[key]
  }));

  // Filter competitions
  const filterCompetitions = (search: string, category: string) => {
    return allCompetitions.filter((comp: any) => {
      const matchesSearch = comp.title.toLowerCase().includes(search.toLowerCase()) ||
                           comp.organizer.toLowerCase().includes(search.toLowerCase()) ||
                           (comp.description && comp.description.toLowerCase().includes(search.toLowerCase()));
      const categoryValue = category === 'all' ? comp.category : 
                            category === 'gettingStarted' ? 'Getting Started' :
                            category === 'featured' ? 'Featured' :
                            category === 'hackathons' ? 'Hackathons' :
                            category === 'research' ? 'Research' :
                            category === 'community' ? 'Community' :
                            category === 'playground' ? 'Playground' :
                            category === 'simulations' ? 'Simulations' : comp.category;
      const matchesCategory = category === 'all' || comp.category === categoryValue;
      return matchesSearch && matchesCategory;
    });
  };

  const filteredCompetitions = useMemo(() => 
    filterCompetitions(searchTerm, activeCategory),
    [searchTerm, activeCategory, allCompetitions]
  );

  // Group competitions by category for display
  const competitionsByCategory = useMemo(() => {
    const grouped: Record<string, any[]> = {};
    categoryKeys.forEach(key => {
      const categoryValue = key === 'all' ? 'All' :
                           key === 'gettingStarted' ? 'Getting Started' :
                           key === 'featured' ? 'Featured' :
                           key === 'hackathons' ? 'Hackathons' :
                           key === 'research' ? 'Research' :
                           key === 'community' ? 'Community' :
                           key === 'playground' ? 'Playground' :
                           key === 'simulations' ? 'Simulations' : '';
      grouped[key] = allCompetitions.filter((comp: any) => comp.category === categoryValue);
    });
    return grouped;
  }, [allCompetitions]);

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
            {/* Logo Area */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">MD</span>
                </div>
                {!sidebarCollapsed && <span className="font-bold text-xl text-gray-800">MLDataSci.go</span>}
              </div>
            </div>

            {/* Collapse Toggle */}
            <button 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="absolute -right-3 top-20 bg-white border border-gray-200 rounded-full p-1 shadow-md hidden lg:block"
            >
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sidebarCollapsed ? "M13 5l7 7-7 7" : "M11 19l-7-7 7-7"} />
              </svg>
            </button>

            {/* Navigation */}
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

            {/* User Section */}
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

        {/* MAIN CONTENT (RIGHT) */}
        <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'md:ml-20' : 'md:ml-64'} w-full`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            
            {/* Header Section */}
            <div className="bg-white text-black rounded-2xl overflow-hidden mb-8">
              <div className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12">
                <div className="text-black mb-6 md:mb-0">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{content.pageTitle}</h1>
                  <p className="text-blue-800 max-w-lg text-base md:text-lg">{content.pageSubtitle}</p>
                </div>
                <div className="w-40 h-40 md:w-56 md:h-56">
                  <img 
                    src="https://www.kaggle.com/static/images/competitions/landing-header-light.svg" 
                    alt="Competitions" 
                    className="w-full h-full object-contain"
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
                  className="w-full border border-gray-300 rounded-lg py-3 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400"
                />
              </div>
            </div>

            {/* Keyword Categories */}
            <div className="mb-8">
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {categoryList.map((category) => (
                  <button
                    key={category.key}
                    onClick={() => setActiveCategory(category.key)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeCategory === category.key ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'}`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Competitions Grid */}
            <div className="space-y-12">
              {/* Show category sections when not searching */}
              {!searchTerm && activeCategory === 'all' && (
                <>
                  {categoryKeys.filter(key => key !== 'all').map((categoryKey) => {
                    const comps = competitionsByCategory[categoryKey] || [];
                    if (comps.length === 0) return null;
                    
                    return (
                      <div key={categoryKey} className="scroll-mt-20">
                        <div className="flex justify-between items-center mb-4">
                          <div>
                            <h2 className="text-2xl font-bold text-gray-900">{categories[categoryKey]}</h2>
                            {content.categoryDescriptions && (
                              <p className="text-gray-500 text-sm">
                                {content.categoryDescriptions[categoryKey === 'gettingStarted' ? 'gettingStarted' : 
                                 categoryKey === 'hackathons' ? 'hackathons' : 
                                 categoryKey === 'featured' ? 'featured' : '']}
                              </p>
                            )}
                          </div>
                          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">{content.buttons?.seeAll || 'See all'} →</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {comps.slice(0, 6).map((competition: any) => (
                            <CompetitionCard key={competition.id} competition={competition} />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </>
              )}

              {/* Filtered/Search Results */}
              {(searchTerm || activeCategory !== 'all') && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {searchTerm ? `Search Results (${filteredCompetitions.length})` : categories[activeCategory]}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCompetitions.map((competition: any) => (
                      <CompetitionCard key={competition.id} competition={competition} />
                    ))}
                  </div>
                  {filteredCompetitions.length === 0 && (
                    <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                      <p className="text-gray-500">No competitions found matching "{searchTerm}"</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer Section */}
            <div className="text-center py-12 border-t border-gray-200 mt-12">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Didn't find what you were looking for?</h3>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg shadow-sm transition">
                  {content.buttons?.exploreAll || 'Explore all competitions'}
                </button>
                <button className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 font-medium py-2 px-6 rounded-lg shadow-sm transition">
                  {content.buttons?.learnCommunity || 'Learn about Community Competitions'}
                </button>
                <button className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 font-medium py-2 px-6 rounded-lg shadow-sm transition">
                  {content.buttons?.applyGrant || 'Apply for a Grant'}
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
      <button className="md:hidden fixed bottom-4 right-4 bg-blue-600 text-white p-3 rounded-full shadow-lg z-50">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
  );
};

export default Competitions;