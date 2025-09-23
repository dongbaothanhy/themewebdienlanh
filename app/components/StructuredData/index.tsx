import Script from 'next/script'

const StructuredData = () => {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Điện Lạnh Thanh Tú",
    "image": "https://dienlanhthanhtu.com/logo.svg",
    "description": "Dịch vụ điện lạnh, nước nóng năng lượng mặt trời và điện dân dụng chuyên nghiệp tại Bình Phước, Đồng Xoài, Đồng Phú, Thuận Phú, Đồng Tiến",
    "url": "https://dienlanhthanhtu.com",
    "telephone": "0393643137",
    "email": "thanhtupy@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "05 Phạm Ngũ Lão",
      "addressLocality": "Phường Bình Phước",
      "addressRegion": "Tỉnh Đồng Nai",
      "addressCountry": "VN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "11.5449",
      "longitude": "107.1676"
    },
    "openingHours": "Mo-Su 07:00-18:00",
    "priceRange": "$$",
    "serviceArea": [
      "Phường Bình Phước",
      "Phường Đồng Xoài", 
      "Phường Đồng Phú",
      "Phường Thuận Phú",
      "Xã Đồng Tiến"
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
            "description": "Dịch vụ sửa chữa, vệ sinh, lắp đặt máy lạnh tại nhà"
          }
        },
        {
          "@type": "Offer", 
          "itemOffered": {
            "@type": "Service",
            "name": "Sửa chữa tủ lạnh",
            "description": "Dịch vụ sửa chữa, vệ sinh, lắp đặt tủ lạnh tại nhà"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service", 
            "name": "Sửa chữa máy giặt",
            "description": "Dịch vụ sửa chữa, vệ sinh, lắp đặt máy giặt tại nhà"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Hệ thống nước nóng năng lượng mặt trời", 
            "description": "Lắp đặt, sửa chữa, bảo trì hệ thống nước nóng năng lượng mặt trời"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Điện dân dụng",
            "description": "Lắp đặt, sửa chữa hệ thống điện dân dụng, nâng cấp điện an toàn"
          }
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "127",
      "bestRating": "5",
      "worstRating": "1"
    },
    "review": [
      {
        "@type": "Review",
        "author": {
          "@type": "Person", 
          "name": "Nguyễn Văn A"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "reviewBody": "Dịch vụ tốt, thợ chuyên nghiệp, giá cả hợp lý. Máy lạnh được sửa chữa rất kỹ."
      }
    ]
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Điện Lạnh Thanh Tú",
    "url": "https://dienlanhthanhtu.com",
    "logo": "https://dienlanhthanhtu.com/logo.svg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "0393643137",
      "contactType": "customer service",
      "availableLanguage": "Vietnamese"
    },
    "sameAs": []
  }

  return (
    <>
      <Script
        id="business-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessSchema),
        }}
      />
      <Script
        id="organization-jsonld" 
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
    </>
  )
}

export default StructuredData