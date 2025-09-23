import Script from 'next/script';

const SEOOptimizations = () => {
  // FAQ Schema for rich snippets
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Dịch vụ điện lạnh Thanh Tú có những gì?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Chúng tôi cung cấp dịch vụ sửa chữa máy lạnh, tủ lạnh, máy giặt, lắp đặt hệ thống nước nóng năng lượng mặt trời và điện dân dụng tại Bình Phước, Đồng Xoài, Đồng Phú, Thuận Phú, Đồng Tiến."
        }
      },
      {
        "@type": "Question", 
        "name": "Thời gian phục vụ của Điện Lạnh Thanh Tú?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Chúng tôi phục vụ từ 7:00 - 18:00 hàng ngày, từ thứ 2 đến chủ nhật. Hỗ trợ khẩn cấp 24/7 qua hotline 0393.643.137."
        }
      },
      {
        "@type": "Question",
        "name": "Chi phí dịch vụ điện lạnh như thế nào?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Chi phí phụ thuộc vào loại dịch vụ và mức độ hư hỏng. Chúng tôi báo giá miễn phí và minh bạch, không phát sinh chi phí ẩn. Liên hệ 0393.643.137 để được tư vấn cụ thể."
        }
      },
      {
        "@type": "Question",
        "name": "Có bảo hành sau khi sửa chữa không?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Có, chúng tôi bảo hành từ 3-6 tháng cho các dịch vụ sửa chữa, tùy theo loại thiết bị và linh kiện thay thế."
        }
      },
      {
        "@type": "Question",
        "name": "Khu vực nào Điện Lạnh Thanh Tú phục vụ?",
        "acceptedAnswer": {
          "@type": "Answer", 
          "text": "Chúng tôi phục vụ tại Bình Phước, Đồng Xoài, Đồng Phú, Thuận Phú, Đồng Tiến và các khu vực lân cận trong bán kính 50km."
        }
      }
    ]
  };

  // Service Schema for each service page
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Điện lạnh",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Điện Lạnh Thanh Tú",
      "telephone": "0393643137",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "05 Phạm Ngũ Lão",
        "addressLocality": "Phường Bình Phước",
        "addressRegion": "Đồng Nai",
        "addressCountry": "VN"
      }
    },
    "areaServed": [
      "Bình Phước",
      "Đồng Xoài", 
      "Đồng Phú",
      "Thuận Phú",
      "Đồng Tiến"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Dịch vụ Điện Lạnh",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Sửa chữa máy lạnh",
            "description": "Sửa chữa, vệ sinh, bảo trì máy lạnh các hãng"
          }
        }
      ]
    }
  };

  // HowTo Schema for service processes
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "Cách đặt lịch sửa chữa điện lạnh tại Thanh Tú",
    "description": "Hướng dẫn đặt lịch sửa chữa điện lạnh nhanh chóng và tiện lợi",
    "step": [
      {
        "@type": "HowToStep",
        "name": "Liên hệ",
        "text": "Gọi hotline 0393.643.137 hoặc nhắn tin WhatsApp"
      },
      {
        "@type": "HowToStep", 
        "name": "Mô tả vấn đề",
        "text": "Mô tả tình trạng thiết bị và địa chỉ cần hỗ trợ"
      },
      {
        "@type": "HowToStep",
        "name": "Đặt lịch hẹn",
        "text": "Thỏa thuận thời gian thuận tiện cho cả hai bên"
      },
      {
        "@type": "HowToStep",
        "name": "Kỹ thuật viên đến",
        "text": "Kỹ thuật viên đến đúng giờ hẹn và thực hiện sửa chữa"
      }
    ]
  };

  return (
    <>
      {/* FAQ Schema */}
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      {/* Service Schema */}
      <Script
        id="service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />

      {/* HowTo Schema */}
      <Script
        id="howto-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(howToSchema),
        }}
      />

      {/* Google Tag Manager (optional) */}
      <Script
        id="google-tag-manager"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GTM_ID || 'GTM-XXXXXXX'}');
          `,
        }}
      />

      {/* Preconnect to external domains */}
      <link rel="preconnect" href="https://www.google-analytics.com" />
      <link rel="preconnect" href="https://www.googletagmanager.com" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      
      {/* DNS prefetch for performance */}
      <link rel="dns-prefetch" href="https://www.google-analytics.com" />
      <link rel="dns-prefetch" href="https://connect.facebook.net" />
    </>
  );
};

export default SEOOptimizations;