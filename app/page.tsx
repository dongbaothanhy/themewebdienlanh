import Banner from './components/Banner/index';
import Companies from './components/Companies/index';
import Work from './components/Work/index';
import Table from './components/Table/index';
import Features from './components/Features/index';
import Simple from './components/Simple/index';
import Trade from './components/Trade/index';
import Testimonials from './components/Testimonials/index';
import Faq from './components/Faq/index';
import ContactForm from './components/ContactForm/index';
import StructuredData from './components/StructuredData/index';
import LazySection from './components/LazySection/index';

export const metadata = {
  title: 'Điện Lạnh Thanh Tú - Dịch vụ Điện Lạnh, Nước Nóng Năng Lượng Mặt Trời & Điện Dân Dụng',
  description: 'Điện Lạnh Thanh Tú chuyên cung cấp dịch vụ sửa chữa máy lạnh, tủ lạnh, máy giặt, lắp đặt hệ thống nước nóng năng lượng mặt trời và điện dân dụng tại Bình Phước, Đồng Xoài, Đồng Phú, Thuận Phú, Đồng Tiến. Hotline: 0393.643.137',
  keywords: 'điện lạnh Bình Phước, sửa máy lạnh Đồng Xoài, sửa tủ lạnh Đồng Phú, máy giặt Thuận Phú, nước nóng năng lượng mặt trời Đồng Tiến, điện dân dụng Đồng Nai, thợ điện lạnh chuyên nghiệp',
  openGraph: {
    title: 'Điện Lạnh Thanh Tú - Dịch vụ Điện Lạnh Chuyên Nghiệp',
    description: 'Dịch vụ điện lạnh, nước nóng năng lượng mặt trời, điện dân dụng tại Bình Phước, Đồng Xoài, Đồng Phú. Hotline: 0393.643.137',
    url: 'https://dienlanhthanhtu.com',
    type: 'website',
  },
  alternates: {
    canonical: 'https://dienlanhthanhtu.com',
  },
}

export default function Home() {
  return (
    <>
      <StructuredData />
      <Banner />
      <LazySection>
        <Companies />
      </LazySection>
      <LazySection>
        <Work />
      </LazySection>
      <LazySection>
        <Table />
      </LazySection>
      <LazySection>
        <Features />
      </LazySection>
      <LazySection>
        <Simple />
      </LazySection>
      <LazySection>
        <Trade />
      </LazySection>
      <LazySection>
        <Testimonials />
      </LazySection>
      <LazySection>
        <Faq />
      </LazySection>
      <LazySection>
        <ContactForm />
      </LazySection>
    </>
  )
}