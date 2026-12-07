import type { Testimonial } from '@/types';

export default function Testimonials({
    testimonial,
}: {
    testimonial: Testimonial[];
}) {
    return (
        <>
            {/* Testimonials */}
            <section className="bg-gray-50 py-16">
                <div className="container">
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 text-3xl font-bold text-gray-900">
                            What Our Farmers Say
                        </h2>

                        <div className="mx-auto mb-6 h-1 w-24 bg-green-600"></div>

                        <p className="mx-auto max-w-3xl text-gray-600">
                            Trusted by thousands of farmers across Nepal for
                            quality products and reliable service.
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                        {testimonial?.map((item, index) => (
                            <div
                                key={index}
                                className="testimonial-card rounded-lg bg-white p-4 shadow"
                            >
                                <div className="mb-6 flex items-center">
                                    <div className="mr-4 h-16 w-16 overflow-hidden rounded-full bg-green-200">
                                        <img
                                            src={`/storage/${item.photo}`}
                                            alt={item.name}
                                            width={64}
                                            height={64}
                                           fetchPriority="high"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>

                                    <div>
                                        <h2 className="font-bold text-gray-900">
                                            {item.name}
                                        </h2>
                                        <p className="text-sm text-gray-600">
                                            {item.address}
                                        </p>
                                    </div>
                                </div>

                                <p className="text-gray-700 italic">
                                    "{item.message}"
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
