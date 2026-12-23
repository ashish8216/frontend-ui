import { faSearch, faShoppingCart, faHeart } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { router, useForm } from '@inertiajs/react';
import { useCallback } from 'react';
import type { JSX } from 'react';
import { product_search } from '@/routes';



export default function HeaderLogo() {
    const { data, setData } = useForm({ q: '' });

    // Search
    const handleSearch = useCallback<
        NonNullable<JSX.IntrinsicElements['form']['onSubmit']>
    >(
        (e) => {
            e.preventDefault();

            const query = data.q.trim();

            if (!query) {
                return;
            }

            router.get(
                product_search(),
                { q: query },
                {
                    preserveState: true,
                    preserveScroll: true,
                },
            );
        },
        [data.q],
    );

    return (
        <div className="relative container hidden md:block">
            <div className="flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-4">
                    <img
                        src="/logo.webp"
                        alt="Logo"
                        width="96"
                        height="96"
                        fetchPriority="high"
                        className=" h-16 w-16 md:h-24 md:w-24"
                    />
                    <div className="hidden md:block">
                        <h1 className="text-lg font-bold text-green-900">
                            Bindabasini Krishi Company Pvt. Ltd.
                        </h1>
                        <h2 className="text-lg font-bold text-yellow-800 italic">
                            बिन्दबासिनी कृषि कम्पनी प्रा. लि.
                        </h2>
                    </div>
                </div>

                {/* Desktop Search */}
                <div className="mx-8 hidden flex-1 md:flex">
                    <form onSubmit={handleSearch} className="relative w-full">
                        <input
                            type="text"
                            value={data.q}
                            onChange={(e) => setData('q', e.target.value)}
                            placeholder="Search farming tools..."
                            className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-green-500"
                        />
                        <button
                            className="absolute top-0 right-0 h-full bg-green-600 px-4 text-white"
                            aria-label="Search"
                        >
                            <FontAwesomeIcon icon={faSearch} />
                        </button>
                    </form>
                </div>

                {/* Icons */}
                <div className="flex items-center gap-4">
                    {/* Wishlist */}
                    <button onClick={goToWishlist} className="relative p-2">
                        <FontAwesomeIcon icon={faHeart} />
                        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                            {wishlistCount}
                        </span>
                    </button>

                    {/* Cart */}
                    <button onClick={goToCart} className="relative p-2">
                        <FontAwesomeIcon icon={faShoppingCart} />
                        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                            {cartCount}
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}
