// src/pages/GameArena.tsx - Complete with Game Arena UI and Language Support
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

// Import language files
import enAccess from '../data/text/en/access.json';
import zhAccess from '../data/text/zh/access.json';
import jaAccess from '../data/text/ja/access.json';
import esAccess from '../data/text/es/access.json';

const languageMap: Record<string, any> = {
  en: enAccess,
  zh: zhAccess,
  ja: jaAccess,
  es: esAccess,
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

const IconCalendar = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const IconPlay = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

// Navigation items (same as Competitions)
const navItems = [
  { name: 'Home', icon: IconHome, path: '/', active: false },
  { name: 'Competitions', icon: IconCompetitions, path: '/competitions', active: false },
  { name: 'Benchmarks', icon: IconBenchmarks, path: '/benchmarks', active: false },
  { name: 'Game Arena', icon: IconGameArena, path: '/game-arena', active: true },
  { name: 'Data Hub', icon: IconDataHub, path: '/data-hub', active: false },
  { name: 'More', icon: IconMore, path: '/more', active: false },
];

// Leaderboard Row Component
const LeaderboardRow: React.FC<{ rank: number; model: any }> = ({ rank, model }) => {
  return (
    <motion.tr
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: rank * 0.05 }}
      className="border-b border-gray-100 hover:bg-gray-50 transition"
    >
      <td className="py-3 px-4 font-bold text-gray-700">#{rank}</td>
      <td className="py-3 px-4">
        <div>
          <p className="font-semibold text-gray-900">{model.name}</p>
          <p className="text-xs text-gray-500">{model.provider}</p>
        </div>
      </td>
      <td className="py-3 px-4 text-center">
        <span className="font-bold text-lg text-gray-900">{model.score}</span>
        <span className="text-xs text-gray-400 ml-1">Elo</span>
      </td>
      <td className="py-3 px-4 text-center text-sm text-gray-600">{model.episodesPlayed.toLocaleString()}</td>
      <td className="py-3 px-4 text-center text-sm text-gray-600">{model.gamesCovered}</td>
    </motion.tr>
  );
};

// Game Card Component
const GameCard: React.FC<{ game: any }> = ({ game }) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-bold text-lg text-gray-900 mb-1">{game.name}</h3>
            <p className="text-xs text-gray-500">{game.organizer} · Last update {game.lastUpdate}</p>
          </div>
          {game.rank && (
            <div className="bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full px-2 py-1">
              <span className="text-xs font-bold text-white">#{game.rank}</span>
            </div>
          )}
        </div>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{game.description}</p>
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <IconTrophy />
            <span className="text-sm font-semibold text-blue-600">#{game.topModel}</span>
            <span className="text-xs text-gray-500">{game.topModelName}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <IconChart />
            <span>{game.models} models</span>
          </div>
        </div>
        <button className="mt-4 w-full py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-700 transition flex items-center justify-center gap-2">
          <IconPlay />
          {game.buttonText || 'Play Game →'}
        </button>
      </div>
    </motion.div>
  );
};

// Dataset Card Component
const DatasetCard: React.FC<{ dataset: any }> = ({ dataset }) => {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 mb-1">{dataset.name}</h4>
          <p className="text-xs text-gray-500 mb-2">{dataset.organizer}</p>
          <div className="flex flex-wrap gap-3 text-xs text-gray-500">
            <span>Usability {dataset.usability}</span>
            <span>· Updated {dataset.updated}</span>
            <span>· {dataset.size}</span>
            <span>· {dataset.downloads.toLocaleString()} downloads</span>
          </div>
        </div>
        <div className="bg-gray-100 rounded-full px-2 py-1">
          <span className="text-xs font-medium text-gray-600">{dataset.files} Files</span>
        </div>
      </div>
    </motion.div>
  );
};

