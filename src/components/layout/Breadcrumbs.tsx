/**
 * Breadcrumbs Component
 * Acumen palette styling with soft green meta text
 * Required on all non-root pages
 */

import Link from 'next/link';

export interface BreadcrumbItem {
    label: string;
    href: string;
    current?: boolean;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    className?: string;
}

export function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
    // JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.label,
            item: item.current ? undefined : `https://entro.com${item.href}`,
        })),
    };

    return (
        <>
            {/* JSON-LD for search engines */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Visual breadcrumbs */}
            <nav
                aria-label="Breadcrumb"
                className={`text-sm ${className}`}
            >
                <ol className="flex items-center gap-2 flex-wrap">
                    {/* Always include Home */}
                    <li>
                        <Link
                            href="/"
                            className="text-entro-soft-green hover:text-entro-primary-action transition-colors duration-200"
                        >
                            Home
                        </Link>
                    </li>

                    {items.map((item) => (
                        <li key={item.href} className="flex items-center gap-2">
                            {/* Separator */}
                            <span className="text-entro-light-neutral/30" aria-hidden="true">
                                /
                            </span>

                            {item.current ? (
                                <span
                                    className="text-entro-light-neutral/80 font-medium"
                                    aria-current="page"
                                >
                                    {item.label}
                                </span>
                            ) : (
                                <Link
                                    href={item.href}
                                    className="text-entro-soft-green hover:text-entro-primary-action transition-colors duration-200"
                                >
                                    {item.label}
                                </Link>
                            )}
                        </li>
                    ))}
                </ol>
            </nav>
        </>
    );
}

export default Breadcrumbs;
