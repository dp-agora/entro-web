/**
 * Placeholder Components
 * Modular scaffolding for future data injection
 * All components show illustrative (but clearly labeled) data
 */

import { ReactNode } from 'react';

// ============================================
// METRIC BLOCK
// Data shape: { label, value, delta, unit }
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
        positive: 'text-green-500',
        negative: 'text-red-500',
        neutral: 'text-entro-gray-500',
    };

    return (
        <div className="placeholder-block placeholder-metric" data-placeholder-type="metric">
            {illustrative && (
                <span className="absolute top-2 right-2 text-xs text-entro-gray-400 bg-entro-gray-100 dark:bg-entro-gray-800 px-2 py-1 rounded">
                    Illustrative
                </span>
            )}
            <div className="text-center">
                <p className="text-sm text-entro-gray-500 mb-1">{label}</p>
                <p className="text-4xl font-bold text-entro-black dark:text-entro-white">
                    {value}{unit}
                </p>
                <p className={`text-sm font-medium mt-1 ${deltaColors[deltaType]}`}>
                    {delta} vs. previous period
                </p>
            </div>
        </div>
    );
}

// ============================================
// CHART PLACEHOLDER
// Data shape: { timeSeriesData, annotations }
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
    return (
        <div className="placeholder-block placeholder-chart" data-placeholder-type="chart">
            {illustrative && (
                <span className="absolute top-2 right-2 text-xs text-entro-gray-400 bg-entro-gray-100 dark:bg-entro-gray-800 px-2 py-1 rounded">
                    Illustrative
                </span>
            )}
            <div className="text-center">
                <p className="text-sm text-entro-gray-500 mb-4">{title}</p>
                {/* Illustrative chart visualization */}
                <div className="flex items-end justify-center gap-2 h-40">
                    {[40, 55, 45, 70, 65, 85, 75, 90, 95, 88, 100, 105].map((height, i) => (
                        <div
                            key={i}
                            className="w-6 bg-gradient-to-t from-entro-green to-entro-green-light rounded-t opacity-70"
                            style={{ height: `${height}%` }}
                        />
                    ))}
                </div>
                <p className="text-xs text-entro-gray-400 mt-4">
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
                <span className="absolute top-2 right-2 text-xs text-entro-gray-400 bg-entro-gray-100 dark:bg-entro-gray-800 px-2 py-1 rounded">
                    Illustrative
                </span>
            )}
            <div>
                <p className="text-xs text-entro-gray-500 uppercase tracking-wider mb-2">
                    {context}
                </p>
                <p className="text-lg font-semibold text-entro-black dark:text-entro-white mb-4">
                    {metric}
                </p>
                <div className="flex items-center gap-4">
                    <div className="flex-1 text-center p-4 bg-entro-gray-100 dark:bg-entro-gray-900 rounded-lg">
                        <p className="text-xs text-entro-gray-500 mb-1">Before</p>
                        <p className="text-2xl font-bold text-entro-gray-600">{before}</p>
                    </div>
                    <div className="text-entro-green text-2xl">→</div>
                    <div className="flex-1 text-center p-4 bg-entro-green/10 rounded-lg border border-entro-green/20">
                        <p className="text-xs text-entro-gray-500 mb-1">After</p>
                        <p className="text-2xl font-bold text-entro-green">{after}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ============================================
// CASE FRAMEWORK SECTION
// Data shape: { challenge, approach, outcome, clientLogo? }
// Confidential variant for pre-logo state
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
            <div className="flex items-center justify-between mb-6">
                <div>
                    {confidential ? (
                        <span className="inline-flex items-center gap-2 text-sm text-entro-gray-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            Confidential Case Study
                        </span>
                    ) : (
                        <div className="h-8 w-24 bg-entro-gray-200 dark:bg-entro-gray-800 rounded" />
                    )}
                </div>
                {illustrative && (
                    <span className="text-xs text-entro-gray-400 bg-entro-gray-100 dark:bg-entro-gray-800 px-2 py-1 rounded">
                        Framework Preview
                    </span>
                )}
            </div>

            <div className="space-y-6">
                <div>
                    <h4 className="text-sm font-semibold text-entro-gray-500 uppercase tracking-wider mb-2">
                        Challenge
                    </h4>
                    <p className="text-entro-gray-700 dark:text-entro-gray-300">{challenge}</p>
                </div>
                <div>
                    <h4 className="text-sm font-semibold text-entro-gray-500 uppercase tracking-wider mb-2">
                        Approach
                    </h4>
                    <p className="text-entro-gray-700 dark:text-entro-gray-300">{approach}</p>
                </div>
                <div>
                    <h4 className="text-sm font-semibold text-entro-gray-500 uppercase tracking-wider mb-2">
                        Outcome
                    </h4>
                    <p className="text-entro-green font-medium">{outcome}</p>
                </div>
            </div>
        </div>
    );
}

