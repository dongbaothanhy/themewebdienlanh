'use client'
import { useState, useEffect } from 'react';
import { 
  MagnifyingGlassIcon,
  GlobeAltIcon,
  TagIcon,
  DocumentTextIcon,
  PhotoIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import ImageUpload from '../ImageUpload';

interface SEOData {
  global: {
    siteName: string;
    siteDescription: string;
    defaultTitle: string;
    defaultDescription: string;
    defaultKeywords: string[];
    ogImage: string;
    twitterCard: string;
    favicon: string;
    robotsTxt: string;
    sitemapUrl: string;
  };
  pages: {
    [key: string]: {
      title: string;
      description: string;
      keywords: string[];
      ogTitle: string;
      ogDescription: string;
      ogImage: string;
      canonicalUrl: string;
      noindex: boolean;
      nofollow: boolean;
    };
  };
  analytics: {
    googleAnalyticsId: string;
    googleTagManagerId: string;
    facebookPixelId: string;
    googleSearchConsole: string;
  };
}

export default function SEOEditor() {
  const [seoData, setSeoData] = useState<SEOData>({
    global: {
      siteName: '',
      siteDescription: '',
      defaultTitle: '',
      defaultDescription: '',
      defaultKeywords: [],
      ogImage: '',
      twitterCard: 'summary_large_image',
      favicon: '',
      robotsTxt: '',
      sitemapUrl: ''
    },
    pages: {},
    analytics: {
      googleAnalyticsId: '',
      googleTagManagerId: '',
      facebookPixelId: '',
      googleSearchConsole: ''
    }
  });

  const [activeTab, setActiveTab] = useState<'global' | 'pages' | 'analytics'>('global');
  const [selectedPage, setSelectedPage] = useState<string>('home');
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  // TODO(stagewise): Replace with real API calls
  useEffect(() => {
    // Load mock SEO data
    const mockSeoData: SEOData = {
      global: {
        siteName: 'Điện Lạnh Thanh Tú',
        siteDescription: 'Chuyên cung cấp dịch vụ điện lạnh, nước nóng năng lượng mặt trời và điện dân dụng chất lượng cao tại TP.HCM',
        defaultTitle: 'Điện Lạnh Thanh Tú - Dịch vụ Điện Lạnh, Nước Nóng Năng Lượng Mặt Trời & Điện Dân Dụng',
        defaultDescription: 'Dịch vụ sửa chữa, lắp đặt điều hòa, tủ lạnh, máy giặt và nước nóng năng lượng mặt trời chuyên nghiệp tại TP.HCM. Bảo hành dài hạn, giá cả hợp lý.',
        defaultKeywords: ['điện lạnh', 'sửa điều hòa', 'lắp đặt điều hòa', 'sửa tủ lạnh', 'máy giặt', 'nước nóng năng lượng mặt trời', 'điện dân dụng'],
        ogImage: '/images/og-image.jpg',
        twitterCard: 'summary_large_image',
        favicon: '/favicon.ico',
        robotsTxt: 'User-agent: *\nAllow: /',
        sitemapUrl: '/sitemap.xml'
      },
      pages: {
        home: {
          title: 'Điện Lạnh Thanh Tú - Dịch vụ Điện Lạnh Chuyên Nghiệp',
          description: 'Dịch vụ sửa chữa, lắp đặt điều hòa, tủ lạnh, máy giặt chuyên nghiệp tại TP.HCM. Bảo hành dài hạn, giá cả hợp lý.',
          keywords: ['điện lạnh', 'sửa điều hòa', 'lắp đặt điều hòa', 'TP.HCM'],
          ogTitle: 'Điện Lạnh Thanh Tú - Dịch vụ Điện Lạnh Chuyên Nghiệp',
          ogDescription: 'Dịch vụ sửa chữa, lắp đặt điều hòa, tủ lạnh, máy giặt chuyên nghiệp tại TP.HCM',
          ogImage: '/images/og-home.jpg',
          canonicalUrl: 'https://dienlanhthanhtu.com/',
          noindex: false,
          nofollow: false
        },
        'may-lanh': {
          title: 'Sửa chữa & Lắp đặt Máy Lạnh - Điện Lạnh Thanh Tú',
          description: 'Dịch vụ sửa chữa, lắp đặt máy lạnh chuyên nghiệp. Bảo hành dài hạn, giá cả hợp lý.',
          keywords: ['sửa máy lạnh', 'lắp đặt máy lạnh', 'điều hòa', 'bảo dưỡng máy lạnh'],
          ogTitle: 'Sửa chữa & Lắp đặt Máy Lạnh Chuyên Nghiệp',
          ogDescription: 'Dịch vụ sửa chữa, lắp đặt máy lạnh chuyên nghiệp tại TP.HCM',
          ogImage: '/images/og-may-lanh.jpg',
          canonicalUrl: 'https://dienlanhthanhtu.com/may-lanh',
          noindex: false,
          nofollow: false
        }
      },
      analytics: {
        googleAnalyticsId: 'GA_MEASUREMENT_ID',
        googleTagManagerId: 'GTM-XXXXXXX',
        facebookPixelId: 'FB_PIXEL_ID',
        googleSearchConsole: 'GSC_VERIFICATION_CODE'
      }
    };
    
    setSeoData(mockSeoData);
  }, []);

  const handleGlobalChange = (field: keyof SEOData['global'], value: any) => {
    setSeoData(prev => ({
      ...prev,
      global: {
        ...prev.global,
        [field]: value
      }
    }));
  };

  const handlePageChange = (page: string, field: string, value: any) => {
    setSeoData(prev => ({
      ...prev,
      pages: {
        ...prev.pages,
        [page]: {
          ...prev.pages[page],
          [field]: value
        }
      }
    }));
  };

  const handleAnalyticsChange = (field: keyof SEOData['analytics'], value: string) => {
    setSeoData(prev => ({
      ...prev,
      analytics: {
        ...prev.analytics,
        [field]: value
      }
    }));
  };

  const handleKeywordChange = (type: 'global' | 'page', keywords: string) => {
    const keywordArray = keywords.split(',').map(k => k.trim()).filter(k => k);
    
    if (type === 'global') {
      handleGlobalChange('defaultKeywords', keywordArray);
    } else {
      handlePageChange(selectedPage, 'keywords', keywordArray);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // TODO(stagewise): Replace with real API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage({ type: 'success', text: 'Cấu hình SEO đã được cập nhật thành công!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Có lỗi xảy ra khi cập nhật cấu hình SEO!' });
      setTimeout(() => setMessage(null), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const tabs = [
    { id: 'global' as const, name: 'Cấu hình chung', icon: GlobeAltIcon },
    { id: 'pages' as const, name: 'Trang cụ thể', icon: DocumentTextIcon },
    { id: 'analytics' as const, name: 'Analytics', icon: ChartBarIcon }
  ];

  const pages = [
    { id: 'home', name: 'Trang chủ' },
    { id: 'may-lanh', name: 'Máy lạnh' },
    { id: 'tu-lanh', name: 'Tủ lạnh' },
    { id: 'may-giat', name: 'Máy giặt' },
    { id: 'nuoc-nong-nang-luong-mat-troi', name: 'Nước nóng năng lượng mặt trời' },
    { id: 'dien-dan-dung', name: 'Điện dân dụng' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Quản lý SEO</h1>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-sm"
          >
            {isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}
          </button>
        </div>
      </div>

      {message && (
        <div className={`p-4 rounded-lg border ${message.type === 'success' 
          ? 'bg-green-50 text-green-800 border-green-200' 
          : 'bg-red-50 text-red-800 border-red-200'
        }`}>
          {message.text}
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm
                  ${activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                <Icon className="h-5 w-5 mr-2" />
                {tab.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Global SEO Settings */}
      {activeTab === 'global' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Thông tin cơ bản</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tên website</label>
                  <input
                    type="text"
                    value={seoData.global.siteName}
                    onChange={(e) => handleGlobalChange('siteName', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mô tả website</label>
                  <textarea
                    value={seoData.global.siteDescription}
                    onChange={(e) => handleGlobalChange('siteDescription', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tiêu đề mặc định</label>
                  <input
                    type="text"
                    value={seoData.global.defaultTitle}
                    onChange={(e) => handleGlobalChange('defaultTitle', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    Độ dài: {seoData.global.defaultTitle.length}/60 ký tự
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mô tả mặc định</label>
                  <textarea
                    value={seoData.global.defaultDescription}
                    onChange={(e) => handleGlobalChange('defaultDescription', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    Độ dài: {seoData.global.defaultDescription.length}/160 ký tự
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Từ khóa mặc định</label>
                  <input
                    type="text"
                    value={seoData.global.defaultKeywords.join(', ')}
                    onChange={(e) => handleKeywordChange('global', e.target.value)}
                    placeholder="từ khóa 1, từ khóa 2, từ khóa 3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Open Graph & Social Media</h2>
              
              <div className="space-y-4">
                <ImageUpload
                  label="Hình ảnh Open Graph mặc định"
                  value={seoData.global.ogImage}
                  onChange={(value) => handleGlobalChange('ogImage', value)}
                />
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Twitter Card</label>
                  <select
                    value={seoData.global.twitterCard}
                    onChange={(e) => handleGlobalChange('twitterCard', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="summary">Summary</option>
                    <option value="summary_large_image">Summary Large Image</option>
                  </select>
                </div>

                <ImageUpload
                  label="Favicon"
                  value={seoData.global.favicon}
                  onChange={(value) => handleGlobalChange('favicon', value)}
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Cấu hình kỹ thuật</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Robots.txt</label>
                <textarea
                  value={seoData.global.robotsTxt}
                  onChange={(e) => handleGlobalChange('robotsTxt', e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">URL Sitemap</label>
                <input
                  type="url"
                  value={seoData.global.sitemapUrl}
                  onChange={(e) => handleGlobalChange('sitemapUrl', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Page-specific SEO Settings */}
      {activeTab === 'pages' && (
        <div className="space-y-6">
          {/* Page Selector */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Chọn trang</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
              {pages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => setSelectedPage(page.id)}
                  className={`
                    px-3 py-2 rounded-lg text-sm font-medium transition-colors
                    ${selectedPage === page.id
                      ? 'bg-blue-100 text-blue-700 border border-blue-300'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }
                  `}
                >
                  {page.name}
                </button>
              ))}
            </div>
          </div>

          {/* Page SEO Settings */}
          {seoData.pages[selectedPage] && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  SEO cho trang: {pages.find(p => p.id === selectedPage)?.name}
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tiêu đề trang</label>
                    <input
                      type="text"
                      value={seoData.pages[selectedPage].title}
                      onChange={(e) => handlePageChange(selectedPage, 'title', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div className="text-xs text-gray-500 mt-1">
                      Độ dài: {seoData.pages[selectedPage].title.length}/60 ký tự
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mô tả trang</label>
                    <textarea
                      value={seoData.pages[selectedPage].description}
                      onChange={(e) => handlePageChange(selectedPage, 'description', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div className="text-xs text-gray-500 mt-1">
                      Độ dài: {seoData.pages[selectedPage].description.length}/160 ký tự
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Từ khóa</label>
                    <input
                      type="text"
                      value={seoData.pages[selectedPage].keywords.join(', ')}
                      onChange={(e) => handleKeywordChange('page', e.target.value)}
                      placeholder="từ khóa 1, từ khóa 2, từ khóa 3"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">URL Canonical</label>
                    <input
                      type="url"
                      value={seoData.pages[selectedPage].canonicalUrl}
                      onChange={(e) => handlePageChange(selectedPage, 'canonicalUrl', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={seoData.pages[selectedPage].noindex}
                        onChange={(e) => handlePageChange(selectedPage, 'noindex', e.target.checked)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">No Index</span>
                    </label>
                    
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={seoData.pages[selectedPage].nofollow}
                        onChange={(e) => handlePageChange(selectedPage, 'nofollow', e.target.checked)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">No Follow</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Open Graph</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">OG Title</label>
                    <input
                      type="text"
                      value={seoData.pages[selectedPage].ogTitle}
                      onChange={(e) => handlePageChange(selectedPage, 'ogTitle', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">OG Description</label>
                    <textarea
                      value={seoData.pages[selectedPage].ogDescription}
                      onChange={(e) => handlePageChange(selectedPage, 'ogDescription', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <ImageUpload
                    label="OG Image"
                    value={seoData.pages[selectedPage].ogImage}
                    onChange={(value) => handlePageChange(selectedPage, 'ogImage', value)}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Analytics Settings */}
      {activeTab === 'analytics' && (
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Cấu hình Analytics</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Google Analytics ID</label>
              <input
                type="text"
                value={seoData.analytics.googleAnalyticsId}
                onChange={(e) => handleAnalyticsChange('googleAnalyticsId', e.target.value)}
                placeholder="GA_MEASUREMENT_ID"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Google Tag Manager ID</label>
              <input
                type="text"
                value={seoData.analytics.googleTagManagerId}
                onChange={(e) => handleAnalyticsChange('googleTagManagerId', e.target.value)}
                placeholder="GTM-XXXXXXX"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Facebook Pixel ID</label>
              <input
                type="text"
                value={seoData.analytics.facebookPixelId}
                onChange={(e) => handleAnalyticsChange('facebookPixelId', e.target.value)}
                placeholder="FB_PIXEL_ID"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Google Search Console</label>
              <input
                type="text"
                value={seoData.analytics.googleSearchConsole}
                onChange={(e) => handleAnalyticsChange('googleSearchConsole', e.target.value)}
                placeholder="GSC_VERIFICATION_CODE"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}