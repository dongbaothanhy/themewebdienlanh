import { NextRequest, NextResponse } from 'next/server';

// TODO(stagewise): Replace with actual database integration
// This is mock data that would normally come from a database
const mockPricingData: Record<string, any> = {
  'may-lanh': {
    categories: ['Lắp đặt', 'Sửa chữa', 'Bảo trì', 'Vệ sinh'],
    items: [
      { 
        id: '1', 
        name: 'Lắp đặt máy lạnh 1HP', 
        price: '300,000', 
        unit: 'VND', 
        category: 'Lắp đặt', 
        description: 'Bao gồm vật liệu cơ bản',
        warranty: '12 tháng',
        status: 'Sẵn sàng'
      },
      { 
        id: '2', 
        name: 'Lắp đặt máy lạnh 1.5HP', 
        price: '350,000', 
        unit: 'VND', 
        category: 'Lắp đặt', 
        description: 'Bao gồm vật liệu cơ bản',
        warranty: '12 tháng',
        status: 'Sẵn sàng'
      },
      { 
        id: '3', 
        name: 'Sửa chữa máy lạnh', 
        price: '200,000', 
        unit: 'VND', 
        category: 'Sửa chữa', 
        description: 'Chưa bao gồm phụ tùng',
        warranty: '6 tháng',
        status: 'Sẵn sàng'
      },
      { 
        id: '4', 
        name: 'Vệ sinh máy lạnh', 
        price: '150,000', 
        unit: 'VND', 
        category: 'Vệ sinh', 
        description: 'Vệ sinh toàn bộ hệ thống',
        warranty: '3 tháng',
        status: 'Sẵn sàng'
      },
    ]
  },
  'tu-lanh': {
    categories: ['Sửa chữa', 'Bảo trì', 'Thay thế linh kiện'],
    items: [
      { 
        id: '1', 
        name: 'Sửa tủ lạnh không lạnh', 
        price: '200,000', 
        unit: 'VND', 
        category: 'Sửa chữa', 
        description: 'Kiểm tra và sửa chữa',
        warranty: '6 tháng',
        status: 'Sẵn sàng'
      },
      { 
        id: '2', 
        name: 'Thay gas tủ lạnh', 
        price: '350,000', 
        unit: 'VND', 
        category: 'Sửa chữa', 
        description: 'Bao gồm gas và công thay',
        warranty: '6 tháng',
        status: 'Sẵn sàng'
      },
      { 
        id: '3', 
        name: 'Thay compressor', 
        price: '1,200,000', 
        unit: 'VND', 
        category: 'Thay thế linh kiện', 
        description: 'Chưa bao gồm compressor',
        warranty: '12 tháng',
        status: 'Tư vấn'
      },
    ]
  },
  'may-giat': {
    categories: ['Sửa chữa', 'Bảo trì', 'Thay thế linh kiện'],
    items: [
      { 
        id: '1', 
        name: 'Sửa máy giặt không vắt', 
        price: '180,000', 
        unit: 'VND', 
        category: 'Sửa chữa', 
        description: 'Kiểm tra và sửa chữa',
        warranty: '3 tháng',
        status: 'Sẵn sàng'
      },
      { 
        id: '2', 
        name: 'Thay dây curoa', 
        price: '120,000', 
        unit: 'VND', 
        category: 'Thay thế linh kiện', 
        description: 'Bao gồm dây curoa',
        warranty: '6 tháng',
        status: 'Sẵn sàng'
      },
      { 
        id: '3', 
        name: 'Vệ sinh máy giặt', 
        price: '100,000', 
        unit: 'VND', 
        category: 'Bảo trì', 
        description: 'Vệ sinh toàn bộ máy',
        warranty: '1 tháng',
        status: 'Sẵn sàng'
      },
    ]
  },
  'dien-dan-dung': {
    categories: ['Lắp đặt điện', 'Sửa chữa điện', 'Bảo trì hệ thống'],
    items: [
      { 
        id: '1', 
        name: 'Lắp đặt ổ cắm', 
        price: '80,000', 
        unit: 'VND/cái', 
        category: 'Lắp đặt điện', 
        description: 'Chưa bao gồm ổ cắm',
        warranty: '12 tháng',
        status: 'Sẵn sàng'
      },
      { 
        id: '2', 
        name: 'Lắp đặt công tắc', 
        price: '60,000', 
        unit: 'VND/cái', 
        category: 'Lắp đặt điện', 
        description: 'Chưa bao gồm công tắc',
        warranty: '12 tháng',
        status: 'Sẵn sàng'
      },
      { 
        id: '3', 
        name: 'Sửa chữa đoản mạch', 
        price: '300,000', 
        unit: 'VND', 
        category: 'Sửa chữa điện', 
        description: 'Tùy theo mức độ hư hỏng',
        warranty: '6 tháng',
        status: 'Tư vấn'
      },
    ]
  },
  'nuoc-nong-nang-luong-mat-troi': {
    categories: ['Lắp đặt', 'Sửa chữa', 'Bảo trì'],
    items: [
      { 
        id: '1', 
        name: 'Lắp đặt bình nước nóng 200L', 
        price: '800,000', 
        unit: 'VND', 
        category: 'Lắp đặt', 
        description: 'Chưa bao gồm thiết bị',
        warranty: '24 tháng',
        status: 'Sẵn sàng'
      },
      { 
        id: '2', 
        name: 'Lắp đặt tấm thu nhiệt', 
        price: '500,000', 
        unit: 'VND/tấm', 
        category: 'Lắp đặt', 
        description: 'Chưa bao gồm tấm thu nhiệt',
        warranty: '24 tháng',
        status: 'Sẵn sàng'
      },
      { 
        id: '3', 
        name: 'Sửa chữa hệ thống nước nóng', 
        price: '400,000', 
        unit: 'VND', 
        category: 'Sửa chữa', 
        description: 'Tùy theo mức độ hư hỏng',
        warranty: '12 tháng',
        status: 'Tư vấn'
      },
    ]
  }
};

