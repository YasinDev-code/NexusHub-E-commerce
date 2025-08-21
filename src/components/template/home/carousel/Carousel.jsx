'use client'
import React, { useRef } from 'react';
import Image from 'next/image';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// import required modules
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules';
import Button from '@/components/module/button/Button';

// icons
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

// Reusable, data-driven Carousel
// props.slides: Array of { id, title, description, image, ctaLabel?, onCtaClick?, bgClass? }
export default function Carousel({
    slides = [
        {
            id, title, description, img, ctaLabel, onCtaClick, bgClass
        }
    ],
    autoplay = true
}) {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    return (
        <div className='relative'>
            <Swiper
                modules={[Navigation, Pagination, Autoplay, A11y]}
                pagination={{ clickable: true }}
                loop
                autoplay={autoplay ? { delay: 4000, disableOnInteraction: false } : false}
                // onBeforeInit={(swiper) => {
                //     // eslint-disable-next-line no-param-reassign
                //     swiper.params.navigation = {
                //         prevEl: prevRef.current,
                //         nextEl: nextRef.current
                //     };
                // }}
                navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
                className='mySwiper'
                style={{
                    // Swiper CSS variables for brand styling
                    // arrow & bullet color
                    // See https://swiperjs.com/swiper-api#css-variables
                    // ['--swiper-navigation-color']: '#f97316',
                    ['--swiper-pagination-color']: '#ee701d',
                    ['--swiper-pagination-bullet-inactive-color']: '#D8DBDF',
                    ['--swiper-pagination-bullet-size']: '8px',
                    // Place pagination outside (below) the card
                    ['--swiper-pagination-bottom']: '50px',
                    ['--swiper-pagination-bullet-horizontal-gap']: '6px'
                }}
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id} className='mt-10'>
                        <div className="relative w-full h-[452px] overflow-hidden rounded-md bg-gray-50 border border-gray-200">
                            {/* Left: Text & Button */}
                            <div className='h-full flex flex-col justify-center max-w-[520px] pl-[76px] '>
                                <h2 className='text-3xl leading-11 font-medium text-neutral-900'>{slide.title}</h2>
                                <p className='text-neutral-600 leading-[26px] mt-6 mb-10 text-base'>
                                    {slide.description}
                                </p>
                                {slide.ctaLabel && (
                                    <div>
                                        <Button title={slide.ctaLabel} onClick={slide.onCtaClick} icon={'->'} />
                                    </div>
                                )}
                            </div>

                            {/* Right: Image */}
                            <div className='absolute inset-y-0 right-0 w-[55%] hidden sm:block'>
                                <div className='relative h-full w-full'>
                                    <Image
                                        src={slide.img}
                                        alt={slide.title || 'Slide image'}
                                        fill
                                        sizes='(min-width: 640px) 55vw, 100vw'
                                        className='object-contain object-right'
                                        priority
                                    />
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}

                {/* Custom Navigation Buttons */}
                <button
                    ref={prevRef}
                    aria-label='Previous slide'
                    className='absolute left-0 top-1/2 -translate-y-1/2 z-20 py-1 px-[7px] grid place-items-center rounded-tr-md rounded-br-md bg-primary-500 text-white h-[74px] w-11 hover:bg-primary-600 hover:cursor-pointer'
                >
                    <IoIosArrowBack width={8} height={16} />
                </button>
                <button
                    ref={nextRef}
                    aria-label='Next slide'
                    className='absolute right-0 top-1/2 -translate-y-1/2 z-20 grid py-1 px-[7px] place-items-center rounded-tl-md rounded-bl-md bg-primary-500 text-white h-[74px] w-11 hover:bg-primary-600 hover:cursor-pointer'
                >
                    <IoIosArrowForward width={8} height={16} />
                </button>
            </Swiper>
        </div>
    );
}
