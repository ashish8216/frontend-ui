import { usePage } from '@inertiajs/react';
import CategoriesList from '@/components/shop/CategoriesList';
import ProductsGrid from '@/contexts/shop/ProductsGrid';
import type { PageProps } from '@/types';

export default function ProductsContext() {
    const { products, categories } = usePage<PageProps>().props;

    return (
        <>
            <section className="py-16">
                <div className="container grid gap-10 lg:grid-cols-4">
                    {/* Categories */}
                    <CategoriesList categories={categories} />

                    {/* Products */}
                    <div className="lg:col-span-3">
                        <h2 className="mb-4 text-xl font-semibold">Products</h2>

                        <ProductsGrid products={products} />
                    </div>
                </div>
            </section>
        </>
    );
}
