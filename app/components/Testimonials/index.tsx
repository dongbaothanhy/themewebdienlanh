"use client";

import { useEffect, useState } from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { useHomeContent } from '../HomeContentProvider';

const Testimonials = () => {
  const { content } = useHomeContent();
  const testimonials = content.testimonials;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying || testimonials.length <= 1) {
      return;
    }

    const interval = window.setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  useEffect(() => {
    if (currentIndex >= testimonials.length) {
      setCurrentIndex(0);
    }
  }, [currentIndex, testimonials.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    window.setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    const newIndex = currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  };

  const goToNext = () => {
    const newIndex = currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  };

  const renderStars = (rating: number) =>
    Array.from({ length: 5 }, (_, index) => (
      <StarIcon key={index} className={`h-5 w-5 ${index < rating ? 'text-yellow-400' : 'text-gray-600'}`} />
    ));

  if (testimonials.length === 0) {
    return null;
  }

  const slidesToRender = Math.min(3, testimonials.length);

  return (
    <section
      className="py-16 relative overflow-hidden transition-colors duration-300"
      style={{ background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-tertiary) 100%)' }}
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 bg-purple-500 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue-500 rounded-full blur-xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Khách Hàng <span className="feature-font">Nói Gì</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Hơn 500+ khách hàng tin tưởng và hài lòng với dịch vụ của chúng tôi
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {Array.from({ length: slidesToRender }, (_, offset) => {
              const index = (currentIndex + offset) % testimonials.length;
              const testimonial = testimonials[index];
              const isCenter = slidesToRender === 3 ? offset === 1 : offset === 0;

              return (
                <div
                  key={testimonial.id}
                  className={`backdrop-blur-sm rounded-2xl p-6 transition-all duration-500 ${
                    isCenter ? 'lg:scale-105 lg:shadow-2xl border-2 border-purple-500/50' : 'lg:scale-95 lg:opacity-75'
                  }`}
                  style={{
                    background: 'var(--card-bg)',
                    border: isCenter ? '2px solid #a855f7' : '1px solid var(--border-color)',
                    boxShadow: isCenter ? '0 20px 40px var(--shadow-lg)' : '0 8px 32px var(--shadow)',
                  }}
                >
                  <div className="flex items-center gap-1 mb-4">
                    {renderStars(testimonial.rating)}
                    <span className="text-yellow-400 font-semibold ml-2">{testimonial.rating}.0</span>
                  </div>

                  <blockquote className="mb-6 text-sm lg:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    <span aria-hidden="true" className="text-purple-400 mr-1">
                      “
                    </span>
                    {testimonial.comment}
                    <span aria-hidden="true" className="text-purple-400 ml-1">
                      ”
                    </span>
                  </blockquote>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-2xl">
                      {testimonial.avatar}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-white">{testimonial.name}</h4>
                      <p className="text-gray-400 text-sm">
                        {testimonial.location} • {testimonial.service}
                      </p>
                    </div>
                    <span className="text-xs text-gray-400">{testimonial.date}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {testimonials.length > 1 && (
            <>
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Xem đánh giá trước"
                className="absolute left-0 top-1/2 -translate-y-1/2 hidden lg:flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/20"
              >
                <ChevronLeftIcon className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Xem đánh giá tiếp theo"
                className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/20"
              >
                <ChevronRightIcon className="h-6 w-6" />
              </button>
            </>
          )}
        </div>

        {testimonials.length > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.id}
                type="button"
                onClick={() => goToSlide(index)}
                className={`h-2.5 w-6 rounded-full transition-all ${index === currentIndex ? 'bg-purple-500 w-8' : 'bg-white/40'}`}
                aria-label={`Chuyển đến đánh giá ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
