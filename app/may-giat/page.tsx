import WashingMachineServices from '../components/WashingMachine/index';

export const metadata = {
  title: 'Dịch vụ Máy Giặt Bình Phước, Đồng Xoài, Đồng Phú - Điện Lạnh Thanh Tú',
  description: 'Dịch vụ sửa chữa, lắp đặt, bảo trì máy giặt chuyên nghiệp tại Phường Bình Phước, Phường Đồng Xoài, Phường Đồng Phú, Phường Thuận Phú, Xã Đồng Tiến và các khu vực lân cận. Hotline: 0393.643.137',
  keywords: 'sửa chữa máy giặt Bình Phước, sửa máy giặt Đồng Xoài, thợ sửa máy giặt Đồng Phú, dịch vụ máy giặt Thuận Phú, sửa máy giặt Đồng Tiến, điện lạnh Đồng Nai',
}

export default function WashingMachinePage() {
  return (
    <main>
      <WashingMachineServices />
    </main>
  )
}