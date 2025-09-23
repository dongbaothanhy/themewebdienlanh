'use client'
import { useState, useEffect } from 'react';
import { 
  BuildingOfficeIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
  GlobeAltIcon,
  PhotoIcon
} from '@heroicons/react/24/outline';

interface CompanyInfo {
  name: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  workingHours: {
    weekdays: string;
    weekend: string;
  };
  socialMedia: {
    facebook: string;
    zalo: string;
    youtube: string;
  };
  logo: string;
  images: string[];
  services: string[];
  certifications: string[];
  foundedYear: string;
  experience: string;
}

export default function CompanyEditor() {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>({
    name: '',
    description: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    workingHours: {
      weekdays: '',
      weekend: ''
    },
    socialMedia: {
      facebook: '',
      zalo: '',
      youtube: ''
    },
    logo: '',
    images: [],
    services: [],
    certifications: [],
    foundedYear: '',
    experience: ''
  });

  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  // TODO(stagewise): Replace with real API calls
  useEffect(() => {
    // Load mock company data
    const mockCompanyInfo: CompanyInfo = {
      name: 'Điện Lạnh Thanh Tú',
      description: 'Chuyên cung cấp dịch vụ điện lạnh, nước nóng năng lượng mặt trời và điện dân dụng chất lượng cao.',
      address: '123 Đường ABC, Quận XYZ, TP.HCM',
      phone: '0123 456 789',
      email: 'info@dienlanhthanhtu.com',
      website: 'https://dienlanhthanhtu.com',
      workingHours: {
        weekdays: '8:00 - 18:00 (Thứ 2 - Thứ 6)',
        weekend: '8:00 - 17:00 (Thứ 7 - Chủ nhật)'
      },
      socialMedia: {
        facebook: 'https://facebook.com/dienlanhthanhtu',
        zalo: '0123456789',
        youtube: 'https://youtube.com/@dienlanhthanhtu'
      },
      logo: '/images/Logo/logo.svg',
      images: [
        '/images/Banner/banner.png',
        '/images/Trade/macbook.png'
      ],
      services: [
        'Sửa chữa điều hòa',
        'Lắp đặt điều hòa',
        'Bảo dưỡng tủ lạnh',
        'Sửa máy giặt',
        'Lắp đặt nước nóng năng lượng mặt trời',
        'Điện dân dụng'
      ],
      certifications: [
        'Giấy phép kinh doanh',
        'Chứng chỉ kỹ thuật viên điện lạnh',
        'Bảo hiểm trách nhiệm nghề nghiệp'
      ],
      foundedYear: '2015',
      experience: '9+ năm kinh nghiệm'
    };
    
    setCompanyInfo(mockCompanyInfo);
  }, []);

  const handleInputChange = (field: keyof CompanyInfo, value: any) => {
    setCompanyInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNestedInputChange = (parent: keyof CompanyInfo, field: string, value: string) => {
    setCompanyInfo(prev => ({
      ...prev,
      [parent]: {
        ...(prev[parent] as any),
        [field]: value
      }
    }));
  };

  const handleArrayInputChange = (field: keyof CompanyInfo, index: number, value: string) => {
    setCompanyInfo(prev => ({
      ...prev,
      [field]: (prev[field] as string[]).map((item, i) => i === index ? value : item)
    }));
  };

  const addArrayItem = (field: keyof CompanyInfo) => {
    setCompanyInfo(prev => ({
      ...prev,
      [field]: [...(prev[field] as string[]), '']
    }));
  };

  const removeArrayItem = (field: keyof CompanyInfo, index: number) => {
    setCompanyInfo(prev => ({
      ...prev,
      [field]: (prev[field] as string[]).filter((_, i) => i !== index)
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // TODO(stagewise): Replace with real API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage({ type: 'success', text: 'Thông tin công ty đã được cập nhật thành công!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Có lỗi xảy ra khi cập nhật thông tin!' });
      setTimeout(() => setMessage(null), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Quản lý thông tin công ty</h1>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Thông tin cơ bản */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <BuildingOfficeIcon className="h-6 w-6 mr-2 text-blue-600" />
            Thông tin cơ bản
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tên công ty</label>
              <input
                type="text"
                value={companyInfo.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mô tả</label>
              <textarea
                value={companyInfo.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Năm thành lập</label>
              <input
                type="text"
                value={companyInfo.foundedYear}
                onChange={(e) => handleInputChange('foundedYear', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Kinh nghiệm</label>
              <input
                type="text"
                value={companyInfo.experience}
                onChange={(e) => handleInputChange('experience', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Thông tin liên hệ */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <PhoneIcon className="h-6 w-6 mr-2 text-green-600" />
            Thông tin liên hệ
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Địa chỉ</label>
              <input
                type="text"
                value={companyInfo.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Số điện thoại</label>
              <input
                type="text"
                value={companyInfo.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={companyInfo.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
              <input
                type="url"
                value={companyInfo.website}
                onChange={(e) => handleInputChange('website', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Giờ làm việc */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <ClockIcon className="h-6 w-6 mr-2 text-orange-600" />
            Giờ làm việc
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Thứ 2 - Thứ 6</label>
              <input
                type="text"
                value={companyInfo.workingHours.weekdays}
                onChange={(e) => handleNestedInputChange('workingHours', 'weekdays', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Thứ 7 - Chủ nhật</label>
              <input
                type="text"
                value={companyInfo.workingHours.weekend}
                onChange={(e) => handleNestedInputChange('workingHours', 'weekend', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Mạng xã hội */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <GlobeAltIcon className="h-6 w-6 mr-2 text-purple-600" />
            Mạng xã hội
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Facebook</label>
              <input
                type="url"
                value={companyInfo.socialMedia.facebook}
                onChange={(e) => handleNestedInputChange('socialMedia', 'facebook', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Zalo</label>
              <input
                type="text"
                value={companyInfo.socialMedia.zalo}
                onChange={(e) => handleNestedInputChange('socialMedia', 'zalo', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">YouTube</label>
              <input
                type="url"
                value={companyInfo.socialMedia.youtube}
                onChange={(e) => handleNestedInputChange('socialMedia', 'youtube', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Dịch vụ */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Dịch vụ</h2>
        <div className="space-y-2">
          {companyInfo.services.map((service, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={service}
                onChange={(e) => handleArrayInputChange('services', index, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={() => removeArrayItem('services', index)}
                className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                Xóa
              </button>
            </div>
          ))}
          <button
            onClick={() => addArrayItem('services')}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            + Thêm dịch vụ
          </button>
        </div>
      </div>

      {/* Chứng chỉ */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Chứng chỉ & Giấy tờ</h2>
        <div className="space-y-2">
          {companyInfo.certifications.map((cert, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={cert}
                onChange={(e) => handleArrayInputChange('certifications', index, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={() => removeArrayItem('certifications', index)}
                className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                Xóa
              </button>
            </div>
          ))}
          <button
            onClick={() => addArrayItem('certifications')}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            + Thêm chứng chỉ
          </button>
        </div>
      </div>
    </div>
  );
}