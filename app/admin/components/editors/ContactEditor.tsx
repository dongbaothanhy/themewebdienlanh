'use client'
import { useState, useEffect } from 'react';
import { 
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
  GlobeAltIcon,
  BuildingOfficeIcon
} from '@heroicons/react/24/outline';

interface ContactInfo {
  companyName: string;
  phone: string;
  email: string;
  address: string;
  workingHours: string;
  website: string;
  description: string;
  socialMedia: {
    facebook: string;
    zalo: string;
    youtube: string;
  };
  emergencyPhone: string;
  serviceAreas: string[];
}

export default function ContactEditor() {
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    companyName: '',
    phone: '',
    email: '',
    address: '',
    workingHours: '',
    website: '',
    description: '',
    socialMedia: {
      facebook: '',
      zalo: '',
      youtube: ''
    },
    emergencyPhone: '',
    serviceAreas: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // TODO(stagewise): Replace with real API calls
  useEffect(() => {
    // Mock data
    const mockContactInfo: ContactInfo = {
      companyName: 'Điện Lạnh Thanh Tú',
      phone: '0123456789',
      email: 'contact@dienlanhthanhtu.com',
      address: '123 Đường ABC, Phường XYZ, Quận 1, TP.HCM',
      workingHours: 'Thứ 2 - Chủ nhật: 7:00 - 21:00',
      website: 'https://dienlanhthanhtu.com',
      description: 'Chuyên cung cấp dịch vụ sửa chữa và lắp đặt điện lạnh, nước nóng năng lượng mặt trời, điện dân dụng với đội ngũ kỹ thuật viên chuyên nghiệp.',
      socialMedia: {
        facebook: 'https://facebook.com/dienlanhthanhtu',
        zalo: '0123456789',
        youtube: 'https://youtube.com/@dienlanhthanhtu'
      },
      emergencyPhone: '0987654321',
      serviceAreas: ['TP.HCM', 'Bình Dương', 'Đồng Nai', 'Long An']
    };
    
    setContactInfo(mockContactInfo);
    setIsLoading(false);
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    
    // TODO(stagewise): Replace with real API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSaving(false);
    alert('Thông tin liên hệ đã được cập nhật thành công!');
  };

  const handleServiceAreaAdd = (area: string) => {
    if (area.trim() && !contactInfo.serviceAreas.includes(area.trim())) {
      setContactInfo({
        ...contactInfo,
        serviceAreas: [...contactInfo.serviceAreas, area.trim()]
      });
    }
  };

  const handleServiceAreaRemove = (index: number) => {
    setContactInfo({
      ...contactInfo,
      serviceAreas: contactInfo.serviceAreas.filter((_, i) => i !== index)
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Thông tin liên hệ</h1>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-6 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-md hover:from-purple-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}
        </button>
      </div>

      <div className="space-y-6">
        {/* Company Info */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-4">
            <BuildingOfficeIcon className="h-6 w-6 text-purple-500 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Thông tin công ty</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tên công ty
              </label>
              <input
                type="text"
                value={contactInfo.companyName}
                onChange={(e) => setContactInfo({...contactInfo, companyName: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Website
              </label>
              <input
                type="url"
                value={contactInfo.website}
                onChange={(e) => setContactInfo({...contactInfo, website: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mô tả công ty
            </label>
            <textarea
              value={contactInfo.description}
              onChange={(e) => setContactInfo({...contactInfo, description: e.target.value})}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Contact Details */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-4">
            <PhoneIcon className="h-6 w-6 text-purple-500 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Thông tin liên hệ</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Số điện thoại chính
              </label>
              <input
                type="tel"
                value={contactInfo.phone}
                onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Số điện thoại khẩn cấp
              </label>
              <input
                type="tel"
                value={contactInfo.emergencyPhone}
                onChange={(e) => setContactInfo({...contactInfo, emergencyPhone: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={contactInfo.email}
                onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Giờ làm việc
              </label>
              <input
                type="text"
                value={contactInfo.workingHours}
                onChange={(e) => setContactInfo({...contactInfo, workingHours: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Địa chỉ
            </label>
            <textarea
              value={contactInfo.address}
              onChange={(e) => setContactInfo({...contactInfo, address: e.target.value})}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Social Media */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-4">
            <GlobeAltIcon className="h-6 w-6 text-purple-500 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Mạng xã hội</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Facebook
              </label>
              <input
                type="url"
                value={contactInfo.socialMedia.facebook}
                onChange={(e) => setContactInfo({
                  ...contactInfo,
                  socialMedia: {...contactInfo.socialMedia, facebook: e.target.value}
                })}
                placeholder="https://facebook.com/..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Zalo
              </label>
              <input
                type="text"
                value={contactInfo.socialMedia.zalo}
                onChange={(e) => setContactInfo({
                  ...contactInfo,
                  socialMedia: {...contactInfo.socialMedia, zalo: e.target.value}
                })}
                placeholder="Số điện thoại Zalo"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                YouTube
              </label>
              <input
                type="url"
                value={contactInfo.socialMedia.youtube}
                onChange={(e) => setContactInfo({
                  ...contactInfo,
                  socialMedia: {...contactInfo.socialMedia, youtube: e.target.value}
                })}
                placeholder="https://youtube.com/..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
        </div>

        {/* Service Areas */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-4">
            <MapPinIcon className="h-6 w-6 text-purple-500 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Khu vực phục vụ</h2>
          </div>
          
          <div className="mb-4">
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Thêm khu vực phục vụ"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleServiceAreaAdd((e.target as HTMLInputElement).value);
                    (e.target as HTMLInputElement).value = '';
                  }
                }}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                onClick={() => {
                  const input = document.querySelector('input[placeholder="Thêm khu vực phục vụ"]') as HTMLInputElement;
                  if (input) {
                    handleServiceAreaAdd(input.value);
                    input.value = '';
                  }
                }}
                className="px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600"
              >
                Thêm
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {contactInfo.serviceAreas.map((area, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-800"
              >
                {area}
                <button
                  onClick={() => handleServiceAreaRemove(index)}
                  className="ml-2 text-purple-600 hover:text-purple-800"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Xem trước</h2>
          
          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{contactInfo.companyName}</h3>
            <p className="text-gray-600 mb-4">{contactInfo.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center">
                <PhoneIcon className="h-4 w-4 text-purple-500 mr-2" />
                <span>{contactInfo.phone}</span>
              </div>
              
              <div className="flex items-center">
                <EnvelopeIcon className="h-4 w-4 text-purple-500 mr-2" />
                <span>{contactInfo.email}</span>
              </div>
              
              <div className="flex items-center">
                <MapPinIcon className="h-4 w-4 text-purple-500 mr-2" />
                <span>{contactInfo.address}</span>
              </div>
              
              <div className="flex items-center">
                <ClockIcon className="h-4 w-4 text-purple-500 mr-2" />
                <span>{contactInfo.workingHours}</span>
              </div>
            </div>
            
            {contactInfo.serviceAreas.length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Khu vực phục vụ:</p>
                <p className="text-sm text-gray-600">{contactInfo.serviceAreas.join(', ')}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}