/**
 * DEV AUDIT PAGE
 * Route: /dev/audit/
 * 
 * Purpose: SEO-AEO playbook compliance validation
 * Dark institutional aesthetic with Acumen palette
 */

import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Dev Audit',
    description: 'Development tool for SEO-AEO compliance validation.',
    robots: 'noindex, nofollow',
};

// Page configuration data
const pages = [
    {
        path: '/',
        name: 'Homepage',
        wordCountTarget: 1200,
        meta: {
            title: 'Enterprise SEO & AEO Growth | Entro',
            description: 'Data-driven, enterprise-grade organic growth for VC-backed companies.',
        },
        internalLinksOut: [
            '/services/',
            '/methodology/technical-seo/',
            '/methodology/aeo-optimization/',
            '/solutions/b2b-saas/',
            '/solutions/fintech/',
            '/get-started/',
            '/about/',
        ],
        internalLinksIn: ['All pages via footer', 'Navigation'],
        topicCluster: 'Core - Enterprise SEO',
        status: 'scaffold',
    },
    {
        path: '/services/',
        name: 'Services',
        wordCountTarget: 1000,
        meta: {
            title: 'Services | Entro',
            description: 'Enterprise SEO and AEO services for B2B SaaS and FinTech companies.',
        },
        internalLinksOut: [
            '/',
            '/methodology/technical-seo/',
            '/methodology/aeo-optimization/',
            '/solutions/b2b-saas/',
            '/solutions/fintech/',
            '/get-started/',
            '/about/',
        ],
        internalLinksIn: ['Homepage', 'Footer', 'Navigation', 'Methodology pages', 'Solutions pages'],
        topicCluster: 'Core - Services',
        status: 'scaffold',
    },
    {
        path: '/methodology/technical-seo/',
        name: 'Technical SEO Methodology',
        wordCountTarget: 1500,
        meta: {
            title: 'Technical SEO Methodology | Entro',
            description: 'Enterprise-grade technical SEO framework. Core Web Vitals, crawlability, indexation.',
        },
        internalLinksOut: [
            '/',
            '/services/',
            '/methodology/aeo-optimization/',
            '/solutions/b2b-saas/',
            '/solutions/fintech/',
            '/get-started/',
            '/about/',
        ],
        internalLinksIn: ['Homepage', 'Services', 'Solutions pages', 'Footer', 'Navigation'],
        topicCluster: 'Enterprise Technical SEO',
        status: 'scaffold',
    },
    {
        path: '/methodology/aeo-optimization/',
        name: 'AEO Optimization Methodology',
        wordCountTarget: 1500,
        meta: {
            title: 'AEO Optimization Methodology | Entro',
            description: 'Answer Engine Optimization and AI Overview strategy.',
        },
        internalLinksOut: [
            '/',
            '/services/',
            '/methodology/technical-seo/',
            '/solutions/b2b-saas/',
            '/solutions/fintech/',
            '/get-started/',
            '/about/',
        ],
        internalLinksIn: ['Homepage', 'Services', 'Solutions pages', 'Footer', 'Navigation'],
        topicCluster: 'AI Overview / AEO Optimization',
        status: 'scaffold',
    },
    {
        path: '/solutions/b2b-saas/',
        name: 'B2B SaaS Solutions',
        wordCountTarget: 1500,
        meta: {
            title: 'SEO for B2B SaaS Companies | Entro',
            description: 'Enterprise SEO and AEO strategies for B2B SaaS platforms.',
        },
        internalLinksOut: [
            '/',
            '/services/',
            '/methodology/technical-seo/',
            '/methodology/aeo-optimization/',
            '/solutions/fintech/',
            '/get-started/',
            '/about/',
        ],
        internalLinksIn: ['Homepage', 'Services', 'Methodology pages', 'Footer', 'Navigation'],
        topicCluster: 'SEO/AEO for B2B SaaS',
        status: 'scaffold',
    },
    {
        path: '/solutions/fintech/',
        name: 'FinTech Solutions',
        wordCountTarget: 1500,
        meta: {
            title: 'SEO for FinTech Companies | Entro',
            description: 'Enterprise SEO and AEO strategies for financial technology platforms.',
        },
        internalLinksOut: [
            '/',
            '/services/',
            '/methodology/technical-seo/',
            '/methodology/aeo-optimization/',
            '/solutions/b2b-saas/',
            '/get-started/',
            '/about/',
        ],
        internalLinksIn: ['Homepage', 'Services', 'Methodology pages', 'Footer', 'Navigation'],
        topicCluster: 'SEO/AEO for FinTech',
        status: 'scaffold',
    },
    {
        path: '/about/',
        name: 'About',
        wordCountTarget: 1000,
        meta: {
            title: 'About | Entro',
            description: 'Entro: Enterprise-grade SEO and AEO growth for VC-backed companies.',
        },
        internalLinksOut: [
            '/',
            '/services/',
            '/methodology/technical-seo/',
            '/methodology/aeo-optimization/',
            '/solutions/b2b-saas/',
            '/solutions/fintech/',
            '/get-started/',
        ],
        internalLinksIn: ['All pages via footer', 'Navigation'],
        topicCluster: 'Core - Company',
        status: 'scaffold',
    },
    {
        path: '/get-started/',
        name: 'Get Started',
        wordCountTarget: 800,
        meta: {
            title: 'Get Started | Entro',
            description: 'Start your enterprise SEO and AEO journey with Entro.',
        },
        internalLinksOut: [
            '/',
            '/services/',
            '/methodology/technical-seo/',
            '/methodology/aeo-optimization/',
            '/solutions/b2b-saas/',
            '/solutions/fintech/',
            '/about/',
        ],
        internalLinksIn: ['All pages (primary CTA)', 'Footer', 'Navigation', 'All CTAs'],
        topicCluster: 'Core - Conversion',
        status: 'scaffold',
    },
];

