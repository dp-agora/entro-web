/**
 * FINTECH SOLUTIONS PAGE
 * Route: /solutions/fintech/
 * 
 * Purpose: Vertical landing page for FinTech companies
 * Primary CTA: Pre-signup (stronger push)
 * Secondary CTA: Book a Discovery Call (visible but secondary)
 * 
 * SEO Requirements:
 * - Content depth: 800-1500 words
 * - Internal links: ≥8 to/from methodology, services, other solutions
 * - Supports topic cluster: SEO/AEO for FinTech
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
    AuditOutputPreview,
    InternalLinkPlaceholder,
    CTAPlaceholder,
    ContentPlaceholder,
} from '@/components/placeholders';

export const metadata: Metadata = {
    title: 'SEO for FinTech Companies',
    description: 'Enterprise SEO and AEO strategies for financial technology platforms. Build trust and acquire customers through compliant organic growth.',
};

export default function FinTechPage() {
    return (
        <div>
            {/* Breadcrumbs */}
            <div className="container-wide pt-6">
                <Breadcrumbs
                    items={[
                        { label: 'Solutions', href: '/solutions/fintech/' },
                        { label: 'FinTech', href: '/solutions/fintech/', current: true },
                    ]}
                />
            </div>

            {/* Hero */}
            <section className="section-padding-sm">
                <div className="container-wide">
                    <div className="max-w-3xl">
                        <span className="text-sm font-medium text-entro-green uppercase tracking-wider mb-4 block">
                            Solutions
                        </span>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-entro-black dark:text-white mb-6">
                            SEO & AEO for FinTech
                        </h1>
                        <p className="text-xl text-entro-gray-600 dark:text-entro-gray-400 mb-8">
                            Compliant, trust-building organic growth strategies for financial technology companies. Convert high-intent searchers into qualified applications and accounts.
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

            {/* FinTech-Specific Metrics */}
            <section className="section-padding-sm border-b border-border">
                <div className="container-wide">
                    <div className="grid-4">
                        <MetricBlock label="Application Lift" value="234" unit="%" delta="from organic" />
                        <MetricBlock label="Trust Signals" value="4.7" unit="x" delta="E-E-A-T improvement" />
                        <MetricBlock label="Compliance Rate" value="100" unit="%" delta="content reviews" />
                        <MetricBlock label="High-Intent Traffic" value="189" unit="%" delta="increase" />
                    </div>
                </div>
            </section>

            {/* FinTech SEO Challenges */}
            <section className="section-padding">
                <div className="container-narrow">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-6">
                        The FinTech SEO Challenge
                    </h2>

                    <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
                        <p className="text-entro-gray-600 dark:text-entro-gray-400">
                            FinTech companies operate in one of the most competitive and regulated search environments. Google's YMYL (Your Money or Your Life) standards mean heightened E-E-A-T requirements, while compliance constraints limit content velocity.
                        </p>
                        <p className="text-entro-gray-600 dark:text-entro-gray-400">
                            Many FinTech brands struggle to balance trust-building content with conversion-focused copy. Others fail to capture the educational queries that build awareness before users are ready to open an account.
                        </p>
                    </div>

                    <ContentPlaceholder wordCountTarget={1200} sections={4} />
                </div>
            </section>

            {/* FinTech-Specific Approach */}
            <section className="section-padding bg-entro-gray-100 dark:bg-entro-charcoal">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-12">
                        Our FinTech Approach
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            {
                                title: 'E-E-A-T Authority Building',
                                description: 'Systematic trust signal development: author credentials, editorial policies, fact-checking processes, and expert citations that satisfy YMYL requirements.',
                                link: { label: 'AEO & Trust Signals', href: '/methodology/aeo-optimization/' },
                            },
                            {
                                title: 'Compliance-First Content',
                                description: 'Content workflows designed for regulated environments. Built-in review cycles, disclosure automation, and audit trails for marketing compliance.',
                                link: { label: 'Technical Implementation', href: '/methodology/technical-seo/' },
                            },
                            {
                                title: 'Educational Content Funnels',
                                description: 'Build awareness and trust before the conversion ask. Financial literacy content that positions your brand as a helpful, authoritative resource.',
                                link: { label: 'Content Strategy', href: '/services/' },
                            },
                            {
                                title: 'Comparison & Alternative SEO',
                                description: 'Capture users evaluating options. Transparent comparison guides and vs-pages that demonstrate value while respecting competitor relationships.',
                                link: { label: 'AEO for Comparisons', href: '/methodology/aeo-optimization/' },
                            },
                        ].map((approach) => (
                            <div
                                key={approach.title}
                                className="p-8 bg-white dark:bg-entro-black border border-border rounded-lg"
                            >
                                <h3 className="text-xl font-semibold text-entro-black dark:text-white mb-3">
                                    {approach.title}
                                </h3>
                                <p className="text-entro-gray-600 dark:text-entro-gray-400 mb-4">
                                    {approach.description}
                                </p>
                                <Link
                                    href={approach.link.href}
                                    className="text-entro-green font-medium hover:text-entro-green-dark transition-colors"
                                >
                                    {approach.link.label} →
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Case Framework */}
            <section className="section-padding">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-8">
                        FinTech Case Study
                    </h2>
                    <CaseFramework
                        challenge="Series C neobank with strong product but minimal organic visibility. Competitors dominating high-value comparison queries. E-E-A-T signals insufficient for YMYL content. Compliance team blocking 70% of proposed content."
                        approach="Built compliant content workflow with pre-approved topic frameworks. Created expert author program with verified financial credentials. Implemented comprehensive schema markup for trust signals. Developed educational content hub with 50+ guides."
                        outcome="4.1x organic traffic growth in 12 months. Now ranking top 3 for 18 high-CPC comparison queries. Organic accounts increased 234%. Content approval rate improved to 94%."
                        confidential={true}
                    />
                </div>
            </section>

            {/* Before/After */}
            <section className="section-padding bg-entro-gray-100 dark:bg-entro-charcoal">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-8">
                        FinTech Client Results
                    </h2>
                    <div className="grid-3">
                        <BeforeAfterCard
                            metric="Organic Account Opens"
                            before="1,200"
                            after="4,008"
                            context="Digital Bank"
                        />
                        <BeforeAfterCard
                            metric="Comparison Visibility"
                            before="2 keywords"
                            after="18 keywords"
                            context="Payment Platform"
                        />
                        <BeforeAfterCard
                            metric="Trust Score (E-E-A-T)"
                            before="42/100"
                            after="87/100"
                            context="Investment App"
                        />
                    </div>
                </div>
            </section>

            {/* YMYL & Compliance Section */}
            <section className="section-padding">
                <div className="container-wide">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-6">
                                YMYL-Compliant Growth
                            </h2>
                            <p className="text-entro-gray-600 dark:text-entro-gray-400 mb-4">
                                Financial content faces Google's highest scrutiny. Our methodology is built specifically for YMYL requirements, ensuring every page meets E-E-A-T standards while driving business results.
                            </p>
                            <ul className="space-y-3">
                                {[
                                    'Expert author verification and schema',
                                    'Editorial policy and fact-checking workflows',
                                    'Transparent sourcing and citation standards',
                                    'Compliance review integration',
                                    'Trust signal optimization',
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-2 text-entro-gray-600 dark:text-entro-gray-400">
                                        <span className="w-2 h-2 bg-entro-green rounded-full" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <ChartPlaceholder title="E-E-A-T Score Improvement Over Time" type="line" />
                    </div>
                </div>
            </section>

            {/* Cross-Links */}
            <section className="section-padding bg-entro-gray-100 dark:bg-entro-charcoal">
                <div className="container-wide">
                    <div className="grid-2">
                        <InternalLinkPlaceholder
                            title="Related Methodologies"
                            links={[
                                { label: 'Technical SEO for FinTech', href: '/methodology/technical-seo/' },
                                { label: 'AEO & Trust Building', href: '/methodology/aeo-optimization/' },
                                { label: 'All Services', href: '/services/' },
                            ]}
                        />
                        <InternalLinkPlaceholder
                            title="Other Industries"
                            links={[
                                { label: 'SEO for B2B SaaS', href: '/solutions/b2b-saas/' },
                                { label: 'About Entro', href: '/about/' },
                                { label: 'Get Started', href: '/get-started/' },
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding">
                <div className="container-wide">
                    <CTAPlaceholder
                        variant="presignup"
                        headline="Ready to Build Trust-First Organic Growth?"
                        subheadline="Join our early access list for FinTech-specific SEO insights and benchmarks."
                    />
                </div>
            </section>
        </div>
    );
}
