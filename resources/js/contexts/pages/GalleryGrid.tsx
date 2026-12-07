import { faEye } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from '@inertiajs/react';
import GLightbox from 'glightbox';
import { useEffect } from 'react';
import type { Galleries } from '@/types';
import 'glightbox/dist/css/glightbox.css';

export default function GalleryGrid({ galleries }: { galleries: Galleries[] }) {
    useEffect(() => {
        const lightbox = GLightbox({
            selector: '.gallery-popup',
            touchNavigation: true,
            loop: true,
            zoomable: true,
        });

        return () => {
            lightbox.destroy();
        };
    }, []);

    return (
        <section className="container py-16">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
                {galleries.map((gallery) => {
                    const src = `/storage/${gallery.image}`;

                    return (
                        <div
                            key={gallery.id}
                            className="group relative aspect-square overflow-hidden rounded-xl shadow-md transition duration-500 hover:shadow-xl"
                        >
                            {/* Image */}
                            <img
                                src={src}
                                alt="Gallery"
                                width={600}
                                height={600}
                                fetchPriority="high"
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition duration-500 group-hover:opacity-100">
                                <Link
                                    href={src}
                                    className="gallery-popup rounded-lg bg-white px-4 py-2 font-semibold text-gray-800 shadow transition hover:bg-green-600 hover:text-white"
                                >
                                    <FontAwesomeIcon icon={faEye} />
                                </Link>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
