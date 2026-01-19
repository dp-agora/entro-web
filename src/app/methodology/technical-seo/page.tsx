/**
 * TECHNICAL SEO METHODOLOGY PAGE
 * Route: /methodology/technical-seo/
 * 
 * Deep capability page (1200+ word target)
 * Dark institutional aesthetic with Acumen palette
 */

import { Metadata } from 'next';
import Link from 'next/link';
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
    description: 'Enterprise-grade technical SEO framework. Core Web Vitals optimization, crawlability, indexation, and site architecture for B2B SaaS and FinTech.',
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
            <section className="section-padding-sm bg-entro-deep-green">
                <div className="container-wide">
                    <div className="max-w-3xl">
                        <span className="text-xs font-semibold text-entro-primary-action uppercase tracking-wider mb-4 block">
                            Methodology
                        </span>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-entro-off-white mb-6">
                            Enterprise Technical SEO
                        </h1>
                        <p className="text-xl text-entro-light-neutral/80 mb-10 leading-relaxed">
                            The foundation of organic visibility. Core Web Vitals, crawlability, indexation, and site architecture optimization for enterprise-scale results.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Button href="/get-started/" variant="primary" size="lg">
                                Get Started
                            </Button>
                            <Button href="/services/" variant="outline" size="lg">
                                View All Services
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Metrics */}
            <section className="section-padding-sm bg-entro-deep-green-dark border-y border-entro-off-white/10">
                <div className="container-wide">
                    <div className="grid-4">
                        <MetricBlock label="Crawl Efficiency" value="40" unit="%" delta="avg. improvement" />
                        <MetricBlock label="Indexation Speed" value="2.3" unit="x" delta="faster" />
                        <MetricBlock label="Core Web Vitals" value="94" unit="%" delta="pass rate" />
                        <MetricBlock label="Technical Debt" value="67" unit="%" delta="reduction" />
                    </div>
                </div>
            </section>

            {/* Framework Overview - Light panel */}
            <section className="section-padding bg-entro-light-neutral">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-deep-green mb-6">
                        Technical SEO Framework
                    </h2>

                    <div className="grid md:grid-cols-2 gap-10">
                        <div>
                            <div className="prose prose-lg max-w-none text-entro-deep-green/80 leading-relaxed">
                                <p>
                                    Technical SEO is the invisible infrastructure that determines whether search engines can efficiently discover, crawl, render, and index your content. Without a solid technical foundation, even the best content strategy fails.
                                </p>
                                <p>
                                    Our framework addresses the four pillars of technical excellence: crawlability, indexation, rendering, and Core Web Vitals. Each pillar is optimized systematically using data-driven prioritization.
                                </p>
                            </div>
                        </div>
                        <div>
                            <ChartPlaceholder title="Technical Health Score Over Time" type="area" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Four Pillars - Dark section */}
            <section className="section-padding bg-entro-deep-green">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-off-white mb-12">
                        Four Pillars of Technical SEO
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            {
                                title: 'Crawlability',
                                description: 'Ensure search engines can efficiently discover and access all valuable content. URL structure, internal linking, XML sitemaps, and robots.txt optimization.',
                                metrics: ['Crawl budget optimization', 'Orphan page elimination'],
                            },
                            {
                                title: 'Indexation',
                                description: 'Control which pages enter the search index and prevent dilution from low-value content. Canonical signals, index/noindex strategy, and duplicate content resolution.',
                                metrics: ['Index coverage analysis', 'Canonical strategy'],
                            },
                            {
                                title: 'Rendering',
                                description: 'Ensure JavaScript-heavy pages are fully rendered for search engines. SSR/SSG implementation, critical rendering path, and dynamic rendering where needed.',
                                metrics: ['JS-dependent content audit', 'Render budget efficiency'],
                            },
                            {
                                title: 'Core Web Vitals',
                                description: 'Optimize page experience signals that directly impact ranking. LCP, INP, CLS optimization across all device types and connection speeds.',
                                metrics: ['Field data improvement', 'Lab data optimization'],
                            },
                        ].map((pillar) => (
                            <div
                                key={pillar.title}
                                className="card"
                            >
                                <h3 className="text-xl font-semibold text-entro-off-white mb-3">
                                    {pillar.title}
                                </h3>
                                <p className="text-entro-light-neutral/70 mb-5 leading-relaxed">
                                    {pillar.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {pillar.metrics.map((metric) => (
                                        <span
                                            key={metric}
                                            className="text-xs bg-entro-primary-action/15 text-entro-primary-action px-3 py-1.5 rounded-full"
                                        >
                                            {metric}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Audit Output Preview - Darker section */}
            <section className="section-padding bg-entro-deep-green-dark">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-off-white mb-6">
                        Technical Audit Output
                    </h2>
                    <p className="text-entro-light-neutral/70 mb-10 max-w-2xl leading-relaxed">
                        Every engagement begins with a comprehensive technical audit. Here's a sample of what our analysis reveals.
                    </p>

                    <AuditOutputPreview
                        score={72}
                        scoreLabel="Technical SEO Score"
                        findings={[
                            { type: 'critical', message: 'JavaScript-rendered content not indexed (34 pages)' },
                            { type: 'critical', message: 'Core Web Vitals failing on mobile (LCP 4.2s)' },
                            { type: 'warning', message: 'Orphan pages detected (12 high-value pages)' },
                            { type: 'warning', message: 'Duplicate content from URL parameters' },
                            { type: 'info', message: 'XML sitemap includes non-indexable URLs' },
                        ]}
                        priorityActions={[
                            'Implement SSR for product pages',
                            'Optimize LCP through image and server improvements',
                            'Build internal linking to orphan pages',
                        ]}
                    />
                </div>
            </section>

            {/* Content Placeholder */}
            <section className="section-padding bg-entro-deep-green">
                <div className="container-narrow">
                    <ContentPlaceholder wordCountTarget={1200} sections={4} />
                </div>
            </section>

            {/* Before/After Results - Light panel */}
            <section className="section-padding bg-entro-light-neutral">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-deep-green mb-10">
                        Technical SEO Results
                    </h2>
                    <div className="grid-3">
                        <BeforeAfterCard
                            metric="Crawl Budget Usage"
                            before="23%"
                            after="89%"
                            context="E-commerce Platform"
                        />
                        <BeforeAfterCard
                            metric="Indexed Pages"
                            before="4,200"
                            after="12,800"
                            context="SaaS Documentation"
                        />
                        <BeforeAfterCard
                            metric="Core Web Vitals"
                            before="Failing"
                            after="Passing"
                            context="FinTech App"
                        />
                    </div>
                </div>
            </section>

            {/* Cross-Links - Dark section */}
            <section className="section-padding bg-entro-deep-green">
                <div className="container-wide">
                    <div className="grid-2">
                        <InternalLinkPlaceholder
                            title="Related Methodologies"
                            links={[
                                { label: 'AEO Optimization', href: '/methodology/aeo-optimization/' },
                                { label: 'All Services', href: '/services/' },
                                { label: 'About Entro', href: '/about/' },
                            ]}
                        />
                        <InternalLinkPlaceholder
                            title="Industry Applications"
                            links={[
                                { label: 'Technical SEO for B2B SaaS', href: '/solutions/b2b-saas/' },
                                { label: 'Technical SEO for FinTech', href: '/solutions/fintech/' },
                                { label: 'Get Started', href: '/get-started/' },
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-entro-deep-green-dark">
                <div className="container-wide">
                    <CTAPlaceholder variant="presignup" />
                </div>
            </section>
        </div>
    );
}
