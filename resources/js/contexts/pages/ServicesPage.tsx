import ServiceCard from '@/services/ServiceCard';
import type { Services as ServiceType } from '@/types';

export default function ServicesPage({
    services,
}: {
    services: ServiceType[];
}) {
    return (
        <section className="bg-linear-to-b from-blue-50 to-white py-20">
            <div className="container">
                <div className="grid gap-3 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
                    {services.map((service) => (
                        <ServiceCard key={service.id} service={service} />
                    ))}
                </div>
            </div>
        </section>
    );
}
