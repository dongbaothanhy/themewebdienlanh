"use client"
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { StarIcon } from '@heroicons/react/24/solid';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

interface Testimonial {
    id: number;
    name: string;
    location: string;
    service: string;
    rating: number;
    comment: string;
    avatar: string;
    date: string;
}

const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "Anh Minh Tuấn",
        location: "Đồng Xoài, Bình Phước",
        service: "Sửa chữa máy lạnh",
        rating: 5,
        comment: "Thợ đến rất nhanh, sửa máy lạnh chuyên nghiệp. Giá cả hợp lý, làm việc sạch sẽ. Máy lạnh chạy mát lạnh như mới. Sẽ gọi lại khi cần.",
        avatar: "👨‍💼",
        date: "2 tuần trước"
    },
    {
        id: 2,
        name: "Chị Thu Hương",
        location: "Đồng Phú, Bình Phước",
        service: "Lắp đặt nước nóng năng lượng mặt trời",
        rating: 5,
        comment: "Đội ngũ lắp đặt rất chu đáo, hướng dẫn sử dụng kỹ càng. Hệ thống nước nóng hoạt động ổn định, tiết kiệm điện đáng kể. Rất hài lòng!",
        avatar: "👩‍🏫",
        date: "1 tháng trước"
    },
    {
        id: 3,
        name: "Anh Văn Nam",
        location: "Thuận Phú, Bình Phước",
        service: "Sửa chữa tủ lạnh",
        rating: 5,
        comment: "Tủ lạnh bị hỏng compressor, anh thợ sửa rất nhanh và đảm bảo chất lượng. Có bảo hành 6 tháng. Giá cả minh bạch, không phát sinh chi phí.",
        avatar: "👨‍🔧",
        date: "3 tuần trước"
    },
    {
        id: 4,
        name: "Cô Lan Anh",
        location: "Đồng Tiến, Bình Phước",
        service: "Sửa chữa máy giặt",
        rating: 5,
        comment: "Máy giặt không vắt được, gọi điện là có thợ đến ngay. Sửa xong máy chạy êm ru, không còn rung lắc. Dịch vụ tận tâm, giá hợp lý.",
        avatar: "👵",
        date: "1 tuần trước"
    },
    {
        id: 5,
        name: "Anh Hoàng Long",
        location: "Bình Phước",
        service: "Điện dân dụng",
        rating: 5,
        comment: "Lắp đặt hệ thống điện cho nhà mới rất chuyên nghiệp. Tư vấn thiết kế hợp lý, thi công sạch đẹp. Đã giới thiệu cho nhiều người bạn.",
        avatar: "👨‍💻",
        date: "2 tháng trước"
    },
    {
        id: 6,
        name: "Chị Mai Phương",
        location: "Đồng Nai",
        service: "Bảo trì định kỳ",
        rating: 5,
        comment: "Dịch vụ bảo trì định kỳ rất tốt. Thợ đến đúng hẹn, kiểm tra kỹ càng, vệ sinh máy lạnh sạch sẽ. Giá dịch vụ rất hợp lý so với chất lượng.",
        avatar: "👩‍⚕️",
        date: "1 tháng trước"
    }
];

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    // Auto-play functionality
    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => 
                prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
            );
        }, 5000);

        return () => clearInterval(interval);
    }, [isAutoPlaying]);

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 10000); // Resume auto-play after 10s
    };

    const goToPrevious = () => {
        const newIndex = currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1;
        goToSlide(newIndex);
    };

    const goToNext = () => {
        const newIndex = currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1;
        goToSlide(newIndex);
    };

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, index) => (
            <StarIcon
                key={index}
                className={`h-5 w-5 ${
                    index < rating ? 'text-yellow-400' : 'text-gray-600'
                }`}
            />
        ));
    };

    return (
        <section className="py-16 relative overflow-hidden transition-colors duration-300" style={{
            background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-tertiary) 100%)'
        }}>
            {/* Background decorations */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-10 left-10 w-20 h-20 bg-purple-500 rounded-full blur-xl"></div>
                <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue-500 rounded-full blur-xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl lg:text-5xl font-bold mb-4" style={{
                        color: 'var(--text-primary)'
                    }}>
                        Khách Hàng <span className="feature-font">Nói Gì</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{
                        color: 'var(--text-secondary)'
                    }}>
                        Hơn 500+ khách hàng tin tưởng và hài lòng với dịch vụ của chúng tôi
                    </p>
                </div>

                {/* Testimonials Carousel */}
                <div className="relative">
                    {/* Main testimonial display */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                        {/* Display 3 testimonials at once on large screens */}
                        {[0, 1, 2].map((offset) => {
                            const index = (currentIndex + offset) % testimonials.length;
                            const testimonial = testimonials[index];
                            const isCenter = offset === 1;

                            return (
                                <div
                                    key={testimonial.id}
                                    className={`backdrop-blur-sm rounded-2xl p-6 transition-all duration-500 ${
                                        isCenter 
                                            ? 'lg:scale-105 lg:shadow-2xl border-2 border-purple-500/50' 
                                            : 'lg:scale-95 lg:opacity-75'
                                    }`}
                                    style={{
                                        background: 'var(--card-bg)',
                                        border: isCenter ? '2px solid #a855f7' : '1px solid var(--border-color)',
                                        boxShadow: isCenter ? '0 20px 40px var(--shadow-lg)' : '0 8px 32px var(--shadow)'
                                    }}
                                >
                                    {/* Rating */}
                                    <div className="flex items-center gap-1 mb-4">
                                        {renderStars(testimonial.rating)}
                                        <span className="text-yellow-400 font-semibold ml-2">
                                            {testimonial.rating}.0
                                        </span>
                                    </div>

                                    {/* Comment */}
                                    <blockquote className="mb-6 text-sm lg:text-base leading-relaxed" style={{
                                        color: 'var(--text-secondary)'
                                    }}>
                                        "{testimonial.comment}"
                                    </blockquote>

                                    {/* Customer info */}
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-2xl">
                                            {testimonial.avatar}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-semibold text-white">
                                                {testimonial.name}
                                            </h4>
                                            <p className="text-gray-400 text-sm">
                                                {testimonial.location}
                                            </p>
                                            <p className="text-purple-400 text-sm">
                                                {testimonial.service}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-gray-500 text-xs">
                                                {testimonial.date}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Navigation Controls */}
                    <div className="flex items-center justify-center gap-4">
                        <button
                            onClick={goToPrevious}
                            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 hover:scale-110"
                            aria-label="Testimonial trước"
                        >
                            <ChevronLeftIcon className="w-6 h-6" />
                        </button>

                        {/* Dots indicator */}
                        <div className="flex gap-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`w-3 h-3 rounded-full transition-all duration-200 ${
                                        index === currentIndex
                                            ? 'bg-purple-500 w-8'
                                            : 'bg-white/30 hover:bg-white/50'
                                    }`}
                                    aria-label={`Đi đến testimonial ${index + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={goToNext}
                            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 hover:scale-110"
                            aria-label="Testimonial tiếp theo"
                        >
                            <ChevronRightIcon className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Auto-play indicator */}
                    <div className="text-center mt-4">
                        <button
                            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                            className="text-sm transition-colors"
                            style={{
                                color: 'var(--text-muted)'
                            }}
                        >
                            {isAutoPlaying ? '⏸️ Tạm dừng' : '▶️ Tự động'}
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
                    <div className="text-center">
                        <div className="text-3xl lg:text-4xl font-bold mb-2" style={{
                            color: 'var(--text-primary)'
                        }}>500+</div>
                        <div style={{
                            color: 'var(--text-muted)'
                        }}>Khách hàng hài lòng</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl lg:text-4xl font-bold mb-2" style={{
                            color: 'var(--text-primary)'
                        }}>4.8</div>
                        <div style={{
                            color: 'var(--text-muted)'
                        }}>Đánh giá trung bình</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl lg:text-4xl font-bold mb-2" style={{
                            color: 'var(--text-primary)'
                        }}>24/7</div>
                        <div style={{
                            color: 'var(--text-muted)'
                        }}>Hỗ trợ khẩn cấp</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl lg:text-4xl font-bold mb-2" style={{
                            color: 'var(--text-primary)'
                        }}>5+</div>
                        <div style={{
                            color: 'var(--text-muted)'
                        }}>Năm kinh nghiệm</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;