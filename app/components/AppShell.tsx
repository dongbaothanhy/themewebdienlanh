"use client";

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import TopBar from './TopBar/index';
import Navbar from './Navbar/index';
import Footer from './Footer/index';
import WhatsAppButton from './WhatsAppButton/index';

const AppShell = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  return (
    <>
      <a href="#main-content" className="skip-link">
        Chuyển đến nội dung chính
      </a>
      {isAdminRoute ? (
        <div className="min-h-screen bg-slate-100 dark:bg-navyblue text-gray-900 dark:text-offwhite">
          <main id="main-content" className="mx-auto w-full max-w-6xl px-4 py-12 lg:px-8">
            {children}
          </main>
        </div>
      ) : (
        <>
          <TopBar />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsAppButton />
        </>
      )}
    </>
  );
};

export default AppShell;
