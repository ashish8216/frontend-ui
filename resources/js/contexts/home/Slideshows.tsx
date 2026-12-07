import { Navigation, A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Slideshow } from '@/types';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

type Props = {
    slideshow: Slideshow[];
};

export default function Slideshows({ slideshow }: Props) {
    // ✅ Prevent empty crash
    if (!slideshow || slideshow.length === 0) {
        return null;
    }

    return (
        <div className="w-full">
            <Swiper
                modules={[Navigation, A11y, Autoplay]}
                spaceBetween={0}
                slidesPerView={1}
                loop
                navigation
                effect="fade"
                autoplay={{
                    delay: 4000,
                    disableOnInteraction: false,
                }}
            >
                {slideshow.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        <div
                            className="relative flex h-75 items-center bg-cover bg-center md:h-125"
                            style={{
                                backgroundImage: `url(/storage/${slide.image})`,
                            }}
                        >
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-linear-to-r from-black/80 to-transparent" />

                            {/* Content */}
                            <div className="relative z-10 max-w-xl p-6 text-white md:pl-32">
                                <h2 className="text-2xl font-bold md:text-4xl">
                                    {slide.title}
                                </h2>

                                {slide.description && (
                                    <p className="mt-3 text-sm md:text-lg">
                                        {slide.description}
                                    </p>
                                )}
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
