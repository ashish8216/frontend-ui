import { Link } from '@inertiajs/react';
import { home } from '@/routes';
import type { RouteDefinition } from '@/wayfinder';

interface BreadcrumbItem {
    href?: string | RouteDefinition<'get'>;
    active?: boolean;
    text?: string;
}

interface BreadcrumbProps {
    title: string;
    items?: BreadcrumbItem[];
}

export default function Breadcrumb({ title, items = [] }: BreadcrumbProps) {
    const breadcrumbItems = items.some((item) => item.active)
        ? items
        : [
              ...items,
              {
                  active: true,
                  text: title,
              },
          ];

    return (
        <section className="bg-black">
            <div className="container py-4">
                <h1 className="mb-2 text-xl font-semibold text-white sm:text-2xl">
                    {title}
                </h1>

                <nav aria-label="Breadcrumb">
                    <ol className="flex flex-wrap items-center text-sm font-semibold text-white sm:text-base">
                        <li className="flex items-center">
                            <Link
                                href={home().url}
                                className="px-2 py-1 hover:text-green-400 hover:underline"
                            >
                                Home
                            </Link>
                        </li>

                        {breadcrumbItems.map((item, index) => (
                            <li key={index} className="flex items-center">
                                <span className="mx-1 text-white/70">/</span>

                                {item.href && !item.active ? (
                                    <Link
                                        href={
                                            typeof item.href === 'string'
                                                ? item.href
                                                : item.href.url
                                        }
                                        className="px-2 py-1 hover:text-green-400 hover:underline"
                                    >
                                        {item.text ?? 'Link'}
                                    </Link>
                                ) : (
                                    <span
                                        aria-current="page"
                                        className="px-2 py-1 text-green-400"
                                    >
                                        {item.text ?? title}
                                    </span>
                                )}
                            </li>
                        ))}
                    </ol>
                </nav>
            </div>
        </section>
    );
}
