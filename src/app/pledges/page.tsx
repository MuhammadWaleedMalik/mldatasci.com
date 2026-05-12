'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, DollarSign, Globe } from 'lucide-react';
import { websiteInfo } from '@/data/website/info';
import { useLanguage } from '@/contexts/LanguageContext';
import { colors } from '@/data/colors/theme';
import ProtectedRoute from '@/components/ProtectedRoute';

// Import language files
import enPledge from '@/data/text/en/pledge.json';
import zhPledge from '@/data/text/zh/pledge.json';
import jaPledge from '@/data/text/ja/pledge.json';
import esPledge from '@/data/text/es/pledge.json';

const languageMap = {
  en: enPledge,
  zh: zhPledge,
  ja: jaPledge,
  es: esPledge,
};

interface PledgeContent {
  hero: {
    title: string;
    subtitle: string;
  };
  pledge: {
    title: string;
    description: string;
    form: {
      title: string;
      subtitle: string;
      fields: {
        churchName: string;
        pledgeAmount: string;
        frequency: string;
        paymentMethod: string;
        submit: string;
      };
      frequencies: string[];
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

function PledgeContentComponent() {
  const { currentLanguage } = useLanguage();
  const pageContent: PledgeContent = (languageMap[currentLanguage?.code as keyof typeof languageMap] || languageMap.en) as PledgeContent;

  const [formData, setFormData] = useState({
    churchName: '',
    pledgeAmount: '',
    frequency: '',
    paymentMethod: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Pledge submitted:', formData);
    setFormData({ churchName: '', pledgeAmount: '', frequency: '', paymentMethod: '' });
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

      {/* Pledge Form Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex justify-center mb-8 text-pink-500">
              <Heart size={48} />
            </div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              {processText(pageContent.pledge?.title)}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
              {processText(pageContent.pledge?.description)}
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-10 shadow-xl max-w-xl mx-auto border border-gray-100 text-left"
            >
              <h3 className="text-2xl font-bold mb-2 text-gray-900">
                {processText(pageContent.pledge?.form?.title)}
              </h3>
              <p className="text-gray-500 mb-8">{processText(pageContent.pledge?.form?.subtitle)}</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {processText(pageContent.pledge?.form?.fields?.churchName)}
                  </label>
                  <input
                    type="text"
                    name="churchName"
                    value={formData.churchName}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {processText(pageContent.pledge?.form?.fields?.pledgeAmount)}
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="number"
                      name="pledgeAmount"
                      value={formData.pledgeAmount}
                      onChange={handleInputChange}
                      className="w-full p-3 pl-10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none transition"
                      min="1"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {processText(pageContent.pledge?.form?.fields?.frequency)}
                    </label>
                    <select
                      name="frequency"
                      value={formData.frequency}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none transition"
                      required
                    >
                      <option value="" disabled>Select Frequency</option>
                      {pageContent.pledge?.form?.frequencies?.map((freq) => (
                        <option key={freq} value={freq}>{freq}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {processText(pageContent.pledge?.form?.fields?.paymentMethod)}
                    </label>
                    <select
                      name="paymentMethod"
                      value={formData.paymentMethod}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none transition"
                      required
                    >
                      <option value="" disabled>Select Method</option>
                      {pageContent.pledge?.form?.paymentMethods?.map((method) => (
                        <option key={method} value={method}>{method}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-xl text-white font-bold bg-pink-500 hover:bg-pink-600 transition transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-pink-200"
                >
                  {processText(pageContent.pledge?.form?.fields?.submit)}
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
                <div className="p-4 rounded-xl bg-pink-50 text-pink-500 shrink-0">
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

export default function PledgesPage() {
  return (
    <ProtectedRoute>
      <PledgeContentComponent />
    </ProtectedRoute>
  );
}
