import { IconKey } from '@/app/data/iconOptions';

export interface BannerContent {
  title: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  videoId: string;
}

export interface WorkStep {
  id: string;
  icon: IconKey;
  heading: string;
  subheading: string;
  hiddenpara: string;
}

export interface FeatureHighlight {
  id: string;
  icon: IconKey;
  heading: string;
  subheading: string;
}

export interface ServiceItem {
  id: string;
  icon: IconKey;
  service: string;
  description: string;
  priceFrom: string;
  warranty: string;
  status: string;
}

export interface CompanyLogo {
  id: string;
  src: string;
  alt: string;
}

export interface CtaSection {
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  service: string;
  rating: number;
  comment: string;
  avatar: string;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  image?: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface ContactInfo {
  hotline: string;
  email: string;
  address: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface HomeContent {
  banner: BannerContent;
  companyLogos: CompanyLogo[];
  workSteps: WorkStep[];
  features: FeatureHighlight[];
  services: ServiceItem[];
  ctaSection: CtaSection;
  testimonials: TestimonialItem[];
  blogPosts: BlogPost[];
  faqs: FaqItem[];
  contactInfo: ContactInfo;
}

export const defaultHomeContent: HomeContent = {
  banner: {
    title: 'Dịch Vụ Điện Lạnh\nĐiện Lạnh Thanh Tú',
    description:
      'Chuyên cung cấp dịch vụ điện lạnh, nước nóng năng lượng mặt trời\n' +
      'và điện dân dụng chuyên nghiệp. Sửa chữa, lắp đặt máy lạnh,\n' +
      'tủ lạnh, máy giặt và hệ thống điện an toàn, hiệu quả.',
    primaryCtaLabel: 'Báo giá miễn phí',
    primaryCtaHref: 'tel:0393643137',
    secondaryCtaLabel: 'Xem dịch vụ',
    videoId: 'dQw4w9WgXcQ',
  },
  companyLogos: [
    { id: 'birdseye', src: '/images/Companies/birdseye.svg', alt: 'Birdseye' },
    { id: 'break', src: '/images/Companies/break.svg', alt: 'Break' },
    { id: 'keddar', src: '/images/Companies/keddar.svg', alt: 'Keddar' },
    { id: 'shield', src: '/images/Companies/shield.svg', alt: 'Shield' },
    { id: 'tandov', src: '/images/Companies/tandov.svg', alt: 'Tandov' },
    { id: 'tree', src: '/images/Companies/tree.svg', alt: 'Tree' },
  ],
  workSteps: [
    {
      id: 'contact',
      icon: 'phone',
      heading: 'Liên hệ tư vấn',
      subheading:
        'Khách hàng liên hệ qua hotline hoặc website, chúng tôi sẽ tư vấn miễn phí và đưa ra giải pháp tối ưu nhất',
      hiddenpara:
        'Đội ngũ kỹ thuật giàu kinh nghiệm sẽ tư vấn chi tiết về tình trạng thiết bị và đưa ra báo giá chính xác nhất.',
    },
    {
      id: 'inspection',
      icon: 'wrench',
      heading: 'Kiểm tra tại chỗ',
      subheading:
        'Kỹ thuật viên đến tận nơi kiểm tra, đánh giá tình trạng thiết bị và đưa ra phương án sửa chữa phù hợp nhất',
      hiddenpara:
        'Việc kiểm tra được thực hiện kỹ lưỡng, chuẩn đoán chính xác nguyên nhân hư hỏng để có giải pháp tối ưu.',
    },
    {
      id: 'service',
      icon: 'check',
      heading: 'Thực hiện dịch vụ',
      subheading:
        'Tiến hành sửa chữa, lắp đặt hoặc bảo trì thiết bị với quy trình chuẩn, dụng cụ chuyên dụng và phụ tùng chính hãng',
      hiddenpara:
        'Hoàn thành công việc với chất lượng cao, kiểm tra lại toàn bộ hệ thống và bảo hành dài hạn cho khách hàng.',
    },
  ],
  features: [
    {
      id: 'trusted-service',
      icon: 'shield',
      heading: 'Dịch vụ uy tín',
      subheading: 'Đội ngũ kỹ thuật giàu kinh nghiệm với chứng chỉ chuyên môn',
    },
    {
      id: 'support',
      icon: 'clock',
      heading: 'Hỗ trợ 24/7',
      subheading: 'Sẵn sàng hỗ trợ khách hàng mọi lúc, kể cả ngày lễ',
    },
    {
      id: 'consult',
      icon: 'users',
      heading: 'Tư vấn miễn phí',
      subheading: 'Khảo sát và tư vấn giải pháp tốt nhất không tính phí',
    },
  ],
  services: [
    {
      id: 'ac-repair',
      icon: 'wrench',
      service: 'Sửa chữa máy lạnh',
      description: 'Vệ sinh, bảo trì, sửa chữa máy lạnh các loại',
      priceFrom: '200.000đ',
      warranty: '6 tháng',
      status: 'Sẵn sàng',
    },
    {
      id: 'fridge-repair',
      icon: 'home',
      service: 'Sửa chữa tủ lạnh',
      description: 'Sửa chữa, thay thế linh kiện tủ lạnh',
      priceFrom: '150.000đ',
      warranty: '3 tháng',
      status: 'Sẵn sàng',
    },
    {
      id: 'washer-repair',
      icon: 'cog',
      service: 'Sửa chữa máy giặt',
      description: 'Bảo trì, sửa chữa máy giặt các hãng',
      priceFrom: '180.000đ',
      warranty: '3 tháng',
      status: 'Sẵn sàng',
    },
    {
      id: 'solar-installation',
      icon: 'sun',
      service: 'Lắp đặt năng lượng mặt trời',
      description: 'Hệ thống nước nóng năng lượng mặt trời',
      priceFrom: '5.000.000đ',
      warranty: '2 năm',
      status: 'Tư vấn',
    },
  ],
  ctaSection: {
    title: 'Giải pháp điện lạnh\nToàn diện và tiết kiệm',
    description:
      'Từ sửa chữa, lắp đặt đến bảo trì thiết bị điện lạnh, Điện Lạnh Thanh Tú mang đến dịch vụ chuyên nghiệp và giá cả cạnh tranh.',
    buttonLabel: 'Liên hệ tư vấn',
    buttonHref: 'tel:0393643137',
  },
  testimonials: [
    {
      id: 'minh-tuan',
      name: 'Anh Minh Tuấn',
      location: 'Đồng Xoài, Bình Phước',
      service: 'Sửa chữa máy lạnh',
      rating: 5,
      comment:
        'Thợ đến rất nhanh, sửa máy lạnh chuyên nghiệp. Giá cả hợp lý, làm việc sạch sẽ. Máy lạnh chạy mát lạnh như mới. Sẽ gọi lại khi cần.',
      avatar: '👨‍💼',
      date: '2 tuần trước',
    },
    {
      id: 'thu-huong',
      name: 'Chị Thu Hương',
      location: 'Đồng Phú, Bình Phước',
      service: 'Lắp đặt nước nóng năng lượng mặt trời',
      rating: 5,
      comment:
        'Đội ngũ lắp đặt rất chu đáo, hướng dẫn sử dụng kỹ càng. Hệ thống nước nóng hoạt động ổn định, tiết kiệm điện đáng kể. Rất hài lòng!',
      avatar: '👩‍🏫',
      date: '1 tháng trước',
    },
    {
      id: 'van-nam',
      name: 'Anh Văn Nam',
      location: 'Thuận Phú, Bình Phước',
      service: 'Sửa chữa tủ lạnh',
      rating: 5,
      comment:
        'Tủ lạnh bị hỏng compressor, anh thợ sửa rất nhanh và đảm bảo chất lượng. Có bảo hành 6 tháng. Giá cả minh bạch, không phát sinh chi phí.',
      avatar: '👨‍🔧',
      date: '3 tuần trước',
    },
    {
      id: 'lan-anh',
      name: 'Cô Lan Anh',
      location: 'Đồng Tiến, Bình Phước',
      service: 'Sửa chữa máy giặt',
      rating: 5,
      comment:
        'Máy giặt không vắt được, gọi điện là có thợ đến ngay. Sửa xong máy chạy êm ru, không còn rung lắc. Dịch vụ tận tâm, giá hợp lý.',
      avatar: '👵',
      date: '1 tuần trước',
    },
    {
      id: 'hoang-long',
      name: 'Anh Hoàng Long',
      location: 'Bình Phước',
      service: 'Điện dân dụng',
      rating: 5,
      comment:
        'Lắp đặt hệ thống điện cho nhà mới rất chuyên nghiệp. Tư vấn thiết kế hợp lý, thi công sạch đẹp. Đã giới thiệu cho nhiều người bạn.',
      avatar: '👨‍💻',
      date: '2 tháng trước',
    },
    {
      id: 'mai-phuong',
      name: 'Chị Mai Phương',
      location: 'Đồng Nai',
      service: 'Bảo trì định kỳ',
      rating: 5,
      comment:
        'Dịch vụ bảo trì định kỳ rất tốt. Thợ đến đúng hẹn, kiểm tra kỹ càng, vệ sinh máy lạnh sạch sẽ. Giá dịch vụ rất hợp lý so với chất lượng.',
      avatar: '👩‍⚕️',
      date: '1 tháng trước',
    },
  ],
  blogPosts: [
    {
      id: 'gas-warning',
      title: '5 Dấu hiệu cần thay gas máy lạnh ngay lập tức',
      excerpt:
        'Máy lạnh không đủ lạnh, tiếng ồn bất thường hay hóa đơn tiền điện tăng cao? Đây có thể là những dấu hiệu cần thay gas máy lạnh...',
      date: '15/12/2024',
      readTime: '5 phút',
      author: 'Kỹ thuật Điện Lạnh Thanh Tú',
      category: 'Máy Lạnh',
      image: '/images/Trade/macbook.png',
    },
    {
      id: 'fridge-cleaning',
      title: 'Hướng dẫn vệ sinh tủ lạnh đúng cách tại nhà',
      excerpt:
        'Vệ sinh tủ lạnh định kỳ không chỉ giúp tiết kiệm điện mà còn kéo dài tuổi thọ thiết bị. Cùng tìm hiểu cách vệ sinh hiệu quả...',
      date: '12/12/2024',
      readTime: '4 phút',
      author: 'Kỹ thuật Điện Lạnh Thanh Tú',
      category: 'Tủ Lạnh',
      image: '/images/Trade/macbook.png',
    },
    {
      id: 'solar-benefits',
      title: 'Lợi ích của hệ thống nước nóng năng lượng mặt trời',
      excerpt:
        'Tiết kiệm đến 80% chi phí điện nước nóng hàng tháng với hệ thống năng lượng mặt trời. Đầu tư một lần, sử dụng cả đời...',
      date: '10/12/2024',
      readTime: '6 phút',
      author: 'Kỹ thuật Điện Lạnh Thanh Tú',
      category: 'Năng Lượng Mặt Trời',
      image: '/images/Trade/macbook.png',
    },
  ],
  faqs: [
    {
      id: 'ac-question',
      category: 'Máy Lạnh',
      question: 'Máy lạnh không lạnh hoặc lạnh yếu, nguyên nhân do đâu?',
      answer:
        'Có nhiều nguyên nhân như: thiếu gas, bộ lọc bẩn, dàn nóng bị tắc, máy nén hỏng. Điện Lạnh Thanh Tú sẽ kiểm tra toàn diện và đưa ra giải pháp phù hợp nhất.',
    },
    {
      id: 'fridge-question',
      category: 'Tủ Lạnh',
      question: 'Tủ lạnh kêu to, có cần sửa chữa ngay không?',
      answer:
        'Tiếng kêu bất thường có thể do motor quạt hỏng, máy nén bị lỗi. Nếu tiếng kêu lớn và liên tục, nên liên hệ Điện Lạnh Thanh Tú ngay.',
    },
    {
      id: 'solar-question',
      category: 'Năng Lượng Mặt Trời',
      question: 'Hệ thống nước nóng năng lượng mặt trời có tiết kiệm được không?',
      answer:
        'Có thể tiết kiệm 70-90% chi phí điện nước nóng hàng tháng. Thời gian hoàn vốn khoảng 2-3 năm với bảo hành dài hạn.',
    },
    {
      id: 'warranty-question',
      category: 'Bảo Hành',
      question: 'Chính sách bảo hành của Thanh Tú như thế nào?',
      answer:
        'Bảo hành máy lạnh 6-12 tháng, tủ lạnh 3-6 tháng, hệ thống năng lượng mặt trời 5-10 năm. Hỗ trợ 24/7 trong thời gian bảo hành.',
    },
    {
      id: 'pricing-question',
      category: 'Giá Cả',
      question: 'Chi phí dịch vụ của Thanh Tú có cạnh tranh không?',
      answer:
        'Điện Lạnh Thanh Tú cam kết giá cả cạnh tranh nhất. Báo giá miễn phí, minh bạch chi phí, không phát sinh chi phí ẩn.',
    },
  ],
  contactInfo: {
    hotline: '0393.643.137',
    email: 'thanhtupy@gmail.com',
    address: '05 Phạm Ngũ Lão, Phường Bình Phước, Tỉnh Đồng Nai',
    ctaLabel: 'Gọi Ngay Để Được Tư Vấn',
    ctaHref: 'tel:0393643137',
  },
};

const hasValidId = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;

export const generateId = (): string => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
};

const ensureArrayIds = <T extends { id: string }>(items: T[]): T[] =>
  items.map((item) => {
    const maybeId = (item as { id?: string }).id;

    return {
      ...item,
      id: hasValidId(maybeId) ? maybeId : generateId(),
    };
  });

export const ensureHomeContentIds = (content: HomeContent): HomeContent => ({
  ...content,
  companyLogos: ensureArrayIds(content.companyLogos),
  workSteps: ensureArrayIds(content.workSteps),
  features: ensureArrayIds(content.features),
  services: ensureArrayIds(content.services),
  testimonials: ensureArrayIds(content.testimonials),
  blogPosts: ensureArrayIds(content.blogPosts),
  faqs: ensureArrayIds(content.faqs),
});

export default defaultHomeContent;