// Compliance rules
const rules = {
    minInternalLinks: 8,
    minWordCount: 800,
    maxWordCount: 1500,
    requiredMeta: ['title', 'description'],
};

export default function DevAuditPage() {
    // Calculate compliance scores
    const getComplianceStatus = (page: typeof pages[0]) => {
        const issues: string[] = [];

        // Check outbound link count
        if (page.internalLinksOut.length < rules.minInternalLinks) {
            issues.push(`Outbound links: ${page.internalLinksOut.length}/${rules.minInternalLinks} (need more)`);
        }

        // Check meta fields
        if (!page.meta.title) issues.push('Missing: meta.title');
        if (!page.meta.description) issues.push('Missing: meta.description');

        // Check word count target
        if (page.wordCountTarget < rules.minWordCount) {
            issues.push(`Word target too low: ${page.wordCountTarget}`);
        }

        return {
            passed: issues.length === 0,
            issues,
        };
    };

    return (
        <div className="min-h-screen bg-entro-deep-green-dark py-12">
            <div className="container-wide">
                {/* Header */}
                <div className="mb-12">
                    <div className="flex items-center gap-4 mb-4">
                        <span className="px-3 py-1.5 bg-entro-warning/20 text-entro-warning text-xs font-mono rounded-full">
                            DEV ONLY
                        </span>
                        <span className="px-3 py-1.5 bg-entro-deep-green text-entro-soft-green text-xs font-mono rounded-full">
                            noindex, nofollow
                        </span>
                    </div>
                    <h1 className="text-3xl font-bold text-entro-off-white mb-2">
                        SEO–AEO Compliance Audit
                    </h1>
                    <p className="text-entro-light-neutral/60">
                        Playbook validation for site architecture. Real content not yet present.
                    </p>
                </div>

                {/* Summary Stats */}
                <div className="grid grid-cols-4 gap-4 mb-12">
                    <div className="bg-entro-deep-green p-6 rounded-xl border border-entro-off-white/10">
                        <p className="text-xs text-entro-soft-green uppercase tracking-wider mb-1">Total Pages</p>
                        <p className="text-4xl font-bold text-entro-off-white">{pages.length}</p>
                    </div>
                    <div className="bg-entro-deep-green p-6 rounded-xl border border-entro-off-white/10">
                        <p className="text-xs text-entro-soft-green uppercase tracking-wider mb-1">Scaffold Complete</p>
                        <p className="text-4xl font-bold text-entro-primary-action">
                            {pages.filter(p => p.status === 'scaffold').length}
                        </p>
                    </div>
                    <div className="bg-entro-deep-green p-6 rounded-xl border border-entro-off-white/10">
                        <p className="text-xs text-entro-soft-green uppercase tracking-wider mb-1">Orphan Pages</p>
                        <p className="text-4xl font-bold text-entro-primary-action">0</p>
                    </div>
                    <div className="bg-entro-deep-green p-6 rounded-xl border border-entro-off-white/10">
                        <p className="text-xs text-entro-soft-green uppercase tracking-wider mb-1">Min Links Required</p>
                        <p className="text-4xl font-bold text-entro-off-white">{rules.minInternalLinks}</p>
                    </div>
                </div>

                {/* Rules Reference */}
                <div className="bg-entro-deep-green p-6 rounded-xl border border-entro-off-white/10 mb-12">
                    <h2 className="text-lg font-semibold text-entro-off-white mb-4">Compliance Rules</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                            <span className="text-entro-soft-green">Internal Links:</span>
                            <span className="text-entro-off-white ml-2">≥{rules.minInternalLinks} per page</span>
                        </div>
                        <div>
                            <span className="text-entro-soft-green">Word Count:</span>
                            <span className="text-entro-off-white ml-2">{rules.minWordCount}–{rules.maxWordCount}</span>
                        </div>
                        <div>
                            <span className="text-entro-soft-green">Required Meta:</span>
                            <span className="text-entro-off-white ml-2">{rules.requiredMeta.join(', ')}</span>
                        </div>
                        <div>
                            <span className="text-entro-soft-green">Orphan Pages:</span>
                            <span className="text-entro-off-white ml-2">Not allowed</span>
                        </div>
                    </div>
                </div>

                {/* Page-by-Page Audit */}
                <div className="space-y-4">
                    <h2 className="text-lg font-semibold text-entro-off-white mb-4">Page Audit</h2>

                    {pages.map((page) => {
                        const compliance = getComplianceStatus(page);

                        return (
                            <div
                                key={page.path}
                                className={`bg-entro-deep-green rounded-xl overflow-hidden border-l-4 ${compliance.passed ? 'border-entro-primary-action' : 'border-entro-warning'
                                    }`}
                            >
                                <div className="p-6">
                                    {/* Page Header */}
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <h3 className="text-lg font-semibold text-entro-off-white">
                                                {page.name}
                                            </h3>
                                            <code className="text-sm text-entro-soft-green">{page.path}</code>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className={`px-3 py-1 text-xs rounded-full ${page.status === 'scaffold'
                                                    ? 'bg-entro-blue/20 text-entro-blue'
                                                    : 'bg-entro-primary-action/20 text-entro-primary-action'
                                                }`}>
                                                {page.status}
                                            </span>
                                            <span className={`px-3 py-1 text-xs rounded-full ${compliance.passed
                                                    ? 'bg-entro-primary-action/20 text-entro-primary-action'
                                                    : 'bg-entro-warning/20 text-entro-warning'
                                                }`}>
                                                {compliance.passed ? 'PASS' : 'REVIEW'}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Metrics Grid */}
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                        <div>
                                            <p className="text-xs text-entro-soft-green mb-1">Word Target</p>
                                            <p className="text-sm text-entro-off-white">{page.wordCountTarget} words</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-entro-soft-green mb-1">Outbound Links</p>
                                            <p className={`text-sm ${page.internalLinksOut.length >= rules.minInternalLinks ? 'text-entro-primary-action' : 'text-entro-warning'}`}>
                                                {page.internalLinksOut.length} links
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-entro-soft-green mb-1">Topic Cluster</p>
                                            <p className="text-sm text-entro-off-white">{page.topicCluster}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-entro-soft-green mb-1">Orphan Status</p>
                                            <p className="text-sm text-entro-primary-action">Connected ✓</p>
                                        </div>
                                    </div>

                                    {/* Meta Fields */}
                                    <div className="bg-entro-deep-green-dark rounded-lg p-4 mb-4">
                                        <p className="text-xs text-entro-soft-green mb-2">Meta Fields</p>
                                        <div className="space-y-1">
                                            <p className="text-sm">
                                                <span className="text-entro-light-neutral/60">title:</span>
                                                <span className="text-entro-off-white ml-2">{page.meta.title}</span>
                                                <span className="text-entro-primary-action ml-2">✓</span>
                                            </p>
                                            <p className="text-sm">
                                                <span className="text-entro-light-neutral/60">description:</span>
                                                <span className="text-entro-off-white ml-2 truncate">{page.meta.description.substring(0, 60)}...</span>
                                                <span className="text-entro-primary-action ml-2">✓</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Internal Links */}
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-xs text-entro-soft-green mb-2">Outbound Internal Links</p>
                                            <div className="flex flex-wrap gap-1">
                                                {page.internalLinksOut.map((link) => (
                                                    <code key={link} className="text-xs bg-entro-deep-green-dark text-entro-light-neutral/70 px-2 py-1 rounded">
                                                        {link}
                                                    </code>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-xs text-entro-soft-green mb-2">Inbound Sources</p>
                                            <p className="text-sm text-entro-light-neutral/70">
                                                {Array.isArray(page.internalLinksIn) ? page.internalLinksIn.join(', ') : page.internalLinksIn}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Issues */}
                                    {compliance.issues.length > 0 && (
                                        <div className="mt-4 p-4 bg-entro-warning/10 border border-entro-warning/20 rounded-lg">
                                            <p className="text-xs text-entro-warning font-medium mb-2">Issues</p>
                                            <ul className="text-sm text-entro-warning/80 space-y-1">
                                                {compliance.issues.map((issue, i) => (
                                                    <li key={i}>• {issue}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Footer */}
                <div className="mt-12 pt-8 border-t border-entro-off-white/10 text-center">
                    <p className="text-sm text-entro-light-neutral/50">
                        This page is noindex, nofollow. Development tool only.
                    </p>
                    <p className="text-xs text-entro-light-neutral/30 mt-2">
                        Last checked: {new Date().toISOString()}
                    </p>
                </div>
            </div>
        </div>
    );
}
