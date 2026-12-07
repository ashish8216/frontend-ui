import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from '@inertiajs/react';
import { about as aboutRoute } from '@/routes';
import type { About } from '@/types';

export default function AboutHome({ about }: { about: About }) {
    return (
        <section className="bg-green-50 py-20">
            <div className="container">
                <div className="grid items-center gap-12 md:grid-cols-2">
                    <div>
                        <span className="mb-3 inline-block font-semibold tracking-wide text-green-700 uppercase">
                            About Us
                        </span>

                        <h2 className="mb-6 text-3xl leading-tight font-bold text-gray-900 md:text-4xl">
                            Bindabasini Krishi Company Pvt. Ltd.
                        </h2>

                        <p className="mb-4 leading-relaxed text-gray-700">
                            {about.home_description}
                        </p>

                        <Link
                            href={aboutRoute()}
                            className="mt-2 inline-flex items-center gap-2 rounded-lg bg-green-700 px-6 py-3 font-medium text-white shadow-md transition hover:bg-green-800 hover:shadow-lg"
                        >
                            Learn More About Us
                            <FontAwesomeIcon
                                icon={faArrowRight}
                                className="h-4 w-4"
                            />
                        </Link>
                    </div>

                    <div className="flex justify-center md:justify-end">
                        <img
                            src={`/storage/${about.photo}`}
                            alt="About"
                            fetchPriority="high"
                            width={800}
                            height={600}
                            className="w-full max-w-lg rounded-xl object-cover shadow-lg"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
