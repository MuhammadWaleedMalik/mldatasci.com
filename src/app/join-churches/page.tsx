'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Globe, UserCheck } from 'lucide-react';
import { websiteInfo } from '@/data/website/info';
import { useLanguage } from '@/contexts/LanguageContext';
import { colors } from '@/data/colors/theme';
import ProtectedRoute from '@/components/ProtectedRoute';

// Import language files
import enJoin from '@/data/text/en/join.json';
import zhJoin from '@/data/text/zh/join.json';
import jaJoin from '@/data/text/ja/join.json';
import esJoin from '@/data/text/es/join.json';

const languageMap = {
  en: enJoin,
  zh: zhJoin,
  ja: jaJoin,
  es: esJoin,
};

interface JoinContent {
  hero: {
    title: string;
    subtitle: string;
  };
  joinChurch: {
    title: string;
    description: string;
    steps: {
      id: number;
      title: string;
      description: string;
      icon: string;
    }[];
  };
  registerChurch: {
    title: string;
    description: string;
    form: {
      title: string;
      subtitle: string;
      fields: {
        churchName: string;
        priestName: string;
        email: string;
        role: string;
        denomination: string;
        submit: string;
      };
      roles: string[];
      denominations: string[];
    };
    steps: {
      id: number;
      title: string;
      description: string;
      icon: string;
    }[];
  };
  benefits: {
    title: string;
    items: {
      id: number;
      title: string;
      description: string;
      icon: string;
    }[];
  };
}

function JoinContentComponent() {
  const { currentLanguage } = useLanguage();
  const pageContent: JoinContent = (languageMap[currentLanguage?.code as keyof typeof languageMap] || languageMap.en) as JoinContent;

  const [formData, setFormData] = useState({
    churchName: '',
    priestName: '',
    email: '',
    role: '',
    denomination: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Registration submitted:', formData);
    setFormData({ churchName: '', priestName: '', email: '', role: '', denomination: '' });
  };

  const processText = (text: string) => {
    if (!text) return '';
    return text
      .replace(/\{website\.name\}/g, websiteInfo?.name || 'MLDataSci')
      .replace(/\{primaryColor1\}/g, colors.primaryColor1);
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center py-32 px-6 min-h-[70vh]"
        style={{ backgroundColor: colors.primaryColor1 }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            {processText(pageContent.hero?.title)}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto"
          >
            {processText(pageContent.hero?.subtitle)}
          </motion.p>
        </div>
      </section>

      {/* Join Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold mb-6" style={{ color: colors.primaryColor1 }}>
              {processText(pageContent.joinChurch?.title)}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
              {processText(pageContent.joinChurch?.description)}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pageContent.joinChurch?.steps?.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full mb-6 flex items-center justify-center bg-blue-100 text-blue-600">
                       <Users />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-center text-sm">
                      {processText(step.description)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Registration Form Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex justify-center mb-8 text-blue-600">
              <UserCheck size={48} />
            </div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              {processText(pageContent.registerChurch?.title)}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
              {processText(pageContent.registerChurch?.description)}
            </p>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-10 shadow-xl max-w-2xl mx-auto mb-16 border border-gray-100 text-left"
            >
              <h3 className="text-2xl font-bold mb-2 text-gray-900">
                {processText(pageContent.registerChurch?.form?.title)}
              </h3>
              <p className="text-gray-500 mb-8">{processText(pageContent.registerChurch?.form?.subtitle)}</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {processText(pageContent.registerChurch?.form?.fields?.churchName)}
                    </label>
                    <input
                      type="text"
                      name="churchName"
                      value={formData.churchName}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {processText(pageContent.registerChurch?.form?.fields?.priestName)}
                    </label>
                    <input
                      type="text"
                      name="priestName"
                      value={formData.priestName}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {processText(pageContent.registerChurch?.form?.fields?.email)}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-xl text-white font-bold bg-blue-600 hover:bg-blue-700 transition transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-200"
                >
                  {processText(pageContent.registerChurch?.form?.fields?.submit)}
                </button>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default function JoinPage() {
  return (
    <ProtectedRoute>
      <JoinContentComponent />
    </ProtectedRoute>
  );
}
