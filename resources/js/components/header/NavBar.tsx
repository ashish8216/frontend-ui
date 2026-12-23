import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import type { JSX } from 'react';
import { useCallback, useRef, useState } from 'react';
import { home } from '@/routes';
import { A } from '../ui';

export default function NavBar() {
    const { url } = usePage();
    const [mobileOpen, setMobileOpen] = useState(false);

    const Navigation = [
        { name: 'Home', path: home()?.url || '/' },
    ];

    // ---------------- NORMALIZE ----------------
    const normalizePath = (path: string) =>
        (path || '/').replace(/\/$/, '') || '/';

    // ✅ EXACT MATCH ONLY (your requirement)
    const isActive = (path: string) =>
        normalizePath(url) === normalizePath(path);

    // ---------------- SEARCH ----------------
    const inputRef = useRef<HTMLInputElement>(null);
    const { data, setData } = useForm({ q: '' });

    const handleSearch = useCallback<
        NonNullable<JSX.IntrinsicElements['form']['onSubmit']>
    >(
        (e) => {
            e.preventDefault();

            const query = data.q.trim();

            if (!query) {
                return;
            }

            // router.get(
            //     product_search(),
            //     { q: query },
            //     {
            //         preserveState: true,
            //         preserveScroll: true,
            //     },
            // );
        },
        [data.q],
    );

    return (
        <div className="bg-blue-900 text-white">
            {/* HEADER */}
            <nav className="container mx-auto flex items-center justify-between py-1 md:py-0">
                {/* Logo (ONLY MOBILE) */}
                <Link
                    href={home()}
                    className="flex items-center gap-2 md:hidden"
                >
                    <img
                        src="/logo.webp"
                        alt="Logo"
                        fetchPriority="high"
                        width="64"
                        height="64"
                        className="h-16 w-16"
                    />
                </Link>
                {/* Mobile Menu Button */}
                <button
                    className="p-2 md:hidden"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label={
                        mobileOpen
                            ? 'Close navigation menu'
                            : 'Open navigation menu'
                    }
                    aria-expanded={mobileOpen}
                    aria-controls="mobile-menu"
                >
                    <Bars3Icon className="h-7 w-7" />
                </button>

                {/* Desktop Menu */}
                <div className="hidden space-x-2 md:flex">
                    {Navigation.map((item) => (
                        <A
                            key={item.name}
                            href={item.path}
                            className={`px-4 py-2 font-medium transition ${isActive(item.path)
                                ? 'bg-yellow-400 text-green-900'
                                : 'hover:bg-yellow-400 hover:text-green-900'
                                }`}
                        >
                            {item.name}
                        </A>
                    ))}
                </div>
            </nav>

            {/* OVERLAY */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* SIDE DRAWER */}
            <div
                className={`fixed top-0 left-0 z-50 h-full w-72 transform bg-white text-gray-800 shadow-lg transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                {/* HEADER */}
                <button
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="rounded p-2 hover:bg-gray-100"
                >
                    <XMarkIcon className="h-6 w-6" />
                </button>

                {/* SEARCH */}
                <div className="border-b p-4">
                    <form onSubmit={handleSearch} className="relative">
                        <input
                            ref={inputRef}
                            type="text"
                            value={data.q}
                            onChange={(e) => setData('q', e.target.value)}
                            placeholder="Search products..."
                            className="w-full rounded-lg border px-4 py-2"
                        />
                        <button
                            type="submit"
                            aria-label="Search"
                            className="absolute top-0 right-0 h-full rounded-r-lg bg-green-600 px-4 text-white"
                        >
                            <FontAwesomeIcon icon={faSearch} />
                        </button>
                    </form>
                </div>

                {/* MENU */}
                <nav className="space-y-2 p-4">
                    {Navigation.map((item) => (
                        <A
                            key={item.name}
                            href={item.path}
                            onClick={() => setMobileOpen(false)}
                            className={`block rounded-lg px-4 py-2 transition ${isActive(item.path)
                                ? 'bg-green-600 text-white'
                                : 'hover:bg-gray-100'
                                }`}
                            inertia>
                            {item.name}
                        </A>
                    ))}
                </nav>
            </div>
        </div>
    );
}
