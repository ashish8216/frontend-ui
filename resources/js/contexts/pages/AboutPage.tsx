import { Head } from '@inertiajs/react';
import type { About } from '@/types';

export default function AboutPage({ about }: { about: About }) {
    const image = `/storage/${about.photo}`;

    return (
        <>
            <Head>
                {/* LCP image preload */}
                <link
                    rel="preload"
                    as="image"
                    href={image}
                    fetchPriority="high"
                />
            </Head>

            <section className="bg-green-50 py-20">
                <div className="container mx-auto px-4">
                    <div className="grid items-center gap-12 md:grid-cols-2">
                        {/* IMAGE (CLS + Speed optimized) */}
                        <div className="flex justify-center">
                            <div className="relative aspect-4/5 w-full max-w-125 overflow-hidden rounded-xl bg-gray-200 shadow-lg">
                                {/* Image */}
                                <img
                                    src={image}
                                    alt="Bindabasini Krishi Company Pvt. Ltd."
                                    width={800}
                                    height={1000}
                                    loading="eager"
                                    fetchPriority="high"
                                    decoding="async"
                                    className="absolute inset-0 h-full w-full object-cover"
                                />
                            </div>
                        </div>

                        {/* CONTENT */}
                        <div className="min-w-1">
                            <h2 className="mb-6 text-3xl leading-tight font-bold text-gray-900 md:text-4xl">
                                Bindabasini Krishi Company Pvt. Ltd.
                            </h2>

                            <div
                                className="prose prose-lg max-w-none"
                                dangerouslySetInnerHTML={{
                                    __html: about.description,
                                }}
                            />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
