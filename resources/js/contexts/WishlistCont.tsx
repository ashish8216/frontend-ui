import ProductCard from '@/services/ProductCard';
import type { Wishlist as WishlistType } from '@/types';

interface Props {
    wishlist: WishlistType[];
}

export default function WishlistCont({ wishlist }: Props) {
    const totalItems = wishlist?.length ?? 0;

    return (
        <>
            <div className="container py-4">
                {totalItems > 0 ? (
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-3">
                        {wishlist.map((item) => {
                            const product = item.product;

                            if (!product) {
                                return null;
                            } // skip if product is missing

                            return (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            );
                        })}
                    </div>
                ) : (
                    <p className="mt-12 text-center text-gray-500">
                        Your wishlist is empty.
                    </p>
                )}
            </div>
        </>
    );
}
