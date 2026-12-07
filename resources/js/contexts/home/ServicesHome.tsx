import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from '@inertiajs/react';
import { services as servicesRoute } from '@/routes';
import ServiceCard from '@/services/ServiceCard';
import type { Services as ServiceType } from '@/types';

export default function ServicesHome({ services }: { services: ServiceType[] }) {
    if (!services || services.length === 0) {
        return null;
    }

    return (
        <section className="bg-linear-to-b from-blue-50 to-white py-20">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="mb-14 text-center">
                    <h2 className="mt-2 mb-4 text-3xl font-bold text-gray-900 md:text-4xl">Our Services</h2>

                    <p className="mx-auto max-w-2xl text-gray-600">
                        We provide modern agricultural tools, dairy equipment, and complete farming solutions.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="mb-12 grid gap-3 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
                    {services.map((service) => (
                        <ServiceCard key={service.id} service={service} />
                    ))}
                </div>

                {/* Button */}
                <div className="flex justify-center">
                    <Link
                        href={servicesRoute()}
                        className="flex items-center gap-2 rounded-full bg-green-700 px-10 py-3 font-semibold text-white shadow-md transition hover:bg-green-800 hover:shadow-lg"
                    >
                        View More Services
                        <FontAwesomeIcon icon={faArrowRight} className="text-sm" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
