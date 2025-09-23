"use client"
import Image from 'next/image';
import React, { useState } from 'react';
import ModalVideo from 'react-modal-video';
import OptimizedImage from '../OptimizedImage/index';
import { trackBusinessEvent } from '../Analytics/index';
import { useHomeContent } from '../HomeContentProvider';


const Banner = () => {
    const [isOpen, setOpen] = useState(false)
    const { content } = useHomeContent();
    const { banner } = content;
    const videoId = banner.videoId?.trim() || 'dQw4w9WgXcQ';

    const handleVideoOpen = () => {
        if (videoId) {
            trackBusinessEvent.videoPlay('service_overview');
            setOpen(true);
        }
    };

    const handlePhoneClick = () => {
        trackBusinessEvent.phoneCall('banner_cta');
    };

    return (
        <div className='bg-image relative transition-colors duration-300' id="home-section" style={{
            backgroundColor: 'var(--bg-primary)',
            backgroundImage: 'var(--bg-gradient)'
        }}>
            <div className='arrowOne'></div>
            <div className='radial-banner hidden lg:block'></div>
            <ModalVideo channel='youtube' isOpen={isOpen} videoId={videoId} onClose={() => setOpen(false)} />

            <div className="mx-auto max-w-7xl pt-16 lg:pt-40 sm:pb-24 px-6">

                <div className='height-work'>
                    <div className='grid grid-cols-1 lg:grid-cols-12 my-16'>
                        <div className='arrowTwo'></div>
                        <div className='col-span-7'>
                            <h1
                                className="text-4xl lg:text-7xl font-bold mb-5 md:4px md:text-start text-center"
                                style={{
                                    color: 'var(--text-primary)',
                                    whiteSpace: 'pre-line',
                                }}
                            >
                                {banner.title}
                            </h1>
                            <p
                                className='md:text-lg font-normal mb-10 md:text-start text-center'
                                style={{
                                    color: 'var(--text-secondary)',
                                    whiteSpace: 'pre-line',
                                }}
                            >
                                {banner.description}
                            </p>
                            <div className='flex align-middle justify-center md:justify-start'>
                                <a
                                    href={banner.primaryCtaHref || 'tel:0393643137'}
                                    onClick={handlePhoneClick}
                                    className='text-xl font-semibold py-4 px-6 lg:px-12 navbutton mr-6 inline-block text-center hover:scale-105 transition-transform text-white'
                                >
                                    {banner.primaryCtaLabel}
                                </a>
                                <button
                                    onClick={handleVideoOpen}
                                    className='bg-transparent flex justify-center items-center hover:scale-105 transition-transform'
                                    style={{
                                        color: 'var(--text-primary)'
                                    }}
                                    disabled={!videoId}
                                >
                                    <Image src={'/images/Banner/playbutton.svg'} alt="button-image" className='mr-3' width={47} height={47} />
                                    {banner.secondaryCtaLabel}
                                </button>
                            </div>
                        </div>

                        <div className='col-span-5 lg:-m-48'>
                            <div className='arrowThree'></div>
                            <div className='arrowFour'></div>
                            <div className='arrowFive'></div>
                            <OptimizedImage 
                                src="/images/Banner/banner.png" 
                                alt="Dịch vụ điện lạnh Thanh Tú - Sửa chữa máy lạnh, tủ lạnh, máy giặt chuyên nghiệp" 
                                width={1013} 
                                height={760}
                                priority={true}
                                quality={90}
                                className="w-full h-auto"
                            />
                            <div className='arrowSix'></div>
                            <div className='arrowSeven'></div>
                            <div className='arrowEight'></div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Banner;
