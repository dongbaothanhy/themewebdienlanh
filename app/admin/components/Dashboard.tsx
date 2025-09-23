'use client'
import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import BannerEditor from './editors/BannerEditor';
import ServicesEditor from './editors/ServicesEditor';
import FeaturesEditor from './editors/FeaturesEditor';
import BlogEditor from './editors/BlogEditor';
import ContactEditor from './editors/ContactEditor';
import CompanyEditor from './editors/CompanyEditor';
import SEOEditor from './editors/SEOEditor';
import PricingEditor from './editors/PricingEditor';
import OverviewDashboard from './OverviewDashboard';

interface DashboardProps {
  onLogout: () => void;
}

export type ActiveSection = 'overview' | 'banner' | 'services' | 'features' | 'blog' | 'contact' | 'company' | 'seo' | 'pricing' | 'pricing-may-lanh' | 'pricing-tu-lanh' | 'pricing-may-giat' | 'pricing-dien-dan-dung' | 'pricing-nuoc-nong';

export default function Dashboard({ onLogout }: DashboardProps) {
  const [activeSection, setActiveSection] = useState<ActiveSection>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return <OverviewDashboard />;
      case 'banner':
        return <BannerEditor />;
      case 'services':
        return <ServicesEditor />;
      case 'features':
        return <FeaturesEditor />;
      case 'blog':
        return <BlogEditor />;
      case 'contact':
        return <ContactEditor />;
      case 'company':
        return <CompanyEditor />;
      case 'seo':
        return <SEOEditor />;
      case 'pricing-may-lanh':
        return <PricingEditor service="may-lanh" title="Bảng giá Máy lạnh" />;
      case 'pricing-tu-lanh':
        return <PricingEditor service="tu-lanh" title="Bảng giá Tủ lạnh" />;
      case 'pricing-may-giat':
        return <PricingEditor service="may-giat" title="Bảng giá Máy giặt" />;
      case 'pricing-dien-dan-dung':
        return <PricingEditor service="dien-dan-dung" title="Bảng giá Điện dân dụng" />;
      case 'pricing-nuoc-nong':
        return <PricingEditor service="nuoc-nong-nang-luong-mat-troi" title="Bảng giá Nước nóng năng lượng mặt trời" />;
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <div className="admin-container flex h-screen bg-gray-50">
      <Sidebar 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          onLogout={onLogout}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50">
          <div className="container mx-auto px-6 py-8">
            <div className="min-h-full">
              {renderContent()}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}