import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from '@inertiajs/react';
import { products } from '@/routes';
import ProductCard from '@/services/ProductCard';
import type { Product } from '@/types';

export default function ProductsHome({ productHome }: { productHome: Product[] }) {
    return (
        <section className="bg-blue-50 py-14">
            <div className="container">
                {/* Header */}
                <div className="mb-14 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Our Products</h2>
                    <p className="mx-auto mt-3 max-w-2xl text-gray-600">
                        Explore our high-quality agricultural tools and equipment designed for modern farming.
                    </p>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
                    {/* Products will go here */}
                    {productHome?.map((data) => (
                        <ProductCard key={data.id} product={data} />
                    ))}
                </div>

                {/* View More Button */}
                <div className="mt-12 flex justify-center">
                    <Link
                        href={products()}
                        className="flex items-center gap-2 rounded-full bg-green-700 px-10 py-3 font-semibold text-white shadow-md transition hover:bg-green-800 hover:shadow-lg"
                    >
                        View More Products
                        <FontAwesomeIcon icon={faArrowRight} className="text-sm" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
