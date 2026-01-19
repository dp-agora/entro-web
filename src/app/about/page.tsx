/**
 * ABOUT PAGE
 * Route: /about/
 * 
 * Purpose: Credibility, team, philosophy
 * Primary CTA: Pre-signup
 * 
 * Dark institutional aesthetic with Acumen palette
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import {
    MetricBlock,
    InternalLinkPlaceholder,
    CTAPlaceholder,
    ContentPlaceholder,
} from '@/components/placeholders';

export const metadata: Metadata = {
    title: 'About',
    description: 'Entro: Enterprise-grade SEO and AEO growth for VC-backed companies. Our team, philosophy, and approach to systematic organic growth.',
};

export default function AboutPage() {
    return (
        <div>
            {/* Breadcrumbs */}
            <div className="container-wide pt-6">
                <Breadcrumbs
                    items={[
                        { label: 'About', href: '/about/', current: true },
                    ]}
                />
            </div>

            {/* Hero */}
            <section className="section-padding-sm bg-entro-deep-green">
                <div className="container-wide">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-entro-off-white mb-6">
                            Systematic Organic Growth
                        </h1>
                        <p className="text-xl text-entro-light-neutral/80 leading-relaxed">
                            We bring the rigor of enterprise SEO consultancies to growth-stage companies—with a smaller team, higher-touch support, and faster iteration cycles.
                        </p>
                    </div>
                </div>
            </section>

            {/* Philosophy - Light panel */}
            <section className="section-padding bg-entro-light-neutral">
                <div className="container-wide">
                    <div className="grid md:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-3xl font-bold text-entro-deep-green mb-6">
                                Our Philosophy
                            </h2>
                            <div className="space-y-5 text-entro-deep-green/80 leading-relaxed">
                                <p>
                                    Organic search is not a marketing channel—it's a compounding asset. Every page you rank, every backlink you earn, every topic cluster you build contributes to a durable competitive moat.
                                </p>
                                <p>
                                    We don't believe in SEO as a set of tricks or hacks. We believe in systematic, data-driven optimization that compounds over time. Our work is designed to survive algorithm updates because it's built on user value, not loopholes.
                                </p>
                                <p>
                                    The companies that win in organic search are not the ones that publish the most content—they're the ones that build the most efficient systems for creating, optimizing, and iterating on high-quality content.
                                </p>
                            </div>

                            {/* Internal Links */}
                            <div className="mt-10 bg-entro-off-white p-6 rounded-xl border border-entro-deep-green/10">
                                <InternalLinkPlaceholder
                                    title="How We Work"
                                    links={[
                                        { label: 'Technical SEO Methodology', href: '/methodology/technical-seo/' },
                                        { label: 'AEO Optimization Framework', href: '/methodology/aeo-optimization/' },
                                        { label: 'Our Services', href: '/services/' },
                                    ]}
                                />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-3xl font-bold text-entro-deep-green mb-6">
                                Why Entro
                            </h2>
                            <div className="space-y-6">
                                {[
                                    {
                                        title: 'Enterprise Rigor',
                                        description: 'The same frameworks and systematization used by top-tier consultancies—without the overhead.',
                                    },
                                    {
                                        title: 'Vertical Focus',
                                        description: 'Deep expertise in B2B SaaS and FinTech. We understand your buyers, markets, and constraints.',
                                    },
                                    {
                                        title: 'Speed & Iteration',
                                        description: 'Smaller team means faster decisions, quicker implementation, and more frequent optimization cycles.',
                                    },
                                    {
                                        title: 'Data Transparency',
                                        description: 'We show our work. Clear reporting, visible methodologies, and accountable outcomes.',
                                    },
                                ].map((item) => (
                                    <div key={item.title} className="border-l-3 border-entro-primary-action pl-5 py-1">
                                        <h3 className="font-semibold text-entro-deep-green mb-1">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-entro-deep-green/70 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Placeholder for Team/Story - Dark section */}
            <section className="section-padding bg-entro-deep-green">
                <div className="container-narrow">
                    <h2 className="text-3xl font-bold text-entro-off-white mb-6">
                        Our Story
                    </h2>

                    <ContentPlaceholder wordCountTarget={800} sections={3} />

                    <div className="mt-10 p-6 bg-entro-deep-green-dark rounded-xl border-l-4 border-entro-primary-action">
                        <p className="text-sm text-entro-light-neutral/70 italic leading-relaxed">
                            Team bios, founder story, and company background will be added here. This section supports E-E-A-T signals and builds trust with potential clients.
                        </p>
                    </div>
                </div>
            </section>

            {/* Metrics */}
            <section className="section-padding-sm bg-entro-deep-green-dark border-y border-entro-off-white/10">
                <div className="container-wide">
                    <div className="grid-4">
                        <MetricBlock
                            label="Years Experience"
                            value="12"
                            unit="+"
                            delta="Combined team"
                            deltaType="neutral"
                        />
                        <MetricBlock
                            label="Clients Served"
                            value="40"
                            unit="+"
                            delta="VC-backed companies"
                            deltaType="neutral"
                        />
                        <MetricBlock
                            label="Keywords Ranked"
                            value="5K"
                            unit="+"
                            delta="Page 1 positions"
                            deltaType="positive"
                        />
                        <MetricBlock
                            label="Traffic Generated"
                            value="2M"
                            unit="+"
                            delta="Monthly organic visits"
                            deltaType="positive"
                        />
                    </div>
                </div>
            </section>

            {/* Values - Dark section */}
            <section className="section-padding bg-entro-deep-green">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-off-white mb-14 text-center">
                        How We Operate
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Data Over Intuition',
                                description: 'Every recommendation is backed by data. We prioritize based on impact potential, not gut feeling.',
                            },
                            {
                                title: 'Systems Over Heroics',
                                description: 'Sustainable growth comes from repeatable processes, not one-off wins. We build systems that scale.',
                            },
                            {
                                title: 'Transparency Over Polish',
                                description: "We share what's working, what isn't, and what we're learning. No vanity metrics, no hidden methodology.",
                            },
                        ].map((value) => (
                            <div
                                key={value.title}
                                className="card text-center"
                            >
                                <h3 className="text-xl font-semibold text-entro-off-white mb-4">
                                    {value.title}
                                </h3>
                                <p className="text-entro-light-neutral/70 leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Cross-Links - Light panel */}
            <section className="section-padding bg-entro-light-neutral">
                <div className="container-wide">
                    <div className="grid-2">
                        <div className="bg-entro-off-white p-8 rounded-xl border border-entro-deep-green/10">
                            <InternalLinkPlaceholder
                                title="Our Work"
                                links={[
                                    { label: 'All Services', href: '/services/' },
                                    { label: 'Technical SEO', href: '/methodology/technical-seo/' },
                                    { label: 'AEO Optimization', href: '/methodology/aeo-optimization/' },
                                ]}
                            />
                        </div>
                        <div className="bg-entro-off-white p-8 rounded-xl border border-entro-deep-green/10">
                            <InternalLinkPlaceholder
                                title="Industries We Serve"
                                links={[
                                    { label: 'B2B SaaS', href: '/solutions/b2b-saas/' },
                                    { label: 'FinTech', href: '/solutions/fintech/' },
                                    { label: 'Get Started', href: '/get-started/' },
                                ]}
                            />
                        </div>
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
