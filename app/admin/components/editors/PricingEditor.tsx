'use client'
import { useState, useEffect } from 'react';
import { 
  PlusIcon, 
  TrashIcon, 
  PencilIcon,
  CurrencyDollarIcon,
  CheckIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

interface PricingItem {
  id: string;
  name: string;
  price: string;
  unit: string;
  description?: string;
  category?: string;
}

interface PricingEditorProps {
  service: string;
  title: string;
}

export default function PricingEditor({ service, title }: PricingEditorProps) {
  const [pricingItems, setPricingItems] = useState<PricingItem[]>([]);
  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [newItem, setNewItem] = useState<Partial<PricingItem>>({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);

  // TODO(stagewise): Replace with actual API calls to load pricing data for each service
  useEffect(() => {
    loadPricingData();
  }, [service]);

  const loadPricingData = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/pricing/${service}`);
      if (!response.ok) {
        throw new Error('Failed to load pricing data');
      }
      const data = await response.json();
      setPricingItems(data.items || []);
      setCategories(data.categories || []);
    } catch (error) {
      console.error('Error loading pricing data:', error);
      // Fallback to mock data
      const mockData = generateMockData(service);
      setPricingItems(mockData.items);
      setCategories(mockData.categories);
    } finally {
      setLoading(false);
    }
  };

  const generateMockData = (serviceType: string) => {
    const mockDataMap: Record<string, { items: PricingItem[], categories: string[] }> = {
      'may-lanh': {
        categories: ['Lắp đặt', 'Sửa chữa', 'Bảo trì', 'Vệ sinh'],
        items: [
          { id: '1', name: 'Lắp đặt máy lạnh 1HP', price: '300,000', unit: 'VND', category: 'Lắp đặt', description: 'Bao gồm vật liệu cơ bản' },
          { id: '2', name: 'Lắp đặt máy lạnh 1.5HP', price: '350,000', unit: 'VND', category: 'Lắp đặt', description: 'Bao gồm vật liệu cơ bản' },
          { id: '3', name: 'Sửa chữa máy lạnh', price: '150,000', unit: 'VND', category: 'Sửa chữa', description: 'Chưa bao gồm phụ tùng' },
          { id: '4', name: 'Vệ sinh máy lạnh', price: '100,000', unit: 'VND', category: 'Vệ sinh', description: 'Vệ sinh toàn bộ hệ thống' },
        ]
      },
      'tu-lanh': {
        categories: ['Sửa chữa', 'Bảo trì', 'Thay thế linh kiện'],
        items: [
          { id: '1', name: 'Sửa tủ lạnh không lạnh', price: '200,000', unit: 'VND', category: 'Sửa chữa', description: 'Kiểm tra và sửa chữa' },
          { id: '2', name: 'Thay gas tủ lạnh', price: '300,000', unit: 'VND', category: 'Sửa chữa', description: 'Bao gồm gas và công thay' },
          { id: '3', name: 'Thay compressor', price: '800,000', unit: 'VND', category: 'Thay thế linh kiện', description: 'Chưa bao gồm compressor' },
        ]
      },
      'may-giat': {
        categories: ['Sửa chữa', 'Bảo trì', 'Thay thế linh kiện'],
        items: [
          { id: '1', name: 'Sửa máy giặt không vắt', price: '150,000', unit: 'VND', category: 'Sửa chữa', description: 'Kiểm tra và sửa chữa' },
          { id: '2', name: 'Thay dây curoa', price: '100,000', unit: 'VND', category: 'Thay thế linh kiện', description: 'Bao gồm dây curoa' },
          { id: '3', name: 'Vệ sinh máy giặt', price: '80,000', unit: 'VND', category: 'Bảo trì', description: 'Vệ sinh toàn bộ máy' },
        ]
      },
      'dien-dan-dung': {
        categories: ['Lắp đặt điện', 'Sửa chữa điện', 'Bảo trì hệ thống'],
        items: [
          { id: '1', name: 'Lắp đặt ổ cắm', price: '50,000', unit: 'VND/cái', category: 'Lắp đặt điện', description: 'Chưa bao gồm ổ cắm' },
          { id: '2', name: 'Lắp đặt công tắc', price: '40,000', unit: 'VND/cái', category: 'Lắp đặt điện', description: 'Chưa bao gồm công tắc' },
          { id: '3', name: 'Sửa chữa đoản mạch', price: '200,000', unit: 'VND', category: 'Sửa chữa điện', description: 'Tùy theo mức độ hư hỏng' },
        ]
      },
      'nuoc-nong-nang-luong-mat-troi': {
        categories: ['Lắp đặt', 'Sửa chữa', 'Bảo trì'],
        items: [
          { id: '1', name: 'Lắp đặt bình nước nóng 200L', price: '500,000', unit: 'VND', category: 'Lắp đặt', description: 'Chưa bao gồm thiết bị' },
          { id: '2', name: 'Lắp đặt tấm thu nhiệt', price: '300,000', unit: 'VND/tấm', category: 'Lắp đặt', description: 'Chưa bao gồm tấm thu nhiệt' },
          { id: '3', name: 'Sửa chữa hệ thống nước nóng', price: '250,000', unit: 'VND', category: 'Sửa chữa', description: 'Tùy theo mức độ hư hỏng' },
        ]
      }
    };

    return mockDataMap[serviceType] || { items: [], categories: [] };
  };

  const handleAddItem = async () => {
    if (!newItem.name || !newItem.price || !newItem.unit) return;

    setLoading(true);
    try {
      const item = {
        name: newItem.name,
        price: newItem.price,
        unit: newItem.unit,
        description: newItem.description || '',
        category: newItem.category || categories[0] || 'Khác',
        warranty: newItem.warranty || '3 tháng',
        status: 'Sẵn sàng'
      };

      const response = await fetch(`/api/pricing/${service}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      });

      if (!response.ok) {
        throw new Error('Failed to add pricing item');
      }

      const savedItem = await response.json();
      setPricingItems(prev => [...prev, savedItem]);
      setNewItem({});
      setShowAddForm(false);
    } catch (error) {
      console.error('Error adding pricing item:', error);
      alert('Có lỗi xảy ra khi thêm mục mới');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateItem = async (id: string, updates: Partial<PricingItem>) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/pricing/${service}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates })
      });

      if (!response.ok) {
        throw new Error('Failed to update pricing item');
      }

      setPricingItems(prev => 
        prev.map(item => item.id === id ? { ...item, ...updates } : item)
      );
      setEditingItem(null);
    } catch (error) {
      console.error('Error updating pricing item:', error);
      alert('Có lỗi xảy ra khi cập nhật');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa mục này?')) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/pricing/${service}?id=${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Failed to delete pricing item');
      }

      setPricingItems(prev => prev.filter(item => item.id !== id));
    } catch (error) {
      console.error('Error deleting pricing item:', error);
      alert('Có lỗi xảy ra khi xóa mục');
    } finally {
      setLoading(false);
    }
  };

  const groupedItems = pricingItems.reduce((acc, item) => {
    const category = item.category || 'Khác';
    if (!acc[category]) acc[category] = [];
    acc[category].push(item);
    return acc;
  }, {} as Record<string, PricingItem[]>);

  if (loading && pricingItems.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-500 mx-auto"></div>
          <p className="mt-2 text-gray-600">Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-500 to-cyan-500 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold flex items-center">
              <CurrencyDollarIcon className="h-8 w-8 mr-3" />
              {title}
            </h1>
            <p className="mt-2 opacity-90">Quản lý bảng giá dịch vụ {service}</p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg flex items-center transition-colors"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Thêm mục mới
          </button>
        </div>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-violet-500">
          <h3 className="text-lg font-semibold mb-4">Thêm mục bảng giá mới</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Tên dịch vụ"
              value={newItem.name || ''}
              onChange={(e) => setNewItem(prev => ({ ...prev, name: e.target.value }))}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            <input
              type="text"
              placeholder="Giá (VD: 300,000)"
              value={newItem.price || ''}
              onChange={(e) => setNewItem(prev => ({ ...prev, price: e.target.value }))}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            <input
              type="text"
              placeholder="Đơn vị (VD: VND, VND/cái)"
              value={newItem.unit || ''}
              onChange={(e) => setNewItem(prev => ({ ...prev, unit: e.target.value }))}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            <select
              value={newItem.category || ''}
              onChange={(e) => setNewItem(prev => ({ ...prev, category: e.target.value }))}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
            >
              <option value="">Chọn danh mục</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <textarea
              placeholder="Mô tả (tùy chọn)"
              value={newItem.description || ''}
              onChange={(e) => setNewItem(prev => ({ ...prev, description: e.target.value }))}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500 col-span-full"
              rows={2}
            />
          </div>
          <div className="flex justify-end space-x-3 mt-4">
            <button
              onClick={() => {
                setShowAddForm(false);
                setNewItem({});
              }}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Hủy
            </button>
            <button
              onClick={handleAddItem}
              disabled={!newItem.name || !newItem.price || !newItem.unit || loading}
              className="bg-gradient-to-r from-violet-500 to-cyan-500 text-white px-6 py-2 rounded-md hover:from-violet-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {loading ? 'Đang thêm...' : 'Thêm mục'}
            </button>
          </div>
        </div>
      )}

      {/* Pricing Items by Category */}
      {Object.entries(groupedItems).map(([category, items]) => (
        <div key={category} className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-gray-50 px-6 py-3 border-b">
            <h3 className="text-lg font-semibold text-gray-800">{category}</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {items.map((item) => (
              <div key={item.id} className="p-6 hover:bg-gray-50 transition-colors">
                {editingItem === item.id ? (
                  <EditItemForm
                    item={item}
                    categories={categories}
                    onSave={(updates) => handleUpdateItem(item.id, updates)}
                    onCancel={() => setEditingItem(null)}
                    loading={loading}
                  />
                ) : (
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4">
                        <h4 className="text-lg font-medium text-gray-900">{item.name}</h4>
                        <span className="bg-gradient-to-r from-violet-500 to-cyan-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                          {item.price} {item.unit}
                        </span>
                      </div>
                      {item.description && (
                        <p className="mt-2 text-gray-600">{item.description}</p>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setEditingItem(item.id)}
                        className="p-2 text-gray-400 hover:text-violet-500 transition-colors"
                      >
                        <PencilIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      {pricingItems.length === 0 && !loading && (
        <div className="text-center py-12">
          <CurrencyDollarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Chưa có mục nào</h3>
          <p className="text-gray-600 mb-4">Bắt đầu bằng cách thêm mục bảng giá đầu tiên</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-gradient-to-r from-violet-500 to-cyan-500 text-white px-6 py-2 rounded-md hover:from-violet-600 hover:to-cyan-600 transition-all"
          >
            Thêm mục đầu tiên
          </button>
        </div>
      )}
    </div>
  );
}

function EditItemForm({ 
  item, 
  categories, 
  onSave, 
  onCancel, 
  loading 
}: {
  item: PricingItem;
  categories: string[];
  onSave: (updates: Partial<PricingItem>) => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [editData, setEditData] = useState({
    name: item.name,
    price: item.price,
    unit: item.unit,
    description: item.description || '',
    category: item.category || categories[0] || 'Khác'
  });

  const handleSave = () => {
    if (!editData.name || !editData.price || !editData.unit) return;
    onSave(editData);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          value={editData.name}
          onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
        <input
          type="text"
          value={editData.price}
          onChange={(e) => setEditData(prev => ({ ...prev, price: e.target.value }))}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
        <input
          type="text"
          value={editData.unit}
          onChange={(e) => setEditData(prev => ({ ...prev, unit: e.target.value }))}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
        <select
          value={editData.category}
          onChange={(e) => setEditData(prev => ({ ...prev, category: e.target.value }))}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <textarea
          value={editData.description}
          onChange={(e) => setEditData(prev => ({ ...prev, description: e.target.value }))}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500 col-span-full"
          rows={2}
        />
      </div>
      <div className="flex justify-end space-x-3">
        <button
          onClick={onCancel}
          className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <XMarkIcon className="h-4 w-4 mr-2" />
          Hủy
        </button>
        <button
          onClick={handleSave}
          disabled={!editData.name || !editData.price || !editData.unit || loading}
          className="flex items-center bg-gradient-to-r from-violet-500 to-cyan-500 text-white px-6 py-2 rounded-md hover:from-violet-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <CheckIcon className="h-4 w-4 mr-2" />
          {loading ? 'Đang lưu...' : 'Lưu'}
        </button>
      </div>
    </div>
  );
}