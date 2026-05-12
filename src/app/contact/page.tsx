'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { colors } from '@/data/colors/theme';
import { websiteInfo } from '@/data/website/info';
import { useLanguage } from '@/contexts/LanguageContext';

// Import all language files statically
import enContact from '@/data/text/en/contact.json';
import jaContact from '@/data/text/ja/contact.json';
import zhContact from '@/data/text/zh/contact.json';

const languageMap = {
  en: enContact,
  ja: jaContact,
  zh: zhContact,
};

interface ContactContent {
  title: string;
  subtitle: string;
  contactInfo: {
    email: string;
    phone: string;
    address: string;
  };
  form: {
    title: string;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    messageLabel: string;
    submitButton: string;
  };
}

export default function ContactPage() {
  const { currentLanguage } = useLanguage();
  const [pageContent, setPageContent] = useState<ContactContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    const content = languageMap[currentLanguage.code as keyof typeof languageMap] || languageMap.en;
    setPageContent(content as ContactContent);
    setIsLoading(false);
  }, [currentLanguage]);

  useEffect(() => {
    fetch('/api/admin/settings')
      .then(res => res.json())
      .then(data => setSettings(data))
      .catch(() => {});
  }, []);

  if (isLoading || !pageContent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center px-4 py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1523961131990-5ea7c61b2107"
            alt="Contact Hero Background"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center max-w-4xl mx-auto px-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            {pageContent.title}
          </h1>
          <p className="text-xl md:text-2xl text-white font-light">
            {pageContent.subtitle}
          </p>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
          >
            <h2 className="text-2xl font-bold mb-8 text-gray-900">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="p-3 rounded-lg bg-blue-50 mr-4">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Email</p>
                  <p className="text-gray-600">{settings?.contactEmail || pageContent.contactInfo.email}</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="p-3 rounded-lg bg-green-50 mr-4">
                  <Phone className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Phone</p>
                  <p className="text-gray-600">{settings?.contactPhone || pageContent.contactInfo.phone}</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="p-3 rounded-lg bg-purple-50 mr-4">
                  <MapPin className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Address</p>
                  <p className="text-gray-600">{settings?.address || pageContent.contactInfo.address}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
          >
            <h2 className="text-2xl font-bold mb-8 text-gray-900">{pageContent.form.title}</h2>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{pageContent.form.nameLabel}</label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{pageContent.form.emailLabel}</label>
                <input
                  type="email"
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{pageContent.form.subjectLabel}</label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  placeholder="Subject"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{pageContent.form.messageLabel}</label>
                <textarea
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  rows={4}
                  placeholder="How can we help?"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-xl text-white font-bold bg-blue-600 hover:bg-blue-700 transition transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-200"
              >
                {pageContent.form.submitButton}
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
