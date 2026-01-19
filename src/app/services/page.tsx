/**
 * SERVICES PAGE
 * Route: /services/
 * 
 * Purpose: Capability summary, links to methodology
 * Primary CTA: Pre-signup
 * Secondary CTA: View specific capabilities
 * 
 * Dark institutional aesthetic with Acumen palette
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import {
    MetricBlock,
    InternalLinkPlaceholder,
    CTAPlaceholder,
} from '@/components/placeholders';

export const metadata: Metadata = {
    title: 'Services',
    description: 'Enterprise SEO and AEO services for B2B SaaS and FinTech companies. Technical audits, content strategy, and systematic organic growth.',
};

const services = [
    {
        title: 'Technical SEO',
        description: 'Comprehensive technical audits and remediation. Core Web Vitals, crawlability, indexation, and site architecture optimization.',
        href: '/methodology/technical-seo/',
        metrics: ['40% avg. crawl efficiency improvement', '2.3x faster indexation'],
    },
    {
        title: 'AEO Optimization',
        description: 'AI Overview and Answer Engine Optimization. Structured data, featured snippet capture, and AI-first content strategy.',
        href: '/methodology/aeo-optimization/',
        metrics: ['4.2x AI Overview visibility', '67% answer box capture rate'],
    },
    {
        title: 'Content Strategy',
        description: 'Topic clustering, editorial planning, and content velocity optimization. AI-assisted production with human quality control.',
        href: '/methodology/technical-seo/',
        metrics: ['3x content velocity', '89% first-page ranking rate'],
    },
    {
        title: 'Link Architecture',
        description: 'Internal linking systems, authority flow optimization, and strategic external link acquisition.',
        href: '/methodology/technical-seo/',
        metrics: ['8+ internal links per page', '156% PageRank flow improvement'],
    },
];

export default function ServicesPage() {
    return (
        <div>
            {/* Breadcrumbs */}
            <div className="container-wide pt-6">
                <Breadcrumbs
                    items={[
                        { label: 'Services', href: '/services/', current: true },
                    ]}
                />
            </div>

            {/* Hero */}
            <section className="section-padding-sm bg-entro-deep-green">
                <div className="container-wide">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-entro-off-white mb-6">
                            Enterprise SEO & AEO Services
                        </h1>
                        <p className="text-xl text-entro-light-neutral/80 leading-relaxed">
                            Systematic, data-driven organic growth services designed for B2B SaaS and FinTech companies investing $2k–$20k+/month in search as a core growth channel.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Grid - Light panel */}
            <section className="section-padding bg-entro-light-neutral">
                <div className="container-wide">
                    <div className="grid md:grid-cols-2 gap-8">
                        {services.map((service) => (
                            <Link
                                key={service.title}
                                href={service.href}
                                className="group p-8 bg-entro-off-white border border-entro-deep-green/10 rounded-xl hover:border-entro-primary-action/50 hover:shadow-lg transition-all duration-200"
                            >
                                <h3 className="text-2xl font-semibold text-entro-deep-green mb-3 group-hover:text-entro-muted-green transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-entro-deep-green/70 mb-5 leading-relaxed">
                                    {service.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-5">
                                    {service.metrics.map((metric) => (
                                        <span
                                            key={metric}
                                            className="text-xs bg-entro-primary-action/15 text-entro-muted-green px-3 py-1.5 rounded-full font-medium"
                                        >
                                            {metric}
                                        </span>
                                    ))}
                                </div>
                                <span className="text-entro-muted-green font-medium group-hover:text-entro-primary-action transition-colors">
                                    View methodology →
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Overview - Dark section */}
            <section className="section-padding bg-entro-deep-green">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-off-white mb-12">
                        How We Work
                    </h2>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { step: '01', title: 'Audit', desc: 'Comprehensive technical and content analysis' },
                            { step: '02', title: 'Strategy', desc: 'Prioritized roadmap based on impact and effort' },
                            { step: '03', title: 'Execute', desc: 'Systematic implementation with weekly velocity' },
                            { step: '04', title: 'Iterate', desc: 'Continuous optimization based on performance data' },
                        ].map((phase) => (
                            <div key={phase.step} className="relative">
                                <span className="text-6xl font-bold text-entro-primary-action/20">
                                    {phase.step}
                                </span>
                                <h3 className="text-xl font-semibold text-entro-off-white mt-2 mb-2">
                                    {phase.title}
                                </h3>
                                <p className="text-sm text-entro-light-neutral/70 leading-relaxed">
                                    {phase.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Internal Links */}
                    <div className="mt-16 grid-2">
                        <InternalLinkPlaceholder
                            title="Deep Dive: Methodology"
                            links={[
                                { label: 'Technical SEO Framework', href: '/methodology/technical-seo/' },
                                { label: 'AEO Optimization Approach', href: '/methodology/aeo-optimization/' },
                            ]}
                        />
                        <InternalLinkPlaceholder
                            title="Industry Solutions"
                            links={[
                                { label: 'SEO for B2B SaaS', href: '/solutions/b2b-saas/' },
                                { label: 'SEO for FinTech', href: '/solutions/fintech/' },
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* Metrics - Darker section */}
            <section className="section-padding-sm bg-entro-deep-green-dark border-y border-entro-off-white/10">
                <div className="container-wide">
                    <div className="grid-3">
                        <MetricBlock
                            label="Average Engagement"
                            value="12"
                            unit=" mo"
                            delta="Long-term partnerships"
                            deltaType="neutral"
                        />
                        <MetricBlock
                            label="First Results"
                            value="90"
                            unit=" days"
                            delta="Measured improvement"
                            deltaType="positive"
                        />
                        <MetricBlock
                            label="ROI Threshold"
                            value="3"
                            unit="x"
                            delta="Minimum target"
                            deltaType="positive"
                        />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-entro-deep-green">
                <div className="container-wide">
                    <CTAPlaceholder variant="presignup" />
                </div>
            </section>
        </div>
    );
}
