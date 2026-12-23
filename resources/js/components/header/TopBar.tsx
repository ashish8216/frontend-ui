import { faPhone, faMapMarkerAlt, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link, usePage } from '@inertiajs/react';
import { useState, useRef, useEffect } from 'react';
import { login, logout } from '@/routes';
import { edit } from '@/routes/profile';
import type { PageProps } from '@/types';

export default function TopBar() {
    const { auth } = usePage<PageProps>().props;
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () =>
            document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="hidden bg-green-800 text-sm text-white md:block md:text-base">
            <div className="container mx-auto grid grid-cols-2 items-center gap-4 px-3 py-2">
                {/* LEFT CONTACT */}
                <div className="hidden items-center space-x-6 md:flex">
                    <div className="flex items-center">
                        <FontAwesomeIcon icon={faPhone} className="mr-2" />
                        <span>+977-01-5436519</span>
                    </div>

                    <div className="flex items-center">
                        <FontAwesomeIcon
                            icon={faMapMarkerAlt}
                            className="mr-2"
                        />
                        <span>Kupondole, Lalitpur</span>
                    </div>
                </div>

                {/* RIGHT AUTH */}
                <div className="flex justify-end" ref={dropdownRef}>
                    {auth.user ? (
                        <div className="relative">
                            <button
                                onClick={() => setOpen(!open)}
                                className="flex items-center space-x-2 font-medium hover:text-yellow-300"
                            >
                                <FontAwesomeIcon icon={faUser} />
                                <span className="hidden sm:inline">
                                    {auth.user.name}
                                </span>
                            </button>

                            {open && (
                                <div className="absolute right-0 z-50 mt-2 w-44 rounded-md bg-white text-gray-700 shadow-lg">
                                    <div className="border-b px-4 py-2 text-xs text-gray-500">
                                        {auth.user.name}
                                    </div>

                                    <Link
                                        href={edit()}
                                        className="block px-4 py-2 hover:bg-gray-100"
                                        onClick={() => setOpen(false)}
                                    >
                                        Profile
                                    </Link>

                                    <Link
                                        href={logout()}
                                        method="post"
                                        as="button"
                                        className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                                        onClick={() => setOpen(false)}
                                    >
                                        Logout
                                    </Link>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link
                            href={login()}
                            className="font-medium hover:text-yellow-300"
                        >
                            Sign In
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
