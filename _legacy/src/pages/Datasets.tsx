// src/pages/DataHub.tsx - Complete with Datasets and Request Form
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

// Import language files
// Import all language files statically
import enServices from '../data/text/en/services.json';
import jaServices from '../data/text/ja/services.json';
import zhServices from '../data/text/zh/services.json';

// Create a language map
const languageMap = {
  en: enServices,
  ja: jaServices,
  zh: zhServices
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

const IconDownload = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

const IconDatabase = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
  </svg>
);

const IconEye = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const IconThumbUp = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
  </svg>
);

const IconX = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const IconMail = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

// Navigation items
const navItems = [
  { name: 'Home', icon: IconHome, path: '/', active: false },
  { name: 'Competitions', icon: IconCompetitions, path: '/competitions', active: false },
  { name: 'Benchmarks', icon: IconBenchmarks, path: '/benchmarks', active: false },
  { name: 'Game Arena', icon: IconGameArena, path: '/game-arena', active: false },
  { name: 'Data Hub', icon: IconDataHub, path: '/data-hub', active: true },
  { name: 'More', icon: IconMore, path: '/more', active: false },
];

// Category filters
const categoryKeys = ['all', 'tabular', 'computerVision', 'nlp', 'audio', 'timeSeries', 'geospatial', 'synthetic'];

