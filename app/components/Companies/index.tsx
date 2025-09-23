"use client";

import Slider from 'react-slick';
import Image from 'next/image';
import { useHomeContent } from '../HomeContentProvider';

const sliderSettings = {
  dots: false,
  infinite: true,
  slidesToShow: 5,
  slidesToScroll: 1,
  arrows: false,
  autoplay: true,
  speed: 2000,
  autoplaySpeed: 2000,
  cssEase: 'linear',
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
      },
    },
    {
      breakpoint: 700,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
      },
    },
    {
      breakpoint: 500,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
      },
    },
  ],
} as const;

const Companies = () => {
  const { content } = useHomeContent();
  const logos = content.companyLogos;

  return (
    <div className="text-center bg-lightpink">
      <div className="mx-auto max-w-2xl py-16 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        <Slider {...sliderSettings}>
          {logos.map((logo) => (
            <div key={logo.id} className="flex items-center justify-center">
              <Image src={logo.src} alt={logo.alt || 'Đối tác'} width={160} height={40} className="h-10 w-auto" />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Companies;
