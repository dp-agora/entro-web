/**
 * HOMEPAGE
 * Route: /
 * 
 * Purpose: Positioning + trust signals + funnel entry
 * Primary CTA: Pre-signup (Email + Company)
 * Secondary CTA: Explore Methodology
 * 
 * SEO Requirements:
 * - Target: 800-1500 words when content is added
 * - Internal links: ≥8 (covered by footer + contextual)
 * - No orphan status: Linked from all pages via footer
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import {
  MetricBlock,
  ChartPlaceholder,
  CaseFramework,
  AuditOutputPreview,
  InternalLinkPlaceholder,
  CTAPlaceholder,
  ContentPlaceholder,
} from '@/components/placeholders';

export const metadata: Metadata = {
  title: 'Enterprise SEO & AEO Growth | Entro',
  description: 'Data-driven, enterprise-grade organic growth for VC-backed companies. Systematic SEO and AEO strategies that deliver measurable results.',
};

export default function HomePage() {
  return (
    <div>
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="section-padding bg-gradient-to-b from-entro-gray-100 to-white dark:from-entro-charcoal dark:to-entro-black">
        <div className="container-wide">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-entro-black dark:text-white mb-6">
              Enterprise-Grade Organic Growth
            </h1>
            <p className="text-xl text-entro-gray-600 dark:text-entro-gray-400 mb-8 max-w-2xl">
              Systematic SEO and AEO strategies for VC-backed companies ready to invest in search as a core growth channel.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="/get-started/" variant="primary" size="lg">
                Get Started
              </Button>
              <Button href="/methodology/technical-seo/" variant="outline" size="lg">
                Explore Methodology
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          METRICS OVERVIEW
          Placeholder for key performance indicators
          ============================================ */}
      <section className="section-padding-sm border-b border-border">
        <div className="container-wide">
          <div className="grid-4">
            <MetricBlock
              label="Avg. Organic Growth"
              value="312"
              unit="%"
              delta="+24% vs industry"
              deltaType="positive"
            />
            <MetricBlock
              label="Client Retention"
              value="94"
              unit="%"
              delta="12-month average"
              deltaType="neutral"
            />
            <MetricBlock
              label="Time to Results"
              value="90"
              unit=" days"
              delta="First measurable lift"
              deltaType="neutral"
            />
            <MetricBlock
              label="AEO Visibility"
              value="4.2"
              unit="x"
              delta="AI Overview appearance"
              deltaType="positive"
            />
          </div>
        </div>
      </section>

      {/* ============================================
          VALUE PROPOSITION
          Why Entro - differentiation narrative
          ============================================ */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-6">
                The Rigor of Enterprise SEO. The Speed of a Focused Team.
              </h2>
              <div className="space-y-4 text-entro-gray-600 dark:text-entro-gray-400">
                <p>
                  We apply the same frameworks and systematization as top-tier SEO consultancies—but with a smaller team, higher-touch support, and faster iteration cycles.
                </p>
                <p>
                  Our focus on B2B SaaS and FinTech means deep vertical expertise, not generalist advice. We understand your buyers, your competitive landscape, and your growth constraints.
                </p>
              </div>

              {/* Internal Links - Contextual */}
              <InternalLinkPlaceholder
                title="Explore Our Approach"
                links={[
                  { label: 'Technical SEO Methodology', href: '/methodology/technical-seo/' },
                  { label: 'AEO Optimization Framework', href: '/methodology/aeo-optimization/' },
                  { label: 'Our Services', href: '/services/' },
                ]}
              />
            </div>
            <div>
              <ChartPlaceholder
                title="Organic Traffic Growth Over Time"
                type="area"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          CASE FRAMEWORK
          Confidential case study preview
          ============================================ */}
      <section className="section-padding bg-entro-gray-100 dark:bg-entro-charcoal">
        <div className="container-wide">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-4">
              Results That Compound
            </h2>
            <p className="text-entro-gray-600 dark:text-entro-gray-400 max-w-2xl">
              Our systematic approach delivers predictable, measurable growth. Here's a representative example of what we achieve for clients.
            </p>
          </div>

          <CaseFramework
            challenge="A Series B fintech platform was losing organic visibility to well-funded competitors despite a strong product. Technical issues blocked 40% of their most valuable pages from indexation."
            approach="Complete technical remediation in 30 days. Topic cluster strategy targeting high-CPC commercial queries. Systematic internal linking architecture."
            outcome="287% increase in organic traffic. 4.1x improvement in qualified demo requests. First page rankings for 23 high-value keywords."
            confidential={true}
          />

          {/* Internal Links */}
          <div className="mt-8">
            <InternalLinkPlaceholder
              title="See How We Work"
              links={[
                { label: 'FinTech Solutions', href: '/solutions/fintech/' },
                { label: 'B2B SaaS Solutions', href: '/solutions/b2b-saas/' },
                { label: 'About Entro', href: '/about/' },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ============================================
          AUDIT PREVIEW
          Future product wedge - SEO Readiness Score
          ============================================ */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-4">
              Know Where You Stand
            </h2>
            <p className="text-entro-gray-600 dark:text-entro-gray-400 max-w-2xl">
              Our SEO Readiness Assessment identifies the highest-impact opportunities for your organic growth.
            </p>
          </div>

          <AuditOutputPreview
            score={68}
            scoreLabel="SEO Readiness Score"
            findings={[
              { type: 'critical', message: 'Core Web Vitals failing on mobile' },
              { type: 'critical', message: 'Missing structured data on product pages' },
              { type: 'warning', message: 'Thin content on 34% of indexed pages' },
              { type: 'info', message: 'Internal linking opportunities identified' },
            ]}
            priorityActions={[
              'Remediate Core Web Vitals immediately',
              'Implement product schema markup',
              'Consolidate or enhance thin pages',
            ]}
          />
        </div>
      </section>

      {/* ============================================
          SOLUTIONS OVERVIEW
          Links to vertical pages
          ============================================ */}
      <section className="section-padding bg-entro-gray-100 dark:bg-entro-charcoal">
        <div className="container-wide">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-entro-black dark:text-white mb-4">
              Industry-Specific Expertise
            </h2>
            <p className="text-entro-gray-600 dark:text-entro-gray-400 max-w-2xl">
              We focus exclusively on B2B SaaS and FinTech. Deep vertical knowledge means faster results and more relevant strategies.
            </p>
          </div>

          <div className="grid-2">
            <Link
              href="/solutions/b2b-saas/"
              className="group p-8 bg-white dark:bg-entro-black border border-border rounded-lg hover:border-entro-green transition-colors"
            >
              <h3 className="text-xl font-semibold text-entro-black dark:text-white mb-2 group-hover:text-entro-green transition-colors">
                B2B SaaS
              </h3>
              <p className="text-entro-gray-600 dark:text-entro-gray-400 mb-4">
                SEO and AEO strategies for software companies targeting enterprise buyers.
              </p>
              <span className="text-entro-green font-medium">
                Learn more →
              </span>
            </Link>

            <Link
              href="/solutions/fintech/"
              className="group p-8 bg-white dark:bg-entro-black border border-border rounded-lg hover:border-entro-green transition-colors"
            >
              <h3 className="text-xl font-semibold text-entro-black dark:text-white mb-2 group-hover:text-entro-green transition-colors">
                FinTech
              </h3>
              <p className="text-entro-gray-600 dark:text-entro-gray-400 mb-4">
                Organic growth strategies for financial technology platforms and services.
              </p>
              <span className="text-entro-green font-medium">
                Learn more →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================
          CTA SECTION
          Pre-signup focused
          ============================================ */}
      <section className="section-padding">
        <div className="container-wide">
          <CTAPlaceholder variant="presignup" />
        </div>
      </section>
    </div>
  );
}
