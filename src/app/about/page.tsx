/**
 * ABOUT PAGE
 * Route: /about/
 * 
 * Purpose: Credibility, team, philosophy
 * Primary CTA: Pre-signup
 * 
 * SEO Requirements:
 * - Content depth: 800-1500 words
 * - Internal links: ≥8 to methodology, services, solutions
 * - Supports differentiation narrative
 */

import { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Button } from '@/components/ui/Button';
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
            <section className="section-padding-sm">
                <div className="container-wide">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-entro-black dark:text-white mb-6">
                            Systematic Organic Growth
                        </h1>
                        <p className="text-xl text-entro-gray-600 dark:text-entro-gray-400">
                            We bring the rigor of enterprise SEO consultancies to growth-stage companies—with a smaller team, higher-touch support, and faster iteration cycles.
                        </p>
                    </div>
                </div>
            </section>

            {/* Philosophy */}
            <section className="section-padding bg-entro-gray-100 dark:bg-entro-charcoal">
                <div className="container-wide">
                    <div className="grid md:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-6">
                                Our Philosophy
                            </h2>
                            <div className="space-y-4 text-entro-gray-600 dark:text-entro-gray-400">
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
                            <div className="mt-8">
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
                            <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-6">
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
                                    <div key={item.title} className="border-l-2 border-entro-green pl-4">
                                        <h3 className="font-semibold text-entro-black dark:text-white mb-1">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-entro-gray-600 dark:text-entro-gray-400">
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Placeholder for Team/Story */}
            <section className="section-padding">
                <div className="container-narrow">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-6">
                        Our Story
                    </h2>

                    <ContentPlaceholder wordCountTarget={800} sections={3} />

                    <div className="mt-8 p-6 bg-entro-gray-100 dark:bg-entro-charcoal rounded-lg border-l-4 border-entro-green">
                        <p className="text-sm text-entro-gray-600 dark:text-entro-gray-400 italic">
                            Team bios, founder story, and company background will be added here. This section supports E-E-A-T signals and builds trust with potential clients.
                        </p>
                    </div>
                </div>
            </section>

            {/* Metrics */}
            <section className="section-padding-sm bg-entro-gray-100 dark:bg-entro-charcoal">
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

            {/* Values */}
            <section className="section-padding">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-12 text-center">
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
                                className="p-8 bg-entro-gray-100 dark:bg-entro-charcoal rounded-lg text-center"
                            >
                                <h3 className="text-xl font-semibold text-entro-black dark:text-white mb-3">
                                    {value.title}
                                </h3>
                                <p className="text-entro-gray-600 dark:text-entro-gray-400">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Cross-Links */}
            <section className="section-padding bg-entro-gray-100 dark:bg-entro-charcoal">
                <div className="container-wide">
                    <div className="grid-2">
                        <InternalLinkPlaceholder
                            title="Our Work"
                            links={[
                                { label: 'All Services', href: '/services/' },
                                { label: 'Technical SEO', href: '/methodology/technical-seo/' },
                                { label: 'AEO Optimization', href: '/methodology/aeo-optimization/' },
                            ]}
                        />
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
