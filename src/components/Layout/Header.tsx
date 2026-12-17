'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Menu, X, Globe, LogOut } from 'lucide-react';
import { colors } from '../../data/colors/theme';
import { useSession, signOut } from 'next-auth/react';
import { useLanguage } from '../../contexts/LanguageContext';

// Language files
import enHeader from './en/header.json';
import zhHeader from './zh/header.json';
import jaHeader from './ja/header.json';
import esHeader from './es/header.json';

const languageMap = { en: enHeader, zh: zhHeader, ja: jaHeader, es: esHeader };

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [pageContent, setPageContent] = useState<any>(null);

  const { data: session, status } = useSession();
  const { currentLanguage, changeLanguage, availableLanguages } = useLanguage();
  const router = useRouter();

  const user = session?.user as any;
  const isAuthenticated = status === 'authenticated';

  // 🔥 Keyboard Shortcut (Ctrl + K / Ctrl + J feel)
  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsLanguageOpen((prev) => !prev); // example action
      }
    };

    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  // Load language
  useEffect(() => {
    const content =
      languageMap[currentLanguage?.code as keyof typeof languageMap] ??
      languageMap.en;
    setPageContent(content);
  }, [currentLanguage]);

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push('/');
    router.refresh();
  };

  if (!pageContent) return null;

  return (
    <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* 🔵 LEFT: LOGO + NAME */}
        <Link href="/" className="flex items-center gap-2">
          <img src="/mldatasci.ico" className="w-9 h-9 rounded-md" />
          <span className="text-xl font-bold text-indigo-600">
            MLDataSci
          </span>
        </Link>

        {/* 🟢 CENTER NAV */}
        <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
          <Link href="/competitions" className="hover:text-indigo-600">Competitions</Link>
          <Link href="/benchmarks" className="hover:text-indigo-600">Bench Marks</Link>
          <Link href="/gamearena" className="hover:text-indigo-600">Game Arena</Link>
          <Link href="/datasets" className="hover:text-indigo-600">Data Hub</Link>
        </nav>

        {/* 🟡 RIGHT SIDE */}
        <div className="flex items-center gap-3">

          {/* 🌐 Language Switch */}
          <div className="relative">
            <button
              onClick={() => setIsLanguageOpen(!isLanguageOpen)}
              className="flex items-center gap-1 px-2 py-1 rounded hover:bg-gray-100"
            >
              <Globe size={16} />
              <span>{currentLanguage?.flag}</span>
            </button>

            {isLanguageOpen && (
              <div className="absolute right-0 mt-2 bg-white border rounded-lg shadow-lg w-40">
                <div className="p-2 text-xs font-semibold border-b">
                  {pageContent.languageSelector.heading}
                </div>

                {availableLanguages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      changeLanguage(lang.code);
                      setIsLanguageOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-gray-100 flex gap-2"
                  >
                    <span>{lang.flag}</span>
                    {lang.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 👤 AUTH */}
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              {user?.role === 'admin' && (
                <Link href="/admin" className="text-xs px-2 py-1 bg-red-100 text-red-600 rounded-md font-bold hover:bg-red-200">
                  Dashboard
                </Link>
              )}
              <span className="hidden sm:block text-sm text-gray-600">
                {user?.name}
              </span>
              <button 
                onClick={handleLogout}
                className="p-2 hover:bg-gray-100 rounded-full text-gray-500 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" className="text-sm px-3 py-1 border rounded hover:bg-gray-50">
                {pageContent.nav.login}
              </Link>
              <Link
                href="/signup"
                className="text-sm px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors"
              >
                {pageContent.nav.signup}
              </Link>
            </div>
          )}

          {/* 📱 MOBILE MENU */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* 📱 MOBILE DROPDOWN */}
      {isMenuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 flex flex-col">
          <Link href="/datasets">Datasets</Link>
          <Link href="/competitions">Competitions</Link>
          <Link href="/benchmarks">Benchmarks</Link>
          <Link href="/gamearena">Game Arena</Link>
        </div>
      )}
    </header>
  );
};

export default Header;