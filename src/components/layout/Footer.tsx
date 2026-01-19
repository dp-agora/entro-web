/**
 * Footer Component
 * Full sitemap-style internal link block (SEO asset)
 * Dark institutional aesthetic with Acumen palette
 */

import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';

const footerLinks = {
    methodology: {
        title: 'Methodology',
        links: [
            { name: 'Technical SEO', href: '/methodology/technical-seo/' },
            { name: 'AEO Optimization', href: '/methodology/aeo-optimization/' },
        ],
    },
    solutions: {
        title: 'Solutions',
        links: [
            { name: 'B2B SaaS', href: '/solutions/b2b-saas/' },
            { name: 'FinTech', href: '/solutions/fintech/' },
        ],
    },
    company: {
        title: 'Company',
        links: [
            { name: 'About', href: '/about/' },
            { name: 'Services', href: '/services/' },
            { name: 'Get Started', href: '/get-started/' },
        ],
    },
    resources: {
        title: 'Resources',
        links: [
            { name: 'Blog', href: '#', disabled: true, label: 'Coming Soon' },
            { name: 'Case Studies', href: '#', disabled: true, label: 'Coming Soon' },
            { name: 'Benchmarks', href: '#', disabled: true, label: 'Coming Soon' },
        ],
    },
};

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-entro-deep-green-dark border-t border-entro-off-white/10">
            {/* Main Footer Content */}
            <div className="container-wide section-padding">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Logo size="md" variant="full" className="mb-5" />
                        <p className="text-sm text-entro-light-neutral/70 max-w-xs leading-relaxed">
                            Enterprise-grade SEO and AEO growth for VC-backed companies.
                        </p>
                    </div>

                    {/* Link Columns */}
                    {Object.entries(footerLinks).map(([key, section]) => (
                        <div key={key}>
                            <h4 className="text-xs font-semibold text-entro-soft-green uppercase tracking-wider mb-5">
                                {section.title}
                            </h4>
                            <ul className="space-y-3">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        {link.disabled ? (
                                            <span className="text-sm text-entro-light-neutral/40 cursor-not-allowed">
                                                {link.name}
                                                {link.label && (
                                                    <span className="ml-2 text-xs text-entro-light-neutral/30">
                                                        ({link.label})
                                                    </span>
                                                )}
                                            </span>
                                        ) : (
                                            <Link
                                                href={link.href}
                                                className="text-sm text-entro-light-neutral/70 hover:text-entro-primary-action transition-colors duration-200"
                                            >
                                                {link.name}
                                            </Link>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div className="border-t border-entro-off-white/10 mt-16 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        {/* Copyright */}
                        <p className="text-sm text-entro-light-neutral/50">
                            © {currentYear} Entro. All rights reserved.
                        </p>

                        {/* Legal Links */}
                        <div className="flex gap-8">
                            <Link
                                href="#"
                                className="text-sm text-entro-light-neutral/50 hover:text-entro-light-neutral/80 transition-colors duration-200"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href="#"
                                className="text-sm text-entro-light-neutral/50 hover:text-entro-light-neutral/80 transition-colors duration-200"
                            >
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
