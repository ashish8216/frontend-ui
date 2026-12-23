import { Link } from '@inertiajs/react';
import { home } from '@/routes';

export default function QuickLinks() {
    const quickLinks = [
        { label: 'home', route: home() },
    ];

    return (
        <div>
            <h3 className="mb-4 text-xl font-semibold text-white sm:text-2xl">Quick Links</h3>

            <ul className="space-y-2">
                {quickLinks.map((link) => (
                    <li key={link.label}>
                        <Link href={link.route.url} className="opacity-80 transition hover:opacity-100">
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
