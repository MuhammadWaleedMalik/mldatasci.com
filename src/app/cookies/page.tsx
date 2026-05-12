'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, Settings, Shield, Globe, X } from 'lucide-react';
import { websiteInfo } from '@/data/website/info';
import { useLanguage } from '@/contexts/LanguageContext';
import { colors } from '@/data/colors/theme';

// Import language files
import enCookies from '@/data/text/en/cookies.json';
import zhCookies from '@/data/text/zh/cookies.json';
import jaCookies from '@/data/text/ja/cookies.json';
import esCookies from '@/data/text/es/cookies.json';

const languageMap = {
  en: enCookies,
  zh: zhCookies,
  ja: jaCookies,
  es: esCookies,
};

interface CookiesContent {
  title: string;
  subtitle: string;
  content: string[];
  sections: {
    title: string;
    content: string;
  }[];
}

export default function CookiesPage() {
  const { currentLanguage } = useLanguage();
  const [visibleSections, setVisibleSections] = useState<boolean[]>(new Array(4).fill(true));

  const pageContent = (languageMap[currentLanguage?.code as keyof typeof languageMap] || languageMap.en) as CookiesContent;

  const sectionIcons = [
    <Cookie key="cookie" size={30} style={{ color: colors.primaryColor1 }} />,
    <Settings key="settings" size={30} style={{ color: colors.primaryColor1 }} />,
    <Shield key="shield" size={30} style={{ color: colors.primaryColor1 }} />,
    <Globe key="globe" size={30} style={{ color: colors.primaryColor1 }} />,
  ];

  const handleDismiss = (index: number) => {
    setVisibleSections((prev) => {
      const newVisible = [...prev];
      newVisible[index] = false;
      return newVisible;
    });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.backgroundLight }}>
      {/* Hero Section */}
      <section 
        className="relative min-h-[50vh] flex items-center justify-center px-6 py-20 bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1516321310762-9c4cf4cdcc98')`
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="text-center max-w-5xl mx-auto"
        >
          <h1
            className="text-4xl md:text-6xl font-extrabold text-white mb-5 tracking-tight"
            style={{ textShadow: '2px 2px 10px rgba(0, 0, 0, 0.9)' }}
          >
            {pageContent.title?.replace('{websiteName}', websiteInfo.name)}
          </h1>
          <p
            className="text-lg md:text-xl text-gray-100 font-medium max-w-3xl mx-auto"
            style={{ textShadow: '1px 1px 5px rgba(0, 0, 0, 0.7)' }}
          >
            {pageContent.subtitle?.replace('{websiteName}', websiteInfo.name)}
          </p>
        </motion.div>
      </section>

      {/* Cookies Sections */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full opacity-30" style={{ backgroundColor: colors.primaryColor1 }}></div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold text-center mb-20"
            style={{ color: colors.textPrimary }}
          >
            Cookie Policies for {websiteInfo.name}
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-8 mb-16 relative z-10 border"
            style={{ borderColor: colors.primaryColor1 }}
          >
            {pageContent.content?.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="text-base mb-5 leading-relaxed"
                style={{ color: colors.textSecondary }}
              >
                {paragraph.replace('{websiteName}', websiteInfo.name)}
              </motion.p>
            ))}
          </motion.div>

          <AnimatePresence>
            {pageContent.sections?.map((section, index) => (
              visibleSections[index] && (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, transition: { duration: 0.4 } }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative bg-white rounded-2xl shadow-lg p-6 mb-8 border z-10 ${index % 2 === 0 ? 'mr-auto' : 'ml-auto'} w-full md:w-5/12`}
                  style={{ borderColor: colors.primaryColor1 }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full z-20" style={{ [index % 2 === 0 ? 'right' : 'left']: '-1rem', backgroundColor: colors.primaryColor1 }}></div>
                  <button
                    onClick={() => handleDismiss(index)}
                    className="absolute top-3 right-3 text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <X size={20} />
                  </button>
                  <div className="flex items-start space-x-4">
                    {sectionIcons[index]}
                    <div>
                      <h3 className="text-lg font-semibold mb-2" style={{ color: colors.textPrimary }}>
                        {section.title.replace('{websiteName}', websiteInfo.name)}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: colors.textSecondary }}>
                        {section.content.replace('{websiteName}', websiteInfo.name)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
