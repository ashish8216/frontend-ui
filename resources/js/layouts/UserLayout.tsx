import { faHome, faHeart, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { router, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import Main from '@/containers/Main';
import Banner from '@/layouts/Breadcrumb';
import { dashboard, wishlist } from '@/routes';
import { edit } from '@/routes/profile';
import type { PageProps } from '@/types';

interface Props {
    title: string;
    children: ReactNode;
}

/**
 * Since your route helpers return RouteDefinition,
 * we extract a safe URL string from it.
 */
type RouteLike =
    | string
    | {
        url?: string;
        uri?: string;
        toString(): string;
    };

export default function UserLayout({ title, children }: Props) {
    const { auth } = usePage<PageProps>().props;
    const { url } = usePage();

    const base = 'flex w-full items-center rounded-lg p-3 transition';
    const active = 'bg-green-50 text-green-700 font-semibold';
    const inactive = 'text-gray-700 hover:bg-gray-50';

    const isActive = (path: string) => url === path;

    const go = (routeDef: RouteLike) => {
        const targetUrl =
            typeof routeDef === 'string'
                ? routeDef
                : routeDef.url || routeDef.uri || routeDef.toString();

        router.get(
            targetUrl,
            {},
            {
                onSuccess: () => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                },
            },
        );
    };

    return (
        <Main>
            <Banner title={title} />

            <div className="container my-7 grid grid-cols-1 gap-8 lg:grid-cols-4">
                {/* Sidebar */}
                <div className="lg:col-span-1">
                    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
                        <div className="bg-green-600 p-6 text-white">
                            <h3 className="text-lg font-bold">
                                {auth.user.role}
                            </h3>
                            <p className="text-sm">{auth.user.email}</p>
                            <p className="text-sm">{auth.user.address}</p>
                            <p className="text-sm">
                                {auth.user.contact_number}
                            </p>
                        </div>

                        <nav className="p-4">
                            <ul className="space-y-1">
                                {/* Dashboard */}
                                <li>
                                    <button
                                        onClick={() => go(dashboard())}
                                        className={`${base} ${isActive('/dashboard') ? active : inactive}`}
                                        aria-label="Dashboard"
                                    >
                                        <FontAwesomeIcon
                                            icon={faHome}
                                            className="mr-3"
                                        />
                                        Dashboard
                                    </button>
                                </li>

                                {/* Wishlist */}
                                <li>
                                    <button
                                        onClick={() => go(wishlist())}
                                        className={`${base} ${isActive('/dashboard/wishlist') ? active : inactive}`}
                                        aria-label="Wishlist"
                                    >
                                        <FontAwesomeIcon
                                            icon={faHeart}
                                            className="mr-3"
                                        />
                                        Wishlist
                                    </button>
                                </li>

                                {/* Profile */}
                                <li>
                                    <button
                                        onClick={() => go(edit())}
                                        className={`${base} ${isActive('/dashboard/profile') ? active : inactive}`}
                                        aria-label="Profile"
                                    >
                                        <FontAwesomeIcon
                                            icon={faUser}
                                            className="mr-3"
                                        />
                                        Profile
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-3">{children}</div>
            </div>
        </Main>
    );
}
