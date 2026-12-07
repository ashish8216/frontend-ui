import { Link } from '@inertiajs/react';
import { A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { product_categories } from '@/routes';
import type { Category } from '@/types';
import 'swiper/css';

export default function Categories({ category }: { category: Category[] }) {
    return (
        <div className="container my-3">
            <Swiper
                modules={[A11y, Autoplay]}
                spaceBetween={14}
                loop
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                breakpoints={{
                    320: { slidesPerView: 3 },
                    640: { slidesPerView: 4 },
                    768: { slidesPerView: 5 },
                    1024: { slidesPerView: 6 },
                    1280: { slidesPerView: 7 },
                }}
            >
                {category?.map((data) => (
                    <SwiperSlide key={data.id} className="p-2">
                        <Link
                            href={product_categories({ slug: data.slug })}
                            aria-label={data.name}
                            className="group flex flex-col items-center justify-center"
                        >
                            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-gray-100 shadow-md transition duration-300 group-hover:scale-105 group-hover:shadow-lg md:h-32 md:w-32">
                                <img
                                    src={`/storage/${data.image}`}
                                    alt=""
                                    fetchPriority="high"
                                    width={128}
                                    height={128}
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            <p className="mt-3 text-center text-sm font-medium text-gray-800">
                                {data.name}
                            </p>
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
