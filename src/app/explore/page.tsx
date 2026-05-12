'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Compass, Zap, Target, Layers } from 'lucide-react';
import { colors } from '@/data/colors/theme';
import { useLanguage } from '@/contexts/LanguageContext';

interface ExploreContent {
  title: string;
  subtitle: string;
  content: string[];
  sections?: { title: string }[];
}

export default function ExplorePage() {
  const { currentLanguage } = useLanguage();
  const [pageContent, setPageContent] = useState<ExploreContent | null>(null);

  useEffect(() => {
    const loadContent = async () => {
      try {
        const content = await import(`@/data/text/${currentLanguage.code}/explore.json`);
        setPageContent(content.default);
      } catch (error) {
        const content = await import('@/data/text/en/explore.json');
        setPageContent(content.default);
      }
    };
    
    loadContent();
  }, [currentLanguage]);

  if (!pageContent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  const exploreItems = [
    {
      title: 'Technology Solutions',
      description: 'Advanced technology solutions for modern businesses',
      icon: Zap,
      path: '/explore/technology',
      color: colors.primaryColor1
    },
    {
      title: 'Strategy & Planning', 
      description: 'Strategic planning and business development',
      icon: Target,
      path: '/explore/strategy',
      color: colors.primaryColor2
    },
    {
      title: 'Implementation',
      description: 'End-to-end implementation services',
      icon: Layers,
      path: '/explore/implementation', 
      color: colors.primaryColor3
    }
  ];

  return (
    <div className="min-h-screen py-12 px-4 pt-24" style={{ backgroundColor: colors.backgroundLight }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-6">
            <div
              className="p-6 rounded-3xl shadow-xl"
              style={{ backgroundColor: colors.primaryColor1 }}
            >
              <Compass className="text-white" size={48} />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            {pageContent.title}
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-gray-600">
            {pageContent.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-xl p-8 mb-12 border border-gray-100"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-6 text-gray-900">
                What You'll Discover
              </h2>
              {pageContent.content.map((item, index) => (
                <p key={index} className="mb-4 text-gray-600 leading-relaxed">
                  {item}
                </p>
              ))}
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-6 text-gray-900">
                Explore Categories
              </h3>
              <div className="space-y-4">
                {pageContent.sections?.map((section, index) => (
                  <div key={index} className="flex items-center group cursor-pointer">
                    <div
                      className="w-3 h-3 rounded-full mr-4 group-hover:scale-125 transition"
                      style={{ backgroundColor: colors.accent }}
                    />
                    <span className="text-gray-700 group-hover:text-blue-600 transition font-medium">
                      {section.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {exploreItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100"
              >
                <div 
                  className="p-8 text-white relative overflow-hidden"
                  style={{ backgroundColor: item.color }}
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-150 transition-transform duration-500">
                    <IconComponent size={120} />
                  </div>
                  <IconComponent size={40} className="mb-6 relative z-10" />
                  <h3 className="text-2xl font-bold mb-2 relative z-10">{item.title}</h3>
                </div>
                <div className="p-8">
                  <p className="mb-6 text-gray-600">
                    {item.description}
                  </p>
                  <Link
                    href={item.path}
                    className="inline-flex items-center font-bold text-lg group-hover:translate-x-2 transition-transform"
                    style={{ color: item.color }}
                  >
                    Explore Now
                    <ArrowRight size={20} className="ml-2" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-24 bg-gradient-to-br from-gray-900 to-black rounded-[3rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500 rounded-full blur-[120px]"></div>
          </div>
          
          <div className="max-w-3xl mx-auto relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-12 text-gray-400">
              Join thousands of satisfied customers who have transformed their businesses with our solutions.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-10 py-5 bg-white text-black rounded-full font-bold text-lg hover:bg-gray-100 transition transform hover:scale-105 active:scale-95 shadow-xl"
            >
              Contact Us Today
              <ArrowRight size={24} className="ml-3" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
