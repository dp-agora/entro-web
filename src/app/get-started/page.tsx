/**
 * GET STARTED PAGE
 * Route: /get-started/
 * 
 * Purpose: Primary conversion endpoint
 * Primary CTA: Discovery Call (Calendly embed) - ONLY page with this CTA
 * Secondary CTA: Pre-signup fallback
 * 
 * Dark institutional aesthetic with Acumen palette
 */

import { Metadata } from 'next';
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
            <section className="section-padding-sm bg-entro-deep-green">
                <div className="container-wide">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-entro-off-white mb-6">
                            Build Your Organic Growth Engine
                        </h1>
                        <p className="text-xl text-entro-light-neutral/80 leading-relaxed">
                            Whether you're ready for a full engagement or just exploring options, we're here to help you understand what's possible.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Conversion Section - Light panel */}
            <section className="section-padding bg-entro-light-neutral">
                <div className="container-wide">
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Discovery Call - Primary CTA (ONLY on this page) */}
                        <div className="bg-entro-off-white p-10 rounded-2xl border border-entro-deep-green/10 shadow-sm">
                            <div className="mb-6">
                                <span className="text-xs font-semibold text-entro-off-white bg-entro-primary-action px-3 py-1.5 rounded-full uppercase tracking-wider">
                                    Recommended
                                </span>
                            </div>
                            <h2 className="text-2xl font-bold text-entro-deep-green mb-4">
                                Book a Discovery Call
                            </h2>
                            <p className="text-entro-deep-green/70 mb-8 leading-relaxed">
                                30-minute conversation to understand your goals, assess your current organic presence, and discuss whether Entro is the right fit.
                            </p>

                            <ul className="space-y-4 mb-10">
                                {[
                                    'Review your current organic performance',
                                    'Identify high-impact opportunities',
                                    'Discuss timeline and investment expectations',
                                    'Answer any questions about our approach',
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-3 text-entro-deep-green/80">
                                        <span className="w-6 h-6 bg-entro-primary-action/15 text-entro-muted-green rounded-full flex items-center justify-center text-sm font-bold">✓</span>
                                        <span className="text-sm">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Calendly Placeholder */}
                            <div className="bg-entro-light-neutral border-2 border-dashed border-entro-deep-green/20 rounded-xl p-8" data-placeholder-type="calendly embed">
                                <div className="text-center">
                                    <p className="text-sm text-entro-deep-green/50 mb-6">
                                        Calendly scheduling widget will be embedded here
                                    </p>
                                    <Button variant="primary" size="lg">
                                        Schedule Discovery Call
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Pre-signup - Secondary CTA */}
                        <div className="bg-entro-off-white p-10 rounded-2xl border border-entro-deep-green/10 shadow-sm">
                            <h2 className="text-2xl font-bold text-entro-deep-green mb-4">
                                Join Early Access
                            </h2>
                            <p className="text-entro-deep-green/70 mb-8 leading-relaxed">
                                Not ready for a call yet? Get early access to our tools, benchmarks, and methodology content.
                            </p>

                            <ul className="space-y-4 mb-10">
                                {[
                                    'Exclusive SEO/AEO benchmark reports',
                                    'Industry-specific insights (B2B SaaS, FinTech)',
                                    'Early access to audit tools',
                                    "Priority scheduling when you're ready",
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-3 text-entro-deep-green/80">
                                        <span className="w-6 h-6 bg-entro-blue/15 text-entro-blue rounded-full flex items-center justify-center text-sm">→</span>
                                        <span className="text-sm">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Pre-signup Form */}
                            <form className="space-y-5">
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-entro-deep-green mb-2">
                                        Work Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="you@company.com"
                                        className="w-full px-5 py-3.5 bg-white border border-entro-deep-green/15 rounded-lg text-entro-deep-green placeholder-entro-deep-green/40 focus:outline-none focus:ring-2 focus:ring-entro-primary-action focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="company" className="block text-sm font-medium text-entro-deep-green mb-2">
                                        Company
                                    </label>
                                    <input
                                        type="text"
                                        id="company"
                                        placeholder="Your company name"
                                        className="w-full px-5 py-3.5 bg-white border border-entro-deep-green/15 rounded-lg text-entro-deep-green placeholder-entro-deep-green/40 focus:outline-none focus:ring-2 focus:ring-entro-primary-action focus:border-transparent"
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

            {/* What to Expect - Dark section */}
            <section className="section-padding bg-entro-deep-green">
                <div className="container-wide">
                    <h2 className="text-3xl font-bold text-entro-off-white mb-14 text-center">
                        What Happens Next
                    </h2>

                    <div className="grid md:grid-cols-4 gap-10">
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
                                <span className="text-6xl font-bold text-entro-primary-action/20">
                                    {phase.step}
                                </span>
                                <h3 className="text-lg font-semibold text-entro-off-white mt-3 mb-3">
                                    {phase.title}
                                </h3>
                                <p className="text-sm text-entro-light-neutral/70 leading-relaxed">
                                    {phase.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Metrics / Social Proof */}
            <section className="section-padding-sm bg-entro-deep-green-dark border-y border-entro-off-white/10">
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

            {/* FAQ - Dark section */}
            <section className="section-padding bg-entro-deep-green">
                <div className="container-narrow">
                    <h2 className="text-3xl font-bold text-entro-off-white mb-10">
                        Common Questions
                    </h2>

                    <div className="space-y-8">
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
                            <div key={faq.q} className="border-b border-entro-off-white/10 pb-8">
                                <h3 className="font-semibold text-entro-off-white mb-3 text-lg">
                                    {faq.q}
                                </h3>
                                <p className="text-entro-light-neutral/70 leading-relaxed">
                                    {faq.a}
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
                                title="Learn More About Our Work"
                                links={[
                                    { label: 'Our Services', href: '/services/' },
                                    { label: 'Technical SEO', href: '/methodology/technical-seo/' },
                                    { label: 'AEO Optimization', href: '/methodology/aeo-optimization/' },
                                ]}
                            />
                        </div>
                        <div className="bg-entro-off-white p-8 rounded-xl border border-entro-deep-green/10">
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
                </div>
            </section>
        </div>
    );
}
