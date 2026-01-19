/**
 * HOMEPAGE
 * Route: /
 * 
 * Purpose: Positioning + trust signals + funnel entry
 * Primary CTA: Pre-signup (Email + Company)
 * Secondary CTA: Explore Methodology
 * 
 * Dark institutional aesthetic with Acumen palette
 * Sectional contrast using light panels on dark background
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
} from '@/components/placeholders';

export const metadata: Metadata = {
  title: 'Enterprise SEO & AEO Growth | Entro',
  description: 'Data-driven, enterprise-grade organic growth for VC-backed companies. Systematic SEO and AEO strategies that deliver measurable results.',
};

export default function HomePage() {
  return (
    <div>
      {/* ============================================
          HERO SECTION - Dark background, reduced padding
          ============================================ */}
      <section className="section-hero bg-entro-deep-green">
        <div className="container-wide">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-entro-off-white mb-6 leading-[1.1]">
              Enterprise-Grade Organic Growth
            </h1>
            <p className="text-xl text-entro-light-neutral/80 mb-10 max-w-2xl leading-relaxed">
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
          METRICS OVERVIEW - Subtle dark section
          ============================================ */}
      <section className="section-padding-sm bg-entro-deep-green-dark border-y border-entro-off-white/10">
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
          VALUE PROPOSITION - Dark with contrast
          ============================================ */}
      <section className="section-padding bg-entro-deep-green">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-entro-off-white mb-6 leading-tight">
                The Rigor of Enterprise SEO. The Speed of a Focused Team.
              </h2>
              <div className="space-y-5 text-entro-light-neutral/80 leading-relaxed">
                <p>
                  We apply the same frameworks and systematization as top-tier SEO consultancies—but with a smaller team, higher-touch support, and faster iteration cycles.
                </p>
                <p>
                  Our focus on B2B SaaS and FinTech means deep vertical expertise, not generalist advice. We understand your buyers, your competitive landscape, and your growth constraints.
                </p>
              </div>

              {/* Internal Links - Contextual */}
              <div className="mt-8">
                <InternalLinkPlaceholder
                  title="Explore Our Approach"
                  links={[
                    { label: 'Technical SEO Methodology', href: '/methodology/technical-seo/' },
                    { label: 'AEO Optimization Framework', href: '/methodology/aeo-optimization/' },
                    { label: 'Our Services', href: '/services/' },
                  ]}
                />
              </div>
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
          FOCUS AREAS - Light section for contrast
          ============================================ */}
      <section className="section-padding bg-entro-light-neutral">
        <div className="container-wide">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-entro-deep-green mb-4">
              What We Do
            </h2>
            <p className="text-entro-deep-green/70 max-w-2xl leading-relaxed">
              Two complementary disciplines that drive sustainable organic growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Link
              href="/methodology/technical-seo/"
              className="group p-8 bg-entro-off-white border border-entro-deep-green/10 rounded-xl hover:border-entro-muted-green/50 hover:shadow-lg transition-all duration-200"
            >
              <h3 className="text-xl font-semibold text-entro-deep-green mb-3 group-hover:text-entro-muted-green transition-colors">
                Technical SEO
              </h3>
              <p className="text-entro-deep-green/70 mb-4 leading-relaxed">
                Complete technical foundation: crawlability, indexation, Core Web Vitals, and site architecture.
              </p>
              <span className="internal-link text-sm">View methodology →</span>
            </Link>

            <Link
              href="/methodology/aeo-optimization/"
              className="group p-8 bg-entro-off-white border border-entro-deep-green/10 rounded-xl hover:border-entro-muted-green/50 hover:shadow-lg transition-all duration-200"
            >
              <h3 className="text-xl font-semibold text-entro-deep-green mb-3 group-hover:text-entro-muted-green transition-colors">
                AEO Optimization
              </h3>
              <p className="text-entro-deep-green/70 mb-4 leading-relaxed">
                AI Overview visibility, featured snippets, and structured data for the AI-first search era.
              </p>
              <span className="internal-link text-sm">View methodology →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================
          CASE FRAMEWORK - Dark section
          ============================================ */}
      <section className="section-padding bg-entro-deep-green">
        <div className="container-wide">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-entro-off-white mb-4">
              Results That Compound
            </h2>
            <p className="text-entro-light-neutral/80 max-w-2xl leading-relaxed">
              Our systematic approach delivers predictable, measurable growth. Here's a representative example of what we achieve for clients.
            </p>
          </div>

          {/* Case study card */}
          <div className="bg-entro-deep-green-light/40 border border-entro-off-white/15 rounded-xl p-8">
            <CaseFramework
              challenge="A Series B fintech platform was losing organic visibility to well-funded competitors despite a strong product. Technical issues blocked 40% of their most valuable pages from indexation."
              approach="Complete technical remediation in 30 days. Topic cluster strategy targeting high-CPC commercial queries. Systematic internal linking architecture."
              outcome="287% increase in organic traffic. 4.1x improvement in qualified demo requests. First page rankings for 23 high-value keywords."
              confidential={true}
            />
          </div>

          {/* Internal Links */}
          <div className="mt-10 flex flex-wrap gap-6">
            <Link
              href="/solutions/fintech/"
              className="internal-link-light"
            >
              → FinTech Solutions
            </Link>
            <Link
              href="/solutions/b2b-saas/"
              className="internal-link-light"
            >
              → B2B SaaS Solutions
            </Link>
            <Link
              href="/about/"
              className="internal-link-light"
            >
              → About Entro
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================
          AUDIT PREVIEW - Dark section
          ============================================ */}
      <section className="section-padding bg-entro-deep-green">
        <div className="container-wide">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-entro-off-white mb-4">
              Know Where You Stand
            </h2>
            <p className="text-entro-light-neutral/80 max-w-2xl leading-relaxed">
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
          SOLUTIONS OVERVIEW - Darker section
          ============================================ */}
      <section className="section-padding bg-entro-deep-green-dark">
        <div className="container-wide">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-entro-off-white mb-4">
              Industry-Specific Expertise
            </h2>
            <p className="text-entro-light-neutral/80 max-w-2xl leading-relaxed">
              We focus exclusively on B2B SaaS and FinTech. Deep vertical knowledge means faster results and more relevant strategies.
            </p>
          </div>

          <div className="grid-2">
            <Link
              href="/solutions/b2b-saas/"
              className="group card"
            >
              <h3 className="text-xl font-semibold text-entro-off-white mb-3 group-hover:text-entro-primary-action transition-colors">
                B2B SaaS
              </h3>
              <p className="text-entro-light-neutral/70 mb-5 leading-relaxed">
                SEO and AEO strategies for software companies targeting enterprise buyers.
              </p>
              <span className="text-entro-primary-action font-medium text-sm">
                Learn more →
              </span>
            </Link>

            <Link
              href="/solutions/fintech/"
              className="group card"
            >
              <h3 className="text-xl font-semibold text-entro-off-white mb-3 group-hover:text-entro-primary-action transition-colors">
                FinTech
              </h3>
              <p className="text-entro-light-neutral/70 mb-5 leading-relaxed">
                Organic growth strategies for financial technology platforms and services.
              </p>
              <span className="text-entro-primary-action font-medium text-sm">
                Learn more →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================
          CTA SECTION - Light panel
          ============================================ */}
      <section className="section-padding bg-entro-deep-green">
        <div className="container-wide">
          <CTAPlaceholder variant="presignup" />
        </div>
      </section>
    </div>
  );
}
