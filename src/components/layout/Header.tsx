/**
 * Header Component
 * Dark institutional aesthetic with Acumen palette
 * Global navigation with primary CTA: "Get Started"
 */

import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';

const navigation = [
    { name: 'Services', href: '/services/' },
    {
        name: 'Methodology',
        href: '/methodology/technical-seo/',
        children: [
            { name: 'Technical SEO', href: '/methodology/technical-seo/' },
            { name: 'AEO Optimization', href: '/methodology/aeo-optimization/' },
        ]
    },
    {
        name: 'Solutions',
        href: '/solutions/b2b-saas/',
        children: [
            { name: 'B2B SaaS', href: '/solutions/b2b-saas/' },
            { name: 'FinTech', href: '/solutions/fintech/' },
        ]
    },
    { name: 'About', href: '/about/' },
];

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full bg-entro-deep-green-dark/95 backdrop-blur-sm border-b border-entro-off-white/10">
            <div className="container-wide">
                <div className="flex h-18 items-center justify-between py-4">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <Logo size="md" variant="full" />
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navigation.map((item) => (
                            <div key={item.name} className="relative group">
                                <Link
                                    href={item.href}
                                    className="text-sm font-medium text-entro-light-neutral/80 hover:text-entro-off-white transition-colors duration-200"
                                >
                                    {item.name}
                                </Link>

                                {/* Dropdown for items with children */}
                                {item.children && (
                                    <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                        <div className="bg-entro-deep-green-dark border border-entro-off-white/15 rounded-lg shadow-xl py-2 min-w-[200px]">
                                            {item.children.map((child) => (
                                                <Link
                                                    key={child.name}
                                                    href={child.href}
                                                    className="block px-4 py-2.5 text-sm text-entro-light-neutral/80 hover:text-entro-primary-action hover:bg-entro-off-white/5 transition-colors duration-150"
                                                >
                                                    {child.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Primary CTA - Get Started (Pre-signup only) */}
                    <div className="flex items-center gap-4">
                        <Button href="/get-started/" variant="primary" size="sm">
                            Get Started
                        </Button>

                        {/* Mobile menu button */}
                        <button
                            className="md:hidden p-2 text-entro-off-white/70 hover:text-entro-off-white transition-colors"
                            aria-label="Open menu"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
