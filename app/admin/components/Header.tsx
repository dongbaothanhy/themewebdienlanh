'use client'
import { Bars3Icon, ArrowRightOnRectangleIcon, EyeIcon } from '@heroicons/react/24/outline';

interface HeaderProps {
  onLogout: () => void;
  onToggleSidebar: () => void;
}

export default function Header({ onLogout, onToggleSidebar }: HeaderProps) {
  const handleViewSite = () => {
    window.open('/', '_blank');
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 lg:hidden"
          >
            <Bars3Icon className="h-5 w-5" />
          </button>
          
          <h1 className="ml-4 text-xl font-semibold text-gray-900">
            Quản trị nội dung
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={handleViewSite}
            className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <EyeIcon className="h-4 w-4 mr-2" />
            Xem trang web
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">A</span>
            </div>
            <span className="text-sm font-medium text-gray-700">Admin</span>
          </div>
          
          <button
            onClick={onLogout}
            className="flex items-center px-3 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
          >
            <ArrowRightOnRectangleIcon className="h-4 w-4 mr-2" />
            Đăng xuất
          </button>
        </div>
      </div>
    </header>
  );
}