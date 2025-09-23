'use client'
import { useState, useEffect } from 'react';
import { PhotoIcon, EyeIcon } from '@heroicons/react/24/outline';
import ImageUpload from '../ImageUpload';

interface BannerData {
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaPhone: string;
  videoText: string;
  backgroundImage: string;
}

export default function BannerEditor() {
  const [bannerData, setBannerData] = useState<BannerData>({
    title: 'Dịch Vụ Điện Lạnh',
    subtitle: 'Điện Lạnh Thanh Tú',
    description: 'Chuyên cung cấp dịch vụ điện lạnh, nước nóng năng lượng mặt trời và điện dân dụng chuyên nghiệp. Sửa chữa, lắp đặt máy lạnh, tủ lạnh, máy giặt và hệ thống điện an toàn, hiệu quả.',
    ctaText: 'Báo giá miễn phí',
    ctaPhone: '0393643137',
    videoText: 'Xem dịch vụ',
    backgroundImage: '/images/Banner/banner.png'
  });

  const [isLoading, setIsLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setBannerData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    setIsLoading(true);
    setSaveStatus('saving');

    try {
      // TODO(stagewise): Replace with actual API call to save banner data
      // This would typically save to a database or CMS
      await new Promise(resolve => setTimeout(resolve, 1000)); // Mock delay
      
      console.log('Saving banner data:', bannerData);
      setSaveStatus('saved');
      
      // Reset status after 2 seconds
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (error) {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePreview = () => {
    // TODO(stagewise): Open preview in new tab or modal
    window.open('/', '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Chỉnh sửa Banner</h2>
          <p className="text-gray-600">Quản lý nội dung phần hero/banner trang chủ</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handlePreview}
            className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <EyeIcon className="h-4 w-4 mr-2" />
            Xem trước
          </button>
          <button
            onClick={handleSave}
            disabled={isLoading}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg hover:from-purple-600 hover:to-blue-600 disabled:opacity-50"
          >
            {isLoading ? 'Đang lưu...' : 'Lưu thay đổi'}
          </button>
        </div>
      </div>

      {/* Save Status */}
      {saveStatus !== 'idle' && (
        <div className={`p-4 rounded-lg ${
          saveStatus === 'saved' ? 'bg-green-50 text-green-800 border border-green-200' :
          saveStatus === 'error' ? 'bg-red-50 text-red-800 border border-red-200' :
          'bg-blue-50 text-blue-800 border border-blue-200'
        }`}>
          {saveStatus === 'saved' && '✅ Đã lưu thành công!'}
          {saveStatus === 'error' && '❌ Có lỗi xảy ra khi lưu'}
          {saveStatus === 'saving' && '⏳ Đang lưu...'}
        </div>
      )}

      {/* Form */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Form */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tiêu đề chính
              </label>
              <input
                type="text"
                name="title"
                value={bannerData.title}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Nhập tiêu đề chính"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tiêu đề phụ
              </label>
              <input
                type="text"
                name="subtitle"
                value={bannerData.subtitle}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Nhập tiêu đề phụ"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mô tả
              </label>
              <textarea
                name="description"
                value={bannerData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                placeholder="Nhập mô tả dịch vụ"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Text nút CTA
                </label>
                <input
                  type="text"
                  name="ctaText"
                  value={bannerData.ctaText}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Báo giá miễn phí"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Số điện thoại
                </label>
                <input
                  type="text"
                  name="ctaPhone"
                  value={bannerData.ctaPhone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="0393643137"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text nút video
              </label>
              <input
                type="text"
                name="videoText"
                value={bannerData.videoText}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Xem dịch vụ"
              />
            </div>
          </div>

          {/* Right Column - Preview */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hình ảnh banner
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
                <div className="mt-4">
                  <button className="bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500">
                    Chọn hình ảnh
                  </button>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  PNG, JPG, GIF tối đa 10MB
                </p>
              </div>
            </div>

            {/* Live Preview */}
            <div className="border border-gray-300 rounded-lg p-4 bg-gradient-to-r from-purple-50 to-blue-50">
              <h4 className="font-medium text-gray-900 mb-3">Xem trước</h4>
              <div className="bg-white rounded p-4 text-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {bannerData.title} <br />
                  {bannerData.subtitle}
                </h3>
                <p className="text-gray-600 mb-3 text-xs">
                  {bannerData.description}
                </p>
                <div className="flex space-x-2">
                  <span className="inline-block bg-gradient-to-r from-purple-500 to-blue-500 text-white px-2 py-1 rounded text-xs">
                    {bannerData.ctaText}
                  </span>
                  <span className="inline-block text-purple-600 text-xs">
                    ▶ {bannerData.videoText}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}