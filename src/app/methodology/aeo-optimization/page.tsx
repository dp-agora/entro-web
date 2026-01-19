/**
 * AEO OPTIMIZATION METHODOLOGY PAGE
 * Route: /methodology/aeo-optimization/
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
    title: 'AEO Optimization Methodology',
    description: 'Answer Engine Optimization and AI Overview strategy. Capture visibility in AI-generated search results for B2B SaaS and FinTech.',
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
            <section className="section-padding-sm bg-entro-deep-green">
                <div className="container-wide">
                    <div className="max-w-3xl">
                        <span className="text-xs font-semibold text-entro-primary-action uppercase tracking-wider mb-4 block">
                            Methodology
                        </span>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-entro-off-white mb-6">
                            AEO Optimization
                        </h1>
                        <p className="text-xl text-entro-light-neutral/80 mb-10 leading-relaxed">
                            Answer Engine Optimization for the AI era. Capture visibility in AI Overviews, featured snippets, and AI-powered search experiences.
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
                        <MetricBlock label="AI Overview Visibility" value="4.2" unit="x" delta="increase" />
                        <MetricBlock label="Featured Snippets" value="67" unit="%" delta="capture rate" />
                        <MetricBlock label="Answer Box" value="89" unit="%" delta="appearance rate" />
                        <MetricBlock label="Zero-Click Queries" value="+156" unit="%" delta="visibility" />
                    </div>
                </div>
            </section>

            {/* Framework Overview - Light panel */}
            <section className="section-padding bg-entro-light-neutral">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-deep-green mb-6">
                        AEO Framework
                    </h2>

                    <div className="grid md:grid-cols-2 gap-10">
                        <div>
                            <div className="prose prose-lg max-w-none text-entro-deep-green/80 leading-relaxed">
                                <p>
                                    Answer Engine Optimization (AEO) prepares your content for AI-powered search experiences. As Google, Bing, and emerging AI assistants increasingly synthesize answers from web content, traditional ranking is no longer enough.
                                </p>
                                <p>
                                    Our AEO framework focuses on three core pillars: structured data excellence, content architecture for AI consumption, and authority signals that AI systems trust.
                                </p>
                            </div>
                        </div>
                        <div>
                            <ChartPlaceholder title="AI Overview Appearance Rate" type="area" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Three Pillars - Dark section */}
            <section className="section-padding bg-entro-deep-green">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-off-white mb-12">
                        Three Pillars of AEO
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Structured Data Excellence',
                                description: 'Comprehensive schema markup that helps AI understand your content. FAQ, HowTo, Product, Organization, and custom schemas.',
                                metrics: ['Schema coverage', 'Rich result eligibility'],
                            },
                            {
                                title: 'Content Architecture',
                                description: 'Content structured for AI extraction. Clear question-answer patterns, definitive statements, and hierarchical information architecture.',
                                metrics: ['Answer-first content', 'Citation-ready formatting'],
                            },
                            {
                                title: 'Authority Signals',
                                description: 'E-E-A-T signals that AI systems recognize. Expert authorship, editorial standards, and verifiable claims.',
                                metrics: ['Expert authorship', 'Trust indicators'],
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
                        AEO Audit Output
                    </h2>
                    <p className="text-entro-light-neutral/70 mb-10 max-w-2xl leading-relaxed">
                        Our AEO audit identifies opportunities to increase visibility in AI-powered search experiences.
                    </p>

                    <AuditOutputPreview
                        score={58}
                        scoreLabel="AEO Readiness Score"
                        findings={[
                            { type: 'critical', message: 'No FAQ schema on high-traffic pages' },
                            { type: 'critical', message: 'Missing HowTo markup on tutorial content' },
                            { type: 'warning', message: 'Author pages lack structured credentials' },
                            { type: 'warning', message: 'Content not formatted for answer extraction' },
                            { type: 'info', message: 'Competitor appearing in 67% more AI Overviews' },
                        ]}
                        priorityActions={[
                            'Implement FAQ schema on top 20 pages',
                            'Restructure tutorial content with HowTo markup',
                            'Build author authority pages with credentials',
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
                        AEO Results
                    </h2>
                    <div className="grid-3">
                        <BeforeAfterCard
                            metric="AI Overview Appearances"
                            before="12"
                            after="89"
                            context="B2B SaaS"
                        />
                        <BeforeAfterCard
                            metric="Featured Snippets"
                            before="3"
                            after="24"
                            context="FinTech Platform"
                        />
                        <BeforeAfterCard
                            metric="Zero-Click Visibility"
                            before="2.1K"
                            after="8.4K"
                            context="Developer Tools"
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
                                { label: 'Technical SEO', href: '/methodology/technical-seo/' },
                                { label: 'All Services', href: '/services/' },
                                { label: 'About Entro', href: '/about/' },
                            ]}
                        />
                        <InternalLinkPlaceholder
                            title="Industry Applications"
                            links={[
                                { label: 'AEO for B2B SaaS', href: '/solutions/b2b-saas/' },
                                { label: 'AEO for FinTech', href: '/solutions/fintech/' },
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
