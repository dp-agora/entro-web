/**
 * TECHNICAL SEO METHODOLOGY PAGE
 * Route: /methodology/technical-seo/
 * 
 * Purpose: Deep capability page (800-1,500 words target)
 * Primary CTA: Pre-signup (inline + end-of-page)
 * Secondary CTA: See how this applies → Solutions
 * 
 * SEO Requirements:
 * - Content depth: 800-1500 words
 * - Internal links: ≥8 to/from topically adjacent pages
 * - Supports topic cluster: Enterprise Technical SEO
 */

import { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import {
    MetricBlock,
    ChartPlaceholder,
    BeforeAfterCard,
    AuditOutputPreview,
    InternalLinkPlaceholder,
    CTAPlaceholder,
    ContentPlaceholder,
} from '@/components/placeholders';

export const metadata: Metadata = {
    title: 'Technical SEO Methodology',
    description: 'Enterprise-grade technical SEO framework. Core Web Vitals, crawlability, indexation, and site architecture optimization for B2B SaaS and FinTech.',
};

export default function TechnicalSEOPage() {
    return (
        <div>
            {/* Breadcrumbs */}
            <div className="container-wide pt-6">
                <Breadcrumbs
                    items={[
                        { label: 'Methodology', href: '/methodology/technical-seo/' },
                        { label: 'Technical SEO', href: '/methodology/technical-seo/', current: true },
                    ]}
                />
            </div>

            {/* Hero */}
            <section className="section-padding-sm">
                <div className="container-wide">
                    <div className="max-w-3xl">
                        <span className="text-sm font-medium text-entro-green uppercase tracking-wider mb-4 block">
                            Methodology
                        </span>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-entro-black dark:text-white mb-6">
                            Technical SEO Framework
                        </h1>
                        <p className="text-xl text-entro-gray-600 dark:text-entro-gray-400">
                            Systematic technical optimization that removes barriers to crawling, indexing, and ranking. Enterprise-grade auditing with prioritized remediation.
                        </p>
                    </div>
                </div>
            </section>

            {/* Key Metrics */}
            <section className="section-padding-sm border-b border-border">
                <div className="container-wide">
                    <div className="grid-4">
                        <MetricBlock label="Crawl Efficiency" value="40" unit="%" delta="avg. improvement" />
                        <MetricBlock label="Index Coverage" value="98" unit="%" delta="target rate" />
                        <MetricBlock label="Core Web Vitals" value="95" unit="%" delta="passing pages" />
                        <MetricBlock label="Time to Fix" value="30" unit=" days" delta="critical issues" />
                    </div>
                </div>
            </section>

            {/* Content Section 1: Framework Overview */}
            <section className="section-padding">
                <div className="container-narrow">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-6">
                        The Technical SEO Foundation
                    </h2>

                    {/* Placeholder for 800-1500 word content */}
                    <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
                        <p className="text-entro-gray-600 dark:text-entro-gray-400">
                            Technical SEO is the foundation of organic visibility. Without a crawlable, indexable, and performant website, even the best content and strongest backlinks cannot deliver results.
                        </p>
                        <p className="text-entro-gray-600 dark:text-entro-gray-400">
                            Our technical SEO methodology is built on three pillars: <strong>Crawlability</strong> (can search engines access your content?), <strong>Indexability</strong> (will search engines store your content?), and <strong>Rankability</strong> (can your content compete?).
                        </p>
                    </div>

                    {/* Content placeholder for future expansion */}
                    <ContentPlaceholder wordCountTarget={1200} sections={4} />
                </div>
            </section>

            {/* Framework Details */}
            <section className="section-padding bg-entro-gray-100 dark:bg-entro-charcoal">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-12">
                        Technical SEO Pillars
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Crawlability',
                                items: [
                                    'Robots.txt optimization',
                                    'XML sitemap architecture',
                                    'Crawl budget management',
                                    'JavaScript rendering',
                                    'URL structure',
                                ],
                            },
                            {
                                title: 'Indexability',
                                items: [
                                    'Canonical tag strategy',
                                    'Duplicate content resolution',
                                    'Index coverage analysis',
                                    'Noindex/nofollow audit',
                                    'Hreflang implementation',
                                ],
                            },
                            {
                                title: 'Rankability',
                                items: [
                                    'Core Web Vitals',
                                    'Mobile optimization',
                                    'Page speed optimization',
                                    'Structured data',
                                    'Internal link architecture',
                                ],
                            },
                        ].map((pillar) => (
                            <div
                                key={pillar.title}
                                className="p-8 bg-white dark:bg-entro-black border border-border rounded-lg"
                            >
                                <h3 className="text-xl font-semibold text-entro-black dark:text-white mb-4">
                                    {pillar.title}
                                </h3>
                                <ul className="space-y-2">
                                    {pillar.items.map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-center gap-2 text-entro-gray-600 dark:text-entro-gray-400"
                                        >
                                            <span className="w-1.5 h-1.5 bg-entro-green rounded-full" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Internal Links */}
                    <div className="mt-12">
                        <InternalLinkPlaceholder
                            title="Related Approaches"
                            links={[
                                { label: 'AEO Optimization Methodology', href: '/methodology/aeo-optimization/' },
                                { label: 'All Services', href: '/services/' },
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* Audit Preview */}
            <section className="section-padding">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-8">
                        Technical Audit Output
                    </h2>
                    <AuditOutputPreview
                        score={72}
                        scoreLabel="Technical Health Score"
                        findings={[
                            { type: 'critical', message: 'Render-blocking JavaScript on 45 pages' },
                            { type: 'critical', message: 'Orphan pages detected (23 URLs)' },
                            { type: 'warning', message: 'LCP exceeding 2.5s on mobile' },
                            { type: 'warning', message: 'Missing canonical tags on category pages' },
                            { type: 'info', message: 'Sitemap contains outdated URLs' },
                        ]}
                        priorityActions={[
                            'Implement critical CSS and defer JS',
                            'Build internal linking to orphan pages',
                            'Optimize largest contentful paint',
                            'Deploy canonical tag strategy',
                        ]}
                    />
                </div>
            </section>

            {/* Before/After */}
            <section className="section-padding bg-entro-gray-100 dark:bg-entro-charcoal">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-8">
                        Technical Remediation Results
                    </h2>
                    <div className="grid-3">
                        <BeforeAfterCard
                            metric="Indexed Pages"
                            before="2.4K"
                            after="8.1K"
                            context="B2B SaaS Platform"
                        />
                        <BeforeAfterCard
                            metric="Crawl Rate"
                            before="120/day"
                            after="890/day"
                            context="FinTech Application"
                        />
                        <BeforeAfterCard
                            metric="Core Web Vitals Pass"
                            before="34%"
                            after="97%"
                            context="Enterprise SaaS"
                        />
                    </div>
                </div>
            </section>

            {/* See How This Applies - Solutions Links */}
            <section className="section-padding">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-4">
                        See How This Applies
                    </h2>
                    <p className="text-entro-gray-600 dark:text-entro-gray-400 mb-8 max-w-2xl">
                        Our technical SEO methodology is adapted for the specific challenges of each industry.
                    </p>

                    <div className="grid-2">
                        <InternalLinkPlaceholder
                            title="Industry Applications"
                            links={[
                                { label: 'Technical SEO for B2B SaaS', href: '/solutions/b2b-saas/' },
                                { label: 'Technical SEO for FinTech', href: '/solutions/fintech/' },
                            ]}
                        />
                        <InternalLinkPlaceholder
                            title="Learn More"
                            links={[
                                { label: 'About Entro', href: '/about/' },
                                { label: 'Get Started', href: '/get-started/' },
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-entro-gray-100 dark:bg-entro-charcoal">
                <div className="container-wide">
                    <CTAPlaceholder variant="presignup" />
                </div>
            </section>
        </div>
    );
}
