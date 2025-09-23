import { NextRequest, NextResponse } from 'next/server';

// TODO(stagewise): Replace with real database operations
let companyData = {
  name: 'Điện Lạnh Thanh Tú',
  description: 'Chuyên cung cấp dịch vụ điện lạnh, nước nóng năng lượng mặt trời và điện dân dụng chất lượng cao.',
  address: '123 Đường ABC, Quận XYZ, TP.HCM',
  phone: '0123 456 789',
  email: 'info@dienlanhthanhtu.com',
  website: 'https://dienlanhthanhtu.com',
  workingHours: {
    weekdays: '8:00 - 18:00 (Thứ 2 - Thứ 6)',
    weekend: '8:00 - 17:00 (Thứ 7 - Chủ nhật)'
  },
  socialMedia: {
    facebook: 'https://facebook.com/dienlanhthanhtu',
    zalo: '0123456789',
    youtube: 'https://youtube.com/@dienlanhthanhtu'
  },
  logo: '/images/Logo/logo.svg',
  images: [
    '/images/Banner/banner.png',
    '/images/Trade/macbook.png'
  ],
  services: [
    'Sửa chữa điều hòa',
    'Lắp đặt điều hòa',
    'Bảo dưỡng tủ lạnh',
    'Sửa máy giặt',
    'Lắp đặt nước nóng năng lượng mặt trời',
    'Điện dân dụng'
  ],
  certifications: [
    'Giấy phép kinh doanh',
    'Chứng chỉ kỹ thuật viên điện lạnh',
    'Bảo hiểm trách nhiệm nghề nghiệp'
  ],
  foundedYear: '2015',
  experience: '9+ năm kinh nghiệm'
};

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      data: companyData
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch company data'
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    
    // TODO(stagewise): Add validation here
    companyData = { ...companyData, ...body };
    
    return NextResponse.json({
      success: true,
      data: companyData,
      message: 'Company data updated successfully'
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to update company data'
    }, { status: 500 });
  }
}