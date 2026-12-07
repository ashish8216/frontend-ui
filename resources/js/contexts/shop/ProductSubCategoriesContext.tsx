import { usePage } from '@inertiajs/react';
import CategoriesList from '@/components/shop/CategoriesList';
import ProductsGrid from '@/contexts/shop/ProductsGrid';
import type { PageProps } from '@/types';

export default function ProductSubCategoriesContext() {
    const { subCategoryproducts, products, categories } =
        usePage<PageProps>().props;

    return (
        <>
            <section className="py-16">
                <div className="container grid gap-10 lg:grid-cols-4">
                    {/* Sidebar Categories */}
                    <CategoriesList categories={categories} />

                    {/* Products Grid */}
                    <div className="lg:col-span-3">
                        <h2 className="mb-4 text-xl font-semibold">
                            {subCategoryproducts.name}
                        </h2>

                        <ProductsGrid products={products} />
                    </div>
                </div>
            </section>
        </>
    );
}
