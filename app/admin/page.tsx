"use client";

import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Tab } from '@headlessui/react';
import { useRouter } from 'next/navigation';
import { iconOptions } from '@/app/data/iconOptions';
import { HomeContent, defaultHomeContent, ensureHomeContentIds, generateId } from '@/app/data/homeContent';
import { useHomeContent } from '@/app/components/HomeContentProvider';

const ADMIN_TABS = [
  { id: 'banner', label: 'Banner', description: 'Tiêu đề lớn, mô tả, nút CTA và video giới thiệu' },
  { id: 'work', label: 'Quy trình', description: 'Các bước làm việc và biểu tượng minh họa' },
  { id: 'features', label: 'Ưu điểm', description: 'Điểm nổi bật dịch vụ và mô tả chi tiết' },
  { id: 'services', label: 'Dịch vụ', description: 'Bảng giá dịch vụ, bảo hành và trạng thái' },
  { id: 'brands', label: 'Thương hiệu', description: 'Logo đối tác hiển thị trong carousel' },
  { id: 'cta', label: 'CTA', description: 'Khối kêu gọi hành động giữa trang' },
  { id: 'testimonials', label: 'Đánh giá', description: 'Câu chuyện khách hàng và điểm số' },
  { id: 'blog', label: 'Tin tức', description: 'Bài viết kiến thức chia sẻ cho khách hàng' },
  { id: 'faq', label: 'FAQ & Liên hệ', description: 'Câu hỏi thường gặp và thông tin liên hệ' },
] as const;

type TabId = (typeof ADMIN_TABS)[number]['id'];

type ArraySection =
  | 'workSteps'
  | 'features'
  | 'services'
  | 'companyLogos'
  | 'testimonials'
  | 'blogPosts'
  | 'faqs';

const sanitizeContent = (data: Partial<HomeContent>): HomeContent =>
  ensureHomeContentIds({
    ...defaultHomeContent,
    ...data,
    banner: { ...defaultHomeContent.banner, ...(data.banner ?? {}) },
    companyLogos:
      Array.isArray(data.companyLogos) && data.companyLogos.length > 0
        ? data.companyLogos
        : defaultHomeContent.companyLogos,
    workSteps:
      Array.isArray(data.workSteps) && data.workSteps.length > 0 ? data.workSteps : defaultHomeContent.workSteps,
    features:
      Array.isArray(data.features) && data.features.length > 0 ? data.features : defaultHomeContent.features,
    services:
      Array.isArray(data.services) && data.services.length > 0 ? data.services : defaultHomeContent.services,
    ctaSection: { ...defaultHomeContent.ctaSection, ...(data.ctaSection ?? {}) },
    testimonials:
      Array.isArray(data.testimonials) && data.testimonials.length > 0
        ? data.testimonials
        : defaultHomeContent.testimonials,
    blogPosts:
      Array.isArray(data.blogPosts) && data.blogPosts.length > 0 ? data.blogPosts : defaultHomeContent.blogPosts,
    faqs: Array.isArray(data.faqs) && data.faqs.length > 0 ? data.faqs : defaultHomeContent.faqs,
    contactInfo: { ...defaultHomeContent.contactInfo, ...(data.contactInfo ?? {}) },
  });