// Dataset Card Component
const DatasetCard: React.FC<{ dataset: any }> = ({ dataset }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
              <IconDatabase />
            </div>
            <h3 className="font-bold text-lg text-gray-900 line-clamp-1">{dataset.title}</h3>
          </div>
          {dataset.featured && (
            <span className="text-xs px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full font-medium">Featured</span>
          )}
        </div>
        
        <p className="text-xs text-gray-500 mb-3">by {dataset.creator} · Updated {dataset.lastUpdated}</p>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{dataset.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">{dataset.type}</span>
          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">{dataset.format}</span>
          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">{dataset.size}</span>
        </div>
        
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <IconDownload />
              <span>{dataset.downloads.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <IconEye />
              <span>{dataset.views.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <IconThumbUp />
              <span>{dataset.likes}</span>
            </div>
          </div>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Download →</button>
        </div>
      </div>
    </motion.div>
  );
};

// Request Dataset Form Component
const RequestDatasetForm: React.FC<{ content: any; onClose: () => void; onSubmit: (data: any) => void }> = ({ content, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    datasetName: '',
    description: '',
    urgency: 'normal',
    useCase: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = content.formErrors?.nameRequired || 'Name is required';
    if (!formData.email.trim()) newErrors.email = content.formErrors?.emailRequired || 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = content.formErrors?.emailInvalid || 'Email is invalid';
    if (!formData.datasetName.trim()) newErrors.datasetName = content.formErrors?.datasetRequired || 'Dataset name is required';
    if (!formData.description.trim()) newErrors.description = content.formErrors?.descriptionRequired || 'Description is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 2000);
    }
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{content.formSuccessTitle}</h3>
          <p className="text-gray-600">{content.formSuccessMessage}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{content.formTitle}</h2>
            <p className="text-gray-500 text-sm mt-1">{content.formSubtitle}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition">
            <IconX />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {content.formNameLabel} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`w-full border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
              placeholder={content.formNamePlaceholder}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {content.formEmailLabel} <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
              placeholder={content.formEmailPlaceholder}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {content.formDatasetLabel} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.datasetName}
              onChange={(e) => setFormData({ ...formData, datasetName: e.target.value })}
              className={`w-full border ${errors.datasetName ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
              placeholder={content.formDatasetPlaceholder}
            />
            {errors.datasetName && <p className="text-red-500 text-xs mt-1">{errors.datasetName}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {content.formDescriptionLabel} <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className={`w-full border ${errors.description ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
              placeholder={content.formDescriptionPlaceholder}
            />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {content.formUrgencyLabel}
            </label>
            <select
              value={formData.urgency}
              onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="normal">{content.urgencyNormal}</option>
              <option value="high">{content.urgencyHigh}</option>
              <option value="urgent">{content.urgencyUrgent}</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {content.formUseCaseLabel}
            </label>
            <textarea
              value={formData.useCase}
              onChange={(e) => setFormData({ ...formData, useCase: e.target.value })}
              rows={2}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder={content.formUseCasePlaceholder}
            />
          </div>
          
          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
            >
              {content.formCancelButton}
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2"
            >
              <IconMail />
              {content.formSubmitButton}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Main DataHub Component
const Datasets: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Get content based on language
  const content = useMemo(() => {
    const langCode = currentLanguage?.code || 'en';
    return languageMap[langCode] || languageMap.en;
  }, [currentLanguage]);

  // Get datasets from content
  const allDatasets = content.datasets || [];

  // Get categories
  const categories = content.categories || {
    all: 'All Datasets',
    tabular: 'Tabular Data',
    computerVision: 'Computer Vision',
    nlp: 'NLP',
    audio: 'Audio',
    timeSeries: 'Time Series',
    geospatial: 'Geospatial',
    synthetic: 'Synthetic Data'
  };

  const categoryList = categoryKeys.map(key => ({
    key,
    label: categories[key]
  }));

  // Filter datasets
  const filterDatasets = (search: string, category: string) => {
    return allDatasets.filter((dataset: any) => {
      const matchesSearch = dataset.title.toLowerCase().includes(search.toLowerCase()) ||
                           dataset.creator.toLowerCase().includes(search.toLowerCase()) ||
                           (dataset.description && dataset.description.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = category === 'all' || dataset.category === category;
      return matchesSearch && matchesCategory;
    });
  };

  const filteredDatasets = useMemo(() => 
    filterDatasets(searchTerm, activeCategory),
    [searchTerm, activeCategory, allDatasets]
  );

  // Featured datasets
  const featuredDatasets = useMemo(() => {
    return allDatasets.filter((d: any) => d.featured).slice(0, 3);
  }, [allDatasets]);

  // Most popular datasets
  const popularDatasets = useMemo(() => {
    return [...allDatasets].sort((a, b) => b.downloads - a.downloads).slice(0, 3);
  }, [allDatasets]);

  const handleFormSubmit = (data: any) => {
    console.log('Dataset request submitted:', data);
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
  };

  const stats = content.stats || {
    totalDatasets: 1247,
    totalDownloads: 12500000,
    totalContributors: 342,
    lastUpdated: '2025-04-23'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cookie Notice */}
      <div className="bg-gray-800 text-white text-sm p-3 text-center sticky top-0 z-50">
        <span>{content.cookieNotice} </span>
        <button className="underline ml-2 font-semibold hover:text-gray-300">{content.cookieLearnMore}</button>
        <button className="ml-4 bg-blue-600 px-3 py-1 rounded text-xs font-bold hover:bg-blue-700">{content.cookieOk}</button>
      </div>

      <div className="flex">
        {/* SIDEBAR (LEFT) */}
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
            <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl overflow-hidden mb-8">
              <div className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12">
                <div className="text-white mb-6 md:mb-0">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{content.pageTitle}</h1>
                  <p className="text-orange-100 max-w-lg text-base md:text-lg">{content.pageSubtitle}</p>
                  <button 
                    onClick={() => setShowForm(true)}
                    className="mt-4 bg-white text-orange-600 px-5 py-2 rounded-lg font-medium hover:bg-gray-100 transition shadow-lg flex items-center gap-2"
                  >
                    <IconMail />
                    {content.requestButton}
                  </button>
                </div>
                <div className="w-40 h-40 md:w-56 md:h-56">
                  <img 
                    src="https://www.kaggle.com/static/images/data-hub/header-illustration.svg" 
                    alt="Data Hub" 
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://storage.googleapis.com/kaggle-organizations/3986/thumbnail.png';
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                <div className="text-2xl font-bold text-orange-600">{stats.totalDatasets.toLocaleString()}+</div>
                <div className="text-xs text-gray-500">{content.statDatasets}</div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                <div className="text-2xl font-bold text-orange-600">{stats.totalDownloads.toLocaleString()}+</div>
                <div className="text-xs text-gray-500">{content.statDownloads}</div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                <div className="text-2xl font-bold text-orange-600">{stats.totalContributors}+</div>
                <div className="text-xs text-gray-500">{content.statContributors}</div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                <div className="text-2xl font-bold text-orange-600">∞</div>
                <div className="text-xs text-gray-500">{content.statFree}</div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="mb-8">
              <div className="relative max-w-2xl">
                <IconSearch />
                <input
                  type="text"
                  placeholder={content.searchPlaceholder}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg py-3 pl-12 pr-4 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-gray-900 placeholder-gray-400"
                />
              </div>
            </div>

            {/* Category Filters */}
            <div className="mb-8">
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {categoryList.map((category) => (
                  <button
                    key={category.key}
                    onClick={() => setActiveCategory(category.key)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeCategory === category.key ? 'bg-orange-600 text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'}`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>

            {/* FEATURED DATASETS SECTION */}
            {activeCategory === 'all' && !searchTerm && featuredDatasets.length > 0 && (
              <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{content.featuredTitle}</h2>
                    <p className="text-gray-500 text-sm">{content.featuredSubtitle}</p>
                  </div>
                  <button className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                    {content.seeAllFeatured || "See all featured"} →
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredDatasets.map((dataset: any) => (
                    <DatasetCard key={dataset.id} dataset={dataset} />
                  ))}
                </div>
              </div>
            )}

            {/* MOST POPULAR SECTION */}
            {activeCategory === 'all' && !searchTerm && popularDatasets.length > 0 && (
              <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">{content.popularTitle}</h2>
                  <button className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                    {content.seeAllPopular || "See all popular"} →
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {popularDatasets.map((dataset: any) => (
                    <DatasetCard key={dataset.id} dataset={dataset} />
                  ))}
                </div>
              </div>
            )}

            {/* REQUEST DATASET BANNER */}
            {activeCategory === 'all' && !searchTerm && (
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 mb-12 border border-blue-100">
                <div className="flex flex-col md:flex-row items-center justify-between">
                  <div className="mb-4 md:mb-0">
                    <h2 className="text-xl font-bold text-gray-900">{content.requestBannerTitle}</h2>
                    <p className="text-gray-600 text-sm mt-1">{content.requestBannerDesc}</p>
                  </div>
                  <button 
                    onClick={() => setShowForm(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition flex items-center gap-2"
                  >
                    <IconMail />
                    {content.requestBannerButton}
                  </button>
                </div>
              </div>
            )}

            {/* ALL DATASETS Grid (Filtered/Search Results) */}
            {(searchTerm || activeCategory !== 'all') && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {searchTerm ? `Search Results (${filteredDatasets.length})` : categories[activeCategory]}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDatasets.map((dataset: any) => (
                    <DatasetCard key={dataset.id} dataset={dataset} />
                  ))}
                </div>
                {filteredDatasets.length === 0 && (
                  <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                    <p className="text-gray-500">No datasets found matching "{searchTerm}"</p>
                    <button 
                      onClick={() => setShowForm(true)}
                      className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Request this dataset →
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* REQUEST FORM MODAL */}
            <AnimatePresence>
              {showForm && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <RequestDatasetForm 
                    content={content.requestForm || {
                      formTitle: 'Request a Dataset',
                      formSubtitle: "Can't find what you're looking for? Let us know and we'll help!",
                      formNameLabel: 'Your Name',
                      formEmailLabel: 'Email Address',
                      formDatasetLabel: 'Dataset Name / Description',
                      formDescriptionLabel: 'Detailed Description',
                      formUrgencyLabel: 'Urgency Level',
                      formUseCaseLabel: 'Intended Use Case',
                      formSubmitButton: 'Send Request',
                      formCancelButton: 'Cancel',
                      formSuccessTitle: 'Request Sent!',
                      formSuccessMessage: 'We will review your request and get back to you soon.'
                    }}
                    onClose={() => setShowForm(false)}
                    onSubmit={handleFormSubmit}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer */}
            <div className="text-center py-12 border-t border-gray-200 mt-12">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{content.footerTitle}</h3>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-6 rounded-lg shadow-sm transition">
                  {content.exploreAllButton}
                </button>
                <button 
                  onClick={() => setShowForm(true)}
                  className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 font-medium py-2 px-6 rounded-lg shadow-sm transition"
                >
                  {content.requestDatasetButton}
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
      <button className="md:hidden fixed bottom-4 right-4 bg-orange-600 text-white p-3 rounded-full shadow-lg z-50">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
  );
};

export default Datasets;