// ============================================
// AUDIT OUTPUT PREVIEW
// Data shape: { score, findings[], priorityActions[] }
// Supports future product wedge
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
        critical: 'bg-red-500',
        warning: 'bg-yellow-500',
        info: 'bg-blue-500',
    };

    const scoreColor = score >= 80 ? 'text-green-500' : score >= 60 ? 'text-yellow-500' : 'text-red-500';

    return (
        <div className="placeholder-block" data-placeholder-type="audit output">
            {illustrative && (
                <span className="absolute top-2 right-2 text-xs text-entro-gray-400 bg-entro-gray-100 dark:bg-entro-gray-800 px-2 py-1 rounded">
                    Sample Output
                </span>
            )}

            <div className="grid md:grid-cols-3 gap-6">
                {/* Score */}
                <div className="text-center p-6 bg-entro-gray-100 dark:bg-entro-gray-900 rounded-lg">
                    <p className="text-sm text-entro-gray-500 mb-2">{scoreLabel}</p>
                    <p className={`text-5xl font-bold ${scoreColor}`}>{score}</p>
                    <p className="text-xs text-entro-gray-400 mt-2">out of 100</p>
                </div>

                {/* Findings */}
                <div>
                    <h4 className="text-sm font-semibold text-entro-gray-500 uppercase tracking-wider mb-3">
                        Key Findings
                    </h4>
                    <ul className="space-y-2">
                        {findings.map((finding, i) => (
                            <li key={i} className="flex items-start gap-2">
                                <span className={`w-2 h-2 rounded-full mt-1.5 ${typeColors[finding.type]}`} />
                                <span className="text-sm text-entro-gray-700 dark:text-entro-gray-300">
                                    {finding.message}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Priority Actions */}
                <div>
                    <h4 className="text-sm font-semibold text-entro-gray-500 uppercase tracking-wider mb-3">
                        Priority Actions
                    </h4>
                    <ol className="space-y-2">
                        {priorityActions.map((action, i) => (
                            <li key={i} className="flex items-start gap-2">
                                <span className="text-xs font-bold text-entro-green bg-entro-green/10 w-5 h-5 rounded-full flex items-center justify-center mt-0.5">
                                    {i + 1}
                                </span>
                                <span className="text-sm text-entro-gray-700 dark:text-entro-gray-300">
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
        <div className="internal-link-zone">
            <p className="text-sm font-semibold text-entro-gray-500 uppercase tracking-wider mb-3">
                {title}
            </p>
            <ul className="space-y-2">
                {links.map((link) => (
                    <li key={link.href}>
                        <a
                            href={link.href}
                            className="text-entro-green hover:text-entro-green-dark transition-colors text-sm font-medium"
                        >
                            → {link.label}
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
        <div className="placeholder-block placeholder-cta bg-entro-charcoal text-white" data-placeholder-type="cta">
            <div className="text-center py-8">
                <h3 className="text-2xl font-bold mb-2">{headline}</h3>
                <p className="text-entro-gray-400 mb-6 max-w-md mx-auto">{subheadline}</p>
                {variant === 'presignup' ? (
                    <form className="flex gap-2 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Email"
                            className="flex-1 px-4 py-3 bg-entro-gray-800 border border-entro-gray-700 rounded-lg text-white placeholder-entro-gray-500 focus:outline-none focus:ring-2 focus:ring-entro-green"
                        />
                        <input
                            type="text"
                            placeholder="Company"
                            className="flex-1 px-4 py-3 bg-entro-gray-800 border border-entro-gray-700 rounded-lg text-white placeholder-entro-gray-500 focus:outline-none focus:ring-2 focus:ring-entro-green"
                        />
                        <button
                            type="submit"
                            className="px-6 py-3 bg-entro-green text-white font-medium rounded-lg hover:bg-entro-green-dark transition-colors"
                        >
                            Join
                        </button>
                    </form>
                ) : (
                    <a
                        href="/get-started/"
                        className="inline-block px-8 py-4 bg-entro-green text-white font-medium rounded-lg hover:bg-entro-green-dark transition-colors"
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
            <div className="bg-entro-gray-100 dark:bg-entro-gray-900 border border-dashed border-entro-gray-300 dark:border-entro-gray-700 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-medium text-entro-gray-500 uppercase tracking-wider">
                        Content Area
                    </span>
                    <span className="text-xs text-entro-gray-400 bg-white dark:bg-entro-gray-800 px-2 py-1 rounded">
                        Target: {wordCountTarget} words
                    </span>
                </div>

                {Array.from({ length: sections }).map((_, i) => (
                    <div key={i} className="mb-6 last:mb-0">
                        <div className="h-6 bg-entro-gray-200 dark:bg-entro-gray-800 rounded w-2/3 mb-3" />
                        <div className="space-y-2">
                            <div className="h-4 bg-entro-gray-200 dark:bg-entro-gray-800 rounded w-full" />
                            <div className="h-4 bg-entro-gray-200 dark:bg-entro-gray-800 rounded w-full" />
                            <div className="h-4 bg-entro-gray-200 dark:bg-entro-gray-800 rounded w-5/6" />
                            <div className="h-4 bg-entro-gray-200 dark:bg-entro-gray-800 rounded w-4/5" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
