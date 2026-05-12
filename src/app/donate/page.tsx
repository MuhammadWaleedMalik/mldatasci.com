'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, DollarSign, Globe } from 'lucide-react';
import { websiteInfo } from '@/data/website/info';
import { useLanguage } from '@/contexts/LanguageContext';
import { colors } from '@/data/colors/theme';
import ProtectedRoute from '@/components/ProtectedRoute';

// Import language files
import enDonate from '@/data/text/en/donate.json';
import zhDonate from '@/data/text/zh/donate.json';
import jaDonate from '@/data/text/ja/donate.json';
import esDonate from '@/data/text/es/donate.json';

const languageMap = {
  en: enDonate,
  zh: zhDonate,
  ja: jaDonate,
  es: esDonate,
};

interface DonateContent {
  hero: {
    title: string;
    subtitle: string;
  };
  donate: {
    title: string;
    description: string;
    form: {
      title: string;
      subtitle: string;
      fields: {
        churchName: string;
        amount: string;
        paymentMethod: string;
        submit: string;
      };
      paymentMethods: string[];
    };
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

function DonateContentComponent() {
  const { currentLanguage } = useLanguage();
  const pageContent: DonateContent = (languageMap[currentLanguage?.code as keyof typeof languageMap] || languageMap.en) as DonateContent;

  const [formData, setFormData] = useState({
    churchName: '',
    amount: '',
    paymentMethod: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Donation submitted:', formData);
    setFormData({ churchName: '', amount: '', paymentMethod: '' });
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
        className="relative flex items-center justify-center py-24 px-6 min-h-[50vh]"
        style={{ backgroundColor: colors.primaryColor1 }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            {processText(pageContent.hero?.title)}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
          >
            {processText(pageContent.hero?.subtitle)}
          </motion.p>
        </div>
      </section>

      {/* Donation Form Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6 text-red-500">
              <Heart size={48} />
            </div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              {processText(pageContent.donate?.title)}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
              {processText(pageContent.donate?.description)}
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-10 shadow-xl max-w-xl mx-auto border border-gray-100 text-left"
            >
              <h3 className="text-2xl font-bold mb-2 text-gray-900">
                {processText(pageContent.donate?.form?.title)}
              </h3>
              <p className="text-gray-500 mb-8">{processText(pageContent.donate?.form?.subtitle)}</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {processText(pageContent.donate?.form?.fields?.churchName)}
                  </label>
                  <input
                    type="text"
                    name="churchName"
                    value={formData.churchName}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {processText(pageContent.donate?.form?.fields?.amount)}
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleInputChange}
                      className="w-full p-3 pl-10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition"
                      min="1"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {processText(pageContent.donate?.form?.fields?.paymentMethod)}
                  </label>
                  <select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition"
                    required
                  >
                    <option value="" disabled>Select Method</option>
                    {pageContent.donate?.form?.paymentMethods?.map((method) => (
                      <option key={method} value={method}>{method}</option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-xl text-white font-bold bg-red-500 hover:bg-red-600 transition transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-red-200"
                >
                  {processText(pageContent.donate?.form?.fields?.submit)}
                </button>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12 text-gray-900"
          >
            {processText(pageContent.benefits?.title)}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pageContent.benefits?.items?.map((benefit, index) => (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all border border-gray-100 flex items-start gap-6"
              >
                <div className="p-4 rounded-xl bg-red-50 text-red-500 shrink-0">
                  <Heart size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {processText(benefit.description)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function DonatePage() {
  return (
    <ProtectedRoute>
      <DonateContentComponent />
    </ProtectedRoute>
  );
}
