/**
 * B2B SAAS SOLUTIONS PAGE
 * Route: /solutions/b2b-saas/
 * 
 * Vertical landing page for B2B SaaS companies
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
    CaseFramework,
    InternalLinkPlaceholder,
    CTAPlaceholder,
    ContentPlaceholder,
} from '@/components/placeholders';

export const metadata: Metadata = {
    title: 'SEO for B2B SaaS Companies',
    description: 'Enterprise SEO and AEO strategies for B2B SaaS platforms. Drive qualified demos and trials through systematic organic growth.',
};

export default function B2BSaaSPage() {
    return (
        <div>
            {/* Breadcrumbs */}
            <div className="container-wide pt-6">
                <Breadcrumbs
                    items={[
                        { label: 'Solutions', href: '/solutions/b2b-saas/' },
                        { label: 'B2B SaaS', href: '/solutions/b2b-saas/', current: true },
                    ]}
                />
            </div>

            {/* Hero */}
            <section className="section-padding-sm bg-entro-deep-green">
                <div className="container-wide">
                    <div className="max-w-3xl">
                        <span className="text-xs font-semibold text-entro-primary-action uppercase tracking-wider mb-4 block">
                            Solutions
                        </span>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-entro-off-white mb-6">
                            SEO & AEO for B2B SaaS
                        </h1>
                        <p className="text-xl text-entro-light-neutral/80 mb-10 leading-relaxed">
                            Enterprise organic growth strategies designed for B2B software companies. Convert search visibility into qualified demos, trials, and enterprise pipeline.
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
                        <MetricBlock label="Avg. Demo Lift" value="287" unit="%" delta="from organic" />
                        <MetricBlock label="CAC Reduction" value="42" unit="%" delta="vs paid channels" />
                        <MetricBlock label="Trial-to-Paid" value="2.1" unit="x" delta="organic vs other" />
                        <MetricBlock label="Enterprise Leads" value="156" unit="%" delta="increase YoY" />
                    </div>
                </div>
            </section>

            {/* SaaS SEO Challenges - Light panel */}
            <section className="section-padding bg-entro-light-neutral">
                <div className="container-narrow">
                    <h2 className="text-3xl font-bold text-entro-deep-green mb-6">
                        The B2B SaaS SEO Challenge
                    </h2>

                    <div className="prose prose-lg max-w-none text-entro-deep-green/80 leading-relaxed mb-10">
                        <p>
                            B2B SaaS companies face unique organic growth challenges: complex buyer journeys, long sales cycles, and competitive markets where well-funded players dominate search visibility.
                        </p>
                        <p>
                            Many SaaS companies over-invest in bottom-funnel keywords while neglecting the educational content that builds pipeline. Others produce content at scale without the technical foundation to rank.
                        </p>
                    </div>

                    <ContentPlaceholder wordCountTarget={1200} sections={4} />
                </div>
            </section>

            {/* SaaS-Specific Approach - Dark section */}
            <section className="section-padding bg-entro-deep-green">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-off-white mb-12">
                        Our B2B SaaS Approach
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            {
                                title: 'Product-Led Content',
                                description: 'Content that demonstrates product value while ranking for high-intent queries. Templates, calculators, and interactive tools that generate qualified leads.',
                                link: { label: 'Technical SEO Foundation', href: '/methodology/technical-seo/' },
                            },
                            {
                                title: 'Integration & Ecosystem Pages',
                                description: 'Programmatic pages for your integration ecosystem. Capture "vs" and alternative queries while showcasing platform extensibility.',
                                link: { label: 'AEO for Comparisons', href: '/methodology/aeo-optimization/' },
                            },
                            {
                                title: 'Enterprise Buyer Journey',
                                description: 'Full-funnel content strategy from problem awareness to vendor evaluation. Capture committee members at every stage.',
                                link: { label: 'All Services', href: '/services/' },
                            },
                            {
                                title: 'Documentation SEO',
                                description: 'Optimize help centers and documentation for search. Turn support content into acquisition channels.',
                                link: { label: 'Technical Implementation', href: '/methodology/technical-seo/' },
                            },
                        ].map((approach) => (
                            <div
                                key={approach.title}
                                className="card"
                            >
                                <h3 className="text-xl font-semibold text-entro-off-white mb-3">
                                    {approach.title}
                                </h3>
                                <p className="text-entro-light-neutral/70 mb-5 leading-relaxed">
                                    {approach.description}
                                </p>
                                <Link
                                    href={approach.link.href}
                                    className="text-entro-primary-action font-medium hover:text-entro-soft-green transition-colors"
                                >
                                    {approach.link.label} →
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Case Framework - Light panel */}
            <section className="section-padding bg-entro-light-neutral">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-deep-green mb-10">
                        B2B SaaS Case Study
                    </h2>
                    <div className="bg-entro-off-white border border-entro-deep-green/10 rounded-xl p-8">
                        <CaseFramework
                            challenge="Series B project management SaaS struggling to compete against category leaders in organic search. Heavy reliance on paid acquisition with rising CAC. Documentation and help center driving minimal organic traffic."
                            approach="Technical audit revealed 60% of product pages blocked from indexation. Implemented programmatic integration pages for 200+ partner apps. Built product-led content hub with templates and workflow guides. Optimized documentation for search."
                            outcome="312% organic traffic growth in 9 months. Organic now accounts for 34% of qualified demos (up from 8%). CAC reduced by 41% through channel mix shift."
                            confidential={true}
                        />
                    </div>
                </div>
            </section>

            {/* Before/After - Darker section */}
            <section className="section-padding bg-entro-deep-green-dark">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-off-white mb-10">
                        SaaS Client Results
                    </h2>
                    <div className="grid-3">
                        <BeforeAfterCard
                            metric="Organic Demos/Month"
                            before="45"
                            after="178"
                            context="Project Management SaaS"
                        />
                        <BeforeAfterCard
                            metric="Enterprise Pipeline"
                            before="$340K"
                            after="$1.2M"
                            context="Data Platform"
                        />
                        <BeforeAfterCard
                            metric="Organic Trial Starts"
                            before="890"
                            after="3,400"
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
                                { label: 'Technical SEO for SaaS', href: '/methodology/technical-seo/' },
                                { label: 'AEO Optimization', href: '/methodology/aeo-optimization/' },
                                { label: 'All Services', href: '/services/' },
                            ]}
                        />
                        <InternalLinkPlaceholder
                            title="Other Industries"
                            links={[
                                { label: 'SEO for FinTech', href: '/solutions/fintech/' },
                                { label: 'About Entro', href: '/about/' },
                                { label: 'Get Started', href: '/get-started/' },
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-entro-deep-green-dark">
                <div className="container-wide">
                    <CTAPlaceholder
                        variant="presignup"
                        headline="Ready to Scale Organic for Your SaaS?"
                        subheadline="Join our early access list for B2B SaaS-specific benchmarks and insights."
                    />
                </div>
            </section>
        </div>
    );
}
