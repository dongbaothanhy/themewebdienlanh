'use client'
import { useState } from 'react';
import { PlusIcon, PencilIcon, TrashIcon, EyeIcon } from '@heroicons/react/24/outline';

interface Service {
  id: number;
  service: string;
  description: string;
  priceFrom: string;
  warranty: string;
  status: string;
}

export default function ServicesEditor() {
  const [services, setServices] = useState<Service[]>([
    {
      id: 1,
      service: "Sửa chữa máy lạnh",
      description: "Vệ sinh, bảo trì, sửa chữa máy lạnh các loại",
      priceFrom: "200.000đ",
      warranty: "6 tháng",
      status: "Sẵn sàng"
    },
    {
      id: 2,
      service: "Sửa chữa tủ lạnh",
      description: "Sửa chữa, thay thế linh kiện tủ lạnh",
      priceFrom: "150.000đ",
      warranty: "3 tháng",
      status: "Sẵn sàng"
    },
    {
      id: 3,
      service: "Sửa chữa máy giặt",
      description: "Bảo trì, sửa chữa máy giặt các hãng",
      priceFrom: "180.000đ",
      warranty: "3 tháng",
      status: "Sẵn sàng"
    },
    {
      id: 4,
      service: "Lắp đặt năng lượng mặt trời",
      description: "Hệ thống nước nóng năng lượng mặt trời",
      priceFrom: "5.000.000đ",
      warranty: "2 năm",
      status: "Tư vấn"
    }
  ]);

  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingService({
      id: Date.now(),
      service: '',
      description: '',
      priceFrom: '',
      warranty: '',
      status: 'Sẵn sàng'
    });
    setIsModalOpen(true);
  };

  const handleSave = async (serviceData: Service) => {
    setSaveStatus('saving');
    
    try {
      // TODO(stagewise): Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (editingService && services.find(s => s.id === serviceData.id)) {
        // Update existing
        setServices(prev => prev.map(s => s.id === serviceData.id ? serviceData : s));
      } else {
        // Add new
        setServices(prev => [...prev, serviceData]);
      }
      
      setSaveStatus('saved');
      setIsModalOpen(false);
      setEditingService(null);
      
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (error) {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Bạn có chắc muốn xóa dịch vụ này?')) return;
    
    try {
      // TODO(stagewise): Replace with actual API call
      setServices(prev => prev.filter(s => s.id !== id));
    } catch (error) {
      console.error('Error deleting service:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Quản lý Bảng Giá Dịch Vụ</h2>
          <p className="text-gray-600">Thêm, sửa, xóa các dịch vụ và giá cả</p>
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
            onClick={handleAdd}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg hover:from-purple-600 hover:to-blue-600"
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            Thêm dịch vụ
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

      {/* Services Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Dịch vụ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Giá từ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Bảo hành
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {services.map((service) => (
                <tr key={service.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{service.service}</div>
                      <div className="text-sm text-gray-500">{service.description}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{service.priceFrom}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-green-600">{service.warranty}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      service.status === 'Sẵn sàng' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {service.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleEdit(service)}
                      className="text-purple-600 hover:text-purple-900 mr-3"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(service.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && editingService && (
        <ServiceModal
          service={editingService}
          onSave={handleSave}
          onClose={() => {
            setIsModalOpen(false);
            setEditingService(null);
          }}
        />
      )}
    </div>
  );
}

// Service Modal Component
interface ServiceModalProps {
  service: Service;
  onSave: (service: Service) => void;
  onClose: () => void;
}

function ServiceModal({ service, onSave, onClose }: ServiceModalProps) {
  const [formData, setFormData] = useState(service);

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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {service.id && service.service ? 'Chỉnh sửa dịch vụ' : 'Thêm dịch vụ mới'}
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tên dịch vụ
            </label>
            <input
              type="text"
              name="service"
              value={formData.service}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Nhập tên dịch vụ"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mô tả
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              placeholder="Mô tả chi tiết dịch vụ"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Giá từ
            </label>
            <input
              type="text"
              name="priceFrom"
              value={formData.priceFrom}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="VD: 200.000đ"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bảo hành
            </label>
            <input
              type="text"
              name="warranty"
              value={formData.warranty}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="VD: 6 tháng"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Trạng thái
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="Sẵn sàng">Sẵn sàng</option>
              <option value="Tư vấn">Tư vấn</option>
              <option value="Tạm dừng">Tạm dừng</option>
            </select>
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