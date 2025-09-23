'use client'
import { useState } from 'react';
import { PlusIcon, PencilIcon, TrashIcon, EyeIcon, ShieldCheckIcon, ClockIcon, UserGroupIcon } from '@heroicons/react/24/outline';

interface Feature {
  id: number;
  heading: string;
  subheading: string;
  icon: string;
}

const iconOptions = [
  { value: 'ShieldCheckIcon', label: 'Shield (Uy tín)', icon: ShieldCheckIcon },
  { value: 'ClockIcon', label: 'Clock (24/7)', icon: ClockIcon },
  { value: 'UserGroupIcon', label: 'Users (Tư vấn)', icon: UserGroupIcon },
];

export default function FeaturesEditor() {
  const [sectionData, setSectionData] = useState({
    title: 'ƯU ĐIỂM',
    heading: 'Dịch vụ điện lạnh tin cậy nhất',
    description: 'Điện Lạnh Thanh Tú tự hào là đơn vị hàng đầu trong lĩnh vực điện lạnh với hơn 10 năm kinh nghiệm. Chúng tôi cam kết mang đến dịch vụ chất lượng cao, giá cả hợp lý và sự hài lòng tuyệt đối cho khách hàng.'
  });

  const [features, setFeatures] = useState<Feature[]>([
    {
      id: 1,
      heading: 'Dịch vụ uy tín',
      subheading: 'Đội ngũ kỹ thuật giàu kinh nghiệm với chứng chỉ chuyên môn',
      icon: 'ShieldCheckIcon'
    },
    {
      id: 2,
      heading: 'Hỗ trợ 24/7',
      subheading: 'Sẵn sàng hỗ trợ khách hàng mọi lúc, kể cả ngày lễ',
      icon: 'ClockIcon'
    },
    {
      id: 3,
      heading: 'Tư vấn miễn phí',
      subheading: 'Khảo sát và tư vấn giải pháp tốt nhất không tính phí',
      icon: 'UserGroupIcon'
    }
  ]);

  const [editingFeature, setEditingFeature] = useState<Feature | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const handleSectionChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSectionData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveSection = async () => {
    setSaveStatus('saving');
    
    try {
      // TODO(stagewise): Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Saving section data:', sectionData);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (error) {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
  };

  const handleEdit = (feature: Feature) => {
    setEditingFeature(feature);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingFeature({
      id: Date.now(),
      heading: '',
      subheading: '',
      icon: 'ShieldCheckIcon'
    });
    setIsModalOpen(true);
  };

  const handleSaveFeature = async (featureData: Feature) => {
    setSaveStatus('saving');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (editingFeature && features.find(f => f.id === featureData.id)) {
        setFeatures(prev => prev.map(f => f.id === featureData.id ? featureData : f));
      } else {
        setFeatures(prev => [...prev, featureData]);
      }
      
      setSaveStatus('saved');
      setIsModalOpen(false);
      setEditingFeature(null);
      
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (error) {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Bạn có chắc muốn xóa ưu điểm này?')) return;
    
    try {
      setFeatures(prev => prev.filter(f => f.id !== id));
    } catch (error) {
      console.error('Error deleting feature:', error);
    }
  };

  const getIconComponent = (iconName: string) => {
    const iconOption = iconOptions.find(opt => opt.value === iconName);
    return iconOption ? iconOption.icon : ShieldCheckIcon;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Quản lý Ưu Điểm</h2>
          <p className="text-gray-600">Chỉnh sửa phần ưu điểm và đặc điểm nổi bật</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => window.open('/', '_blank')}
            className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <EyeIcon className="h-4 w-4 mr-2" />
            Xem trước
          </button>
          <button
            onClick={handleSaveSection}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg hover:from-purple-600 hover:to-blue-600"
          >
            Lưu thay đổi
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

      {/* Section Settings */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Thông tin chung</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tiêu đề phụ
              </label>
              <input
                type="text"
                name="title"
                value={sectionData.title}
                onChange={handleSectionChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="ƯU ĐIỂM"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tiêu đề chính
              </label>
              <input
                type="text"
                name="heading"
                value={sectionData.heading}
                onChange={handleSectionChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Dịch vụ điện lạnh tin cậy nhất"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mô tả
            </label>
            <textarea
              name="description"
              value={sectionData.description}
              onChange={handleSectionChange}
              rows={5}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              placeholder="Mô tả về công ty và dịch vụ"
            />
          </div>
        </div>
      </div>

      {/* Features Management */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Danh sách ưu điểm</h3>
          <button
            onClick={handleAdd}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg hover:from-purple-600 hover:to-blue-600"
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            Thêm ưu điểm
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature) => {
            const IconComponent = getIconComponent(feature.icon);
            return (
              <div key={feature.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-full">
                    <IconComponent className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(feature)}
                      className="text-purple-600 hover:text-purple-800"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(feature.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{feature.heading}</h4>
                <p className="text-sm text-gray-600">{feature.subheading}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && editingFeature && (
        <FeatureModal
          feature={editingFeature}
          onSave={handleSaveFeature}
          onClose={() => {
            setIsModalOpen(false);
            setEditingFeature(null);
          }}
        />
      )}
    </div>
  );
}

// Feature Modal Component
interface FeatureModalProps {
  feature: Feature;
  onSave: (feature: Feature) => void;
  onClose: () => void;
}

function FeatureModal({ feature, onSave, onClose }: FeatureModalProps) {
  const [formData, setFormData] = useState(feature);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const selectedIcon = iconOptions.find(opt => opt.value === formData.icon);
  const SelectedIconComponent = selectedIcon ? selectedIcon.icon : ShieldCheckIcon;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {feature.id && feature.heading ? 'Chỉnh sửa ưu điểm' : 'Thêm ưu điểm mới'}
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tiêu đề
            </label>
            <input
              type="text"
              name="heading"
              value={formData.heading}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="VD: Dịch vụ uy tín"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mô tả
            </label>
            <textarea
              name="subheading"
              value={formData.subheading}
              onChange={handleInputChange}
              required
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              placeholder="Mô tả chi tiết ưu điểm này"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Icon
            </label>
            <div className="relative">
              <select
                name="icon"
                value={formData.icon}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none"
              >
                {iconOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <SelectedIconComponent className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg hover:from-purple-600 hover:to-blue-600"
            >
              Lưu
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}