const AdminPage = () => {
  const router = useRouter();
  const { content, updateContent, resetContent, isHydrated } = useHomeContent();
  const [formState, setFormState] = useState<HomeContent>(content);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isAuthChecked, setIsAuthChecked] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const feedbackTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const isAuthenticated = window.localStorage.getItem('adminAuthenticated') === 'true';
    if (!isAuthenticated) {
      router.replace('/admin/login');
    } else {
      setIsAuthChecked(true);
    }
  }, [router]);

  useEffect(() => {
    setFormState(content);
  }, [content]);

  useEffect(() => {
    return () => {
      if (feedbackTimeoutRef.current) {
        window.clearTimeout(feedbackTimeoutRef.current);
      }
    };
  }, []);

  const showMessage = (message: string) => {
    setFeedback(message);
    if (feedbackTimeoutRef.current) {
      window.clearTimeout(feedbackTimeoutRef.current);
    }
    feedbackTimeoutRef.current = window.setTimeout(() => setFeedback(null), 4000);
  };

  const updateArrayItem = <K extends ArraySection>(
    section: K,
    id: string,
    updater: (item: HomeContent[K][number]) => HomeContent[K][number]
  ) => {
    setFormState((prev) => ({
      ...prev,
      [section]: prev[section].map((item) => (item.id === id ? updater(item) : item)) as HomeContent[K],
    }));
  };

  const removeItem = <K extends ArraySection>(section: K, id: string) => {
    setFormState((prev) => ({
      ...prev,
      [section]: prev[section].filter((item) => item.id !== id) as HomeContent[K],
    }));
  };

  const handleBannerChange = (field: keyof HomeContent['banner'], value: string) => {
    setFormState((prev) => ({
      ...prev,
      banner: {
        ...prev.banner,
        [field]: value,
      },
    }));
  };

  const addWorkStep = () => {
    setFormState((prev) => ({
      ...prev,
      workSteps: [
        ...prev.workSteps,
        { id: generateId(), icon: 'check', heading: 'Bước mới', subheading: '', hiddenpara: '' },
      ],
    }));
  };

  const addFeature = () => {
    setFormState((prev) => ({
      ...prev,
      features: [
        ...prev.features,
        { id: generateId(), icon: 'shield', heading: 'Điểm nổi bật mới', subheading: '' },
      ],
    }));
  };

  const addService = () => {
    setFormState((prev) => ({
      ...prev,
      services: [
        ...prev.services,
        {
          id: generateId(),
          icon: 'wrench',
          service: 'Dịch vụ mới',
          description: '',
          priceFrom: '',
          warranty: '',
          status: 'Sẵn sàng',
        },
      ],
    }));
  };

  const addLogo = () => {
    setFormState((prev) => ({
      ...prev,
      companyLogos: [...prev.companyLogos, { id: generateId(), src: '/images/placeholder.svg', alt: 'Đối tác mới' }],
    }));
  };

  const addTestimonial = () => {
    setFormState((prev) => ({
      ...prev,
      testimonials: [
        ...prev.testimonials,
        {
          id: generateId(),
          name: 'Khách hàng mới',
          location: '',
          service: '',
          rating: 5,
          comment: '',
          avatar: '😊',
          date: 'Vừa cập nhật',
        },
      ],
    }));
  };

  const addBlogPost = () => {
    setFormState((prev) => ({
      ...prev,
      blogPosts: [
        ...prev.blogPosts,
        {
          id: generateId(),
          title: 'Bài viết mới',
          excerpt: '',
          date: new Date().toLocaleDateString('vi-VN'),
          readTime: '5 phút',
          author: 'Điện Lạnh Thanh Tú',
          category: 'Tin tức',
          image: '/images/Trade/macbook.png',
        },
      ],
    }));
  };

  const addFaqItem = () => {
    setFormState((prev) => ({
      ...prev,
      faqs: [
        ...prev.faqs,
        {
          id: generateId(),
          category: 'Chung',
          question: 'Câu hỏi mới',
          answer: '',
        },
      ],
    }));
  };

  const handleSaveChanges = () => {
    updateContent(formState);
    showMessage('Đã lưu thay đổi thành công.');
  };

  const handleResetContent = () => {
    resetContent();
    setFormState(defaultHomeContent);
    showMessage('Đã khôi phục nội dung mặc định.');
  };

  const handleLogout = () => {
    window.localStorage.removeItem('adminAuthenticated');
    router.replace('/admin/login');
  };

  const handleExportContent = () => {
    try {
      const blob = new Blob([JSON.stringify(formState, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `home-content-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      URL.revokeObjectURL(url);
      showMessage('Đã tải xuống tệp nội dung hiện tại.');
    } catch (error) {
      console.error(error);
      showMessage('Không thể xuất nội dung. Vui lòng thử lại.');
    }
  };

  const handleImportTrigger = () => {
    fileInputRef.current?.click();
  };

  const handleImportContent = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<HomeContent>;
      const sanitized = sanitizeContent(parsed);
      setFormState(sanitized);
      showMessage('Đã nạp nội dung từ tệp. Nhấn "Lưu thay đổi" để áp dụng.');
    } catch (error) {
      console.error(error);
      showMessage('Tệp không hợp lệ. Vui lòng kiểm tra định dạng JSON.');
    } finally {
      event.target.value = '';
    }
  };

  const bannerFields = useMemo(
    () => [
      { id: 'title', label: 'Tiêu đề lớn', placeholder: 'Tiêu đề chính hiển thị trong banner', type: 'textarea' as const },
      { id: 'description', label: 'Mô tả ngắn', placeholder: 'Mô tả hiển thị dưới tiêu đề', type: 'textarea' as const },
      { id: 'primaryCtaLabel', label: 'Nút CTA chính', placeholder: 'Ví dụ: Báo giá miễn phí' },
      { id: 'primaryCtaHref', label: 'Liên kết nút CTA chính', placeholder: 'Ví dụ: tel:0393643137' },
      { id: 'secondaryCtaLabel', label: 'Nút CTA phụ', placeholder: 'Ví dụ: Xem dịch vụ' },
      { id: 'videoId', label: 'YouTube video ID', placeholder: 'Ví dụ: dQw4w9WgXcQ' },
    ],
    []
  );

  const renderTabContent = (tabId: TabId) => {
    switch (tabId) {
      case 'banner':
        return (
          <section className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Banner trang chủ</h2>
            <p className="mb-6 mt-2 text-sm text-gray-600 dark:text-gray-300">
              Điều chỉnh nội dung banner chính, bao gồm tiêu đề, mô tả và các nút kêu gọi hành động.
            </p>
            <div className="grid gap-5 md:grid-cols-2">
              {bannerFields.map((field) => (
                <div key={field.id} className="flex flex-col">
                  <label htmlFor={`banner-${field.id}`} className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">
                    {field.label}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      id={`banner-${field.id}`}
                      rows={4}
                      value={formState.banner[field.id as keyof HomeContent['banner']] as string}
                      onChange={(event) => handleBannerChange(field.id as keyof HomeContent['banner'], event.target.value)}
                      className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      placeholder={field.placeholder}
                    />
                  ) : (
                    <input
                      id={`banner-${field.id}`}
                      type="text"
                      value={formState.banner[field.id as keyof HomeContent['banner']] as string}
                      onChange={(event) => handleBannerChange(field.id as keyof HomeContent['banner'], event.target.value)}
                      className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      placeholder={field.placeholder}
                    />
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      case 'work':
        return (
          <section className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
            <div className="flex flex-col gap-4 pb-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Quy trình làm việc</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300">Tùy chỉnh các bước trong quy trình phục vụ khách hàng.</p>
              </div>
              <button
                onClick={addWorkStep}
                className="self-start rounded-lg border border-dashed border-purple-400 px-4 py-2 text-sm font-medium text-purple-600 hover:bg-purple-50 dark:border-purple-600 dark:text-purple-300 dark:hover:bg-purple-500/10"
              >
                Thêm bước mới
              </button>
            </div>
            <div className="space-y-6">
              {formState.workSteps.map((step, index) => (
                <div key={step.id} className="rounded-xl border border-gray-200 p-5 dark:border-slate-700">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Bước {index + 1}</h3>
                    <button
                      onClick={() => removeItem('workSteps', step.id)}
                      className="self-start text-sm font-medium text-red-500 hover:text-red-600"
                    >
                      Xóa bước
                    </button>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Tiêu đề bước</label>
                      <input
                        value={step.heading}
                        onChange={(event) =>
                          updateArrayItem('workSteps', step.id, (item) => ({ ...item, heading: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Biểu tượng</label>
                      <select
                        value={step.icon}
                        onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                          updateArrayItem('workSteps', step.id, (item) => ({
                            ...item,
                            icon: event.target.value as HomeContent['workSteps'][number]['icon'],
                          }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      >
                        {iconOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col md:col-span-2">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Mô tả ngắn</label>
                      <textarea
                        rows={3}
                        value={step.subheading}
                        onChange={(event) =>
                          updateArrayItem('workSteps', step.id, (item) => ({ ...item, subheading: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col md:col-span-2">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Mô tả chi tiết</label>
                      <textarea
                        rows={3}
                        value={step.hiddenpara}
                        onChange={(event) =>
                          updateArrayItem('workSteps', step.id, (item) => ({ ...item, hiddenpara: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      case 'features':
        return (
          <section className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
            <div className="flex flex-col gap-4 pb-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Điểm nổi bật</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300">Điều chỉnh các ưu điểm chính giới thiệu dịch vụ.</p>
              </div>
              <button
                onClick={addFeature}
                className="self-start rounded-lg border border-dashed border-purple-400 px-4 py-2 text-sm font-medium text-purple-600 hover:bg-purple-50 dark:border-purple-600 dark:text-purple-300 dark:hover:bg-purple-500/10"
              >
                Thêm điểm nổi bật
              </button>
            </div>
            <div className="space-y-6">
              {formState.features.map((feature, index) => (
                <div key={feature.id} className="rounded-xl border border-gray-200 p-5 dark:border-slate-700">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Điểm {index + 1}</h3>
                    <button
                      onClick={() => removeItem('features', feature.id)}
                      className="self-start text-sm font-medium text-red-500 hover:text-red-600"
                    >
                      Xóa
                    </button>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Tiêu đề</label>
                      <input
                        value={feature.heading}
                        onChange={(event) =>
                          updateArrayItem('features', feature.id, (item) => ({ ...item, heading: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Biểu tượng</label>
                      <select
                        value={feature.icon}
                        onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                          updateArrayItem('features', feature.id, (item) => ({
                            ...item,
                            icon: event.target.value as HomeContent['features'][number]['icon'],
                          }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      >
                        {iconOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col md:col-span-2">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Mô tả</label>
                      <textarea
                        rows={3}
                        value={feature.subheading}
                        onChange={(event) =>
                          updateArrayItem('features', feature.id, (item) => ({ ...item, subheading: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      case 'services':
        return (
          <section className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
            <div className="flex flex-col gap-4 pb-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Bảng giá dịch vụ</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Cập nhật danh sách dịch vụ, mô tả, giá tham khảo và trạng thái.
                </p>
              </div>
              <button
                onClick={addService}
                className="self-start rounded-lg border border-dashed border-purple-400 px-4 py-2 text-sm font-medium text-purple-600 hover:bg-purple-50 dark:border-purple-600 dark:text-purple-300 dark:hover:bg-purple-500/10"
              >
                Thêm dịch vụ
              </button>
            </div>
            <div className="space-y-6">
              {formState.services.map((service, index) => (
                <div key={service.id} className="rounded-xl border border-gray-200 p-5 dark:border-slate-700">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Dịch vụ {index + 1}</h3>
                    <button
                      onClick={() => removeItem('services', service.id)}
                      className="self-start text-sm font-medium text-red-500 hover:text-red-600"
                    >
                      Xóa dịch vụ
                    </button>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Tên dịch vụ</label>
                      <input
                        value={service.service}
                        onChange={(event) =>
                          updateArrayItem('services', service.id, (item) => ({ ...item, service: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Biểu tượng</label>
                      <select
                        value={service.icon}
                        onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                          updateArrayItem('services', service.id, (item) => ({
                            ...item,
                            icon: event.target.value as HomeContent['services'][number]['icon'],
                          }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      >
                        {iconOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col md:col-span-2">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Mô tả</label>
                      <textarea
                        rows={3}
                        value={service.description}
                        onChange={(event) =>
                          updateArrayItem('services', service.id, (item) => ({ ...item, description: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Giá từ</label>
                      <input
                        value={service.priceFrom}
                        onChange={(event) =>
                          updateArrayItem('services', service.id, (item) => ({ ...item, priceFrom: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Bảo hành</label>
                      <input
                        value={service.warranty}
                        onChange={(event) =>
                          updateArrayItem('services', service.id, (item) => ({ ...item, warranty: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Trạng thái</label>
                      <input
                        value={service.status}
                        onChange={(event) =>
                          updateArrayItem('services', service.id, (item) => ({ ...item, status: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      case 'brands':
        return (
          <section className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
            <div className="flex flex-col gap-4 pb-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Logo thương hiệu</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300">Chỉnh sửa danh sách logo hiển thị trong phần đối tác.</p>
              </div>
              <button
                onClick={addLogo}
                className="self-start rounded-lg border border-dashed border-purple-400 px-4 py-2 text-sm font-medium text-purple-600 hover:bg-purple-50 dark:border-purple-600 dark:text-purple-300 dark:hover:bg-purple-500/10"
              >
                Thêm logo
              </button>
            </div>
            <div className="space-y-6">
              {formState.companyLogos.map((logo, index) => (
                <div key={logo.id} className="rounded-xl border border-gray-200 p-5 dark:border-slate-700">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Logo {index + 1}</h3>
                    <button
                      onClick={() => removeItem('companyLogos', logo.id)}
                      className="self-start text-sm font-medium text-red-500 hover:text-red-600"
                    >
                      Xóa logo
                    </button>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Đường dẫn hình ảnh</label>
                      <input
                        value={logo.src}
                        onChange={(event) =>
                          updateArrayItem('companyLogos', logo.id, (item) => ({ ...item, src: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Mô tả (alt)</label>
                      <input
                        value={logo.alt}
                        onChange={(event) =>
                          updateArrayItem('companyLogos', logo.id, (item) => ({ ...item, alt: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      case 'cta':
        return (
          <section className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Khối kêu gọi hành động</h2>
            <p className="mb-6 mt-2 text-sm text-gray-600 dark:text-gray-300">
              Nội dung hiển thị ở giữa trang với tiêu đề nổi bật và nút liên hệ.
            </p>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="flex flex-col md:col-span-2">
                <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Tiêu đề</label>
                <textarea
                  rows={3}
                  value={formState.ctaSection.title}
                  onChange={(event) =>
                    setFormState((prev) => ({
                      ...prev,
                      ctaSection: { ...prev.ctaSection, title: event.target.value },
                    }))
                  }
                  className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div className="flex flex-col md:col-span-2">
                <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Mô tả</label>
                <textarea
                  rows={3}
                  value={formState.ctaSection.description}
                  onChange={(event) =>
                    setFormState((prev) => ({
                      ...prev,
                      ctaSection: { ...prev.ctaSection, description: event.target.value },
                    }))
                  }
                  className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Nhãn nút</label>
                <input
                  value={formState.ctaSection.buttonLabel}
                  onChange={(event) =>
                    setFormState((prev) => ({
                      ...prev,
                      ctaSection: { ...prev.ctaSection, buttonLabel: event.target.value },
                    }))
                  }
                  className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Liên kết nút</label>
                <input
                  value={formState.ctaSection.buttonHref}
                  onChange={(event) =>
                    setFormState((prev) => ({
                      ...prev,
                      ctaSection: { ...prev.ctaSection, buttonHref: event.target.value },
                    }))
                  }
                  className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>
          </section>
        );
      case 'testimonials':
        return (
          <section className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
            <div className="flex flex-col gap-4 pb-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Đánh giá khách hàng</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300">Cập nhật lời nhận xét, điểm số và thông tin khách hàng.</p>
              </div>
              <button
                onClick={addTestimonial}
                className="self-start rounded-lg border border-dashed border-purple-400 px-4 py-2 text-sm font-medium text-purple-600 hover:bg-purple-50 dark:border-purple-600 dark:text-purple-300 dark:hover:bg-purple-500/10"
              >
                Thêm đánh giá
              </button>
            </div>
            <div className="space-y-6">
              {formState.testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="rounded-xl border border-gray-200 p-5 dark:border-slate-700">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Đánh giá {index + 1}</h3>
                    <button
                      onClick={() => removeItem('testimonials', testimonial.id)}
                      className="self-start text-sm font-medium text-red-500 hover:text-red-600"
                    >
                      Xóa đánh giá
                    </button>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Tên khách hàng</label>
                      <input
                        value={testimonial.name}
                        onChange={(event) =>
                          updateArrayItem('testimonials', testimonial.id, (item) => ({ ...item, name: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Khu vực</label>
                      <input
                        value={testimonial.location}
                        onChange={(event) =>
                          updateArrayItem('testimonials', testimonial.id, (item) => ({ ...item, location: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Dịch vụ</label>
                      <input
                        value={testimonial.service}
                        onChange={(event) =>
                          updateArrayItem('testimonials', testimonial.id, (item) => ({ ...item, service: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Điểm đánh giá (1-5)</label>
                      <input
                        type="number"
                        min={1}
                        max={5}
                        value={testimonial.rating}
                        onChange={(event) =>
                          updateArrayItem('testimonials', testimonial.id, (item) => ({
                            ...item,
                            rating: Math.max(1, Math.min(5, Number(event.target.value) || 0)),
                          }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col md:col-span-2">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Lời nhận xét</label>
                      <textarea
                        rows={3}
                        value={testimonial.comment}
                        onChange={(event) =>
                          updateArrayItem('testimonials', testimonial.id, (item) => ({ ...item, comment: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Biểu tượng avatar</label>
                      <input
                        value={testimonial.avatar}
                        onChange={(event) =>
                          updateArrayItem('testimonials', testimonial.id, (item) => ({ ...item, avatar: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Thời gian</label>
                      <input
                        value={testimonial.date}
                        onChange={(event) =>
                          updateArrayItem('testimonials', testimonial.id, (item) => ({ ...item, date: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      case 'blog':
        return (
          <section className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
            <div className="flex flex-col gap-4 pb-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Bài viết tin tức</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300">Chia sẻ kiến thức hữu ích và cập nhật mới nhất.</p>
              </div>
              <button
                onClick={addBlogPost}
                className="self-start rounded-lg border border-dashed border-purple-400 px-4 py-2 text-sm font-medium text-purple-600 hover:bg-purple-50 dark:border-purple-600 dark:text-purple-300 dark:hover:bg-purple-500/10"
              >
                Thêm bài viết
              </button>
            </div>
            <div className="space-y-6">
              {formState.blogPosts.map((post, index) => (
                <div key={post.id} className="rounded-xl border border-gray-200 p-5 dark:border-slate-700">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Bài viết {index + 1}</h3>
                    <button
                      onClick={() => removeItem('blogPosts', post.id)}
                      className="self-start text-sm font-medium text-red-500 hover:text-red-600"
                    >
                      Xóa bài viết
                    </button>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col md:col-span-2">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Tiêu đề</label>
                      <input
                        value={post.title}
                        onChange={(event) =>
                          updateArrayItem('blogPosts', post.id, (item) => ({ ...item, title: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col md:col-span-2">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Mô tả ngắn</label>
                      <textarea
                        rows={3}
                        value={post.excerpt}
                        onChange={(event) =>
                          updateArrayItem('blogPosts', post.id, (item) => ({ ...item, excerpt: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Ngày đăng</label>
                      <input
                        value={post.date}
                        onChange={(event) =>
                          updateArrayItem('blogPosts', post.id, (item) => ({ ...item, date: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Thời lượng đọc</label>
                      <input
                        value={post.readTime}
                        onChange={(event) =>
                          updateArrayItem('blogPosts', post.id, (item) => ({ ...item, readTime: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Tác giả</label>
                      <input
                        value={post.author}
                        onChange={(event) =>
                          updateArrayItem('blogPosts', post.id, (item) => ({ ...item, author: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Danh mục</label>
                      <input
                        value={post.category}
                        onChange={(event) =>
                          updateArrayItem('blogPosts', post.id, (item) => ({ ...item, category: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col md:col-span-2">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Đường dẫn hình ảnh</label>
                      <input
                        value={post.image ?? ''}
                        onChange={(event) =>
                          updateArrayItem('blogPosts', post.id, (item) => ({ ...item, image: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      case 'faq':
        return (
          <section className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900 space-y-6">
            <div className="flex flex-col gap-4 pb-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Câu hỏi thường gặp</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300">Quản lý danh sách câu hỏi và câu trả lời hiển thị trên trang.</p>
              </div>
              <button
                onClick={addFaqItem}
                className="self-start rounded-lg border border-dashed border-purple-400 px-4 py-2 text-sm font-medium text-purple-600 hover:bg-purple-50 dark:border-purple-600 dark:text-purple-300 dark:hover:bg-purple-500/10"
              >
                Thêm câu hỏi
              </button>
            </div>
            <div className="space-y-6">
              {formState.faqs.map((faq, index) => (
                <div key={faq.id} className="rounded-xl border border-gray-200 p-5 dark:border-slate-700">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Câu hỏi {index + 1}</h3>
                    <button
                      onClick={() => removeItem('faqs', faq.id)}
                      className="self-start text-sm font-medium text-red-500 hover:text-red-600"
                    >
                      Xóa câu hỏi
                    </button>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Danh mục</label>
                      <input
                        value={faq.category}
                        onChange={(event) =>
                          updateArrayItem('faqs', faq.id, (item) => ({ ...item, category: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col md:col-span-2">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Câu hỏi</label>
                      <input
                        value={faq.question}
                        onChange={(event) =>
                          updateArrayItem('faqs', faq.id, (item) => ({ ...item, question: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex flex-col md:col-span-2">
                      <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Câu trả lời</label>
                      <textarea
                        rows={3}
                        value={faq.answer}
                        onChange={(event) =>
                          updateArrayItem('faqs', faq.id, (item) => ({ ...item, answer: event.target.value }))
                        }
                        className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Thông tin liên hệ</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Hotline</label>
                  <input
                    value={formState.contactInfo.hotline}
                    onChange={(event) =>
                      setFormState((prev) => ({
                        ...prev,
                        contactInfo: { ...prev.contactInfo, hotline: event.target.value },
                      }))
                    }
                    className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Email</label>
                  <input
                    value={formState.contactInfo.email}
                    onChange={(event) =>
                      setFormState((prev) => ({
                        ...prev,
                        contactInfo: { ...prev.contactInfo, email: event.target.value },
                      }))
                    }
                    className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div className="flex flex-col md:col-span-2">
                  <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Địa chỉ</label>
                  <textarea
                    rows={2}
                    value={formState.contactInfo.address}
                    onChange={(event) =>
                      setFormState((prev) => ({
                        ...prev,
                        contactInfo: { ...prev.contactInfo, address: event.target.value },
                      }))
                    }
                    className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Nhãn nút CTA</label>
                  <input
                    value={formState.contactInfo.ctaLabel}
                    onChange={(event) =>
                      setFormState((prev) => ({
                        ...prev,
                        contactInfo: { ...prev.contactInfo, ctaLabel: event.target.value },
                      }))
                    }
                    className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">Liên kết CTA</label>
                  <input
                    value={formState.contactInfo.ctaHref}
                    onChange={(event) =>
                      setFormState((prev) => ({
                        ...prev,
                        contactInfo: { ...prev.contactInfo, ctaHref: event.target.value },
                      }))
                    }
                    className="rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>
            </div>
          </section>
        );
      default:
        return null;
    }
  };
  if (!isHydrated || !isAuthChecked) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-gray-600 dark:text-gray-300">
        Đang tải trang quản trị...
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <header className="flex flex-col gap-4 border-b border-gray-200 pb-6 dark:border-slate-700 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">Bảng điều khiển nội dung</h1>
          <p className="mt-2 max-w-2xl text-sm text-gray-600 dark:text-gray-300">
            Quản lý nội dung trang chủ như một CMS thu nhỏ. Các thay đổi được lưu trong trình duyệt và áp dụng ngay lập tức.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleSaveChanges}
            className="rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 font-semibold text-white transition hover:from-purple-700 hover:to-blue-700"
          >
            Lưu thay đổi
          </button>
          <button
            onClick={handleResetContent}
            className="rounded-lg border border-gray-200 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-slate-700 dark:text-gray-100 dark:hover:bg-slate-800"
          >
            Khôi phục mặc định
          </button>
          <button
            onClick={handleImportTrigger}
            className="rounded-lg border border-gray-200 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-slate-700 dark:text-gray-100 dark:hover:bg-slate-800"
          >
            Nhập từ tệp
          </button>
          <button
            onClick={handleExportContent}
            className="rounded-lg border border-gray-200 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-slate-700 dark:text-gray-100 dark:hover:bg-slate-800"
          >
            Xuất JSON
          </button>
          <button
            onClick={handleLogout}
            className="rounded-lg border border-red-300 px-5 py-3 font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-400 dark:text-red-300 dark:hover:bg-red-500/10"
          >
            Đăng xuất
          </button>
        </div>
      </header>

      {feedback && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700 dark:border-blue-700 dark:bg-blue-900/40 dark:text-blue-200">
          {feedback}
        </div>
      )}

      <Tab.Group>
        <Tab.List className="flex flex-wrap gap-3 rounded-2xl bg-white/70 p-2 shadow-sm dark:bg-slate-900/60">
          {ADMIN_TABS.map((tab) => (
            <Tab
              key={tab.id}
              className={({ selected }) =>
                `flex-1 min-w-[180px] rounded-xl px-4 py-3 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  selected
                    ? 'bg-white text-purple-600 shadow dark:bg-slate-800 dark:text-purple-300'
                    : 'text-gray-600 hover:bg-white/70 dark:text-gray-300 dark:hover:bg-slate-800'
                }`
              }
            >
              <div className="text-sm font-semibold">{tab.label}</div>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{tab.description}</p>
            </Tab>
          ))}
        </Tab.List>
        <Tab.Panels className="space-y-6">
          {ADMIN_TABS.map((tab) => (
            <Tab.Panel key={tab.id}>{renderTabContent(tab.id)}</Tab.Panel>
          ))}
        </Tab.Panels>
      </Tab.Group>

      <input ref={fileInputRef} type="file" accept="application/json" className="hidden" onChange={handleImportContent} />
    </div>
  );
};

export default AdminPage;
