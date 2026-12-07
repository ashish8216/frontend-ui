import { Link } from '@inertiajs/react';
import ProductCard from '@/services/ProductCard';
import type { Product } from '@/types';

interface Props {
    products: { data: Product[]; current_page: number; last_page: number };
}

export default function ProductsGrid({ products }: Props) {
    const displayedProducts = products ?? { data: [], current_page: 1, last_page: 1 };

    return (
        <>
            {/* Products Grid */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-6">
                {displayedProducts.data.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* Pagination */}
            {displayedProducts.last_page > 1 && (
                <div className="mt-12 flex justify-center overflow-x-auto">
                    <div className="flex items-center gap-2 text-sm md:text-base">
                        {/* Prev */}
                        <Link
                            href={`?page=${displayedProducts.current_page - 1}`}
                            preserveScroll
                            className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${displayedProducts.current_page === 1
                                    ? 'pointer-events-none bg-gray-200 text-gray-400'
                                    : 'bg-white text-green-700 hover:bg-green-700 hover:text-white'
                                }`}
                        >
                            ‹
                        </Link>

                        {/* Page numbers with ellipsis */}
                        {(() => {
                            const pages: (number | string)[] = [];
                            const total = displayedProducts.last_page;
                            const current = displayedProducts.current_page;

                            for (let i = 1; i <= total; i++) {
                                if (i === 1 || i === total || (i >= current - 1 && i <= current + 1)) {
                                    pages.push(i);
                                } else if (pages[pages.length - 1] !== '...') {
                                    pages.push('...');
                                }
                            }

                            return pages.map((page, idx) =>
                                page === '...' ? (
                                    <span key={idx} className="flex h-10 w-10 items-center justify-center">
                                        …
                                    </span>
                                ) : (
                                    <Link
                                        key={page}
                                        href={`?page=${page}`}
                                        preserveScroll
                                        className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${page === current
                                                ? 'bg-green-700 text-white'
                                                : 'bg-white text-green-700 hover:bg-green-700 hover:text-white'
                                            }`}
                                    >
                                        {page}
                                    </Link>
                                ),
                            );
                        })()}

                        {/* Next */}
                        <Link
                            href={`?page=${displayedProducts.current_page + 1}`}
                            preserveScroll
                            className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${displayedProducts.current_page === displayedProducts.last_page
                                    ? 'pointer-events-none bg-gray-200 text-gray-400'
                                    : 'bg-white text-green-700 hover:bg-green-700 hover:text-white'
                                }`}
                        >
                            ›
                        </Link>
                    </div>
                </div>
            )}
        </>
    );
}
