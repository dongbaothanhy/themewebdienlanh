'use client'
import { 
  HomeIcon, 
  PhotoIcon, 
  CurrencyDollarIcon, 
  StarIcon, 
  NewspaperIcon, 
  PhoneIcon,
  BuildingOfficeIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  ChevronDownIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';
import { useState } from 'react';
import { ActiveSection } from './Dashboard';

interface MenuItem {
  id: string;
  label: string;
  icon: any;
  submenu?: { id: string; label: string; }[];
}

interface SidebarProps {
  activeSection: ActiveSection;
  setActiveSection: (section: ActiveSection) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const menuItems = [
  { id: 'overview', label: 'Tổng quan', icon: HomeIcon },
  { id: 'banner', label: 'Banner/Hero', icon: PhotoIcon },
  { 
    id: 'pricing', 
    label: 'Quản lý bảng giá', 
    icon: CurrencyDollarIcon,
    submenu: [
      { id: 'pricing-may-lanh', label: 'Bảng giá Máy lạnh' },
      { id: 'pricing-tu-lanh', label: 'Bảng giá Tủ lạnh' },
      { id: 'pricing-may-giat', label: 'Bảng giá Máy giặt' },
      { id: 'pricing-dien-dan-dung', label: 'Bảng giá Điện dân dụng' },
      { id: 'pricing-nuoc-nong', label: 'Bảng giá Nước nóng năng lượng mặt trời' },
    ]
  },
  { id: 'features', label: 'Ưu điểm', icon: StarIcon },
  { id: 'blog', label: 'Tin tức & Blog', icon: NewspaperIcon },
  { id: 'contact', label: 'Thông tin liên hệ', icon: PhoneIcon },
  { id: 'company', label: 'Thông tin công ty', icon: BuildingOfficeIcon },
  { id: 'seo', label: 'Quản lý SEO', icon: MagnifyingGlassIcon },
];

export default function Sidebar({ activeSection, setActiveSection, isOpen, setIsOpen }: SidebarProps) {
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['pricing']);
  
  const toggleMenu = (menuId: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuId) 
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };
  
  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 lg:hidden bg-black bg-opacity-50"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl border-r border-gray-200 transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200 bg-gradient-to-r from-violet-500 to-cyan-500">
          <h2 className="text-lg font-semibold text-white">Admin CMS</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-2 rounded-md text-blue-100 hover:text-white hover:bg-blue-800"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>
        
        <nav className="mt-8">
          <div className="px-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              const hasSubmenu = item.submenu && item.submenu.length > 0;
              const isExpanded = expandedMenus.includes(item.id);
              
              return (
                <div key={item.id}>
                  <button
                    onClick={() => {
                      if (hasSubmenu) {
                        toggleMenu(item.id);
                      } else {
                        setActiveSection(item.id as ActiveSection);
                        if (window.innerWidth < 1024) {
                          setIsOpen(false);
                        }
                      }
                    }}
                    className={`
                      w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-colors
                      ${isActive 
                        ? 'bg-gradient-to-r from-violet-500 to-cyan-500 text-white shadow-md' 
                        : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'
                      }
                    `}
                  >
                    <div className="flex items-center">
                      <Icon className={`mr-3 h-5 w-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                      {item.label}
                    </div>
                    {hasSubmenu && (
                      <div className={`transition-transform duration-200 ${
                        isExpanded ? 'rotate-90' : ''
                      }`}>
                        <ChevronRightIcon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                      </div>
                    )}
                  </button>
                  
                  {/* Submenu */}
                  {hasSubmenu && isExpanded && (
                    <div className="ml-6 mt-2 space-y-1">
                      {item.submenu!.map((subItem) => {
                        const isSubActive = activeSection === subItem.id;
                        return (
                          <button
                            key={subItem.id}
                            onClick={() => {
                              setActiveSection(subItem.id as ActiveSection);
                              if (window.innerWidth < 1024) {
                                setIsOpen(false);
                              }
                            }}
                            className={`
                              w-full flex items-center px-4 py-2 text-xs font-medium rounded-md transition-colors
                              ${isSubActive 
                                ? 'bg-gradient-to-r from-violet-400 to-cyan-400 text-white shadow-sm' 
                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                              }
                            `}
                          >
                            <div className="w-2 h-2 rounded-full bg-current mr-3 opacity-60" />
                            {subItem.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>
        
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-200">
          <div className="text-xs text-gray-500 text-center">
            <p>Điện Lạnh Thanh Tú</p>
            <p>Admin Panel v1.0</p>
          </div>
        </div>
      </div>
    </>
  );
}