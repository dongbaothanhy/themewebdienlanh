"use client"
import React, { useState } from 'react';
import { PhoneIcon, MapPinIcon, ClockIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
import { trackBusinessEvent } from '../Analytics/index';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        service: '',
        address: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const services = [
        'Sửa chữa máy lạnh',
        'Sửa chữa tủ lạnh', 
        'Sửa chữa máy giặt',
        'Nước nóng năng lượng mặt trời',
        'Điện dân dụng',
        'Bảo trì định kỳ'
    ];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        // Track form submission
        trackBusinessEvent.formSubmit('contact_form');
        trackBusinessEvent.serviceInterest(formData.service);
        
        // TODO(stagewise): Replace with actual form submission logic
        // This is mock functionality for demonstration
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Mock success
            setSubmitStatus('success');
            setFormData({
                name: '',
                phone: '',
                email: '',
                service: '',
                address: '',
                message: ''
            });
            
            // Reset status after 3 seconds
            setTimeout(() => setSubmitStatus('idle'), 3000);
        } catch (error) {
            setSubmitStatus('error');
            setTimeout(() => setSubmitStatus('idle'), 3000);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handlePhoneClick = () => {
        trackBusinessEvent.phoneCall('contact_section');
    };

    return (
        <section className="py-16 transition-colors duration-300" id="contact-section" style={{
            background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-tertiary) 100%)'
        }}>
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl lg:text-5xl font-bold mb-4" style={{
                        color: 'var(--text-primary)'
                    }}>
                        Liên Hệ <span className="feature-font">Báo Giá</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{
                        color: 'var(--text-secondary)'
                    }}>
                        Để lại thông tin để nhận báo giá miễn phí và tư vấn chuyên nghiệp từ đội ngũ kỹ thuật viên của chúng tôi
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="backdrop-blur-sm rounded-2xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl" style={{
                            background: 'linear-gradient(135deg, var(--card-bg) 0%, rgba(189, 36, 223, 0.05) 100%)',
                            border: '2px solid rgba(189, 36, 223, 0.2)',
                            boxShadow: '0 20px 40px var(--shadow-lg), 0 0 0 1px rgba(189, 36, 223, 0.1)'
                        }}>
                            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent" style={{
                                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                            }}>Thông Tin Liên Hệ</h3>
                            
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                                        <PhoneIcon className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-1" style={{
                                            color: 'var(--text-primary)'
                                        }}>Hotline 24/7</h4>
                                        <a href="tel:0393643137" onClick={handlePhoneClick} className="text-green-500 hover:text-green-400 text-lg font-medium transition-colors">
                                            0393.643.137
                                        </a>
                                        <p className="text-sm" style={{
                                            color: 'var(--text-muted)'
                                        }}>Hỗ trợ khẩn cấp mọi lúc</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                                        <MapPinIcon className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-1" style={{
                                            color: 'var(--text-primary)'
                                        }}>Địa chỉ</h4>
                                        <p style={{
                                            color: 'var(--text-secondary)'
                                        }}>05 Phạm Ngũ Lão, Phường Bình Phước</p>
                                        <p style={{
                                            color: 'var(--text-secondary)'
                                        }}>Tỉnh Đồng Nai</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                                        <ClockIcon className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-1" style={{
                                            color: 'var(--text-primary)'
                                        }}>Giờ làm việc</h4>
                                        <p style={{
                                            color: 'var(--text-secondary)'
                                        }}>7:00 - 18:00</p>
                                        <p style={{
                                            color: 'var(--text-secondary)'
                                        }}>Thứ 2 - Chủ nhật</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                                        <EnvelopeIcon className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-1" style={{
                                            color: 'var(--text-primary)'
                                        }}>Email</h4>
                                        <a href="mailto:thanhtupy@gmail.com" className="text-blue-500 hover:text-blue-400 transition-colors">
                                            thanhtupy@gmail.com
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Service Areas */}
                        <div className="backdrop-blur-sm rounded-2xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl" style={{
                            background: 'linear-gradient(135deg, var(--card-bg) 0%, rgba(45, 106, 222, 0.05) 100%)',
                            border: '2px solid rgba(45, 106, 222, 0.2)',
                            boxShadow: '0 20px 40px var(--shadow-lg), 0 0 0 1px rgba(45, 106, 222, 0.1)'
                        }}>
                            <h3 className="text-xl font-bold mb-4" style={{
                                color: 'var(--text-primary)'
                            }}>Khu vực phục vụ</h3>
                            <div className="grid grid-cols-2 gap-2" style={{
                                color: 'var(--text-secondary)'
                            }}>
                                <div>• Bình Phước</div>
                                <div>• Đồng Xoài</div>
                                <div>• Đồng Phú</div>
                                <div>• Thuận Phú</div>
                                <div>• Đồng Tiến</div>
                                <div>• Đồng Nai</div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="backdrop-blur-sm rounded-2xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl" style={{
                        background: 'linear-gradient(135deg, var(--card-bg) 0%, rgba(189, 36, 223, 0.08) 50%, rgba(45, 106, 222, 0.08) 100%)',
                        border: '2px solid rgba(189, 36, 223, 0.3)',
                        boxShadow: '0 25px 50px var(--shadow-lg), 0 0 0 1px rgba(189, 36, 223, 0.2)'
                    }}>
                        <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 bg-clip-text text-transparent" style={{
                            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                        }}>Đặt Lịch Báo Giá</h3>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-gray-900 dark:text-white font-semibold mb-2" style={{color: 'var(--text-primary)'}}>Họ tên *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                                        style={{
                                            background: 'var(--card-bg-alt)',
                                            border: '2px solid var(--border-color)',
                                            color: 'var(--text-primary)'
                                        }}
                                        placeholder="Nhập họ tên"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-900 dark:text-white font-semibold mb-2" style={{color: 'var(--text-primary)'}}>Số điện thoại *</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                                        style={{
                                            background: 'var(--card-bg-alt)',
                                            border: '2px solid var(--border-color)',
                                            color: 'var(--text-primary)'
                                        }}
                                        placeholder="0393.643.137"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-gray-900 dark:text-white font-semibold mb-2" style={{color: 'var(--text-primary)'}}>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                                    style={{
                                        background: 'var(--card-bg-alt)',
                                        border: '2px solid var(--border-color)',
                                        color: 'var(--text-primary)'
                                    }}
                                    placeholder="email@example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-900 dark:text-white font-semibold mb-2" style={{color: 'var(--text-primary)'}}>Dịch vụ cần hỗ trợ *</label>
                                <select
                                    name="service"
                                    value={formData.service}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                                    style={{
                                        background: 'var(--card-bg-alt)',
                                        border: '2px solid var(--border-color)',
                                        color: 'var(--text-primary)'
                                    }}
                                >
                                    <option value="" className="text-gray-800">Chọn dịch vụ</option>
                                    {services.map((service) => (
                                        <option key={service} value={service} className="text-gray-800">
                                            {service}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-gray-900 dark:text-white font-semibold mb-2" style={{color: 'var(--text-primary)'}}>Địa chỉ *</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                                    style={{
                                        background: 'var(--card-bg-alt)',
                                        border: '2px solid var(--border-color)',
                                        color: 'var(--text-primary)'
                                    }}
                                    placeholder="Nhập địa chỉ cần hỗ trợ"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-900 dark:text-white font-semibold mb-2" style={{color: 'var(--text-primary)'}}>Mô tả vấn đề</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition-colors"
                                    style={{
                                        background: 'var(--card-bg-alt)',
                                        border: '2px solid var(--border-color)',
                                        color: 'var(--text-primary)'
                                    }}
                                    placeholder="Mô tả chi tiết vấn đề để chúng tôi hỗ trợ tốt hơn..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-4 px-6 navbutton text-white font-semibold rounded-lg transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                            >
                                {isSubmitting ? 'Đang gửi...' : 'Gửi yêu cầu báo giá'}
                            </button>

                            {submitStatus === 'success' && (
                                <div className="p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-300">
                                    ✅ Cảm ơn bạn! Chúng tôi sẽ liên hệ trong vòng 15 phút.
                                </div>
                            )}

                            {submitStatus === 'error' && (
                                <div className="p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-300">
                                    ❌ Có lỗi xảy ra. Vui lòng gọi trực tiếp: 0393.643.137
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;