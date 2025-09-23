import AirConditionerServices from '../components/AirConditioner/index';

export const metadata = {
  title: 'Dịch vụ Máy Lạnh Bình Phước, Đồng Xoài, Đồng Phú - Điện Lạnh Thanh Tú',
  description: 'Dịch vụ sửa chữa, lắp đặt, vệ sinh máy lạnh chuyên nghiệp tại Phường Bình Phước, Phường Đồng Xoài, Phường Đồng Phú, Phường Thuận Phú, Xã Đồng Tiến và các khu vực lân cận. Hotline: 0393.643.137',
  keywords: 'sửa chữa máy lạnh Bình Phước, vệ sinh máy lạnh Đồng Xoài, lắp đặt máy lạnh Đồng Phú, thợ sửa máy lạnh Thuận Phú, dịch vụ máy lạnh Đồng Tiến, điện lạnh Đồng Nai',
}

export default function AirConditionerPage() {
  return (
    <main>
      <AirConditionerServices />
    </main>
  )
}