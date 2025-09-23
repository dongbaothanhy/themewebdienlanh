import './globals.css';
import '@/node_modules/react-modal-video/scss/modal-video.scss';
import TopBar from './components/TopBar/index';
import Navbar from './components/Navbar/index';
import Footer from './components/Footer/index';
import WhatsAppButton from './components/WhatsAppButton/index';
import Analytics from './components/Analytics/index';
import ErrorBoundary from './components/ErrorBoundary/index';
import SEOOptimizations from './components/SEOOptimizations/index';
import PerformanceMonitor from './components/PerformanceMonitor/index';


export const metadata = {
  title: 'Điện Lạnh Thanh Tú - Dịch vụ Điện Lạnh, Nước Nóng Năng Lượng Mặt Trời & Điện Dân Dụng',
  description: 'Điện Lạnh Thanh Tú chuyên cung cấp dịch vụ điện lạnh, nước nóng năng lượng mặt trời và điện dân dụng chuyên nghiệp tại Bình Phước, Đồng Xoài, Đồng Phú, Thuận Phú, Đồng Tiến. Hotline: 0393.643.137',
  keywords: 'điện lạnh Bình Phước, sửa máy lạnh Đồng Xoài, nước nóng năng lượng mặt trời Đồng Phú, điện dân dụng Thuận Phú, thợ điện lạnh Đồng Tiến, điện lạnh Đồng Nai',
  authors: [{ name: 'Điện Lạnh Thanh Tú' }],
  creator: 'Điện Lạnh Thanh Tú',
  publisher: 'Điện Lạnh Thanh Tú',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/logo.svg',
    shortcut: '/favicon.ico',
    apple: '/logo.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: 'https://dienlanhthanhtu.com',
    title: 'Điện Lạnh Thanh Tú - Dịch vụ Điện Lạnh Chuyên Nghiệp',
    description: 'Dịch vụ điện lạnh, nước nóng năng lượng mặt trời, điện dân dụng tại Bình Phước, Đồng Xoài, Đồng Phú. Hotline: 0393.643.137',
    siteName: 'Điện Lạnh Thanh Tú',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Điện Lạnh Thanh Tú - Dịch vụ Điện Lạnh Chuyên Nghiệp',
    description: 'Dịch vụ điện lạnh, nước nóng năng lượng mặt trời, điện dân dụng tại Bình Phước, Đồng Xoài, Đồng Phú. Hotline: 0393.643.137',
  },
  alternates: {
    canonical: 'https://dienlanhthanhtu.com',
  },
  manifest: '/manifest.json',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1e3a8a',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <head>
        <SEOOptimizations />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  var systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  var actualTheme = theme === 'system' ? systemTheme : (theme || 'dark');
                  if (actualTheme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                  document.documentElement.style.colorScheme = actualTheme;
                } catch (e) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body>
        <Analytics />
        <PerformanceMonitor />
        <ErrorBoundary>
          <a href="#main-content" className="skip-link">
            Chuyển đến nội dung chính
          </a>
          <TopBar />
          <Navbar />
          <main id="main-content">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </ErrorBoundary>
      </body>
    </html>
  )
}