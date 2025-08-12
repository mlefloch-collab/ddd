import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ReportChart } from '@/components/ui/report-chart';
import { ReportMetricCard } from '@/components/ui/report-metric-card';
import { ReportSectionCard } from '@/components/ui/report-section-card';
import { PRESCREENING_FIELDS, PRESCREENING_SECTIONS } from '@/config/prescreeningFields';
import { 
  TrendingUp, 
  Users, 
  MapPin, 
  Building, 
  DollarSign,
  Target,
  Calendar,
  Award,
  AlertTriangle,
  CheckCircle,
  Edit3
} from 'lucide-react';

interface EnhancedReportPreviewProps {
  formData: any;
  onFieldClick: (fieldName: string) => void;
}

export const EnhancedReportPreview: React.FC<EnhancedReportPreviewProps> = ({
  formData,
  onFieldClick
}) => {
  // Track if we've pre-populated data to avoid duplicate events
  const [prePopulatedFields, setPrePopulatedFields] = React.useState<Set<string>>(new Set());
  const formatCurrency = (value: number) => {
    if (!value) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    if (!value) return 'N/A';
    return `${value}%`;
  };

  // Normalize list-like fields that may be string, array, or structured objects
  const toList = (val: any): string[] => {
    if (!val) return [];
    if (Array.isArray(val)) return val
      .map((item) => {
        if (typeof item === 'string') return item;
        if (item && typeof item === 'object') return (item.text ?? item.value ?? '').toString();
        return String(item ?? '');
      })
      .map((s) => s.replace(/^•\s*/, '').trim())
      .filter((s) => s.length > 0);
    if (typeof val === 'string') return val
      .split('\n')
      .map((s) => s.replace(/^•\s*/, '').trim())
      .filter(Boolean);
    return [];
  };

  // Sentiment helpers and badge for AI Insights
  type Sentiment = 'positive' | 'neutral' | 'negative';
  const SentimentBadge: React.FC<{ sentiment: Sentiment }> = ({ sentiment }) => {
    const map = {
      positive: { label: 'Positive', dot: 'bg-green-500', text: 'text-green-700', border: 'border-green-200' },
      neutral: { label: 'Neutral', dot: 'bg-slate-400', text: 'text-slate-700', border: 'border-slate-200' },
      negative: { label: 'Negative', dot: 'bg-red-500', text: 'text-red-700', border: 'border-red-200' },
    } as const;
    const m = map[sentiment];
    return (
      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs border transform -translate-x-[32px] ${m.border} ${m.text}`}>
        <span className={`h-2 w-2 rounded-full ${m.dot}`} />
        {m.label}
      </span>
    );
  };
  const toNumber = (v: any): number => {
    if (v === null || v === undefined) return NaN;
    const n = parseFloat(String(v).replace(/[^0-9.-]/g, ''));
    return isNaN(n) ? NaN : n;
  };
  const computeFundStrategySentiment = (): Sentiment => {
    const inv = toNumber(formData.investingPeriod ?? formData.investmentPeriod);
    const term = toNumber(formData.fundTerm);
    const score = (inv ? 1 : 0) + (term ? 1 : 0);
    return score >= 2 ? 'positive' : score === 1 ? 'neutral' : 'neutral';
  };
  const computeFeeStructureSentiment = (): Sentiment => {
    const mgmt = toNumber(formData.managementFee);
    const carry = toNumber(formData.carriedInterest);
    const gp = toNumber(formData.gpInvestmentPercent ?? formData.gpCommitmentPercent);
    let score = 0;
    if (!isNaN(mgmt) && mgmt <= 2) score++;
    if (!isNaN(carry) && carry <= 20) score++;
    if (!isNaN(gp) && gp >= 2) score++;
    return score >= 2 ? 'positive' : score === 1 ? 'neutral' : 'negative';
  };
  const computeTrackRecordSentiment = (): Sentiment => {
    const moic = toNumber(formData.grossMOICFlagshipFunds ?? formData.grossMoicAcrossFunds);
    const loss = toNumber(formData.lossRatio);
    let score = 0;
    if (!isNaN(moic) && moic >= 2) score++;
    if (!isNaN(loss) && loss <= 20) score++;
    return score >= 2 ? 'positive' : score === 1 ? 'neutral' : 'negative';
  };
  const computePortfolioSentiment = (): Sentiment => {
    const num = toNumber(formData.numberOfActiveCompanies ?? formData.numberOfActivePortfolioCompanies);
    const sectorsStr = formData.sectorsInPortfolio ?? formData.sectorsInCurrentPortfolio;
    const sectors = Array.isArray(sectorsStr) ? sectorsStr.length : (typeof sectorsStr === 'string' ? sectorsStr.split(',').filter(Boolean).length : 0);
    let score = 0;
    if (!isNaN(num) && num >= 10) score++;
    if (sectors >= 3) score++;
    return score >= 2 ? 'positive' : score === 1 ? 'neutral' : 'neutral';
  };
  const computeMeritsSentiment = (): Sentiment => {
    const n = (toList(formData.keyMerits) || []).length;
    return n >= 4 ? 'positive' : n >= 2 ? 'neutral' : 'negative';
  };
  const computeRisksSentiment = (): Sentiment => {
    const n = (toList(formData.keyRisks) || []).length;
    return n >= 3 ? 'negative' : 'neutral';
  };
  const computeFinancialOverviewSentiment = (): Sentiment => {
    const irrNet = toNumber(formData.targetIRRNetFrom ?? formData.targetIrrNetFrom);
    const moicNet = toNumber(formData.targetMOICNetFrom ?? formData.targetMoicNetFrom);
    let score = 0;
    if (!isNaN(irrNet) && irrNet >= 15) score++;
    if (!isNaN(moicNet) && moicNet >= 1.8) score++;
    return score >= 2 ? 'positive' : score === 1 ? 'neutral' : 'neutral';
  };
  const computeTeamOverviewSentiment = (): Sentiment => {
    const hasTeamInfo = formData.managementTeamOverview && formData.managementTeamOverview.length > 50;
    const hasExpertise = formData.keyPartnersExpertise && formData.keyPartnersExpertise.length > 20;
    const hasAchievements = formData.notableAchievements && formData.notableAchievements.length > 20;
    let score = 0;
    if (hasTeamInfo) score++;
    if (hasExpertise) score++;
    if (hasAchievements) score++;
    return score >= 3 ? 'positive' : score >= 2 ? 'neutral' : 'negative';
  };

  // Strategic Fit helpers
  const INVESTMENT_TARGETS = [
    { id: 'IT-2025-001', name: 'European Growth Equity' },
    { id: 'IT-2025-002', name: 'Asia-Pacific Technology Growth' },
    { id: 'IT-2025-003', name: 'Emerging Market Opportunities' },
    { id: 'IT-2025-004', name: 'Infrastructure Transformation' },
    { id: 'IT-2025-005', name: 'Healthcare Innovation Fund' },
    { id: 'IT-2025-006', name: 'Global Healthcare Technology Growth' },
  ];
  const getTargetName = (id: string) => INVESTMENT_TARGETS.find(t => t.id === id)?.name || id;
  const getStrategicFitAssessment = (targetId: string): string => {
    const assessments: Record<string, string> = {
      'IT-2025-001': 'Strong alignment with European Growth Equity strategy. The Nordic Healthcare Platform represents an ideal fit with our thesis of investing in market-leading digital transformation companies in the European healthcare sector. High growth potential (35% revenue growth), strong market position (35% market share), and expansion opportunities align perfectly with our 15-20% IRR target and growth equity mandate.',
      'IT-2025-004': 'Excellent strategic fit for Infrastructure Transformation theme. This digital healthcare infrastructure investment aligns with our focus on essential digital services with predictable revenue streams. The platform serves critical healthcare infrastructure with high switching costs and network effects, matching our infrastructure investment criteria and target returns.',
      'IT-2025-005': 'Perfect match for Healthcare Innovation Fund focus. Nordic Healthcare Platform exemplifies our investment thesis in healthcare technology companies driving digital transformation. Strong AI/ML capabilities, proven management team, and clear value creation opportunities align with our healthcare innovation mandate and return expectations.',
      'default': 'Please select an investment target to assess strategic fit with this opportunity.'
    };
    return assessments[targetId] || assessments['default'];
  };
  const getQualitativeRating = (targetId: string): string => {
    const ratings: Record<string, string> = {
      'IT-2025-001': 'Excellent',
      'IT-2025-004': 'Very Good', 
      'IT-2025-005': 'Excellent',
      'default': 'TBD'
    };
    return ratings[targetId] || ratings['default'];
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white p-8">
        <div className="absolute inset-0 bg-opacity-30"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 
                className="text-4xl font-bold mb-2 cursor-pointer hover:bg-white/10 rounded px-2 py-1 transition-colors"
                onClick={() => onFieldClick('title')}
                title="Click to edit title"
              >
                {formData.title || formData.opportunityName || 'Investment Opportunity'}
              </h1>
              <p className="text-xl opacity-90">Pre-Screening Analysis Report</p>
            </div>
            <div className="text-right">
              <Badge 
                variant="secondary" 
                className="mb-2 text-blue-900 bg-white/20 cursor-pointer hover:bg-white/30 transition-colors"
                onClick={() => onFieldClick('prescreeningRecordType')}
                title="Click to edit asset class"
              >
                {formData.prescreeningRecordType || formData.assetClass || 'Private Equity'}
              </Badge>
              <p className="text-sm opacity-75">Generated: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
          
          {/* Key Metrics Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div 
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center cursor-pointer hover:bg-white/20 transition-colors"
              onClick={() => onFieldClick('fundSize')}
              title="Click to edit fund size"
            >
              <DollarSign className="h-6 w-6 mx-auto mb-2 opacity-75" />
              <p className="text-2xl font-bold">{formatCurrency(formData.fundSize)}</p>
              <p className="text-xs opacity-75">Fund Size</p>
            </div>
            <div 
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center cursor-pointer hover:bg-white/20 transition-colors"
              onClick={() => onFieldClick('targetIRRNet')}
              title="Click to edit target IRR"
            >
              <TrendingUp className="h-6 w-6 mx-auto mb-2 opacity-75" />
              <p className="text-2xl font-bold">{formatPercentage(formData.targetIRRNetFrom || formData.targetIrrNetFrom)}</p>
              <p className="text-xs opacity-75">Target IRR</p>
            </div>
            <div 
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center cursor-pointer hover:bg-white/20 transition-colors"
              onClick={() => onFieldClick('fundTerm')}
              title="Click to edit fund term"
            >
              <Calendar className="h-6 w-6 mx-auto mb-2 opacity-75" />
              <p className="text-2xl font-bold">{formData.fundTerm || 'N/A'}</p>
              <p className="text-xs opacity-75">Fund Term (Years)</p>
            </div>
            <div 
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center cursor-pointer hover:bg-white/20 transition-colors"
              onClick={() => onFieldClick('numberOfAcquisitions')}
              title="Click to edit number of acquisitions"
            >
              <Target className="h-6 w-6 mx-auto mb-2 opacity-75" />
              <p className="text-2xl font-bold">{formData.numberOfAcquisitions || 'N/A'}</p>
              <p className="text-xs opacity-75">Portfolio Companies</p>
            </div>
          </div>
        </div>
      </div>

      {/* Executive Summary */}
      <ReportSectionCard 
        title="Executive Summary" 
        badge="Key Highlights & Strategic Fit"
        onEdit={() => onFieldClick('opportunityDescription')}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div 
              className="text-gray-700 leading-relaxed prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: formData.opportunityDescription || 'No description available' }}
            />
            
            {/* Strategic Fit Assessment integrated */}
            <div className="space-y-4">
              <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">Strategic Fit Assessment</h4>
                    <button
                      onClick={(e) => { e.stopPropagation(); onFieldClick('strategicFit'); }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-100 rounded"
                      aria-label="Edit Strategic Fit"
                    >
                      <Edit3 className="h-3 w-3 text-blue-600" />
                    </button>
                  </div>
                  <div 
                    className="text-sm text-gray-600 prose prose-sm max-w-none"
                  >
                    {(formData.investmentTargets || []).length > 0 ? (
                      <div className="space-y-2">
                        <p>This opportunity aligns with the following investment targets:</p>
                        {(formData.investmentTargets as string[]).map((id: string, index: number) => (
                          <div key={id} className="flex items-center space-x-2">
                            <Badge 
                              variant="outline" 
                              className={`cursor-pointer hover:bg-gray-50 transition-colors ${
                                getQualitativeRating(id) === 'Excellent' ? 'border-green-500 text-green-700 hover:bg-green-50' :
                                getQualitativeRating(id) === 'Very Good' ? 'border-blue-500 text-blue-700 hover:bg-blue-50' :
                                getQualitativeRating(id) === 'Good' ? 'border-amber-500 text-amber-700 hover:bg-amber-50' :
                                'border-gray-400 text-gray-600 hover:bg-gray-50'
                              }`}
                              onClick={() => onFieldClick('investmentTargets')}
                              title="Click to edit investment targets"
                            >
                              {getTargetName(id)} - {getQualitativeRating(id)}
                            </Badge>
                          </div>
                        ))}
                        <div className="mt-2">
                          <div dangerouslySetInnerHTML={{ __html: formData.strategicFit || 'Detailed strategic alignment assessment pending based on selected targets.' }} />
                        </div>
                      </div>
                    ) : (
                      <p>Please select investment targets to see strategic alignment assessment.</p>
                    )}
                  </div>
                </div>
              </div>


              {/* Fit Assessment Details */}
              {(formData.investmentTargets || []).length > 0 && (
                <div className="space-y-3">
                  {(formData.investmentTargets as string[]).map((id: string) => (
                    <div key={id} className="border rounded-lg p-3 bg-white">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium text-sm text-muted-foreground">Target: {getTargetName(id)}</h5>
                        <Badge 
                          variant="secondary" 
                          className={`cursor-pointer hover:opacity-80 transition-opacity ${
                            getQualitativeRating(id) === 'Excellent' ? 'bg-green-100 text-green-800' :
                            getQualitativeRating(id) === 'Very Good' ? 'bg-blue-100 text-blue-800' :
                            getQualitativeRating(id) === 'Good' ? 'bg-amber-100 text-amber-800' :
                            'bg-gray-100 text-gray-800'
                          }`}
                          onClick={() => {
                            const currentRating = getQualitativeRating(id);
                            if (!formData.strategicFitRating) {
                              // Set current displayed value as default
                              const event = new CustomEvent('setFieldValue', { 
                                detail: { fieldName: 'strategicFitRating', value: currentRating } 
                              });
                              window.dispatchEvent(event);
                            }
                            onFieldClick('strategicFitRating');
                          }}
                          title="Click to edit assessment rating"
                        >
                          {getQualitativeRating(id)}
                        </Badge>
                      </div>
                      <p 
                        className="text-sm text-slate-700 cursor-pointer hover:bg-muted/10 rounded p-1 -m-1 transition-colors"
                        onClick={() => {
                          const currentAssessment = getStrategicFitAssessment(id);
                          if (!formData.strategicFitAssessment) {
                            // Set current displayed value as default
                            const event = new CustomEvent('setFieldValue', { 
                              detail: { fieldName: 'strategicFitAssessment', value: currentAssessment } 
                            });
                            window.dispatchEvent(event);
                          }
                          onFieldClick('strategicFitAssessment');
                        }}
                        title="Click to edit assessment text"
                      >
                        {getStrategicFitAssessment(id)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="space-y-4">
            <ReportMetricCard
              title="Investment Stage"
              value={formData.stageOfInvestment || 'TBD'}
              onClick={() => onFieldClick('stageOfInvestment')}
            />
            <ReportMetricCard
              title="Sector Focus"
              value={formData.sector || 'Multi-Sector'}
              onClick={() => onFieldClick('sector')}
            />
          </div>
        </div>
      </ReportSectionCard>

      {/* Financial Overview */}
      <ReportSectionCard 
        title="Financial Overview" 
        badge="Performance Targets"
        onEdit={() => onFieldClick('targetIrrGrossFrom')}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 
              className="font-medium text-gray-900 mb-4 cursor-pointer hover:text-primary transition-colors p-2 hover:bg-muted/20 rounded"
              onClick={() => onFieldClick('performanceTargetsSection')}
              title="Click to edit performance targets section"
            >
              Return Targets
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <ReportMetricCard
                title="Gross IRR"
                value={`${formData.targetIrrGrossFrom || formData.targetIRRGrossFrom || 0}% - ${formData.targetIrrGrossTo || formData.targetIRRGrossTo || 0}%`}
                onClick={() => onFieldClick('targetIRRGross')}
              />
              <ReportMetricCard
                title="Net IRR"
                value={`${formData.targetIrrNetFrom || formData.targetIRRNetFrom || 0}% - ${formData.targetIrrNetTo || formData.targetIRRNetTo || 0}%`}
                onClick={() => onFieldClick('targetIRRNet')}
              />
              <ReportMetricCard
                title="Gross MOIC"
                value={`${formData.targetMoicGrossFrom || formData.targetMOICGrossFrom || 0}x - ${formData.targetMoicGrossTo || formData.targetMOICGrossTo || 0}x`}
                onClick={() => onFieldClick('targetMOICGross')}
              />
              <ReportMetricCard
                title="Net MOIC"
                value={`${formData.targetMoicNetFrom || formData.targetMOICNetFrom || 0}x - ${formData.targetMoicNetTo || formData.targetMOICNetTo || 0}x`}
                onClick={() => onFieldClick('targetMOICNet')}
              />
            </div>
          </div>
          <div>
            <h4 
              className="font-medium text-gray-900 mb-4 cursor-pointer hover:text-primary transition-colors p-2 hover:bg-muted/20 rounded"
              onClick={() => onFieldClick('performanceScenario')}
              title="Click to edit performance scenarios chart"
            >
              Performance Scenarios
            </h4>
            <div 
              className="cursor-pointer hover:bg-muted/10 rounded-lg transition-colors p-2"
              onClick={() => onFieldClick('performanceScenario')}
              title="Click to edit performance chart"
            >
              <ReportChart 
                title="TVPI Scenarios" 
                type={formData.performanceScenario?.type || 'bar'}
                data={formData.performanceScenario?.data ? 
                  formData.performanceScenario.data.map((item: any) => ({
                    name: item.name,
                    value: formData.performanceScenario.series?.[0] ? item[formData.performanceScenario.series[0]] : Object.values(item).find(v => typeof v === 'number') || 0
                  })) 
                  : (Array.isArray(formData.performanceScenarioData) ? formData.performanceScenarioData : [])}
              />
            </div>
          </div>
        </div>
        <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('financialOverviewInsights')} title="Click to edit Insights & Recommendations">
          <div className="flex items-center justify-between mb-1">
            <div className="text-sm font-medium">Insights & Recommendations</div>
            <SentimentBadge sentiment={computeFinancialOverviewSentiment()} />
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onFieldClick('financialOverviewInsights'); }}
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2"
            aria-label="Edit Insights & Recommendations"
          >
            <Edit3 className="h-3 w-3 text-blue-600" />
          </button>
          <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: formData.financialOverviewInsights || 'Add insights and recommendations for Financial Overview...' }} />
        </div>
      </ReportSectionCard>

      {/* Fund Strategy & Structure */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ReportSectionCard 
          title="Fund Strategy" 
          onEdit={() => onFieldClick('fundStrategy')}
        >
          <div className="space-y-4">
            <div 
              className="text-gray-700 prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: formData.fundStrategy || 'Fund strategy details to be provided' }}
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100" onClick={() => onFieldClick('investingPeriod')} title="Click to edit investment period">
                <p className="text-2xl font-bold text-blue-600">{formData.investingPeriod ?? formData.investmentPeriod ?? 'N/A'}</p>
                <p className="text-xs text-gray-600">Investment Period (Years)</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100" onClick={() => onFieldClick('fundTerm')} title="Click to edit fund term">
                <p className="text-2xl font-bold text-blue-600">{formData.fundTerm || 'N/A'}</p>
                <p className="text-xs text-gray-600">Fund Term (Years)</p>
              </div>
            </div>
            <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('fundStrategyInsights')} title="Click to edit Insights & Recommendations">
              <div className="flex items-center justify-between mb-1">
                <div className="text-sm font-medium">Insights & Recommendations</div>
                <SentimentBadge sentiment={computeFundStrategySentiment()} />
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); onFieldClick('fundStrategyInsights'); }}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2"
                aria-label="Edit Insights & Recommendations"
              >
                <Edit3 className="h-3 w-3 text-blue-600" />
              </button>
              <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: formData.fundStrategyInsights || 'Add insights and recommendations for Fund Strategy...' }} />
            </div>
          </div>
        </ReportSectionCard>

        <ReportSectionCard 
          title="Fee Structure" 
          onEdit={() => onFieldClick('managementFee')}
        >
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100" onClick={() => onFieldClick('managementFee')} title="Click to edit management fee">
                <span className="text-sm font-medium">Management Fee</span>
                <span className="text-sm">{formData.managementFee ?? 'TBD'}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100" onClick={() => onFieldClick('carriedInterest')} title="Click to edit carried interest">
                <span className="text-sm font-medium">Carried Interest</span>
                <span className="text-sm">{formData.carriedInterest ?? 'TBD'}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100" onClick={() => onFieldClick('gpInvestmentPercent')} title="Click to edit GP commitment">
                <span className="text-sm font-medium">GP Commitment</span>
                <span className="text-sm font-bold text-green-700">
                  {formatPercentage(formData.gpInvestmentPercent ?? formData.gpCommitmentPercent)} ({formatCurrency(formData.gpCommitmentUSD ?? formData.gpCommitmentUsd)})
                </span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('feeStructureInsights')} title="Click to edit Insights & Recommendations">
              <div className="flex items-center justify-between mb-1">
                <div className="text-sm font-medium">Insights & Recommendations</div>
                <SentimentBadge sentiment={computeFeeStructureSentiment()} />
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); onFieldClick('feeStructureInsights'); }}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2"
                aria-label="Edit Insights & Recommendations"
              >
                <Edit3 className="h-3 w-3 text-blue-600" />
              </button>
              <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: formData.feeStructureInsights || 'Add insights and recommendations for Fee Structure...' }} />
            </div>
          </div>
        </ReportSectionCard>
      </div>

      {/* Track Record */}
      <ReportSectionCard 
        title="Track Record & Performance" 
        badge="Historical Performance"
        onEdit={() => onFieldClick('trackRecordBrief')}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div 
              className="text-gray-700 mb-4 prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: formData.trackRecordBrief || 'Track record information to be provided' }}
            />
            <div className="grid grid-cols-3 gap-4">
              <ReportMetricCard
                title="Total Acquisitions"
                value={formData.numberOfAcquisitions || 'N/A'}
                onClick={() => onFieldClick('numberOfAcquisitions')}
              />
              <ReportMetricCard
                title="Gross MOIC"
                value={`${formData.grossMOICFlagshipFunds ?? formData.grossMoicAcrossFunds ?? 'N/A'}x`}
                trend="up"
                onClick={() => onFieldClick('grossMOICFlagshipFunds')}
              />
              <ReportMetricCard
                title="Loss Ratio"
                value={formData.lossRatio || 'N/A'}
                onClick={() => onFieldClick('lossRatio')}
              />
            </div>
          </div>
          <div className="cursor-pointer hover:bg-muted/10 rounded-lg transition-colors p-2" onClick={() => onFieldClick('trackRecordChart')} title="Click to edit performance history chart">
            <ReportChart 
              title="Performance History" 
              type={formData.trackRecordChart?.type || 'line'}
              data={formData.trackRecordChart?.data ? 
                formData.trackRecordChart.data.map((item: any) => ({
                  name: item.name,
                  value: formData.trackRecordChart.series?.[0] ? item[formData.trackRecordChart.series[0]] : Object.values(item).find(v => typeof v === 'number') || 0
                })) 
                : (Array.isArray(formData.trackRecordChartData) ? formData.trackRecordChartData : [])}
            />
          </div>
        </div>
        <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('trackRecordInsights')} title="Click to edit Insights & Recommendations">
          <div className="flex items-center justify-between mb-1">
            <div className="text-sm font-medium">Insights & Recommendations</div>
            <SentimentBadge sentiment={computeTrackRecordSentiment()} />
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onFieldClick('trackRecordInsights'); }}
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2"
            aria-label="Edit Insights & Recommendations"
          >
            <Edit3 className="h-3 w-3 text-blue-600" />
          </button>
          <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: formData.trackRecordInsights || 'Add insights and recommendations for Track Record & Performance...' }} />
        </div>
      </ReportSectionCard>

      {/* Team & Portfolio */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ReportSectionCard 
          title="Team Overview" 
          onEdit={() => onFieldClick('managementTeamOverview')}
        >
          <div className="space-y-4">
            <div 
              className="text-gray-700 text-sm prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: formData.managementTeamOverview || 'Team information to be provided' }}
            />
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium">Key Expertise</span>
              </div>
              <div 
                className="text-sm text-gray-600 ml-6 cursor-pointer hover:text-primary prose prose-sm max-w-none" 
                onClick={() => onFieldClick('keyPartnersExpertise')} 
                title="Click to edit key expertise"
                dangerouslySetInnerHTML={{ __html: formData.keyPartnersExpertise || 'Partner expertise details pending' }}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Award className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Notable Achievements</span>
              </div>
              <div 
                className="text-sm text-gray-600 ml-6 cursor-pointer hover:text-primary prose prose-sm max-w-none" 
                onClick={() => onFieldClick('notableAchievements')} 
                title="Click to edit notable achievements"
                dangerouslySetInnerHTML={{ __html: formData.notableAchievements || 'Achievement details pending' }}
              />
            </div>
            <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => {
              // Pre-populate with insights based on current team data
              if (!formData.teamOverviewInsights && !prePopulatedFields.has('teamOverviewInsights')) {
                const teamInfo = formData.managementTeamOverview || '';
                const expertise = formData.keyPartnersExpertise || '';
                const achievements = formData.notableAchievements || '';
                
                let insights = '<h4>Team Assessment Summary:</h4><ul>';
                
                if (teamInfo.length > 50) {
                  insights += '<li><strong>Team Strength:</strong> Management team overview indicates solid foundation with detailed background information provided.</li>';
                } else {
                  insights += '<li><strong>Information Gap:</strong> Management team overview requires more detailed information for proper assessment.</li>';
                }
                
                if (expertise.length > 20) {
                  insights += '<li><strong>Expertise Evaluation:</strong> Key partners demonstrate relevant industry expertise and experience.</li>';
                } else {
                  insights += '<li><strong>Expertise Review Needed:</strong> Partner expertise details should be expanded to assess capability fit.</li>';
                }
                
                if (achievements.length > 20) {
                  insights += '<li><strong>Track Record:</strong> Notable achievements provide credibility and demonstrate past success.</li>';
                } else {
                  insights += '<li><strong>Achievement Documentation:</strong> Additional notable achievements and rankings would strengthen the assessment.</li>';
                }
                
                insights += '</ul><h4>Recommendations:</h4><ul>';
                insights += '<li>Request detailed CVs and track records for key team members</li>';
                insights += '<li>Evaluate team experience in similar investment strategies and market conditions</li>';
                insights += '<li>Assess succession planning and key person risk mitigation</li>';
                insights += '</ul>';
                
                const event = new CustomEvent('setFieldValue', { 
                  detail: { fieldName: 'teamOverviewInsights', value: insights } 
                });
                window.dispatchEvent(event);
                setPrePopulatedFields(prev => new Set(prev).add('teamOverviewInsights'));
              }
              onFieldClick('teamOverviewInsights');
            }} title="Click to edit Insights & Recommendations">
              <div className="flex items-center justify-between mb-1">
                <div className="text-sm font-medium">Insights & Recommendations</div>
                <SentimentBadge sentiment={computeTeamOverviewSentiment()} />
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); onFieldClick('teamOverviewInsights'); }}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2"
                aria-label="Edit Insights & Recommendations"
              >
                <Edit3 className="h-3 w-3 text-blue-600" />
              </button>
              <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: formData.teamOverviewInsights || 'Add insights and recommendations for Team Overview...' }} />
            </div>
          </div>
        </ReportSectionCard>

        <ReportSectionCard
          title="Current Portfolio" 
          onEdit={() => onFieldClick('currentPortfolioBrief')}
        >
          <div className="space-y-4">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg">
              <p className="text-3xl font-bold text-blue-600">{formData.numberOfActiveCompanies || 'N/A'}</p>
              <p className="text-sm text-gray-600">Active Portfolio Companies</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Building className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium">Sector Distribution</span>
              </div>
              <p className="text-sm text-gray-600 ml-6">
                {formData.sectorsInPortfolio || 'Sector breakdown pending'}
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Geographic Spread</span>
              </div>
              <p className="text-sm text-gray-600 ml-6">
                {formData.geographicSpreadPortfolio || 'Geographic details pending'}
              </p>
            </div>
            <div className="mt-2 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('currentPortfolioInsights')} title="Click to edit Insights & Recommendations">
              <div className="flex items-center justify-between mb-1">
                <div className="text-sm font-medium">Insights & Recommendations</div>
                <SentimentBadge sentiment={computePortfolioSentiment()} />
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); onFieldClick('currentPortfolioInsights'); }}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2"
                aria-label="Edit Insights & Recommendations"
              >
                <Edit3 className="h-3 w-3 text-blue-600" />
              </button>
              <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: formData.currentPortfolioInsights || 'Add insights and recommendations for Current Portfolio...' }} />
            </div>
          </div>
        </ReportSectionCard>
      </div>

      {/* Risk & Merits Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ReportSectionCard 
          title="Key Merits" 
          badge="Investment Strengths"
          onEdit={() => {
            // Pre-populate current data when editing
            if (formData.keyMerits && !prePopulatedFields.has('keyMerits')) {
              const currentValue = Array.isArray(formData.keyMerits) 
                ? formData.keyMerits.map((item: any) => 
                    typeof item === 'string' ? item : (item?.text || item?.value || '')
                  ).join('\n')
                : formData.keyMerits;
              const event = new CustomEvent('setFieldValue', { 
                detail: { fieldName: 'keyMerits', value: currentValue } 
              });
              window.dispatchEvent(event);
              setPrePopulatedFields(prev => new Set(prev).add('keyMerits'));
            }
            onFieldClick('keyMerits');
          }}
        >
          <div className="space-y-3">
            {toList(formData.keyMerits).map((merit: string, index: number) => (
              <div 
                key={index} 
                className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors"
                onClick={() => {
                  // Pre-populate current data when editing individual item
                  if (formData.keyMerits && !prePopulatedFields.has('keyMerits')) {
                    const currentValue = Array.isArray(formData.keyMerits) 
                      ? formData.keyMerits.map((item: any) => 
                          typeof item === 'string' ? item : (item?.text || item?.value || '')
                        ).join('\n')
                      : formData.keyMerits;
                    const event = new CustomEvent('setFieldValue', { 
                      detail: { fieldName: 'keyMerits', value: currentValue } 
                    });
                    window.dispatchEvent(event);
                    setPrePopulatedFields(prev => new Set(prev).add('keyMerits'));
                  }
                  onFieldClick('keyMerits');
                }}
                title="Click to edit this merit item"
              >
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-700">{merit}</span>
              </div>
            ))}
            {toList(formData.keyMerits).length === 0 && (
              <p 
                className="text-gray-500 text-sm cursor-pointer hover:text-gray-700 transition-colors p-2 rounded"
                onClick={() => onFieldClick('keyMerits')}
                title="Click to add merits"
              >
                Key merits to be identified
              </p>
            )}
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('keyMeritsInsights')} title="Click to edit Insights & Recommendations">
              <div className="flex items-center justify-between mb-1">
                <div className="text-sm font-medium">Insights & Recommendations</div>
                <SentimentBadge sentiment={computeMeritsSentiment()} />
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); onFieldClick('keyMeritsInsights'); }}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2"
                aria-label="Edit Insights & Recommendations"
              >
                <Edit3 className="h-3 w-3 text-blue-600" />
              </button>
              <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: formData.keyMeritsInsights || 'Add insights and recommendations for Key Merits...' }} />
            </div>
          </div>
        </ReportSectionCard>

        <ReportSectionCard 
          title="Key Risks" 
          badge="Risk Assessment"
          onEdit={() => {
            // Pre-populate current data when editing
            if (formData.keyRisks && !prePopulatedFields.has('keyRisks')) {
              const currentValue = Array.isArray(formData.keyRisks) 
                ? formData.keyRisks.map((item: any) => 
                    typeof item === 'string' ? item : (item?.text || item?.value || '')
                  ).join('\n')
                : formData.keyRisks;
              const event = new CustomEvent('setFieldValue', { 
                detail: { fieldName: 'keyRisks', value: currentValue } 
              });
              window.dispatchEvent(event);
              setPrePopulatedFields(prev => new Set(prev).add('keyRisks'));
            }
            onFieldClick('keyRisks');
          }}
        >
          <div className="space-y-3">
            {toList(formData.keyRisks).map((risk: string, index: number) => (
              <div 
                key={index} 
                className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg cursor-pointer hover:bg-red-100 transition-colors"
                onClick={() => {
                  // Pre-populate current data when editing individual item
                  if (formData.keyRisks && !prePopulatedFields.has('keyRisks')) {
                    const currentValue = Array.isArray(formData.keyRisks) 
                      ? formData.keyRisks.map((item: any) => 
                          typeof item === 'string' ? item : (item?.text || item?.value || '')
                        ).join('\n')
                      : formData.keyRisks;
                    const event = new CustomEvent('setFieldValue', { 
                      detail: { fieldName: 'keyRisks', value: currentValue } 
                    });
                    window.dispatchEvent(event);
                    setPrePopulatedFields(prev => new Set(prev).add('keyRisks'));
                  }
                  onFieldClick('keyRisks');
                }}
                title="Click to edit this risk item"
              >
                <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-700">{risk}</span>
              </div>
            ))}
            {toList(formData.keyRisks).length === 0 && (
              <p 
                className="text-gray-500 text-sm cursor-pointer hover:text-gray-700 transition-colors p-2 rounded"
                onClick={() => onFieldClick('keyRisks')}
                title="Click to add risks"
              >
                Risk assessment to be completed
              </p>
            )}
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={() => onFieldClick('keyRisksInsights')} title="Click to edit Insights & Recommendations">
              <div className="flex items-center justify-between mb-1">
                <div className="text-sm font-medium">Insights & Recommendations</div>
                <SentimentBadge sentiment={computeRisksSentiment()} />
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); onFieldClick('keyRisksInsights'); }}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2"
                aria-label="Edit Insights & Recommendations"
              >
                <Edit3 className="h-3 w-3 text-blue-600" />
              </button>
              <div className="text-sm text-slate-700 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: formData.keyRisksInsights || 'Add insights and recommendations for Key Risks...' }} />
            </div>
          </div>
        </ReportSectionCard>
      </div>

      {/* Additional Considerations */}
      <ReportSectionCard 
        title="Additional Considerations" 
        onEdit={() => onFieldClick('specialConditions')}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Special Conditions</h4>
            <p className="text-sm text-gray-600">
              {formData.specialConditions || 'No special conditions identified'}
            </p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Regulatory Considerations</h4>
            <p className="text-sm text-gray-600">
              {formData.regulatoryConcerns || 'Standard regulatory framework applies'}
            </p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Operational Notes</h4>
            <p className="text-sm text-gray-600">
              {formData.operationalConsiderations || 'Standard operational procedures'}
            </p>
          </div>
        </div>
      </ReportSectionCard>

      {/* Footer */}
      <div className="text-center py-8 border-t border-gray-200">
        <p className="text-sm text-gray-500">
          This pre-screening report is confidential and intended for internal use only.
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Generated on {new Date().toLocaleDateString()} • Status: {formData.reportStatus || 'Draft'}
        </p>
      </div>
    </div>
  );
};