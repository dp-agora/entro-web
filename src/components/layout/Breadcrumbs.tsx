/**
 * Breadcrumbs Component
 * Required on all non-root pages for:
 * - Crawl depth control
 * - Topic signaling
 * - Authority flow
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
                className={`text-sm text-entro-gray-500 ${className}`}
            >
                <ol className="flex items-center gap-2 flex-wrap">
                    {/* Always include Home */}
                    <li>
                        <Link
                            href="/"
                            className="hover:text-entro-green transition-colors"
                        >
                            Home
                        </Link>
                    </li>

                    {items.map((item, index) => (
                        <li key={item.href} className="flex items-center gap-2">
                            {/* Separator */}
                            <span className="text-entro-gray-400" aria-hidden="true">
                                /
                            </span>

                            {item.current ? (
                                <span
                                    className="text-entro-gray-700 dark:text-entro-gray-300 font-medium"
                                    aria-current="page"
                                >
                                    {item.label}
                                </span>
                            ) : (
                                <Link
                                    href={item.href}
                                    className="hover:text-entro-green transition-colors"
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
