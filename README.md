# 🛠️ Điện Lạnh Thanh Tú - Website Dịch Vụ Điện Lạnh

Website dịch vụ điện lạnh chuyên nghiệp tại Bình Phước, Đồng Xoài, Đồng Phú, Thuận Phú, Đồng Tiến.

## 🎆 Tính Năng

### 📱 Core Features

- **Responsive Design** - Tối ưu cho mọi thiết bị
- **SEO Optimized** - Structured data, meta tags, sitemap
- **Performance Optimized** - Lazy loading, image optimization
- **PWA Ready** - Progressive Web App với offline support
- **Analytics Integration** - Google Analytics, Facebook Pixel
- **Error Monitoring** - Tự động theo dõi lỗi

### 🛠️ Business Features

- **Contact Forms** - Biểu mẫu liên hệ thông minh
- **WhatsApp Integration** - Nút chat nhanh
- **Phone Call Tracking** - Theo dõi cuộc gọi
- **Service Showcase** - Trưng bày dịch vụ
- **Customer Testimonials** - Đánh giá khách hàng
- **Location Coverage** - Hiển thị khu vực phục vụ

### 📊 Technical Features

- **Next.js 14** - App Router, Server Components
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Image Optimization** - WebP, AVIF support
- **Performance Monitoring** - Core Web Vitals tracking
- **Error Boundary** - Graceful error handling

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm/yarn/pnpm

### Installation

```bash
# Clone repository
git clone https://github.com/your-repo/dienlanhthanhtu.git
cd dienlanhthanhtu

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## 📝 Configuration

### Environment Variables

Tạo file `.env.local` và cấu hình:

```bash
# Analytics & Tracking
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_FB_PIXEL_ID=123456789012345

# Business Information
NEXT_PUBLIC_BUSINESS_PHONE=0393643137
NEXT_PUBLIC_BUSINESS_EMAIL=thanhtupy@gmail.com
```

### Google Analytics Setup

1. Tạo Google Analytics 4 property
2. Lấy Measurement ID
3. Thêm vào `NEXT_PUBLIC_GA_MEASUREMENT_ID`

### Facebook Pixel Setup

1. Tạo Facebook Pixel
2. Lấy Pixel ID
3. Thêm vào `NEXT_PUBLIC_FB_PIXEL_ID`

## 📱 Services Covered

- **Máy Lạnh** - Sửa chữa, lắp đặt, bảo trì
- **Tủ Lạnh** - Sửa chữa, thay linh kiện
- **Máy Giặt** - Sửa chữa, vệ sinh
- **Nước Nóng Năng Lượng Mặt Trời** - Lắp đặt hệ thống
- **Điện Dân Dụng** - Lắp đặt, sửa chữa hệ thống điện

## 📍 Service Areas

- Bình Phước
- Đồng Xoài
- Đồng Phú
- Thuận Phú
- Đồng Tiến
- Đồng Nai (một số khu vực)

## 📊 Performance Metrics

### Core Web Vitals Targets

- **LCP** < 2.5s
- **FID** < 100ms
- **CLS** < 0.1

### Optimization Features

- Image optimization (WebP/AVIF)
- Lazy loading components
- Code splitting
- Resource preloading
- Service worker caching

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Other Platforms

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📞 Contact Information

- **Hotline**: 0393.643.137
- **Email**: thanhtupy@gmail.com
- **Địa chỉ**: 05 Phạm Ngũ Lão, Phường Bình Phước
- **Giờ làm việc**: 7:00 - 18:00 (Thứ 2 - CN)

## 📝 License

This project is licensed under the MIT License.

## 👤 Support

Nếu có vấn đề kỹ thuật, vui lòng liên hệ:

- Email: thanhtupy@gmail.com
- Phone: 0393.643.137
  Khi tạo component admin mới, chỉ dùng Tailwind utilities và class tự định nghĩa trong .admin-styles.css với tiền tố .admin-container ....
  Tránh dùng biến var(--...) của trang ngoài; nếu cần biến màu/spacing riêng cho admin, khai báo trực tiếp trong admin-styles.css dưới html.admin-layout.