// Main Game Arena Component
const GameArena: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'games'>('leaderboard');

  // Get content based on language
  const content = useMemo(() => {
    const langCode = currentLanguage?.code || 'en';
    return languageMap[langCode] || languageMap.en;
  }, [currentLanguage]);

  // Get data from content
  const leaderboardData = content.leaderboard || [];
  const gamesData = content.games || [];
  const datasetsData = content.datasets || [];

  // Filter games based on search
  const filteredGames = gamesData.filter((game: any) =>
    game.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cookie Notice */}
      <div className="bg-gray-800 text-white text-sm p-3 text-center sticky top-0 z-50">
        <span>{content.cookieNotice} </span>
        <button className="underline ml-2 font-semibold hover:text-gray-300">{content.cookieLearnMore}</button>
        <button className="ml-4 bg-blue-600 px-3 py-1 rounded text-xs font-bold hover:bg-blue-700">{content.cookieOk}</button>
      </div>

      <div className="flex">
        {/* SIDEBAR (LEFT) - Same as Competitions */}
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
            <div className="bg-white rounded-2xl overflow-hidden mb-8">
              <div className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12">
                <div className="text-black mb-6 md:mb-0">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{content.pageTitle}</h1>
                  <p className="text-purple-600 max-w-lg text-base md:text-lg">{content.pageSubtitle}</p>
                  <button className="mt-4 bg-white text-purple-700 px-5 py-2 rounded-lg font-medium hover:bg-gray-100 transition shadow-lg">
                    {content.readBlogButton}
                  </button>
                </div>
                <div className="w-full h-full">
                  <img 
                    src="https://www.kaggle.com/static/images/benchmarks/game-arena/game-arena-header.gif" 
                    alt="Game Arena" 
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://storage.googleapis.com/kaggle-organizations/3986/thumbnail.png';
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-4 mb-6 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('leaderboard')}
                className={`pb-3 px-2 font-medium transition ${activeTab === 'leaderboard' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Q&A · Leaderboard
              </button>
              <button
                onClick={() => setActiveTab('games')}
                className={`pb-3 px-2 font-medium transition ${activeTab === 'games' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                All Games
              </button>
            </div>

            {/* Search Bar */}
            {activeTab === 'games' && (
              <div className="mb-8">
                <div className="relative max-w-md">
                  <IconSearch />
                  <input
                    type="text"
                    placeholder={content.searchPlaceholder || "Search games..."}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg py-3 pl-12 pr-4 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-gray-900 placeholder-gray-400"
                  />
                </div>
              </div>
            )}

            {/* LEADERBOARD SECTION */}
            {activeTab === 'leaderboard' && (
              <>
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-8">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">#</th>
                          <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Model</th>
                          <th className="text-center py-4 px-4 text-sm font-semibold text-gray-600">Score</th>
                          <th className="text-center py-4 px-4 text-sm font-semibold text-gray-600">Episodes Played</th>
                          <th className="text-center py-4 px-4 text-sm font-semibold text-gray-600">Games Covered</th>
                        </tr>
                      </thead>
                      <tbody>
                        {leaderboardData.map((model: any, idx: number) => (
                          <LeaderboardRow key={model.id} rank={idx + 1} model={model} />
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="p-4 bg-gray-50 border-t border-gray-200 text-center">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      {content.seeFullBenchmark || "See Full Benchmark →"}
                    </button>
                  </div>
                </div>

                {/* Featured Games Section (similar to Competitions section) */}
                <div className="mb-12">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-900">{content.featuredGamesTitle || "Featured Games"}</h2>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      {content.seeAllGames || "See all games →"}
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {gamesData.slice(0, 3).map((game: any) => (
                      <GameCard key={game.id} game={game} />
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* ALL GAMES SECTION */}
            {activeTab === 'games' && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                  {filteredGames.map((game: any) => (
                    <GameCard key={game.id} game={game} />
                  ))}
                </div>
                {filteredGames.length === 0 && (
                  <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                    <p className="text-gray-500">No games found matching "{searchTerm}"</p>
                  </div>
                )}
              </>
            )}

            {/* GAMEPLAY DATASETS SECTION */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.datasetsTitle || "Gameplay Datasets"}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {datasetsData.map((dataset: any) => (
                  <DatasetCard key={dataset.id} dataset={dataset} />
                ))}
              </div>
            </div>

            {/* WHAT IS GAME ARENA SECTION */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 mb-12 text-white">
              <h2 className="text-2xl font-bold mb-4">{content.whatIsTitle || "What is Game Arena?"}</h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                {content.whatIsDescription}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-800/50 rounded-xl p-4">
                  <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center mb-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.414 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold mb-2">Environment</h3>
                  <p className="text-sm text-gray-400">{content.environmentDesc}</p>
                </div>
                <div className="bg-gray-800/50 rounded-xl p-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mb-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <h3 className="font-semibold mb-2">Harness</h3>
                  <p className="text-sm text-gray-400">{content.harnessDesc}</p>
                </div>
                <div className="bg-gray-800/50 rounded-xl p-4">
                  <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center mb-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold mb-2">Visualizers</h3>
                  <p className="text-sm text-gray-400">{content.visualizersDesc}</p>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
                    <IconChart />
                  </div>
                  <div>
                    <h3 className="font-semibold">Leaderboards</h3>
                    <p className="text-sm text-gray-400">{content.leaderboardsDesc}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Past Events / YouTube Videos Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{content.pastEventsTitle || "Past Events"}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {content.videos?.map((video: any, idx: number) => (
                  <div key={idx} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition cursor-pointer">
                    <div className="aspect-video bg-gray-900 flex items-center justify-center">
                      <svg className="w-12 h-12 text-white opacity-80" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-medium text-gray-900 line-clamp-2">{video.title}</p>
                      <p className="text-xs text-gray-500 mt-1">{video.source}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                YouTube Playlist →
              </button>
            </div>

            {/* Footer */}
            <div className="text-center py-12 border-t border-gray-200 mt-12">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Ready to test your model in the Game Arena?</h3>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-6 rounded-lg shadow-sm transition">
                  {content.submitModelButton || "Submit Your Model"}
                </button>
                <button className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 font-medium py-2 px-6 rounded-lg shadow-sm transition">
                  {content.learnMoreButton || "Learn More"}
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
      <button className="md:hidden fixed bottom-4 right-4 bg-purple-600 text-white p-3 rounded-full shadow-lg z-50">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
  );
};

export default GameArena;