export async function GET(
  request: NextRequest,
  { params }: { params: { service: string } }
) {
  try {
    const { service } = params;
    
    // TODO(stagewise): Replace with actual database query
    // const pricingData = await db.pricing.findMany({ where: { service } });
    
    const pricingData = mockPricingData[service];
    
    if (!pricingData) {
      return NextResponse.json(
        { error: 'Service not found' }, 
        { status: 404 }
      );
    }

    return NextResponse.json(pricingData);
  } catch (error) {
    console.error('Error fetching pricing data:', error);
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { service: string } }
) {
  try {
    const { service } = params;
    const newItem = await request.json();
    
    // TODO(stagewise): Replace with actual database insert
    // const createdItem = await db.pricing.create({
    //   data: { ...newItem, service }
    // });
    
    // For now, just add to mock data
    if (!mockPricingData[service]) {
      mockPricingData[service] = { categories: [], items: [] };
    }
    
    const item = {
      id: Date.now().toString(),
      ...newItem,
      service
    };
    
    mockPricingData[service].items.push(item);
    
    return NextResponse.json(item);
  } catch (error) {
    console.error('Error creating pricing item:', error);
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { service: string } }
) {
  try {
    const { service } = params;
    const updates = await request.json();
    const { id, ...updateData } = updates;
    
    // TODO(stagewise): Replace with actual database update
    // const updatedItem = await db.pricing.update({
    //   where: { id },
    //   data: updateData
    // });
    
    // For now, update mock data
    if (mockPricingData[service]) {
      const itemIndex = mockPricingData[service].items.findIndex((item: any) => item.id === id);
      if (itemIndex !== -1) {
        mockPricingData[service].items[itemIndex] = {
          ...mockPricingData[service].items[itemIndex],
          ...updateData
        };
      }
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating pricing item:', error);
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { service: string } }
) {
  try {
    const { service } = params;
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { error: 'Item ID is required' }, 
        { status: 400 }
      );
    }
    
    // TODO(stagewise): Replace with actual database delete
    // await db.pricing.delete({ where: { id } });
    
    // For now, remove from mock data
    if (mockPricingData[service]) {
      mockPricingData[service].items = mockPricingData[service].items.filter(
        (item: any) => item.id !== id
      );
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting pricing item:', error);
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    );
  }
}