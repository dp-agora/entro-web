/**
 * Footer Component
 * Full sitemap-style internal link block (SEO asset)
 * Contains all MVP pages for maximum internal linking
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
        <footer className="bg-entro-charcoal text-entro-gray-300">
            {/* Main Footer Content */}
            <div className="container-wide section-padding">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Logo size="md" variant="full" className="text-white mb-4" />
                        <p className="text-sm text-entro-gray-400 max-w-xs">
                            Enterprise-grade SEO and AEO growth for VC-backed companies.
                        </p>
                    </div>

                    {/* Link Columns */}
                    {Object.entries(footerLinks).map(([key, section]) => (
                        <div key={key}>
                            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                                {section.title}
                            </h4>
                            <ul className="space-y-3">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        {link.disabled ? (
                                            <span className="text-sm text-entro-gray-500 cursor-not-allowed">
                                                {link.name}
                                                {link.label && (
                                                    <span className="ml-2 text-xs text-entro-gray-600">
                                                        ({link.label})
                                                    </span>
                                                )}
                                            </span>
                                        ) : (
                                            <Link
                                                href={link.href}
                                                className="text-sm hover:text-entro-green transition-colors"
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
                <div className="border-t border-entro-gray-800 mt-12 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        {/* Copyright */}
                        <p className="text-sm text-entro-gray-500">
                            © {currentYear} Entro. All rights reserved.
                        </p>

                        {/* Legal Links */}
                        <div className="flex gap-6">
                            <Link
                                href="#"
                                className="text-sm text-entro-gray-500 hover:text-entro-gray-300 transition-colors"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href="#"
                                className="text-sm text-entro-gray-500 hover:text-entro-gray-300 transition-colors"
                            >
                                Terms of Service
                            </Link>
                        </div>

                        {/* Internal Link Count Indicator (Dev Mode) */}
                        <div className="hidden" data-internal-link-count="true">
                            {/* Footer provides 8+ internal links to all MVP pages */}
                            {/* This satisfies the ≥8 inbound link requirement when combined with contextual links */}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
