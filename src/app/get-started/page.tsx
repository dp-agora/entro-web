/**
 * GET STARTED PAGE
 * Route: /get-started/
 * 
 * Purpose: Primary conversion endpoint
 * Primary CTA: Discovery Call (Calendly embed) - ONLY page with this CTA
 * Secondary CTA: Pre-signup fallback
 * 
 * SEO Requirements:
 * - Content depth: Focused, conversion-optimized
 * - Internal links: ≥8 (every page links here via footer + contextual)
 * - This is a commercial-intent page
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import {
    MetricBlock,
    InternalLinkPlaceholder,
} from '@/components/placeholders';

export const metadata: Metadata = {
    title: 'Get Started',
    description: 'Start your enterprise SEO and AEO journey with Entro. Book a discovery call or join our early access program.',
};

export default function GetStartedPage() {
    return (
        <div>
            {/* Breadcrumbs */}
            <div className="container-wide pt-6">
                <Breadcrumbs
                    items={[
                        { label: 'Get Started', href: '/get-started/', current: true },
                    ]}
                />
            </div>

            {/* Hero */}
            <section className="section-padding-sm">
                <div className="container-wide">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-entro-black dark:text-white mb-6">
                            Let's Build Your Organic Growth Engine
                        </h1>
                        <p className="text-xl text-entro-gray-600 dark:text-entro-gray-400">
                            Whether you're ready for a full engagement or just exploring options, we're here to help you understand what's possible.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Conversion Section */}
            <section className="section-padding bg-entro-gray-100 dark:bg-entro-charcoal">
                <div className="container-wide">
                    <div className="grid md:grid-cols-2 gap-16">
                        {/* Discovery Call - Primary CTA (ONLY on this page) */}
                        <div className="bg-white dark:bg-entro-black p-8 rounded-lg border border-border">
                            <div className="mb-6">
                                <span className="text-sm font-medium text-entro-green uppercase tracking-wider">
                                    Recommended
                                </span>
                            </div>
                            <h2 className="text-2xl font-bold text-entro-black dark:text-white mb-4">
                                Book a Discovery Call
                            </h2>
                            <p className="text-entro-gray-600 dark:text-entro-gray-400 mb-6">
                                30-minute conversation to understand your goals, assess your current organic presence, and discuss whether Entro is the right fit.
                            </p>

                            <ul className="space-y-3 mb-8">
                                {[
                                    'Review your current organic performance',
                                    'Identify high-impact opportunities',
                                    'Discuss timeline and investment expectations',
                                    'Answer any questions about our approach',
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-2 text-sm text-entro-gray-600 dark:text-entro-gray-400">
                                        <span className="w-5 h-5 bg-entro-green/10 text-entro-green rounded-full flex items-center justify-center text-xs">✓</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            {/* Calendly Placeholder */}
                            <div className="placeholder-block" data-placeholder-type="calendly embed">
                                <div className="text-center py-12">
                                    <p className="text-sm text-entro-gray-500 mb-4">
                                        Calendly scheduling widget will be embedded here
                                    </p>
                                    <Button variant="primary" size="lg">
                                        Schedule Discovery Call
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Pre-signup - Secondary CTA */}
                        <div className="bg-white dark:bg-entro-black p-8 rounded-lg border border-border">
                            <h2 className="text-2xl font-bold text-entro-black dark:text-white mb-4">
                                Join Early Access
                            </h2>
                            <p className="text-entro-gray-600 dark:text-entro-gray-400 mb-6">
                                Not ready for a call yet? Get early access to our tools, benchmarks, and methodology content.
                            </p>

                            <ul className="space-y-3 mb-8">
                                {[
                                    'Exclusive SEO/AEO benchmark reports',
                                    'Industry-specific insights (B2B SaaS, FinTech)',
                                    'Early access to audit tools',
                                    "Priority scheduling when you're ready",
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-2 text-sm text-entro-gray-600 dark:text-entro-gray-400">
                                        <span className="w-5 h-5 bg-entro-gray-200 dark:bg-entro-gray-800 rounded-full flex items-center justify-center text-xs">→</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            {/* Pre-signup Form */}
                            <form className="space-y-4">
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-entro-gray-700 dark:text-entro-gray-300 mb-1">
                                        Work Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="you@company.com"
                                        className="w-full px-4 py-3 bg-entro-gray-100 dark:bg-entro-gray-900 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-entro-green"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="company" className="block text-sm font-medium text-entro-gray-700 dark:text-entro-gray-300 mb-1">
                                        Company
                                    </label>
                                    <input
                                        type="text"
                                        id="company"
                                        placeholder="Your company name"
                                        className="w-full px-4 py-3 bg-entro-gray-100 dark:bg-entro-gray-900 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-entro-green"
                                    />
                                </div>
                                <Button variant="secondary" size="lg" className="w-full">
                                    Join Early Access
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* What to Expect */}
            <section className="section-padding">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-12 text-center">
                        What Happens Next
                    </h2>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            {
                                step: '01',
                                title: 'Discovery Call',
                                description: 'We learn about your business, goals, and current organic performance.',
                            },
                            {
                                step: '02',
                                title: 'Initial Assessment',
                                description: 'Quick audit of your technical foundation and competitive landscape.',
                            },
                            {
                                step: '03',
                                title: 'Proposal',
                                description: 'Custom engagement scope, timeline, and investment recommendation.',
                            },
                            {
                                step: '04',
                                title: 'Kickoff',
                                description: 'Comprehensive audit and 90-day roadmap. Execution begins.',
                            },
                        ].map((phase) => (
                            <div key={phase.step} className="text-center">
                                <span className="text-5xl font-bold text-entro-gray-200 dark:text-entro-gray-800">
                                    {phase.step}
                                </span>
                                <h3 className="text-lg font-semibold text-entro-black dark:text-white mt-2 mb-2">
                                    {phase.title}
                                </h3>
                                <p className="text-sm text-entro-gray-600 dark:text-entro-gray-400">
                                    {phase.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Metrics / Social Proof */}
            <section className="section-padding-sm bg-entro-gray-100 dark:bg-entro-charcoal">
                <div className="container-wide">
                    <div className="grid-4">
                        <MetricBlock
                            label="Avg. Engagement"
                            value="$8K"
                            unit="/mo"
                            delta="Typical investment"
                            deltaType="neutral"
                        />
                        <MetricBlock
                            label="Time to First Results"
                            value="90"
                            unit=" days"
                            delta="Measurable impact"
                            deltaType="positive"
                        />
                        <MetricBlock
                            label="Client Retention"
                            value="94"
                            unit="%"
                            delta="12-month average"
                            deltaType="positive"
                        />
                        <MetricBlock
                            label="Avg. Traffic Lift"
                            value="312"
                            unit="%"
                            delta="First year"
                            deltaType="positive"
                        />
                    </div>
                </div>
            </section>

            {/* FAQ Placeholder */}
            <section className="section-padding">
                <div className="container-narrow">
                    <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-8">
                        Common Questions
                    </h2>

                    <div className="space-y-6">
                        {[
                            {
                                q: "What's the typical investment range?",
                                a: "Most engagements range from $2,000 to $20,000 per month, depending on scope and velocity. We'll provide a specific recommendation after understanding your goals.",
                            },
                            {
                                q: "How long until we see results?",
                                a: "Expect measurable improvements within 90 days. Significant traffic and conversion gains typically occur in months 4-6. SEO is a compounding investment.",
                            },
                            {
                                q: "Do you guarantee rankings?",
                                a: "We don't guarantee specific rankings—no ethical SEO firm can. We guarantee systematic, data-driven work and transparent reporting on progress.",
                            },
                            {
                                q: "What industries do you work with?",
                                a: "We focus on B2B SaaS and FinTech. This specialization means deeper expertise and faster results for companies in these verticals.",
                            },
                        ].map((faq) => (
                            <div key={faq.q} className="border-b border-border pb-6">
                                <h3 className="font-semibold text-entro-black dark:text-white mb-2">
                                    {faq.q}
                                </h3>
                                <p className="text-entro-gray-600 dark:text-entro-gray-400">
                                    {faq.a}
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
                            title="Learn More About Our Work"
                            links={[
                                { label: 'Our Services', href: '/services/' },
                                { label: 'Technical SEO', href: '/methodology/technical-seo/' },
                                { label: 'AEO Optimization', href: '/methodology/aeo-optimization/' },
                            ]}
                        />
                        <InternalLinkPlaceholder
                            title="Industry Solutions"
                            links={[
                                { label: 'SEO for B2B SaaS', href: '/solutions/b2b-saas/' },
                                { label: 'SEO for FinTech', href: '/solutions/fintech/' },
                                { label: 'About Entro', href: '/about/' },
                            ]}
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}
