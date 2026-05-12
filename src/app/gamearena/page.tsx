'use client';
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

// Import language files
import enAccess from '@/data/text/en/access.json';
import zhAccess from '@/data/text/zh/access.json';
import jaAccess from '@/data/text/ja/access.json';
import esAccess from '@/data/text/es/access.json';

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

const IconSearch = () => (
  <svg className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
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

const IconPlay = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const navItems = [
  { name: 'Home', icon: IconHome, path: '/', active: false },
  { name: 'Competitions', icon: IconCompetitions, path: '/competitions', active: false },
  { name: 'Benchmarks', icon: IconBenchmarks, path: '/benchmarks', active: false },
  { name: 'Game Arena', icon: IconGameArena, path: '/gamearena', active: true },
  { name: 'Data Hub', icon: IconDataHub, path: '/datasets', active: false },
];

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
      <td className="py-3 px-4 text-center text-sm text-gray-600">{model.episodesPlayed?.toLocaleString() || 0}</td>
      <td className="py-3 px-4 text-center text-sm text-gray-600">{model.gamesCovered}</td>
    </motion.tr>
  );
};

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

export default function GameArenaPage() {
  const { currentLanguage } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'games'>('leaderboard');

  const content = useMemo(() => {
    const langCode = currentLanguage?.code || 'en';
    return languageMap[langCode] || languageMap.en;
  }, [currentLanguage]);

  const leaderboardData = content.leaderboard || [];
  const gamesData = content.games || [];

  const filteredGames = useMemo(() => {
    return gamesData.filter((game: any) =>
      game.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, gamesData]);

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
            <div className="bg-white rounded-2xl overflow-hidden mb-8 shadow-sm border border-gray-100">
              <div className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12">
                <div className="text-black mb-6 md:mb-0">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{content.pageTitle}</h1>
                  <p className="text-purple-600 max-w-lg text-base md:text-lg">{content.pageSubtitle}</p>
                </div>
                <div className="w-40 h-40 md:w-56 md:h-56">
                  <img 
                    src="https://www.kaggle.com/static/images/benchmarks/game-arena/game-arena-header.gif" 
                    alt="Game Arena" 
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4 mb-6 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('leaderboard')}
                className={`pb-3 px-2 font-medium transition ${activeTab === 'leaderboard' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Leaderboard
              </button>
              <button
                onClick={() => setActiveTab('games')}
                className={`pb-3 px-2 font-medium transition ${activeTab === 'games' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                All Games
              </button>
            </div>

            {activeTab === 'games' && (
              <div className="mb-8">
                <div className="relative max-w-md">
                  <IconSearch />
                  <input
                    type="text"
                    placeholder="Search games..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg py-3 pl-12 pr-4 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-gray-900 placeholder-gray-400"
                  />
                </div>
              </div>
            )}

            {activeTab === 'leaderboard' && (
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-8 shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">#</th>
                        <th className="text-left py-4 px-4 text-sm font-semibold text-gray-600">Model</th>
                        <th className="text-center py-4 px-4 text-sm font-semibold text-gray-600">Score</th>
                        <th className="text-center py-4 px-4 text-sm font-semibold text-gray-600">Episodes</th>
                        <th className="text-center py-4 px-4 text-sm font-semibold text-gray-600">Games</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leaderboardData.map((model: any, idx: number) => (
                        <LeaderboardRow key={model.id} rank={idx + 1} model={model} />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'games' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {filteredGames.map((game: any) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
