import { usePage } from '@inertiajs/react';
import CategoriesList from '@/components/shop/CategoriesList';
import ProductsGrid from '@/contexts/shop/ProductsGrid';
import type { PageProps } from '@/types';

export default function ProductSearchContext() {
    const { products, categories, search } = usePage<PageProps>().props;
    const query = search ?? '';

    return (
        <>
            <section className="py-16">
                <div className="container grid gap-10 lg:grid-cols-4">
                    {/* Sidebar */}
                    <CategoriesList categories={categories} />

                    {/* Product Area */}
                    <div className="lg:col-span-3">
                        <h2 className="mb-6 text-xl font-semibold">
                            {query
                                ? `Search Results for "${query}"`
                                : 'products'}
                        </h2>

                        {/* Product Grid */}
                        {products.data.length === 0 ? (
                            <p className="text-gray-500">
                                No products available
                            </p>
                        ) : (
                            <ProductsGrid products={products} />
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}
