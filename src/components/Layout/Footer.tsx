'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { websiteInfo } from '../../data/website/info';
import { colors } from '../../data/colors/theme';

// 🌍 Import language files
import enFooter from './en/footer.json';
import zhFooter from './zh/footer.json';
import jaFooter from './ja/footer.json';
import esFooter from './es/footer.json';

// 🌐 Language map
const languageMap = {
  en: enFooter,
  zh: zhFooter,
  ja: jaFooter,
  es: esFooter,
};

const Footer: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [content, setContent] = useState<any>(null);

  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    const selected =
      languageMap[currentLanguage?.code as keyof typeof languageMap] ||
      languageMap.en;

    setContent(selected);
  }, [currentLanguage]);

  useEffect(() => {
    fetch('/api/admin/settings')
      .then(res => res.json())
      .then(data => setSettings(data))
      .catch(() => {});
  }, []);

  if (!content) return null;

  const headingAnim = {
    hover: { scale: 1.05, color: '#4f46e5' }
  };

  return (
    <footer className="bg-gray-100 border-t mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* 🔵 LOGO */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src={websiteInfo.logo} className="w-10 h-10" />
            <span className="text-2xl font-bold text-blue-500">
              {settings?.siteName || 'MLDataSci'}
            </span>
          </div>

          <div className="flex gap-4 text-xl text-gray-600">
          </div>
        </div>

        {/* 🟢 PRODUCT */}
        <div>
          <motion.h3 whileHover="hover" variants={headingAnim} className="font-semibold mb-3">
            {content.product}
          </motion.h3>

          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link href="/competitions">{content.links.competitions}</Link></li>
            <li><Link href="/hackathons">{content.links.hackathons}</Link></li>
            <li><Link href="/benchmarks">{content.links.benchmarks}</Link></li>
            <li><Link href="/datasets">{content.links.datasets}</Link></li>
            <li><Link href="/notebooks">{content.links.notebooks}</Link></li>
          </ul>
        </div>

        {/* 🟡 RESOURCES */}
        <div>
          <motion.h3 whileHover="hover" variants={headingAnim} className="font-semibold mb-3">
            {content.resources}
          </motion.h3>

          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link href="/docs">{content.links.documentation}</Link></li>
            <li><Link href="/blogs">{content.links.blog}</Link></li>
            <li><Link href="/host">{content.links.hostCompetition}</Link></li>
            <li><Link href="/apis">{content.links.apis}</Link></li>
            <li><Link href="/community">{content.links.community}</Link></li>
          </ul>
        </div>

        {/* 🔴 COMPANY */}
        <div>
          <motion.h3 whileHover="hover" variants={headingAnim} className="font-semibold mb-3">
            {content.company}
          </motion.h3>

          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link href="/team">{content.links.team}</Link></li>
            <li><Link href="/contact">{content.links.contact}</Link></li>
            <li><Link href="/terms">{content.links.terms}</Link></li>
            <li><Link href="/privacy">{content.links.privacy}</Link></li>
          </ul>
        </div>
      </div>

      {/* ⚫ BOTTOM BAR */}
      <div className="bg-gray-800 text-white text-sm py-3 px-6 flex justify-between">
        <span>© {new Date().getFullYear()} {settings?.siteName || 'MLDataSci'}</span>
        <div className="space-x-3">
          <button className="bg-gray-700 px-3 py-1 rounded">
            {content.buttons.learnMore}
          </button>
          <button className="bg-gray-600 px-3 py-1 rounded">
            {content.buttons.ok}
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;