/**
 * Placeholder Components
 * Modular scaffolding for future data injection
 * Styled with Acumen palette - dark institutional aesthetic
 */

import { ReactNode } from 'react';

// ============================================
// METRIC BLOCK
// Data shape: { label, value, delta, unit }
// Key numbers in #92D051, muted greens for deltas
// ============================================

interface MetricBlockProps {
    label?: string;
    value?: string;
    delta?: string;
    deltaType?: 'positive' | 'negative' | 'neutral';
    unit?: string;
    illustrative?: boolean;
}

export function MetricBlock({
    label = 'Metric Label',
    value = '127%',
    delta = '+24%',
    deltaType = 'positive',
    unit = '',
    illustrative = true,
}: MetricBlockProps) {
    const deltaColors = {
        positive: 'text-entro-muted-green',
        negative: 'text-entro-error',
        neutral: 'text-entro-soft-green',
    };

    return (
        <div className="placeholder-block placeholder-metric" data-placeholder-type="metric">
            {illustrative && (
                <span className="absolute top-3 right-3 text-[10px] text-entro-soft-green/60 bg-entro-deep-green-light/50 px-2 py-0.5 rounded uppercase tracking-wider">
                    Illustrative
                </span>
            )}
            <div className="text-center">
                <p className="text-xs text-entro-soft-green uppercase tracking-wider mb-2">{label}</p>
                <p className="text-4xl font-bold text-entro-primary-action">
                    {value}{unit}
                </p>
                <p className={`text-sm mt-2 ${deltaColors[deltaType]}`}>
                    {delta}
                </p>
            </div>
        </div>
    );
}

// ============================================
// CHART PLACEHOLDER
// Data shape: { timeSeriesData, annotations }
// Uses palette colors, no grayscale
// ============================================

interface ChartPlaceholderProps {
    title?: string;
    type?: 'line' | 'bar' | 'area';
    illustrative?: boolean;
}

export function ChartPlaceholder({
    title = 'Performance Chart',
    type = 'line',
    illustrative = true,
}: ChartPlaceholderProps) {
    // Generate bars with palette colors
    const barHeights = [40, 55, 45, 70, 65, 85, 75, 90, 95, 88, 100, 105];

    return (
        <div className="placeholder-block placeholder-chart" data-placeholder-type="chart">
            {illustrative && (
                <span className="absolute top-3 right-3 text-[10px] text-entro-soft-green/60 bg-entro-deep-green-light/50 px-2 py-0.5 rounded uppercase tracking-wider">
                    Illustrative
                </span>
            )}
            <div className="text-center w-full">
                <p className="text-sm text-entro-soft-green mb-6">{title}</p>
                {/* Chart visualization with palette colors */}
                <div className="flex items-end justify-center gap-2 h-44 px-4">
                    {barHeights.map((height, i) => (
                        <div
                            key={i}
                            className="flex-1 max-w-8 rounded-t transition-all duration-300"
                            style={{
                                height: `${height}%`,
                                background: i >= barHeights.length - 3
                                    ? 'linear-gradient(180deg, #92D051 0%, #629A55 100%)'
                                    : 'linear-gradient(180deg, #629A55 0%, #2F412B 100%)',
                                opacity: 0.4 + (i / barHeights.length) * 0.6
                            }}
                        />
                    ))}
                </div>
                <p className="text-xs text-entro-soft-green/60 mt-6">
                    {type === 'line' ? 'Time series data' : 'Comparative analysis'}
                </p>
            </div>
        </div>
    );
}

// ============================================
// BEFORE/AFTER CARD
// Data shape: { metric, before, after, clientContext }
// ============================================

interface BeforeAfterCardProps {
    metric?: string;
    before?: string;
    after?: string;
    context?: string;
    illustrative?: boolean;
}

