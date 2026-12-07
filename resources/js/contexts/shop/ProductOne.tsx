import { router, usePage } from '@inertiajs/react';
import { useState, useMemo } from 'react';
import { formatPrice } from '@/lib/price';
import { add as addToCartRoute } from '@/routes/cart';
import { add as addToWishlistRoute, destroy as destroyWishlistRoute } from '@/routes/wishlist';
import type { Product, PageProps, Wishlist } from '@/types';

interface Props {
    productone: Product;
}

export default function ProductOne({ productone }: Props) {
    const product: Product = productone;

    const { wishlist } = usePage<PageProps & { wishlist?: Wishlist[] }>().props;

    const [loadingCart, setLoadingCart] = useState(false);
    const [loadingWishlist, setLoadingWishlist] = useState(false);

    // -------------------- Add to Cart --------------------
    const addToCart = () => {
        if (product.stock <= 0) {
            return;
        }

        setLoadingCart(true);
        router.post(
            addToCartRoute(),
            { product_id: product.id, quantity: 1 },
            {
                preserveScroll: true,
                onFinish: () => setLoadingCart(false),
                onSuccess: () => router.reload({ only: ['order', 'wishlist'] }),
            },
        );
    };

    // -------------------- Wishlist --------------------
    const isInWishlist = useMemo(
        () => wishlist?.some((w) => w.product_id === product.id),
        [wishlist, product.id],
    );

    const toggleWishlist = () => {
        setLoadingWishlist(true);

        if (isInWishlist) {
            router.delete(destroyWishlistRoute(product.id), {
                preserveScroll: true,
                onFinish: () => setLoadingWishlist(false),
                onSuccess: () => router.reload({ only: ['wishlist'] }),
            });
        } else {
            router.post(
                addToWishlistRoute(),
                { product_id: product.id },
                {
                    preserveScroll: true,
                    onFinish: () => setLoadingWishlist(false),
                    onSuccess: () => router.reload({ only: ['wishlist'] }),
                },
            );
        }
    };

    // -------------------- Price --------------------
    // Safely format main_price (fallback to 0 if undefined)
    const mainPrice = formatPrice(product.main_price ?? 0);

    // Safely map visible_prices (empty array if undefined)
    const visiblePrices = (product.visible_prices ?? []).map((p) => ({
        ...p,
        value: formatPrice(p.value ?? 0), // fallback to 0 if value is undefined
    }));

    // -------------------- Images --------------------zz
    const images: string[] = Array.isArray(product.image)
        ? product.image
        : product.image
            ? (() => {
                try {
                    return JSON.parse(product.image);
                } catch {
                    return [product.image];
                }
            })()
            : ['/default-product.png'];

    return (
        <>
            <section className="py-16">
                <div className="container">
                    <div className="grid gap-12 lg:grid-cols-2">
                        {/* Product Image */}
                        <div className="group overflow-hidden rounded-2xl bg-white">
                            <img
                                src={`/storage/${images[0]}`}
                                alt={product.name}
                                fetchPriority="high"
                                width="800"
                                height="800"
                                className="h-50 w-full object-contain transition duration-500 group-hover:scale-105 md:h-100"
                            />
                        </div>

                        {/* Product Details */}
                        <div className="space-y-4">
                            <h1 className="text-4xl font-bold">
                                {product.name}
                            </h1>

                            {/* Display Main Price */}
                            <p className="text-2xl font-semibold text-green-700">
                                {mainPrice}
                            </p>

                            {/* Optional: Display all visible prices */}
                            {visiblePrices.length > 1 && (
                                <div className="space-y-1">
                                    {visiblePrices.map((p) => (
                                        <p
                                            key={p.key}
                                            className="text-lg text-black"
                                        >
                                            {p.label}: {p.value}
                                        </p>
                                    ))}
                                </div>
                            )}

                            <p>
                                <span className="font-semibold">
                                    SKU / Code:
                                </span>{' '}
                                {product.code ?? 'N/A'}
                            </p>
                            <p>
                                <span className="font-semibold">Category:</span>{' '}
                                {product.category?.name ?? 'N/A'}
                            </p>
                            <p>
                                <span className="font-semibold">
                                    Subcategory:
                                </span>{' '}
                                {product.subcategory?.name ?? 'N/A'}
                            </p>
                            <p>
                                <span className="font-semibold">Brand:</span>{' '}
                                {product.brand?.name ?? 'N/A'}
                            </p>
                            <p>
                                <span className="font-semibold">Unit:</span>{' '}
                                {product.unit?.name ?? 'N/A'}
                            </p>
                            <p>
                                <span className="font-semibold">Stock:</span>{' '}
                                {product.stock}
                            </p>
                            <p>
                                <span className="font-semibold">
                                    Pieces per Carton:
                                </span>{' '}
                                {product.carton_quantity_to_piece ?? 1}
                            </p>

                            {/* Buttons */}
                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={addToCart}
                                    disabled={loadingCart || product.stock <= 0}
                                    className="w-full rounded-lg bg-green-600 px-6 py-3 text-white transition hover:bg-green-700 disabled:opacity-50"
                                    aria-label="Cart"
                                >
                                    {loadingCart
                                        ? 'Adding...'
                                        : product.stock <= 0
                                            ? 'Out of Stock'
                                            : 'Add to Cart'}
                                </button>

                                <button
                                    onClick={toggleWishlist}
                                    disabled={loadingWishlist}
                                    className={`w-full rounded-lg px-6 py-3 text-white transition ${isInWishlist
                                        ? 'bg-red-600 hover:bg-red-700'
                                        : 'bg-gray-600 hover:bg-gray-700'
                                        }`}
                                    aria-label="Wishlist"
                                >
                                    {loadingWishlist
                                        ? 'Updating...'
                                        : isInWishlist
                                            ? 'Remove from Wishlist'
                                            : 'Add to Wishlist'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    {product.description && (
                        <div
                            className="mt-12 leading-relaxed text-gray-700"
                            dangerouslySetInnerHTML={{
                                __html: product.description,
                            }}
                        />
                    )}
                </div>
            </section>
        </>
    );
}
