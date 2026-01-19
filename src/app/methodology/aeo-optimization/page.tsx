/**
 * AEO OPTIMIZATION METHODOLOGY PAGE
 * Route: /methodology/aeo-optimization/
 * 
 * Purpose: Deep capability page (800-1,500 words target)
 * Primary CTA: Pre-signup (inline + end-of-page)
 * Secondary CTA: See how this applies → Solutions
 * 
 * SEO Requirements:
 * - Content depth: 800-1500 words
 * - Internal links: ≥8 to/from topically adjacent pages
 * - Supports topic cluster: AI Overview / AEO Optimization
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
    title: 'AEO Optimization Methodology',
    description: 'Answer Engine Optimization and AI Overview strategy. Structured data, featured snippets, and AI-first content optimization for enterprise visibility.',
};

export default function AEOOptimizationPage() {
    return (
        <div>
            {/* Breadcrumbs */}
            <div className="container-wide pt-6">
                <Breadcrumbs
                    items={[
                        { label: 'Methodology', href: '/methodology/aeo-optimization/' },
                        { label: 'AEO Optimization', href: '/methodology/aeo-optimization/', current: true },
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
                            AEO Optimization Framework
                        </h1>
                        <p className="text-xl text-entro-gray-600 dark:text-entro-gray-400">
                            Answer Engine Optimization for the AI-first search era. Capture AI Overviews, featured snippets, and answer boxes with systematic content and schema strategies.
                        </p>
                    </div>
                </div>
            </section>

            {/* Key Metrics */}
            <section className="section-padding-sm border-b border-border">
                <div className="container-wide">
                    <div className="grid-4">
                        <MetricBlock label="AI Overview Visibility" value="4.2" unit="x" delta="improvement" />
                        <MetricBlock label="Featured Snippet Capture" value="67" unit="%" delta="target rate" />
                        <MetricBlock label="Answer Box Appearance" value="3.1" unit="x" delta="increase" />
                        <MetricBlock label="Zero-Click Value" value="89" unit="%" delta="brand visibility" />
                    </div>
                </div>
            </section>

            {/* Content Section: What is AEO */}
            <section className="section-padding">
                <div className="container-narrow">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-6">
                        The AEO Paradigm Shift
                    </h2>

                    <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
                        <p className="text-entro-gray-600 dark:text-entro-gray-400">
                            Answer Engine Optimization (AEO) represents the evolution of SEO for AI-powered search. As Google, Bing, and emerging AI assistants increasingly surface direct answers, optimizing for traditional blue links is no longer sufficient.
                        </p>
                        <p className="text-entro-gray-600 dark:text-entro-gray-400">
                            Our AEO methodology focuses on three objectives: <strong>AI Overview capture</strong> (appearing in Google's AI-generated summaries), <strong>Featured snippet dominance</strong> (position zero for high-value queries), and <strong>Entity optimization</strong> (becoming the authoritative source for your topic).
                        </p>
                    </div>

                    <ContentPlaceholder wordCountTarget={1200} sections={4} />
                </div>
            </section>

            {/* AEO Framework */}
            <section className="section-padding bg-entro-gray-100 dark:bg-entro-charcoal">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-12">
                        AEO Strategy Pillars
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'AI Overview Optimization',
                                items: [
                                    'Query intent mapping',
                                    'Content structure for LLMs',
                                    'Source citation optimization',
                                    'E-E-A-T signals',
                                    'Topical authority building',
                                ],
                            },
                            {
                                title: 'Structured Data Strategy',
                                items: [
                                    'FAQ schema implementation',
                                    'HowTo markup',
                                    'Product/Service schema',
                                    'Organization entities',
                                    'Speakable content markup',
                                ],
                            },
                            {
                                title: 'Content Architecture',
                                items: [
                                    'Question-first headings',
                                    'Direct answer formatting',
                                    'Definition patterns',
                                    'Comparison structures',
                                    'Step-by-step guides',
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
                            title="Related Methodologies"
                            links={[
                                { label: 'Technical SEO Framework', href: '/methodology/technical-seo/' },
                                { label: 'All Services', href: '/services/' },
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* Chart: AI Overview Trends */}
            <section className="section-padding">
                <div className="container-wide">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-6">
                                The Rise of AI Overviews
                            </h2>
                            <p className="text-entro-gray-600 dark:text-entro-gray-400 mb-4">
                                AI Overviews now appear in over 30% of informational queries. For enterprise B2B keywords, visibility in these summaries is increasingly critical for brand awareness and consideration.
                            </p>
                            <p className="text-entro-gray-600 dark:text-entro-gray-400">
                                Our data shows that companies appearing in AI Overviews see 2.3x higher brand recall, even when users don't click through to the source.
                            </p>
                        </div>
                        <ChartPlaceholder title="AI Overview Visibility Over Time" type="area" />
                    </div>
                </div>
            </section>

            {/* AEO Audit Preview */}
            <section className="section-padding bg-entro-gray-100 dark:bg-entro-charcoal">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-8">
                        AEO Readiness Assessment
                    </h2>
                    <AuditOutputPreview
                        score={58}
                        scoreLabel="AEO Readiness Score"
                        findings={[
                            { type: 'critical', message: 'No FAQ schema on key service pages' },
                            { type: 'critical', message: 'Missing speakable content markup' },
                            { type: 'warning', message: 'Content not structured for direct answers' },
                            { type: 'warning', message: 'E-E-A-T signals weak on author pages' },
                            { type: 'info', message: 'Opportunity for HowTo schema on guides' },
                        ]}
                        priorityActions={[
                            'Implement FAQ schema across service pages',
                            'Add speakable markup to key content',
                            'Restructure content for answer formats',
                            'Strengthen author and company E-E-A-T signals',
                        ]}
                    />
                </div>
            </section>

            {/* Before/After Results */}
            <section className="section-padding">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-8">
                        AEO Implementation Results
                    </h2>
                    <div className="grid-3">
                        <BeforeAfterCard
                            metric="AI Overview Appearances"
                            before="3"
                            after="47"
                            context="B2B SaaS Platform"
                        />
                        <BeforeAfterCard
                            metric="Featured Snippets"
                            before="8"
                            after="34"
                            context="FinTech Provider"
                        />
                        <BeforeAfterCard
                            metric="Answer Box Visibility"
                            before="12%"
                            after="67%"
                            context="Enterprise Software"
                        />
                    </div>
                </div>
            </section>

            {/* Solutions Links */}
            <section className="section-padding bg-entro-gray-100 dark:bg-entro-charcoal">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-4">
                        Industry Applications
                    </h2>
                    <p className="text-entro-gray-600 dark:text-entro-gray-400 mb-8 max-w-2xl">
                        Our AEO methodology adapts to the specific query patterns and competitive dynamics of each vertical.
                    </p>

                    <div className="grid-2">
                        <InternalLinkPlaceholder
                            title="Vertical Solutions"
                            links={[
                                { label: 'AEO for B2B SaaS', href: '/solutions/b2b-saas/' },
                                { label: 'AEO for FinTech', href: '/solutions/fintech/' },
                            ]}
                        />
                        <InternalLinkPlaceholder
                            title="Next Steps"
                            links={[
                                { label: 'About Our Team', href: '/about/' },
                                { label: 'Get Started', href: '/get-started/' },
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding">
                <div className="container-wide">
                    <CTAPlaceholder variant="presignup" />
                </div>
            </section>
        </div>
    );
}