export function BeforeAfterCard({
    metric = 'Organic Traffic',
    before = '12K',
    after = '48K',
    context = 'B2B SaaS Client',
    illustrative = true,
}: BeforeAfterCardProps) {
    return (
        <div className="placeholder-block placeholder-case-study" data-placeholder-type="before/after">
            {illustrative && (
                <span className="absolute top-3 right-3 text-[10px] text-entro-soft-green/60 bg-entro-deep-green-light/50 px-2 py-0.5 rounded uppercase tracking-wider">
                    Illustrative
                </span>
            )}
            <div>
                <p className="text-xs text-entro-soft-green uppercase tracking-wider mb-2">
                    {context}
                </p>
                <p className="text-lg font-semibold text-entro-off-white mb-5">
                    {metric}
                </p>
                <div className="flex items-center gap-4">
                    <div className="flex-1 text-center p-4 bg-entro-deep-green-light/30 border border-entro-off-white/10 rounded-lg">
                        <p className="text-xs text-entro-soft-green mb-1">Before</p>
                        <p className="text-2xl font-bold text-entro-light-neutral/60">{before}</p>
                    </div>
                    <div className="text-entro-primary-action text-xl">→</div>
                    <div className="flex-1 text-center p-4 bg-entro-primary-action/10 border border-entro-primary-action/30 rounded-lg">
                        <p className="text-xs text-entro-soft-green mb-1">After</p>
                        <p className="text-2xl font-bold text-entro-primary-action">{after}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ============================================
// CASE FRAMEWORK SECTION
// Data shape: { challenge, approach, outcome, clientLogo? }
// ============================================

interface CaseFrameworkProps {
    challenge?: string;
    approach?: string;
    outcome?: string;
    confidential?: boolean;
    illustrative?: boolean;
}

export function CaseFramework({
    challenge = 'Declining organic visibility despite consistent content production. Technical debt preventing search engine access to key product pages.',
    approach = 'Comprehensive technical audit followed by systematic remediation. Topic cluster strategy aligned to high-intent commercial queries.',
    outcome = '4x organic traffic growth in 12 months. 340% increase in qualified demo requests from organic search.',
    confidential = true,
    illustrative = true,
}: CaseFrameworkProps) {
    return (
        <div className="placeholder-block" data-placeholder-type="case framework">
            <div className="flex items-center justify-between mb-8">
                <div>
                    {confidential ? (
                        <span className="inline-flex items-center gap-2 text-sm text-entro-soft-green">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            Confidential Case Study
                        </span>
                    ) : (
                        <div className="h-8 w-24 bg-entro-light-neutral/10 rounded" />
                    )}
                </div>
                {illustrative && (
                    <span className="text-[10px] text-entro-soft-green/60 bg-entro-deep-green-light/50 px-2 py-0.5 rounded uppercase tracking-wider">
                        Framework Preview
                    </span>
                )}
            </div>

            <div className="space-y-8">
                <div>
                    <h4 className="text-xs font-semibold text-entro-soft-green uppercase tracking-wider mb-3">
                        Challenge
                    </h4>
                    <p className="text-entro-light-neutral/80 leading-relaxed">{challenge}</p>
                </div>
                <div>
                    <h4 className="text-xs font-semibold text-entro-soft-green uppercase tracking-wider mb-3">
                        Approach
                    </h4>
                    <p className="text-entro-light-neutral/80 leading-relaxed">{approach}</p>
                </div>
                <div>
                    <h4 className="text-xs font-semibold text-entro-soft-green uppercase tracking-wider mb-3">
                        Outcome
                    </h4>
                    <p className="text-entro-primary-action font-medium leading-relaxed">{outcome}</p>
                </div>
            </div>
        </div>
    );
}

// ============================================
// AUDIT OUTPUT PREVIEW
// Data shape: { score, findings[], priorityActions[] }
// ============================================

interface AuditFinding {
    type: 'critical' | 'warning' | 'info';
    message: string;
}

interface AuditOutputPreviewProps {
    score?: number;
    scoreLabel?: string;
    findings?: AuditFinding[];
    priorityActions?: string[];
    illustrative?: boolean;
}

export function AuditOutputPreview({
    score = 72,
    scoreLabel = 'SEO Readiness Score',
    findings = [
        { type: 'critical', message: 'Missing H1 tags on 12 pages' },
        { type: 'warning', message: 'Slow LCP on mobile devices' },
        { type: 'info', message: 'Schema markup incomplete' },
    ],
    priorityActions = [
        'Fix critical H1 issues immediately',
        'Optimize Core Web Vitals',
        'Implement complete schema markup',
    ],
    illustrative = true,
}: AuditOutputPreviewProps) {
    const typeColors = {
        critical: 'bg-entro-error',
        warning: 'bg-entro-warning',
        info: 'bg-entro-blue',
    };

    const scoreColor = score >= 80 ? 'text-entro-primary-action' : score >= 60 ? 'text-entro-warning' : 'text-entro-error';

    return (
        <div className="placeholder-block" data-placeholder-type="audit output">
            {illustrative && (
                <span className="absolute top-3 right-3 text-[10px] text-entro-soft-green/60 bg-entro-deep-green-light/50 px-2 py-0.5 rounded uppercase tracking-wider">
                    Sample Output
                </span>
            )}

            <div className="grid md:grid-cols-3 gap-8">
                {/* Score */}
                <div className="text-center p-8 bg-entro-deep-green-light/30 border border-entro-off-white/10 rounded-xl">
                    <p className="text-xs text-entro-soft-green uppercase tracking-wider mb-3">{scoreLabel}</p>
                    <p className={`text-6xl font-bold ${scoreColor}`}>{score}</p>
                    <p className="text-xs text-entro-soft-green/60 mt-2">out of 100</p>
                </div>

                {/* Findings */}
                <div>
                    <h4 className="text-xs font-semibold text-entro-soft-green uppercase tracking-wider mb-4">
                        Key Findings
                    </h4>
                    <ul className="space-y-3">
                        {findings.map((finding, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <span className={`w-2 h-2 rounded-full mt-1.5 ${typeColors[finding.type]}`} />
                                <span className="text-sm text-entro-light-neutral/80">
                                    {finding.message}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Priority Actions */}
                <div>
                    <h4 className="text-xs font-semibold text-entro-soft-green uppercase tracking-wider mb-4">
                        Priority Actions
                    </h4>
                    <ol className="space-y-3">
                        {priorityActions.map((action, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <span className="text-xs font-bold text-entro-deep-green bg-entro-primary-action w-5 h-5 rounded-full flex items-center justify-center mt-0.5 shrink-0">
                                    {i + 1}
                                </span>
                                <span className="text-sm text-entro-light-neutral/80">
                                    {action}
                                </span>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </div>
    );
}

// ============================================
// INTERNAL LINK PLACEHOLDER
// Visual indicator for required internal links
// ============================================

interface InternalLinkPlaceholderProps {
    links?: Array<{ label: string; href: string }>;
    title?: string;
}

export function InternalLinkPlaceholder({
    title = 'Related Content',
    links = [
        { label: 'Technical SEO Methodology', href: '/methodology/technical-seo/' },
        { label: 'AEO Optimization', href: '/methodology/aeo-optimization/' },
        { label: 'B2B SaaS Solutions', href: '/solutions/b2b-saas/' },
    ],
}: InternalLinkPlaceholderProps) {
    return (
        <div className="internal-link-zone py-4">
            <p className="text-xs font-semibold text-entro-soft-green uppercase tracking-wider mb-4">
                {title}
            </p>
            <ul className="space-y-2.5">
                {links.map((link) => (
                    <li key={link.href}>
                        <a
                            href={link.href}
                            className="text-entro-primary-action hover:text-entro-soft-green transition-colors duration-200 text-sm font-medium inline-flex items-center gap-2"
                        >
                            <span className="text-entro-muted-green">→</span>
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// ============================================
// CTA PLACEHOLDER
// Pre-signup or Discovery Call CTA blocks
// ============================================

interface CTAPlaceholderProps {
    variant?: 'presignup' | 'discovery';
    headline?: string;
    subheadline?: string;
}

export function CTAPlaceholder({
    variant = 'presignup',
    headline = variant === 'presignup'
        ? 'Get Early Access'
        : 'Ready to Accelerate Growth?',
    subheadline = variant === 'presignup'
        ? 'Join the waitlist for tools, benchmarks, and methodology content.'
        : 'Book a discovery call to discuss your organic growth strategy.',
}: CTAPlaceholderProps) {
    return (
        <div className="bg-entro-light-neutral rounded-2xl p-12" data-placeholder-type="cta">
            <div className="text-center">
                <h3 className="text-3xl font-bold text-entro-deep-green mb-3">{headline}</h3>
                <p className="text-entro-deep-green/70 mb-8 max-w-md mx-auto">{subheadline}</p>
                {variant === 'presignup' ? (
                    <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                        <input
                            type="email"
                            placeholder="Work email"
                            className="flex-1 px-5 py-3.5 bg-white border border-entro-deep-green/20 rounded-lg text-entro-deep-green placeholder-entro-deep-green/40 focus:outline-none focus:ring-2 focus:ring-entro-primary-action focus:border-transparent"
                        />
                        <input
                            type="text"
                            placeholder="Company"
                            className="flex-1 px-5 py-3.5 bg-white border border-entro-deep-green/20 rounded-lg text-entro-deep-green placeholder-entro-deep-green/40 focus:outline-none focus:ring-2 focus:ring-entro-primary-action focus:border-transparent"
                        />
                        <button
                            type="submit"
                            className="px-8 py-3.5 bg-entro-primary-action text-entro-deep-green font-semibold rounded-lg hover:bg-[#a3dc6a] transition-colors duration-200"
                        >
                            Join
                        </button>
                    </form>
                ) : (
                    <a
                        href="/get-started/"
                        className="inline-block px-10 py-4 bg-entro-primary-action text-entro-deep-green font-semibold rounded-lg hover:bg-[#a3dc6a] transition-colors duration-200"
                    >
                        Book a Discovery Call
                    </a>
                )}
            </div>
        </div>
    );
}

// ============================================
// CONTENT PLACEHOLDER
// For 800-1500 word content areas
// ============================================

interface ContentPlaceholderProps {
    wordCountTarget?: number;
    sections?: number;
}

export function ContentPlaceholder({
    wordCountTarget = 1200,
    sections = 4,
}: ContentPlaceholderProps) {
    return (
        <div className="space-y-8">
            <div className="bg-entro-deep-green-light/20 border border-dashed border-entro-off-white/15 rounded-xl p-8">
                <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-medium text-entro-soft-green uppercase tracking-wider">
                        Content Area
                    </span>
                    <span className="text-xs text-entro-soft-green/60 bg-entro-deep-green-light/40 px-3 py-1 rounded-full">
                        Target: {wordCountTarget} words
                    </span>
                </div>

                {Array.from({ length: sections }).map((_, i) => (
                    <div key={i} className="mb-8 last:mb-0">
                        <div className="h-6 bg-entro-off-white/10 rounded w-2/3 mb-4" />
                        <div className="space-y-2.5">
                            <div className="h-4 bg-entro-off-white/8 rounded w-full" />
                            <div className="h-4 bg-entro-off-white/8 rounded w-full" />
                            <div className="h-4 bg-entro-off-white/8 rounded w-5/6" />
                            <div className="h-4 bg-entro-off-white/8 rounded w-4/5" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
