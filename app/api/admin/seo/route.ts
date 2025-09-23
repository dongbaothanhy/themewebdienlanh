import { NextRequest, NextResponse } from 'next/server';

// TODO(stagewise): Replace with real database operations
let seoData = {
  global: {
    siteName: 'Điện Lạnh Thanh Tú',
    siteDescription: 'Chuyên cung cấp dịch vụ điện lạnh, nước nóng năng lượng mặt trời và điện dân dụng chất lượng cao tại TP.HCM',
    defaultTitle: 'Điện Lạnh Thanh Tú - Dịch vụ Điện Lạnh, Nước Nóng Năng Lượng Mặt Trời & Điện Dân Dụng',
    defaultDescription: 'Dịch vụ sửa chữa, lắp đặt điều hòa, tủ lạnh, máy giặt và nước nóng năng lượng mặt trời chuyên nghiệp tại TP.HCM. Bảo hành dài hạn, giá cả hợp lý.',
    defaultKeywords: ['điện lạnh', 'sửa điều hòa', 'lắp đặt điều hòa', 'sửa tủ lạnh', 'máy giặt', 'nước nóng năng lượng mặt trời', 'điện dân dụng'],
    ogImage: '/images/og-image.jpg',
    twitterCard: 'summary_large_image',
    favicon: '/favicon.ico',
    robotsTxt: 'User-agent: *\nAllow: /',
    sitemapUrl: '/sitemap.xml'
  },
  pages: {
    home: {
      title: 'Điện Lạnh Thanh Tú - Dịch vụ Điện Lạnh Chuyên Nghiệp',
      description: 'Dịch vụ sửa chữa, lắp đặt điều hòa, tủ lạnh, máy giặt chuyên nghiệp tại TP.HCM. Bảo hành dài hạn, giá cả hợp lý.',
      keywords: ['điện lạnh', 'sửa điều hòa', 'lắp đặt điều hòa', 'TP.HCM'],
      ogTitle: 'Điện Lạnh Thanh Tú - Dịch vụ Điện Lạnh Chuyên Nghiệp',
      ogDescription: 'Dịch vụ sửa chữa, lắp đặt điều hòa, tủ lạnh, máy giặt chuyên nghiệp tại TP.HCM',
      ogImage: '/images/og-home.jpg',
      canonicalUrl: 'https://dienlanhthanhtu.com/',
      noindex: false,
      nofollow: false
    },
    'may-lanh': {
      title: 'Sửa chữa & Lắp đặt Máy Lạnh - Điện Lạnh Thanh Tú',
      description: 'Dịch vụ sửa chữa, lắp đặt máy lạnh chuyên nghiệp. Bảo hành dài hạn, giá cả hợp lý.',
      keywords: ['sửa máy lạnh', 'lắp đặt máy lạnh', 'điều hòa', 'bảo dưỡng máy lạnh'],
      ogTitle: 'Sửa chữa & Lắp đặt Máy Lạnh Chuyên Nghiệp',
      ogDescription: 'Dịch vụ sửa chữa, lắp đặt máy lạnh chuyên nghiệp tại TP.HCM',
      ogImage: '/images/og-may-lanh.jpg',
      canonicalUrl: 'https://dienlanhthanhtu.com/may-lanh',
      noindex: false,
      nofollow: false
    },
    'tu-lanh': {
      title: 'Sửa chữa Tủ Lạnh - Điện Lạnh Thanh Tú',
      description: 'Dịch vụ sửa chữa tủ lạnh chuyên nghiệp, nhanh chóng, giá cả hợp lý.',
      keywords: ['sửa tủ lạnh', 'bảo dưỡng tủ lạnh', 'thay linh kiện tủ lạnh'],
      ogTitle: 'Sửa chữa Tủ Lạnh Chuyên Nghiệp',
      ogDescription: 'Dịch vụ sửa chữa tủ lạnh chuyên nghiệp tại TP.HCM',
      ogImage: '/images/og-tu-lanh.jpg',
      canonicalUrl: 'https://dienlanhthanhtu.com/tu-lanh',
      noindex: false,
      nofollow: false
    },
    'may-giat': {
      title: 'Sửa chữa Máy Giặt - Điện Lạnh Thanh Tú',
      description: 'Dịch vụ sửa chữa máy giặt các hãng, bảo hành dài hạn.',
      keywords: ['sửa máy giặt', 'bảo dưỡng máy giặt', 'thay linh kiện máy giặt'],
      ogTitle: 'Sửa chữa Máy Giặt Chuyên Nghiệp',
      ogDescription: 'Dịch vụ sửa chữa máy giặt chuyên nghiệp tại TP.HCM',
      ogImage: '/images/og-may-giat.jpg',
      canonicalUrl: 'https://dienlanhthanhtu.com/may-giat',
      noindex: false,
      nofollow: false
    },
    'nuoc-nong-nang-luong-mat-troi': {
      title: 'Nước Nóng Năng Lượng Mặt Trời - Điện Lạnh Thanh Tú',
      description: 'Lắp đặt, sửa chữa hệ thống nước nóng năng lượng mặt trời tiết kiệm điện.',
      keywords: ['nước nóng năng lượng mặt trời', 'lắp đặt nước nóng', 'tiết kiệm điện'],
      ogTitle: 'Nước Nóng Năng Lượng Mặt Trời',
      ogDescription: 'Lắp đặt hệ thống nước nóng năng lượng mặt trời tiết kiệm điện',
      ogImage: '/images/og-nuoc-nong.jpg',
      canonicalUrl: 'https://dienlanhthanhtu.com/nuoc-nong-nang-luong-mat-troi',
      noindex: false,
      nofollow: false
    },
    'dien-dan-dung': {
      title: 'Điện Dân Dụng - Điện Lạnh Thanh Tú',
      description: 'Dịch vụ lắp đặt, sửa chữa hệ thống điện dân dụng an toàn, chuyên nghiệp.',
      keywords: ['điện dân dụng', 'lắp đặt điện', 'sửa chữa điện'],
      ogTitle: 'Dịch vụ Điện Dân Dụng Chuyên Nghiệp',
      ogDescription: 'Lắp đặt, sửa chữa hệ thống điện dân dụng an toàn, chuyên nghiệp',
      ogImage: '/images/og-dien-dan-dung.jpg',
      canonicalUrl: 'https://dienlanhthanhtu.com/dien-dan-dung',
      noindex: false,
      nofollow: false
    }
  },
  analytics: {
    googleAnalyticsId: 'GA_MEASUREMENT_ID',
    googleTagManagerId: 'GTM-XXXXXXX',
    facebookPixelId: 'FB_PIXEL_ID',
    googleSearchConsole: 'GSC_VERIFICATION_CODE'
  }
};

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      data: seoData
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch SEO data'
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    
    // TODO(stagewise): Add validation here
    seoData = { ...seoData, ...body };
    
    return NextResponse.json({
      success: true,
      data: seoData,
      message: 'SEO data updated successfully'
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to update SEO data'
    }, { status: 500 });
  }
}